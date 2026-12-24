var Mh={exports:{}},Vo={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var h_;function BS(){if(h_)return Vo;h_=1;var r=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(a,l,c){var f=null;if(c!==void 0&&(f=""+c),l.key!==void 0&&(f=""+l.key),"key"in l){c={};for(var h in l)h!=="key"&&(c[h]=l[h])}else c=l;return l=c.ref,{$$typeof:r,type:a,key:f,ref:l!==void 0?l:null,props:c}}return Vo.Fragment=e,Vo.jsx=i,Vo.jsxs=i,Vo}var d_;function IS(){return d_||(d_=1,Mh.exports=BS()),Mh.exports}var R=IS(),bh={exports:{}},ot={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var p_;function FS(){if(p_)return ot;p_=1;var r=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),a=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),f=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),_=Symbol.for("react.activity"),x=Symbol.iterator;function y(B){return B===null||typeof B!="object"?null:(B=x&&B[x]||B["@@iterator"],typeof B=="function"?B:null)}var E={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},T=Object.assign,M={};function g(B,te,xe){this.props=B,this.context=te,this.refs=M,this.updater=xe||E}g.prototype.isReactComponent={},g.prototype.setState=function(B,te){if(typeof B!="object"&&typeof B!="function"&&B!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,B,te,"setState")},g.prototype.forceUpdate=function(B){this.updater.enqueueForceUpdate(this,B,"forceUpdate")};function z(){}z.prototype=g.prototype;function U(B,te,xe){this.props=B,this.context=te,this.refs=M,this.updater=xe||E}var N=U.prototype=new z;N.constructor=U,T(N,g.prototype),N.isPureReactComponent=!0;var F=Array.isArray;function I(){}var H={H:null,A:null,T:null,S:null},q=Object.prototype.hasOwnProperty;function b(B,te,xe){var Ee=xe.ref;return{$$typeof:r,type:B,key:te,ref:Ee!==void 0?Ee:null,props:xe}}function A(B,te){return b(B.type,te,B.props)}function O(B){return typeof B=="object"&&B!==null&&B.$$typeof===r}function X(B){var te={"=":"=0",":":"=2"};return"$"+B.replace(/[=:]/g,function(xe){return te[xe]})}var $=/\/+/g;function ee(B,te){return typeof B=="object"&&B!==null&&B.key!=null?X(""+B.key):te.toString(36)}function oe(B){switch(B.status){case"fulfilled":return B.value;case"rejected":throw B.reason;default:switch(typeof B.status=="string"?B.then(I,I):(B.status="pending",B.then(function(te){B.status==="pending"&&(B.status="fulfilled",B.value=te)},function(te){B.status==="pending"&&(B.status="rejected",B.reason=te)})),B.status){case"fulfilled":return B.value;case"rejected":throw B.reason}}throw B}function L(B,te,xe,Ee,Ne){var se=typeof B;(se==="undefined"||se==="boolean")&&(B=null);var fe=!1;if(B===null)fe=!0;else switch(se){case"bigint":case"string":case"number":fe=!0;break;case"object":switch(B.$$typeof){case r:case e:fe=!0;break;case v:return fe=B._init,L(fe(B._payload),te,xe,Ee,Ne)}}if(fe)return Ne=Ne(B),fe=Ee===""?"."+ee(B,0):Ee,F(Ne)?(xe="",fe!=null&&(xe=fe.replace($,"$&/")+"/"),L(Ne,te,xe,"",function(Fe){return Fe})):Ne!=null&&(O(Ne)&&(Ne=A(Ne,xe+(Ne.key==null||B&&B.key===Ne.key?"":(""+Ne.key).replace($,"$&/")+"/")+fe)),te.push(Ne)),1;fe=0;var De=Ee===""?".":Ee+":";if(F(B))for(var Be=0;Be<B.length;Be++)Ee=B[Be],se=De+ee(Ee,Be),fe+=L(Ee,te,xe,se,Ne);else if(Be=y(B),typeof Be=="function")for(B=Be.call(B),Be=0;!(Ee=B.next()).done;)Ee=Ee.value,se=De+ee(Ee,Be++),fe+=L(Ee,te,xe,se,Ne);else if(se==="object"){if(typeof B.then=="function")return L(oe(B),te,xe,Ee,Ne);throw te=String(B),Error("Objects are not valid as a React child (found: "+(te==="[object Object]"?"object with keys {"+Object.keys(B).join(", ")+"}":te)+"). If you meant to render a collection of children, use an array instead.")}return fe}function k(B,te,xe){if(B==null)return B;var Ee=[],Ne=0;return L(B,Ee,"","",function(se){return te.call(xe,se,Ne++)}),Ee}function Y(B){if(B._status===-1){var te=B._result;te=te(),te.then(function(xe){(B._status===0||B._status===-1)&&(B._status=1,B._result=xe)},function(xe){(B._status===0||B._status===-1)&&(B._status=2,B._result=xe)}),B._status===-1&&(B._status=0,B._result=te)}if(B._status===1)return B._result.default;throw B._result}var ve=typeof reportError=="function"?reportError:function(B){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var te=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof B=="object"&&B!==null&&typeof B.message=="string"?String(B.message):String(B),error:B});if(!window.dispatchEvent(te))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",B);return}console.error(B)},Me={map:k,forEach:function(B,te,xe){k(B,function(){te.apply(this,arguments)},xe)},count:function(B){var te=0;return k(B,function(){te++}),te},toArray:function(B){return k(B,function(te){return te})||[]},only:function(B){if(!O(B))throw Error("React.Children.only expected to receive a single React element child.");return B}};return ot.Activity=_,ot.Children=Me,ot.Component=g,ot.Fragment=i,ot.Profiler=l,ot.PureComponent=U,ot.StrictMode=a,ot.Suspense=m,ot.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=H,ot.__COMPILER_RUNTIME={__proto__:null,c:function(B){return H.H.useMemoCache(B)}},ot.cache=function(B){return function(){return B.apply(null,arguments)}},ot.cacheSignal=function(){return null},ot.cloneElement=function(B,te,xe){if(B==null)throw Error("The argument must be a React element, but you passed "+B+".");var Ee=T({},B.props),Ne=B.key;if(te!=null)for(se in te.key!==void 0&&(Ne=""+te.key),te)!q.call(te,se)||se==="key"||se==="__self"||se==="__source"||se==="ref"&&te.ref===void 0||(Ee[se]=te[se]);var se=arguments.length-2;if(se===1)Ee.children=xe;else if(1<se){for(var fe=Array(se),De=0;De<se;De++)fe[De]=arguments[De+2];Ee.children=fe}return b(B.type,Ne,Ee)},ot.createContext=function(B){return B={$$typeof:f,_currentValue:B,_currentValue2:B,_threadCount:0,Provider:null,Consumer:null},B.Provider=B,B.Consumer={$$typeof:c,_context:B},B},ot.createElement=function(B,te,xe){var Ee,Ne={},se=null;if(te!=null)for(Ee in te.key!==void 0&&(se=""+te.key),te)q.call(te,Ee)&&Ee!=="key"&&Ee!=="__self"&&Ee!=="__source"&&(Ne[Ee]=te[Ee]);var fe=arguments.length-2;if(fe===1)Ne.children=xe;else if(1<fe){for(var De=Array(fe),Be=0;Be<fe;Be++)De[Be]=arguments[Be+2];Ne.children=De}if(B&&B.defaultProps)for(Ee in fe=B.defaultProps,fe)Ne[Ee]===void 0&&(Ne[Ee]=fe[Ee]);return b(B,se,Ne)},ot.createRef=function(){return{current:null}},ot.forwardRef=function(B){return{$$typeof:h,render:B}},ot.isValidElement=O,ot.lazy=function(B){return{$$typeof:v,_payload:{_status:-1,_result:B},_init:Y}},ot.memo=function(B,te){return{$$typeof:p,type:B,compare:te===void 0?null:te}},ot.startTransition=function(B){var te=H.T,xe={};H.T=xe;try{var Ee=B(),Ne=H.S;Ne!==null&&Ne(xe,Ee),typeof Ee=="object"&&Ee!==null&&typeof Ee.then=="function"&&Ee.then(I,ve)}catch(se){ve(se)}finally{te!==null&&xe.types!==null&&(te.types=xe.types),H.T=te}},ot.unstable_useCacheRefresh=function(){return H.H.useCacheRefresh()},ot.use=function(B){return H.H.use(B)},ot.useActionState=function(B,te,xe){return H.H.useActionState(B,te,xe)},ot.useCallback=function(B,te){return H.H.useCallback(B,te)},ot.useContext=function(B){return H.H.useContext(B)},ot.useDebugValue=function(){},ot.useDeferredValue=function(B,te){return H.H.useDeferredValue(B,te)},ot.useEffect=function(B,te){return H.H.useEffect(B,te)},ot.useEffectEvent=function(B){return H.H.useEffectEvent(B)},ot.useId=function(){return H.H.useId()},ot.useImperativeHandle=function(B,te,xe){return H.H.useImperativeHandle(B,te,xe)},ot.useInsertionEffect=function(B,te){return H.H.useInsertionEffect(B,te)},ot.useLayoutEffect=function(B,te){return H.H.useLayoutEffect(B,te)},ot.useMemo=function(B,te){return H.H.useMemo(B,te)},ot.useOptimistic=function(B,te){return H.H.useOptimistic(B,te)},ot.useReducer=function(B,te,xe){return H.H.useReducer(B,te,xe)},ot.useRef=function(B){return H.H.useRef(B)},ot.useState=function(B){return H.H.useState(B)},ot.useSyncExternalStore=function(B,te,xe){return H.H.useSyncExternalStore(B,te,xe)},ot.useTransition=function(){return H.H.useTransition()},ot.version="19.2.8",ot}var m_;function sp(){return m_||(m_=1,bh.exports=FS()),bh.exports}var pt=sp(),Eh={exports:{}},Go={},Th={exports:{}},Ah={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var g_;function HS(){return g_||(g_=1,(function(r){function e(L,k){var Y=L.length;L.push(k);e:for(;0<Y;){var ve=Y-1>>>1,Me=L[ve];if(0<l(Me,k))L[ve]=k,L[Y]=Me,Y=ve;else break e}}function i(L){return L.length===0?null:L[0]}function a(L){if(L.length===0)return null;var k=L[0],Y=L.pop();if(Y!==k){L[0]=Y;e:for(var ve=0,Me=L.length,B=Me>>>1;ve<B;){var te=2*(ve+1)-1,xe=L[te],Ee=te+1,Ne=L[Ee];if(0>l(xe,Y))Ee<Me&&0>l(Ne,xe)?(L[ve]=Ne,L[Ee]=Y,ve=Ee):(L[ve]=xe,L[te]=Y,ve=te);else if(Ee<Me&&0>l(Ne,Y))L[ve]=Ne,L[Ee]=Y,ve=Ee;else break e}}return k}function l(L,k){var Y=L.sortIndex-k.sortIndex;return Y!==0?Y:L.id-k.id}if(r.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;r.unstable_now=function(){return c.now()}}else{var f=Date,h=f.now();r.unstable_now=function(){return f.now()-h}}var m=[],p=[],v=1,_=null,x=3,y=!1,E=!1,T=!1,M=!1,g=typeof setTimeout=="function"?setTimeout:null,z=typeof clearTimeout=="function"?clearTimeout:null,U=typeof setImmediate<"u"?setImmediate:null;function N(L){for(var k=i(p);k!==null;){if(k.callback===null)a(p);else if(k.startTime<=L)a(p),k.sortIndex=k.expirationTime,e(m,k);else break;k=i(p)}}function F(L){if(T=!1,N(L),!E)if(i(m)!==null)E=!0,I||(I=!0,X());else{var k=i(p);k!==null&&oe(F,k.startTime-L)}}var I=!1,H=-1,q=5,b=-1;function A(){return M?!0:!(r.unstable_now()-b<q)}function O(){if(M=!1,I){var L=r.unstable_now();b=L;var k=!0;try{e:{E=!1,T&&(T=!1,z(H),H=-1),y=!0;var Y=x;try{t:{for(N(L),_=i(m);_!==null&&!(_.expirationTime>L&&A());){var ve=_.callback;if(typeof ve=="function"){_.callback=null,x=_.priorityLevel;var Me=ve(_.expirationTime<=L);if(L=r.unstable_now(),typeof Me=="function"){_.callback=Me,N(L),k=!0;break t}_===i(m)&&a(m),N(L)}else a(m);_=i(m)}if(_!==null)k=!0;else{var B=i(p);B!==null&&oe(F,B.startTime-L),k=!1}}break e}finally{_=null,x=Y,y=!1}k=void 0}}finally{k?X():I=!1}}}var X;if(typeof U=="function")X=function(){U(O)};else if(typeof MessageChannel<"u"){var $=new MessageChannel,ee=$.port2;$.port1.onmessage=O,X=function(){ee.postMessage(null)}}else X=function(){g(O,0)};function oe(L,k){H=g(function(){L(r.unstable_now())},k)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(L){L.callback=null},r.unstable_forceFrameRate=function(L){0>L||125<L?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):q=0<L?Math.floor(1e3/L):5},r.unstable_getCurrentPriorityLevel=function(){return x},r.unstable_next=function(L){switch(x){case 1:case 2:case 3:var k=3;break;default:k=x}var Y=x;x=k;try{return L()}finally{x=Y}},r.unstable_requestPaint=function(){M=!0},r.unstable_runWithPriority=function(L,k){switch(L){case 1:case 2:case 3:case 4:case 5:break;default:L=3}var Y=x;x=L;try{return k()}finally{x=Y}},r.unstable_scheduleCallback=function(L,k,Y){var ve=r.unstable_now();switch(typeof Y=="object"&&Y!==null?(Y=Y.delay,Y=typeof Y=="number"&&0<Y?ve+Y:ve):Y=ve,L){case 1:var Me=-1;break;case 2:Me=250;break;case 5:Me=1073741823;break;case 4:Me=1e4;break;default:Me=5e3}return Me=Y+Me,L={id:v++,callback:k,priorityLevel:L,startTime:Y,expirationTime:Me,sortIndex:-1},Y>ve?(L.sortIndex=Y,e(p,L),i(m)===null&&L===i(p)&&(T?(z(H),H=-1):T=!0,oe(F,Y-ve))):(L.sortIndex=Me,e(m,L),E||y||(E=!0,I||(I=!0,X()))),L},r.unstable_shouldYield=A,r.unstable_wrapCallback=function(L){var k=x;return function(){var Y=x;x=k;try{return L.apply(this,arguments)}finally{x=Y}}}})(Ah)),Ah}var __;function VS(){return __||(__=1,Th.exports=HS()),Th.exports}var wh={exports:{}},Un={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var v_;function GS(){if(v_)return Un;v_=1;var r=sp();function e(m){var p="https://react.dev/errors/"+m;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)p+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+m+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var a={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal");function c(m,p,v){var _=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:_==null?null:""+_,children:m,containerInfo:p,implementation:v}}var f=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function h(m,p){if(m==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return Un.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=a,Un.createPortal=function(m,p){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(e(299));return c(m,p,null,v)},Un.flushSync=function(m){var p=f.T,v=a.p;try{if(f.T=null,a.p=2,m)return m()}finally{f.T=p,a.p=v,a.d.f()}},Un.preconnect=function(m,p){typeof m=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,a.d.C(m,p))},Un.prefetchDNS=function(m){typeof m=="string"&&a.d.D(m)},Un.preinit=function(m,p){if(typeof m=="string"&&p&&typeof p.as=="string"){var v=p.as,_=h(v,p.crossOrigin),x=typeof p.integrity=="string"?p.integrity:void 0,y=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;v==="style"?a.d.S(m,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:_,integrity:x,fetchPriority:y}):v==="script"&&a.d.X(m,{crossOrigin:_,integrity:x,fetchPriority:y,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},Un.preinitModule=function(m,p){if(typeof m=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var v=h(p.as,p.crossOrigin);a.d.M(m,{crossOrigin:v,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0})}}else p==null&&a.d.M(m)},Un.preload=function(m,p){if(typeof m=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var v=p.as,_=h(v,p.crossOrigin);a.d.L(m,v,{crossOrigin:_,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},Un.preloadModule=function(m,p){if(typeof m=="string")if(p){var v=h(p.as,p.crossOrigin);a.d.m(m,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:v,integrity:typeof p.integrity=="string"?p.integrity:void 0})}else a.d.m(m)},Un.requestFormReset=function(m){a.d.r(m)},Un.unstable_batchedUpdates=function(m,p){return m(p)},Un.useFormState=function(m,p,v){return f.H.useFormState(m,p,v)},Un.useFormStatus=function(){return f.H.useHostTransitionStatus()},Un.version="19.2.8",Un}var x_;function kS(){if(x_)return wh.exports;x_=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(e){console.error(e)}}return r(),wh.exports=GS(),wh.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var y_;function jS(){if(y_)return Go;y_=1;var r=VS(),e=sp(),i=kS();function a(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var s=2;s<arguments.length;s++)n+="&args[]="+encodeURIComponent(arguments[s])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function c(t){var n=t,s=t;if(t.alternate)for(;n.return;)n=n.return;else{t=n;do n=t,(n.flags&4098)!==0&&(s=n.return),t=n.return;while(t)}return n.tag===3?s:null}function f(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function h(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function m(t){if(c(t)!==t)throw Error(a(188))}function p(t){var n=t.alternate;if(!n){if(n=c(t),n===null)throw Error(a(188));return n!==t?null:t}for(var s=t,o=n;;){var u=s.return;if(u===null)break;var d=u.alternate;if(d===null){if(o=u.return,o!==null){s=o;continue}break}if(u.child===d.child){for(d=u.child;d;){if(d===s)return m(u),t;if(d===o)return m(u),n;d=d.sibling}throw Error(a(188))}if(s.return!==o.return)s=u,o=d;else{for(var S=!1,C=u.child;C;){if(C===s){S=!0,s=u,o=d;break}if(C===o){S=!0,o=u,s=d;break}C=C.sibling}if(!S){for(C=d.child;C;){if(C===s){S=!0,s=d,o=u;break}if(C===o){S=!0,o=d,s=u;break}C=C.sibling}if(!S)throw Error(a(189))}}if(s.alternate!==o)throw Error(a(190))}if(s.tag!==3)throw Error(a(188));return s.stateNode.current===s?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}var _=Object.assign,x=Symbol.for("react.element"),y=Symbol.for("react.transitional.element"),E=Symbol.for("react.portal"),T=Symbol.for("react.fragment"),M=Symbol.for("react.strict_mode"),g=Symbol.for("react.profiler"),z=Symbol.for("react.consumer"),U=Symbol.for("react.context"),N=Symbol.for("react.forward_ref"),F=Symbol.for("react.suspense"),I=Symbol.for("react.suspense_list"),H=Symbol.for("react.memo"),q=Symbol.for("react.lazy"),b=Symbol.for("react.activity"),A=Symbol.for("react.memo_cache_sentinel"),O=Symbol.iterator;function X(t){return t===null||typeof t!="object"?null:(t=O&&t[O]||t["@@iterator"],typeof t=="function"?t:null)}var $=Symbol.for("react.client.reference");function ee(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===$?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case T:return"Fragment";case g:return"Profiler";case M:return"StrictMode";case F:return"Suspense";case I:return"SuspenseList";case b:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case E:return"Portal";case U:return t.displayName||"Context";case z:return(t._context.displayName||"Context")+".Consumer";case N:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case H:return n=t.displayName||null,n!==null?n:ee(t.type)||"Memo";case q:n=t._payload,t=t._init;try{return ee(t(n))}catch{}}return null}var oe=Array.isArray,L=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,k=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Y={pending:!1,data:null,method:null,action:null},ve=[],Me=-1;function B(t){return{current:t}}function te(t){0>Me||(t.current=ve[Me],ve[Me]=null,Me--)}function xe(t,n){Me++,ve[Me]=t.current,t.current=n}var Ee=B(null),Ne=B(null),se=B(null),fe=B(null);function De(t,n){switch(xe(se,n),xe(Ne,t),xe(Ee,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?Pg(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=Pg(n),t=zg(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}te(Ee),xe(Ee,t)}function Be(){te(Ee),te(Ne),te(se)}function Fe(t){t.memoizedState!==null&&xe(fe,t);var n=Ee.current,s=zg(n,t.type);n!==s&&(xe(Ne,t),xe(Ee,s))}function it(t){Ne.current===t&&(te(Ee),te(Ne)),fe.current===t&&(te(fe),Bo._currentValue=Y)}var Dt,G;function yt(t){if(Dt===void 0)try{throw Error()}catch(s){var n=s.stack.trim().match(/\n( *(at )?)/);Dt=n&&n[1]||"",G=-1<s.stack.indexOf(`
    at`)?" (<anonymous>)":-1<s.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Dt+t+G}var tt=!1;function nt(t,n){if(!t||tt)return"";tt=!0;var s=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(n){var ge=function(){throw Error()};if(Object.defineProperty(ge.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(ge,[])}catch(ue){var re=ue}Reflect.construct(t,[],ge)}else{try{ge.call()}catch(ue){re=ue}t.call(ge.prototype)}}else{try{throw Error()}catch(ue){re=ue}(ge=t())&&typeof ge.catch=="function"&&ge.catch(function(){})}}catch(ue){if(ue&&re&&typeof ue.stack=="string")return[ue.stack,re.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var d=o.DetermineComponentFrameRoot(),S=d[0],C=d[1];if(S&&C){var V=S.split(`
`),ae=C.split(`
`);for(u=o=0;o<V.length&&!V[o].includes("DetermineComponentFrameRoot");)o++;for(;u<ae.length&&!ae[u].includes("DetermineComponentFrameRoot");)u++;if(o===V.length||u===ae.length)for(o=V.length-1,u=ae.length-1;1<=o&&0<=u&&V[o]!==ae[u];)u--;for(;1<=o&&0<=u;o--,u--)if(V[o]!==ae[u]){if(o!==1||u!==1)do if(o--,u--,0>u||V[o]!==ae[u]){var de=`
`+V[o].replace(" at new "," at ");return t.displayName&&de.includes("<anonymous>")&&(de=de.replace("<anonymous>",t.displayName)),de}while(1<=o&&0<=u);break}}}finally{tt=!1,Error.prepareStackTrace=s}return(s=t?t.displayName||t.name:"")?yt(s):""}function je(t,n){switch(t.tag){case 26:case 27:case 5:return yt(t.type);case 16:return yt("Lazy");case 13:return t.child!==n&&n!==null?yt("Suspense Fallback"):yt("Suspense");case 19:return yt("SuspenseList");case 0:case 15:return nt(t.type,!1);case 11:return nt(t.type.render,!1);case 1:return nt(t.type,!0);case 31:return yt("Activity");default:return""}}function Bt(t){try{var n="",s=null;do n+=je(t,s),s=t,t=t.return;while(t);return n}catch(o){return`
Error generating stack: `+o.message+`
`+o.stack}}var Ve=Object.prototype.hasOwnProperty,Ue=r.unstable_scheduleCallback,St=r.unstable_cancelCallback,Ot=r.unstable_shouldYield,P=r.unstable_requestPaint,w=r.unstable_now,ne=r.unstable_getCurrentPriorityLevel,pe=r.unstable_ImmediatePriority,Se=r.unstable_UserBlockingPriority,he=r.unstable_NormalPriority,Ke=r.unstable_LowPriority,we=r.unstable_IdlePriority,Ye=r.log,Ze=r.unstable_setDisableYieldValue,Te=null,Re=null;function Qe(t){if(typeof Ye=="function"&&Ze(t),Re&&typeof Re.setStrictMode=="function")try{Re.setStrictMode(Te,t)}catch{}}var Ie=Math.clz32?Math.clz32:W,Le=Math.log,lt=Math.LN2;function W(t){return t>>>=0,t===0?32:31-(Le(t)/lt|0)|0}var Ae=256,Ce=262144,He=4194304;function be(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function _e(t,n,s){var o=t.pendingLanes;if(o===0)return 0;var u=0,d=t.suspendedLanes,S=t.pingedLanes;t=t.warmLanes;var C=o&134217727;return C!==0?(o=C&~d,o!==0?u=be(o):(S&=C,S!==0?u=be(S):s||(s=C&~t,s!==0&&(u=be(s))))):(C=o&~d,C!==0?u=be(C):S!==0?u=be(S):s||(s=o&~t,s!==0&&(u=be(s)))),u===0?0:n!==0&&n!==u&&(n&d)===0&&(d=u&-u,s=n&-n,d>=s||d===32&&(s&4194048)!==0)?n:u}function Ge(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function rt(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ht(){var t=He;return He<<=1,(He&62914560)===0&&(He=4194304),t}function Rt(t){for(var n=[],s=0;31>s;s++)n.push(t);return n}function Pn(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function ri(t,n,s,o,u,d){var S=t.pendingLanes;t.pendingLanes=s,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=s,t.entangledLanes&=s,t.errorRecoveryDisabledLanes&=s,t.shellSuspendCounter=0;var C=t.entanglements,V=t.expirationTimes,ae=t.hiddenUpdates;for(s=S&~s;0<s;){var de=31-Ie(s),ge=1<<de;C[de]=0,V[de]=-1;var re=ae[de];if(re!==null)for(ae[de]=null,de=0;de<re.length;de++){var ue=re[de];ue!==null&&(ue.lane&=-536870913)}s&=~ge}o!==0&&Kr(t,o,0),d!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=d&~(S&~n))}function Kr(t,n,s){t.pendingLanes|=n,t.suspendedLanes&=~n;var o=31-Ie(n);t.entangledLanes|=n,t.entanglements[o]=t.entanglements[o]|1073741824|s&261930}function Li(t,n){var s=t.entangledLanes|=n;for(t=t.entanglements;s;){var o=31-Ie(s),u=1<<o;u&n|t[o]&n&&(t[o]|=n),s&=~u}}function zs(t,n){var s=n&-n;return s=(s&42)!==0?1:Bs(s),(s&(t.suspendedLanes|n))!==0?0:s}function Bs(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Is(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function is(){var t=k.p;return t!==0?t:(t=window.event,t===void 0?32:s_(t.type))}function Qr(t,n){var s=k.p;try{return k.p=t,n()}finally{k.p=s}}var Yn=Math.random().toString(36).slice(2),cn="__reactFiber$"+Yn,En="__reactProps$"+Yn,ya="__reactContainer$"+Yn,Jr="__reactEvents$"+Yn,mu="__reactListeners$"+Yn,gu="__reactHandles$"+Yn,fl="__reactResources$"+Yn,as="__reactMarker$"+Yn;function D(t){delete t[cn],delete t[En],delete t[Jr],delete t[mu],delete t[gu]}function K(t){var n=t[cn];if(n)return n;for(var s=t.parentNode;s;){if(n=s[ya]||s[cn]){if(s=n.alternate,n.child!==null||s!==null&&s.child!==null)for(t=kg(t);t!==null;){if(s=t[cn])return s;t=kg(t)}return n}t=s,s=t.parentNode}return null}function le(t){if(t=t[cn]||t[ya]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function ce(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(a(33))}function J(t){var n=t[fl];return n||(n=t[fl]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function ye(t){t[as]=!0}var Oe=new Set,Xe={};function ze(t,n){Je(t,n),Je(t+"Capture",n)}function Je(t,n){for(Xe[t]=n,t=0;t<n.length;t++)Oe.add(n[t])}var st=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),$e={},dt={};function It(t){return Ve.call(dt,t)?!0:Ve.call($e,t)?!1:st.test(t)?dt[t]=!0:($e[t]=!0,!1)}function Zt(t,n,s){if(It(n))if(s===null)t.removeAttribute(n);else{switch(typeof s){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var o=n.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,""+s)}}function Ft(t,n,s){if(s===null)t.removeAttribute(n);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,""+s)}}function gt(t,n,s,o){if(o===null)t.removeAttribute(s);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(s);return}t.setAttributeNS(n,s,""+o)}}function We(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Jt(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Ct(t,n,s){var o=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var u=o.get,d=o.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(S){s=""+S,d.call(this,S)}}),Object.defineProperty(t,n,{enumerable:o.enumerable}),{getValue:function(){return s},setValue:function(S){s=""+S},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Tn(t){if(!t._valueTracker){var n=Jt(t)?"checked":"value";t._valueTracker=Ct(t,n,""+t[n])}}function Xi(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var s=n.getValue(),o="";return t&&(o=Jt(t)?t.checked?"true":"false":t.value),t=o,t!==s?(n.setValue(t),!0):!1}function yn(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}var ss=/[\n"\\]/g;function Mt(t){return t.replace(ss,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Nn(t,n,s,o,u,d,S,C){t.name="",S!=null&&typeof S!="function"&&typeof S!="symbol"&&typeof S!="boolean"?t.type=S:t.removeAttribute("type"),n!=null?S==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+We(n)):t.value!==""+We(n)&&(t.value=""+We(n)):S!=="submit"&&S!=="reset"||t.removeAttribute("value"),n!=null?gn(t,S,We(n)):s!=null?gn(t,S,We(s)):o!=null&&t.removeAttribute("value"),u==null&&d!=null&&(t.defaultChecked=!!d),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),C!=null&&typeof C!="function"&&typeof C!="symbol"&&typeof C!="boolean"?t.name=""+We(C):t.removeAttribute("name")}function zn(t,n,s,o,u,d,S,C){if(d!=null&&typeof d!="function"&&typeof d!="symbol"&&typeof d!="boolean"&&(t.type=d),n!=null||s!=null){if(!(d!=="submit"&&d!=="reset"||n!=null)){Tn(t);return}s=s!=null?""+We(s):"",n=n!=null?""+We(n):s,C||n===t.value||(t.value=n),t.defaultValue=n}o=o??u,o=typeof o!="function"&&typeof o!="symbol"&&!!o,t.checked=C?t.checked:!!o,t.defaultChecked=!!o,S!=null&&typeof S!="function"&&typeof S!="symbol"&&typeof S!="boolean"&&(t.name=S),Tn(t)}function gn(t,n,s){n==="number"&&yn(t.ownerDocument)===t||t.defaultValue===""+s||(t.defaultValue=""+s)}function rn(t,n,s,o){if(t=t.options,n){n={};for(var u=0;u<s.length;u++)n["$"+s[u]]=!0;for(s=0;s<t.length;s++)u=n.hasOwnProperty("$"+t[s].value),t[s].selected!==u&&(t[s].selected=u),u&&o&&(t[s].defaultSelected=!0)}else{for(s=""+We(s),n=null,u=0;u<t.length;u++){if(t[u].value===s){t[u].selected=!0,o&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function Fs(t,n,s){if(n!=null&&(n=""+We(n),n!==t.value&&(t.value=n),s==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=s!=null?""+We(s):""}function Oi(t,n,s,o){if(n==null){if(o!=null){if(s!=null)throw Error(a(92));if(oe(o)){if(1<o.length)throw Error(a(93));o=o[0]}s=o}s==null&&(s=""),n=s}s=We(n),t.defaultValue=s,o=t.textContent,o===s&&o!==""&&o!==null&&(t.value=o),Tn(t)}function Hs(t,n){if(n){var s=t.firstChild;if(s&&s===t.lastChild&&s.nodeType===3){s.nodeValue=n;return}}t.textContent=n}var Ux=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Up(t,n,s){var o=n.indexOf("--")===0;s==null||typeof s=="boolean"||s===""?o?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":o?t.setProperty(n,s):typeof s!="number"||s===0||Ux.has(n)?n==="float"?t.cssFloat=s:t[n]=(""+s).trim():t[n]=s+"px"}function Lp(t,n,s){if(n!=null&&typeof n!="object")throw Error(a(62));if(t=t.style,s!=null){for(var o in s)!s.hasOwnProperty(o)||n!=null&&n.hasOwnProperty(o)||(o.indexOf("--")===0?t.setProperty(o,""):o==="float"?t.cssFloat="":t[o]="");for(var u in n)o=n[u],n.hasOwnProperty(u)&&s[u]!==o&&Up(t,u,o)}else for(var d in n)n.hasOwnProperty(d)&&Up(t,d,n[d])}function _u(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Lx=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Ox=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function hl(t){return Ox.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Wi(){}var vu=null;function xu(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Vs=null,Gs=null;function Op(t){var n=le(t);if(n&&(t=n.stateNode)){var s=t[En]||null;e:switch(t=n.stateNode,n.type){case"input":if(Nn(t,s.value,s.defaultValue,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name),n=s.name,s.type==="radio"&&n!=null){for(s=t;s.parentNode;)s=s.parentNode;for(s=s.querySelectorAll('input[name="'+Mt(""+n)+'"][type="radio"]'),n=0;n<s.length;n++){var o=s[n];if(o!==t&&o.form===t.form){var u=o[En]||null;if(!u)throw Error(a(90));Nn(o,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<s.length;n++)o=s[n],o.form===t.form&&Xi(o)}break e;case"textarea":Fs(t,s.value,s.defaultValue);break e;case"select":n=s.value,n!=null&&rn(t,!!s.multiple,n,!1)}}}var yu=!1;function Pp(t,n,s){if(yu)return t(n,s);yu=!0;try{var o=t(n);return o}finally{if(yu=!1,(Vs!==null||Gs!==null)&&($l(),Vs&&(n=Vs,t=Gs,Gs=Vs=null,Op(n),t)))for(n=0;n<t.length;n++)Op(t[n])}}function $r(t,n){var s=t.stateNode;if(s===null)return null;var o=s[En]||null;if(o===null)return null;s=o[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(t=t.type,o=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!o;break e;default:t=!1}if(t)return null;if(s&&typeof s!="function")throw Error(a(231,n,typeof s));return s}var qi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Su=!1;if(qi)try{var eo={};Object.defineProperty(eo,"passive",{get:function(){Su=!0}}),window.addEventListener("test",eo,eo),window.removeEventListener("test",eo,eo)}catch{Su=!1}var Sa=null,Mu=null,dl=null;function zp(){if(dl)return dl;var t,n=Mu,s=n.length,o,u="value"in Sa?Sa.value:Sa.textContent,d=u.length;for(t=0;t<s&&n[t]===u[t];t++);var S=s-t;for(o=1;o<=S&&n[s-o]===u[d-o];o++);return dl=u.slice(t,1<o?1-o:void 0)}function pl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function ml(){return!0}function Bp(){return!1}function Vn(t){function n(s,o,u,d,S){this._reactName=s,this._targetInst=u,this.type=o,this.nativeEvent=d,this.target=S,this.currentTarget=null;for(var C in t)t.hasOwnProperty(C)&&(s=t[C],this[C]=s?s(d):d[C]);return this.isDefaultPrevented=(d.defaultPrevented!=null?d.defaultPrevented:d.returnValue===!1)?ml:Bp,this.isPropagationStopped=Bp,this}return _(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var s=this.nativeEvent;s&&(s.preventDefault?s.preventDefault():typeof s.returnValue!="unknown"&&(s.returnValue=!1),this.isDefaultPrevented=ml)},stopPropagation:function(){var s=this.nativeEvent;s&&(s.stopPropagation?s.stopPropagation():typeof s.cancelBubble!="unknown"&&(s.cancelBubble=!0),this.isPropagationStopped=ml)},persist:function(){},isPersistent:ml}),n}var rs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},gl=Vn(rs),to=_({},rs,{view:0,detail:0}),Px=Vn(to),bu,Eu,no,_l=_({},to,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Au,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==no&&(no&&t.type==="mousemove"?(bu=t.screenX-no.screenX,Eu=t.screenY-no.screenY):Eu=bu=0,no=t),bu)},movementY:function(t){return"movementY"in t?t.movementY:Eu}}),Ip=Vn(_l),zx=_({},_l,{dataTransfer:0}),Bx=Vn(zx),Ix=_({},to,{relatedTarget:0}),Tu=Vn(Ix),Fx=_({},rs,{animationName:0,elapsedTime:0,pseudoElement:0}),Hx=Vn(Fx),Vx=_({},rs,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Gx=Vn(Vx),kx=_({},rs,{data:0}),Fp=Vn(kx),jx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Xx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Wx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function qx(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=Wx[t])?!!n[t]:!1}function Au(){return qx}var Yx=_({},to,{key:function(t){if(t.key){var n=jx[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=pl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Xx[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Au,charCode:function(t){return t.type==="keypress"?pl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?pl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Zx=Vn(Yx),Kx=_({},_l,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Hp=Vn(Kx),Qx=_({},to,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Au}),Jx=Vn(Qx),$x=_({},rs,{propertyName:0,elapsedTime:0,pseudoElement:0}),ey=Vn($x),ty=_({},_l,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),ny=Vn(ty),iy=_({},rs,{newState:0,oldState:0}),ay=Vn(iy),sy=[9,13,27,32],wu=qi&&"CompositionEvent"in window,io=null;qi&&"documentMode"in document&&(io=document.documentMode);var ry=qi&&"TextEvent"in window&&!io,Vp=qi&&(!wu||io&&8<io&&11>=io),Gp=" ",kp=!1;function jp(t,n){switch(t){case"keyup":return sy.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Xp(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ks=!1;function oy(t,n){switch(t){case"compositionend":return Xp(n);case"keypress":return n.which!==32?null:(kp=!0,Gp);case"textInput":return t=n.data,t===Gp&&kp?null:t;default:return null}}function ly(t,n){if(ks)return t==="compositionend"||!wu&&jp(t,n)?(t=zp(),dl=Mu=Sa=null,ks=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Vp&&n.locale!=="ko"?null:n.data;default:return null}}var cy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Wp(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!cy[t.type]:n==="textarea"}function qp(t,n,s,o){Vs?Gs?Gs.push(o):Gs=[o]:Vs=o,n=rc(n,"onChange"),0<n.length&&(s=new gl("onChange","change",null,s,o),t.push({event:s,listeners:n}))}var ao=null,so=null;function uy(t){Cg(t,0)}function vl(t){var n=ce(t);if(Xi(n))return t}function Yp(t,n){if(t==="change")return n}var Zp=!1;if(qi){var Ru;if(qi){var Cu="oninput"in document;if(!Cu){var Kp=document.createElement("div");Kp.setAttribute("oninput","return;"),Cu=typeof Kp.oninput=="function"}Ru=Cu}else Ru=!1;Zp=Ru&&(!document.documentMode||9<document.documentMode)}function Qp(){ao&&(ao.detachEvent("onpropertychange",Jp),so=ao=null)}function Jp(t){if(t.propertyName==="value"&&vl(so)){var n=[];qp(n,so,t,xu(t)),Pp(uy,n)}}function fy(t,n,s){t==="focusin"?(Qp(),ao=n,so=s,ao.attachEvent("onpropertychange",Jp)):t==="focusout"&&Qp()}function hy(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return vl(so)}function dy(t,n){if(t==="click")return vl(n)}function py(t,n){if(t==="input"||t==="change")return vl(n)}function my(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var Zn=typeof Object.is=="function"?Object.is:my;function ro(t,n){if(Zn(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var s=Object.keys(t),o=Object.keys(n);if(s.length!==o.length)return!1;for(o=0;o<s.length;o++){var u=s[o];if(!Ve.call(n,u)||!Zn(t[u],n[u]))return!1}return!0}function $p(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function em(t,n){var s=$p(t);t=0;for(var o;s;){if(s.nodeType===3){if(o=t+s.textContent.length,t<=n&&o>=n)return{node:s,offset:n-t};t=o}e:{for(;s;){if(s.nextSibling){s=s.nextSibling;break e}s=s.parentNode}s=void 0}s=$p(s)}}function tm(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?tm(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function nm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=yn(t.document);n instanceof t.HTMLIFrameElement;){try{var s=typeof n.contentWindow.location.href=="string"}catch{s=!1}if(s)t=n.contentWindow;else break;n=yn(t.document)}return n}function Du(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var gy=qi&&"documentMode"in document&&11>=document.documentMode,js=null,Nu=null,oo=null,Uu=!1;function im(t,n,s){var o=s.window===s?s.document:s.nodeType===9?s:s.ownerDocument;Uu||js==null||js!==yn(o)||(o=js,"selectionStart"in o&&Du(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),oo&&ro(oo,o)||(oo=o,o=rc(Nu,"onSelect"),0<o.length&&(n=new gl("onSelect","select",null,n,s),t.push({event:n,listeners:o}),n.target=js)))}function os(t,n){var s={};return s[t.toLowerCase()]=n.toLowerCase(),s["Webkit"+t]="webkit"+n,s["Moz"+t]="moz"+n,s}var Xs={animationend:os("Animation","AnimationEnd"),animationiteration:os("Animation","AnimationIteration"),animationstart:os("Animation","AnimationStart"),transitionrun:os("Transition","TransitionRun"),transitionstart:os("Transition","TransitionStart"),transitioncancel:os("Transition","TransitionCancel"),transitionend:os("Transition","TransitionEnd")},Lu={},am={};qi&&(am=document.createElement("div").style,"AnimationEvent"in window||(delete Xs.animationend.animation,delete Xs.animationiteration.animation,delete Xs.animationstart.animation),"TransitionEvent"in window||delete Xs.transitionend.transition);function ls(t){if(Lu[t])return Lu[t];if(!Xs[t])return t;var n=Xs[t],s;for(s in n)if(n.hasOwnProperty(s)&&s in am)return Lu[t]=n[s];return t}var sm=ls("animationend"),rm=ls("animationiteration"),om=ls("animationstart"),_y=ls("transitionrun"),vy=ls("transitionstart"),xy=ls("transitioncancel"),lm=ls("transitionend"),cm=new Map,Ou="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Ou.push("scrollEnd");function Si(t,n){cm.set(t,n),ze(n,[t])}var xl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},oi=[],Ws=0,Pu=0;function yl(){for(var t=Ws,n=Pu=Ws=0;n<t;){var s=oi[n];oi[n++]=null;var o=oi[n];oi[n++]=null;var u=oi[n];oi[n++]=null;var d=oi[n];if(oi[n++]=null,o!==null&&u!==null){var S=o.pending;S===null?u.next=u:(u.next=S.next,S.next=u),o.pending=u}d!==0&&um(s,u,d)}}function Sl(t,n,s,o){oi[Ws++]=t,oi[Ws++]=n,oi[Ws++]=s,oi[Ws++]=o,Pu|=o,t.lanes|=o,t=t.alternate,t!==null&&(t.lanes|=o)}function zu(t,n,s,o){return Sl(t,n,s,o),Ml(t)}function cs(t,n){return Sl(t,null,null,n),Ml(t)}function um(t,n,s){t.lanes|=s;var o=t.alternate;o!==null&&(o.lanes|=s);for(var u=!1,d=t.return;d!==null;)d.childLanes|=s,o=d.alternate,o!==null&&(o.childLanes|=s),d.tag===22&&(t=d.stateNode,t===null||t._visibility&1||(u=!0)),t=d,d=d.return;return t.tag===3?(d=t.stateNode,u&&n!==null&&(u=31-Ie(s),t=d.hiddenUpdates,o=t[u],o===null?t[u]=[n]:o.push(n),n.lane=s|536870912),d):null}function Ml(t){if(50<Do)throw Do=0,Wf=null,Error(a(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var qs={};function yy(t,n,s,o){this.tag=t,this.key=s,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Kn(t,n,s,o){return new yy(t,n,s,o)}function Bu(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Yi(t,n){var s=t.alternate;return s===null?(s=Kn(t.tag,n,t.key,t.mode),s.elementType=t.elementType,s.type=t.type,s.stateNode=t.stateNode,s.alternate=t,t.alternate=s):(s.pendingProps=n,s.type=t.type,s.flags=0,s.subtreeFlags=0,s.deletions=null),s.flags=t.flags&65011712,s.childLanes=t.childLanes,s.lanes=t.lanes,s.child=t.child,s.memoizedProps=t.memoizedProps,s.memoizedState=t.memoizedState,s.updateQueue=t.updateQueue,n=t.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},s.sibling=t.sibling,s.index=t.index,s.ref=t.ref,s.refCleanup=t.refCleanup,s}function fm(t,n){t.flags&=65011714;var s=t.alternate;return s===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=s.childLanes,t.lanes=s.lanes,t.child=s.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=s.memoizedProps,t.memoizedState=s.memoizedState,t.updateQueue=s.updateQueue,t.type=s.type,n=s.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function bl(t,n,s,o,u,d){var S=0;if(o=t,typeof t=="function")Bu(t)&&(S=1);else if(typeof t=="string")S=TS(t,s,Ee.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(t){case b:return t=Kn(31,s,n,u),t.elementType=b,t.lanes=d,t;case T:return us(s.children,u,d,n);case M:S=8,u|=24;break;case g:return t=Kn(12,s,n,u|2),t.elementType=g,t.lanes=d,t;case F:return t=Kn(13,s,n,u),t.elementType=F,t.lanes=d,t;case I:return t=Kn(19,s,n,u),t.elementType=I,t.lanes=d,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case U:S=10;break e;case z:S=9;break e;case N:S=11;break e;case H:S=14;break e;case q:S=16,o=null;break e}S=29,s=Error(a(130,t===null?"null":typeof t,"")),o=null}return n=Kn(S,s,n,u),n.elementType=t,n.type=o,n.lanes=d,n}function us(t,n,s,o){return t=Kn(7,t,o,n),t.lanes=s,t}function Iu(t,n,s){return t=Kn(6,t,null,n),t.lanes=s,t}function hm(t){var n=Kn(18,null,null,0);return n.stateNode=t,n}function Fu(t,n,s){return n=Kn(4,t.children!==null?t.children:[],t.key,n),n.lanes=s,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var dm=new WeakMap;function li(t,n){if(typeof t=="object"&&t!==null){var s=dm.get(t);return s!==void 0?s:(n={value:t,source:n,stack:Bt(n)},dm.set(t,n),n)}return{value:t,source:n,stack:Bt(n)}}var Ys=[],Zs=0,El=null,lo=0,ci=[],ui=0,Ma=null,Pi=1,zi="";function Zi(t,n){Ys[Zs++]=lo,Ys[Zs++]=El,El=t,lo=n}function pm(t,n,s){ci[ui++]=Pi,ci[ui++]=zi,ci[ui++]=Ma,Ma=t;var o=Pi;t=zi;var u=32-Ie(o)-1;o&=~(1<<u),s+=1;var d=32-Ie(n)+u;if(30<d){var S=u-u%5;d=(o&(1<<S)-1).toString(32),o>>=S,u-=S,Pi=1<<32-Ie(n)+u|s<<u|o,zi=d+t}else Pi=1<<d|s<<u|o,zi=t}function Hu(t){t.return!==null&&(Zi(t,1),pm(t,1,0))}function Vu(t){for(;t===El;)El=Ys[--Zs],Ys[Zs]=null,lo=Ys[--Zs],Ys[Zs]=null;for(;t===Ma;)Ma=ci[--ui],ci[ui]=null,zi=ci[--ui],ci[ui]=null,Pi=ci[--ui],ci[ui]=null}function mm(t,n){ci[ui++]=Pi,ci[ui++]=zi,ci[ui++]=Ma,Pi=n.id,zi=n.overflow,Ma=t}var An=null,$t=null,At=!1,ba=null,fi=!1,Gu=Error(a(519));function Ea(t){var n=Error(a(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw co(li(n,t)),Gu}function gm(t){var n=t.stateNode,s=t.type,o=t.memoizedProps;switch(n[cn]=t,n[En]=o,s){case"dialog":vt("cancel",n),vt("close",n);break;case"iframe":case"object":case"embed":vt("load",n);break;case"video":case"audio":for(s=0;s<Uo.length;s++)vt(Uo[s],n);break;case"source":vt("error",n);break;case"img":case"image":case"link":vt("error",n),vt("load",n);break;case"details":vt("toggle",n);break;case"input":vt("invalid",n),zn(n,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0);break;case"select":vt("invalid",n);break;case"textarea":vt("invalid",n),Oi(n,o.value,o.defaultValue,o.children)}s=o.children,typeof s!="string"&&typeof s!="number"&&typeof s!="bigint"||n.textContent===""+s||o.suppressHydrationWarning===!0||Lg(n.textContent,s)?(o.popover!=null&&(vt("beforetoggle",n),vt("toggle",n)),o.onScroll!=null&&vt("scroll",n),o.onScrollEnd!=null&&vt("scrollend",n),o.onClick!=null&&(n.onclick=Wi),n=!0):n=!1,n||Ea(t,!0)}function _m(t){for(An=t.return;An;)switch(An.tag){case 5:case 31:case 13:fi=!1;return;case 27:case 3:fi=!0;return;default:An=An.return}}function Ks(t){if(t!==An)return!1;if(!At)return _m(t),At=!0,!1;var n=t.tag,s;if((s=n!==3&&n!==27)&&((s=n===5)&&(s=t.type,s=!(s!=="form"&&s!=="button")||oh(t.type,t.memoizedProps)),s=!s),s&&$t&&Ea(t),_m(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(a(317));$t=Gg(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(a(317));$t=Gg(t)}else n===27?(n=$t,Ia(t.type)?(t=hh,hh=null,$t=t):$t=n):$t=An?di(t.stateNode.nextSibling):null;return!0}function fs(){$t=An=null,At=!1}function ku(){var t=ba;return t!==null&&(Xn===null?Xn=t:Xn.push.apply(Xn,t),ba=null),t}function co(t){ba===null?ba=[t]:ba.push(t)}var ju=B(null),hs=null,Ki=null;function Ta(t,n,s){xe(ju,n._currentValue),n._currentValue=s}function Qi(t){t._currentValue=ju.current,te(ju)}function Xu(t,n,s){for(;t!==null;){var o=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,o!==null&&(o.childLanes|=n)):o!==null&&(o.childLanes&n)!==n&&(o.childLanes|=n),t===s)break;t=t.return}}function Wu(t,n,s,o){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var d=u.dependencies;if(d!==null){var S=u.child;d=d.firstContext;e:for(;d!==null;){var C=d;d=u;for(var V=0;V<n.length;V++)if(C.context===n[V]){d.lanes|=s,C=d.alternate,C!==null&&(C.lanes|=s),Xu(d.return,s,t),o||(S=null);break e}d=C.next}}else if(u.tag===18){if(S=u.return,S===null)throw Error(a(341));S.lanes|=s,d=S.alternate,d!==null&&(d.lanes|=s),Xu(S,s,t),S=null}else S=u.child;if(S!==null)S.return=u;else for(S=u;S!==null;){if(S===t){S=null;break}if(u=S.sibling,u!==null){u.return=S.return,S=u;break}S=S.return}u=S}}function Qs(t,n,s,o){t=null;for(var u=n,d=!1;u!==null;){if(!d){if((u.flags&524288)!==0)d=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var S=u.alternate;if(S===null)throw Error(a(387));if(S=S.memoizedProps,S!==null){var C=u.type;Zn(u.pendingProps.value,S.value)||(t!==null?t.push(C):t=[C])}}else if(u===fe.current){if(S=u.alternate,S===null)throw Error(a(387));S.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(Bo):t=[Bo])}u=u.return}t!==null&&Wu(n,t,s,o),n.flags|=262144}function Tl(t){for(t=t.firstContext;t!==null;){if(!Zn(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function ds(t){hs=t,Ki=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function wn(t){return vm(hs,t)}function Al(t,n){return hs===null&&ds(t),vm(t,n)}function vm(t,n){var s=n._currentValue;if(n={context:n,memoizedValue:s,next:null},Ki===null){if(t===null)throw Error(a(308));Ki=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else Ki=Ki.next=n;return s}var Sy=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(s,o){t.push(o)}};this.abort=function(){n.aborted=!0,t.forEach(function(s){return s()})}},My=r.unstable_scheduleCallback,by=r.unstable_NormalPriority,un={$$typeof:U,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function qu(){return{controller:new Sy,data:new Map,refCount:0}}function uo(t){t.refCount--,t.refCount===0&&My(by,function(){t.controller.abort()})}var fo=null,Yu=0,Js=0,$s=null;function Ey(t,n){if(fo===null){var s=fo=[];Yu=0,Js=Jf(),$s={status:"pending",value:void 0,then:function(o){s.push(o)}}}return Yu++,n.then(xm,xm),n}function xm(){if(--Yu===0&&fo!==null){$s!==null&&($s.status="fulfilled");var t=fo;fo=null,Js=0,$s=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function Ty(t,n){var s=[],o={status:"pending",value:null,reason:null,then:function(u){s.push(u)}};return t.then(function(){o.status="fulfilled",o.value=n;for(var u=0;u<s.length;u++)(0,s[u])(n)},function(u){for(o.status="rejected",o.reason=u,u=0;u<s.length;u++)(0,s[u])(void 0)}),o}var ym=L.S;L.S=function(t,n){ig=w(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&Ey(t,n),ym!==null&&ym(t,n)};var ps=B(null);function Zu(){var t=ps.current;return t!==null?t:Kt.pooledCache}function wl(t,n){n===null?xe(ps,ps.current):xe(ps,n.pool)}function Sm(){var t=Zu();return t===null?null:{parent:un._currentValue,pool:t}}var er=Error(a(460)),Ku=Error(a(474)),Rl=Error(a(542)),Cl={then:function(){}};function Mm(t){return t=t.status,t==="fulfilled"||t==="rejected"}function bm(t,n,s){switch(s=t[s],s===void 0?t.push(n):s!==n&&(n.then(Wi,Wi),n=s),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Tm(t),t;default:if(typeof n.status=="string")n.then(Wi,Wi);else{if(t=Kt,t!==null&&100<t.shellSuspendCounter)throw Error(a(482));t=n,t.status="pending",t.then(function(o){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=o}},function(o){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=o}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Tm(t),t}throw gs=n,er}}function ms(t){try{var n=t._init;return n(t._payload)}catch(s){throw s!==null&&typeof s=="object"&&typeof s.then=="function"?(gs=s,er):s}}var gs=null;function Em(){if(gs===null)throw Error(a(459));var t=gs;return gs=null,t}function Tm(t){if(t===er||t===Rl)throw Error(a(483))}var tr=null,ho=0;function Dl(t){var n=ho;return ho+=1,tr===null&&(tr=[]),bm(tr,t,n)}function po(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function Nl(t,n){throw n.$$typeof===x?Error(a(525)):(t=Object.prototype.toString.call(n),Error(a(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function Am(t){function n(Q,j){if(t){var ie=Q.deletions;ie===null?(Q.deletions=[j],Q.flags|=16):ie.push(j)}}function s(Q,j){if(!t)return null;for(;j!==null;)n(Q,j),j=j.sibling;return null}function o(Q){for(var j=new Map;Q!==null;)Q.key!==null?j.set(Q.key,Q):j.set(Q.index,Q),Q=Q.sibling;return j}function u(Q,j){return Q=Yi(Q,j),Q.index=0,Q.sibling=null,Q}function d(Q,j,ie){return Q.index=ie,t?(ie=Q.alternate,ie!==null?(ie=ie.index,ie<j?(Q.flags|=67108866,j):ie):(Q.flags|=67108866,j)):(Q.flags|=1048576,j)}function S(Q){return t&&Q.alternate===null&&(Q.flags|=67108866),Q}function C(Q,j,ie,me){return j===null||j.tag!==6?(j=Iu(ie,Q.mode,me),j.return=Q,j):(j=u(j,ie),j.return=Q,j)}function V(Q,j,ie,me){var et=ie.type;return et===T?de(Q,j,ie.props.children,me,ie.key):j!==null&&(j.elementType===et||typeof et=="object"&&et!==null&&et.$$typeof===q&&ms(et)===j.type)?(j=u(j,ie.props),po(j,ie),j.return=Q,j):(j=bl(ie.type,ie.key,ie.props,null,Q.mode,me),po(j,ie),j.return=Q,j)}function ae(Q,j,ie,me){return j===null||j.tag!==4||j.stateNode.containerInfo!==ie.containerInfo||j.stateNode.implementation!==ie.implementation?(j=Fu(ie,Q.mode,me),j.return=Q,j):(j=u(j,ie.children||[]),j.return=Q,j)}function de(Q,j,ie,me,et){return j===null||j.tag!==7?(j=us(ie,Q.mode,me,et),j.return=Q,j):(j=u(j,ie),j.return=Q,j)}function ge(Q,j,ie){if(typeof j=="string"&&j!==""||typeof j=="number"||typeof j=="bigint")return j=Iu(""+j,Q.mode,ie),j.return=Q,j;if(typeof j=="object"&&j!==null){switch(j.$$typeof){case y:return ie=bl(j.type,j.key,j.props,null,Q.mode,ie),po(ie,j),ie.return=Q,ie;case E:return j=Fu(j,Q.mode,ie),j.return=Q,j;case q:return j=ms(j),ge(Q,j,ie)}if(oe(j)||X(j))return j=us(j,Q.mode,ie,null),j.return=Q,j;if(typeof j.then=="function")return ge(Q,Dl(j),ie);if(j.$$typeof===U)return ge(Q,Al(Q,j),ie);Nl(Q,j)}return null}function re(Q,j,ie,me){var et=j!==null?j.key:null;if(typeof ie=="string"&&ie!==""||typeof ie=="number"||typeof ie=="bigint")return et!==null?null:C(Q,j,""+ie,me);if(typeof ie=="object"&&ie!==null){switch(ie.$$typeof){case y:return ie.key===et?V(Q,j,ie,me):null;case E:return ie.key===et?ae(Q,j,ie,me):null;case q:return ie=ms(ie),re(Q,j,ie,me)}if(oe(ie)||X(ie))return et!==null?null:de(Q,j,ie,me,null);if(typeof ie.then=="function")return re(Q,j,Dl(ie),me);if(ie.$$typeof===U)return re(Q,j,Al(Q,ie),me);Nl(Q,ie)}return null}function ue(Q,j,ie,me,et){if(typeof me=="string"&&me!==""||typeof me=="number"||typeof me=="bigint")return Q=Q.get(ie)||null,C(j,Q,""+me,et);if(typeof me=="object"&&me!==null){switch(me.$$typeof){case y:return Q=Q.get(me.key===null?ie:me.key)||null,V(j,Q,me,et);case E:return Q=Q.get(me.key===null?ie:me.key)||null,ae(j,Q,me,et);case q:return me=ms(me),ue(Q,j,ie,me,et)}if(oe(me)||X(me))return Q=Q.get(ie)||null,de(j,Q,me,et,null);if(typeof me.then=="function")return ue(Q,j,ie,Dl(me),et);if(me.$$typeof===U)return ue(Q,j,ie,Al(j,me),et);Nl(j,me)}return null}function ke(Q,j,ie,me){for(var et=null,Nt=null,qe=j,ut=j=0,Et=null;qe!==null&&ut<ie.length;ut++){qe.index>ut?(Et=qe,qe=null):Et=qe.sibling;var Ut=re(Q,qe,ie[ut],me);if(Ut===null){qe===null&&(qe=Et);break}t&&qe&&Ut.alternate===null&&n(Q,qe),j=d(Ut,j,ut),Nt===null?et=Ut:Nt.sibling=Ut,Nt=Ut,qe=Et}if(ut===ie.length)return s(Q,qe),At&&Zi(Q,ut),et;if(qe===null){for(;ut<ie.length;ut++)qe=ge(Q,ie[ut],me),qe!==null&&(j=d(qe,j,ut),Nt===null?et=qe:Nt.sibling=qe,Nt=qe);return At&&Zi(Q,ut),et}for(qe=o(qe);ut<ie.length;ut++)Et=ue(qe,Q,ut,ie[ut],me),Et!==null&&(t&&Et.alternate!==null&&qe.delete(Et.key===null?ut:Et.key),j=d(Et,j,ut),Nt===null?et=Et:Nt.sibling=Et,Nt=Et);return t&&qe.forEach(function(ka){return n(Q,ka)}),At&&Zi(Q,ut),et}function at(Q,j,ie,me){if(ie==null)throw Error(a(151));for(var et=null,Nt=null,qe=j,ut=j=0,Et=null,Ut=ie.next();qe!==null&&!Ut.done;ut++,Ut=ie.next()){qe.index>ut?(Et=qe,qe=null):Et=qe.sibling;var ka=re(Q,qe,Ut.value,me);if(ka===null){qe===null&&(qe=Et);break}t&&qe&&ka.alternate===null&&n(Q,qe),j=d(ka,j,ut),Nt===null?et=ka:Nt.sibling=ka,Nt=ka,qe=Et}if(Ut.done)return s(Q,qe),At&&Zi(Q,ut),et;if(qe===null){for(;!Ut.done;ut++,Ut=ie.next())Ut=ge(Q,Ut.value,me),Ut!==null&&(j=d(Ut,j,ut),Nt===null?et=Ut:Nt.sibling=Ut,Nt=Ut);return At&&Zi(Q,ut),et}for(qe=o(qe);!Ut.done;ut++,Ut=ie.next())Ut=ue(qe,Q,ut,Ut.value,me),Ut!==null&&(t&&Ut.alternate!==null&&qe.delete(Ut.key===null?ut:Ut.key),j=d(Ut,j,ut),Nt===null?et=Ut:Nt.sibling=Ut,Nt=Ut);return t&&qe.forEach(function(zS){return n(Q,zS)}),At&&Zi(Q,ut),et}function Wt(Q,j,ie,me){if(typeof ie=="object"&&ie!==null&&ie.type===T&&ie.key===null&&(ie=ie.props.children),typeof ie=="object"&&ie!==null){switch(ie.$$typeof){case y:e:{for(var et=ie.key;j!==null;){if(j.key===et){if(et=ie.type,et===T){if(j.tag===7){s(Q,j.sibling),me=u(j,ie.props.children),me.return=Q,Q=me;break e}}else if(j.elementType===et||typeof et=="object"&&et!==null&&et.$$typeof===q&&ms(et)===j.type){s(Q,j.sibling),me=u(j,ie.props),po(me,ie),me.return=Q,Q=me;break e}s(Q,j);break}else n(Q,j);j=j.sibling}ie.type===T?(me=us(ie.props.children,Q.mode,me,ie.key),me.return=Q,Q=me):(me=bl(ie.type,ie.key,ie.props,null,Q.mode,me),po(me,ie),me.return=Q,Q=me)}return S(Q);case E:e:{for(et=ie.key;j!==null;){if(j.key===et)if(j.tag===4&&j.stateNode.containerInfo===ie.containerInfo&&j.stateNode.implementation===ie.implementation){s(Q,j.sibling),me=u(j,ie.children||[]),me.return=Q,Q=me;break e}else{s(Q,j);break}else n(Q,j);j=j.sibling}me=Fu(ie,Q.mode,me),me.return=Q,Q=me}return S(Q);case q:return ie=ms(ie),Wt(Q,j,ie,me)}if(oe(ie))return ke(Q,j,ie,me);if(X(ie)){if(et=X(ie),typeof et!="function")throw Error(a(150));return ie=et.call(ie),at(Q,j,ie,me)}if(typeof ie.then=="function")return Wt(Q,j,Dl(ie),me);if(ie.$$typeof===U)return Wt(Q,j,Al(Q,ie),me);Nl(Q,ie)}return typeof ie=="string"&&ie!==""||typeof ie=="number"||typeof ie=="bigint"?(ie=""+ie,j!==null&&j.tag===6?(s(Q,j.sibling),me=u(j,ie),me.return=Q,Q=me):(s(Q,j),me=Iu(ie,Q.mode,me),me.return=Q,Q=me),S(Q)):s(Q,j)}return function(Q,j,ie,me){try{ho=0;var et=Wt(Q,j,ie,me);return tr=null,et}catch(qe){if(qe===er||qe===Rl)throw qe;var Nt=Kn(29,qe,null,Q.mode);return Nt.lanes=me,Nt.return=Q,Nt}finally{}}}var _s=Am(!0),wm=Am(!1),Aa=!1;function Qu(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Ju(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function wa(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ra(t,n,s){var o=t.updateQueue;if(o===null)return null;if(o=o.shared,(Pt&2)!==0){var u=o.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),o.pending=n,n=Ml(t),um(t,null,s),n}return Sl(t,o,n,s),Ml(t)}function mo(t,n,s){if(n=n.updateQueue,n!==null&&(n=n.shared,(s&4194048)!==0)){var o=n.lanes;o&=t.pendingLanes,s|=o,n.lanes=s,Li(t,s)}}function $u(t,n){var s=t.updateQueue,o=t.alternate;if(o!==null&&(o=o.updateQueue,s===o)){var u=null,d=null;if(s=s.firstBaseUpdate,s!==null){do{var S={lane:s.lane,tag:s.tag,payload:s.payload,callback:null,next:null};d===null?u=d=S:d=d.next=S,s=s.next}while(s!==null);d===null?u=d=n:d=d.next=n}else u=d=n;s={baseState:o.baseState,firstBaseUpdate:u,lastBaseUpdate:d,shared:o.shared,callbacks:o.callbacks},t.updateQueue=s;return}t=s.lastBaseUpdate,t===null?s.firstBaseUpdate=n:t.next=n,s.lastBaseUpdate=n}var ef=!1;function go(){if(ef){var t=$s;if(t!==null)throw t}}function _o(t,n,s,o){ef=!1;var u=t.updateQueue;Aa=!1;var d=u.firstBaseUpdate,S=u.lastBaseUpdate,C=u.shared.pending;if(C!==null){u.shared.pending=null;var V=C,ae=V.next;V.next=null,S===null?d=ae:S.next=ae,S=V;var de=t.alternate;de!==null&&(de=de.updateQueue,C=de.lastBaseUpdate,C!==S&&(C===null?de.firstBaseUpdate=ae:C.next=ae,de.lastBaseUpdate=V))}if(d!==null){var ge=u.baseState;S=0,de=ae=V=null,C=d;do{var re=C.lane&-536870913,ue=re!==C.lane;if(ue?(bt&re)===re:(o&re)===re){re!==0&&re===Js&&(ef=!0),de!==null&&(de=de.next={lane:0,tag:C.tag,payload:C.payload,callback:null,next:null});e:{var ke=t,at=C;re=n;var Wt=s;switch(at.tag){case 1:if(ke=at.payload,typeof ke=="function"){ge=ke.call(Wt,ge,re);break e}ge=ke;break e;case 3:ke.flags=ke.flags&-65537|128;case 0:if(ke=at.payload,re=typeof ke=="function"?ke.call(Wt,ge,re):ke,re==null)break e;ge=_({},ge,re);break e;case 2:Aa=!0}}re=C.callback,re!==null&&(t.flags|=64,ue&&(t.flags|=8192),ue=u.callbacks,ue===null?u.callbacks=[re]:ue.push(re))}else ue={lane:re,tag:C.tag,payload:C.payload,callback:C.callback,next:null},de===null?(ae=de=ue,V=ge):de=de.next=ue,S|=re;if(C=C.next,C===null){if(C=u.shared.pending,C===null)break;ue=C,C=ue.next,ue.next=null,u.lastBaseUpdate=ue,u.shared.pending=null}}while(!0);de===null&&(V=ge),u.baseState=V,u.firstBaseUpdate=ae,u.lastBaseUpdate=de,d===null&&(u.shared.lanes=0),La|=S,t.lanes=S,t.memoizedState=ge}}function Rm(t,n){if(typeof t!="function")throw Error(a(191,t));t.call(n)}function Cm(t,n){var s=t.callbacks;if(s!==null)for(t.callbacks=null,t=0;t<s.length;t++)Rm(s[t],n)}var nr=B(null),Ul=B(0);function Dm(t,n){t=ra,xe(Ul,t),xe(nr,n),ra=t|n.baseLanes}function tf(){xe(Ul,ra),xe(nr,nr.current)}function nf(){ra=Ul.current,te(nr),te(Ul)}var Qn=B(null),hi=null;function Ca(t){var n=t.alternate;xe(on,on.current&1),xe(Qn,t),hi===null&&(n===null||nr.current!==null||n.memoizedState!==null)&&(hi=t)}function af(t){xe(on,on.current),xe(Qn,t),hi===null&&(hi=t)}function Nm(t){t.tag===22?(xe(on,on.current),xe(Qn,t),hi===null&&(hi=t)):Da()}function Da(){xe(on,on.current),xe(Qn,Qn.current)}function Jn(t){te(Qn),hi===t&&(hi=null),te(on)}var on=B(0);function Ll(t){for(var n=t;n!==null;){if(n.tag===13){var s=n.memoizedState;if(s!==null&&(s=s.dehydrated,s===null||uh(s)||fh(s)))return n}else if(n.tag===19&&(n.memoizedProps.revealOrder==="forwards"||n.memoizedProps.revealOrder==="backwards"||n.memoizedProps.revealOrder==="unstable_legacy-backwards"||n.memoizedProps.revealOrder==="together")){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Ji=0,ct=null,jt=null,fn=null,Ol=!1,ir=!1,vs=!1,Pl=0,vo=0,ar=null,Ay=0;function an(){throw Error(a(321))}function sf(t,n){if(n===null)return!1;for(var s=0;s<n.length&&s<t.length;s++)if(!Zn(t[s],n[s]))return!1;return!0}function rf(t,n,s,o,u,d){return Ji=d,ct=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,L.H=t===null||t.memoizedState===null?p0:Sf,vs=!1,d=s(o,u),vs=!1,ir&&(d=Lm(n,s,o,u)),Um(t),d}function Um(t){L.H=So;var n=jt!==null&&jt.next!==null;if(Ji=0,fn=jt=ct=null,Ol=!1,vo=0,ar=null,n)throw Error(a(300));t===null||hn||(t=t.dependencies,t!==null&&Tl(t)&&(hn=!0))}function Lm(t,n,s,o){ct=t;var u=0;do{if(ir&&(ar=null),vo=0,ir=!1,25<=u)throw Error(a(301));if(u+=1,fn=jt=null,t.updateQueue!=null){var d=t.updateQueue;d.lastEffect=null,d.events=null,d.stores=null,d.memoCache!=null&&(d.memoCache.index=0)}L.H=m0,d=n(s,o)}while(ir);return d}function wy(){var t=L.H,n=t.useState()[0];return n=typeof n.then=="function"?xo(n):n,t=t.useState()[0],(jt!==null?jt.memoizedState:null)!==t&&(ct.flags|=1024),n}function of(){var t=Pl!==0;return Pl=0,t}function lf(t,n,s){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~s}function cf(t){if(Ol){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}Ol=!1}Ji=0,fn=jt=ct=null,ir=!1,vo=Pl=0,ar=null}function Bn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return fn===null?ct.memoizedState=fn=t:fn=fn.next=t,fn}function ln(){if(jt===null){var t=ct.alternate;t=t!==null?t.memoizedState:null}else t=jt.next;var n=fn===null?ct.memoizedState:fn.next;if(n!==null)fn=n,jt=t;else{if(t===null)throw ct.alternate===null?Error(a(467)):Error(a(310));jt=t,t={memoizedState:jt.memoizedState,baseState:jt.baseState,baseQueue:jt.baseQueue,queue:jt.queue,next:null},fn===null?ct.memoizedState=fn=t:fn=fn.next=t}return fn}function zl(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function xo(t){var n=vo;return vo+=1,ar===null&&(ar=[]),t=bm(ar,t,n),n=ct,(fn===null?n.memoizedState:fn.next)===null&&(n=n.alternate,L.H=n===null||n.memoizedState===null?p0:Sf),t}function Bl(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return xo(t);if(t.$$typeof===U)return wn(t)}throw Error(a(438,String(t)))}function uf(t){var n=null,s=ct.updateQueue;if(s!==null&&(n=s.memoCache),n==null){var o=ct.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(n={data:o.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),s===null&&(s=zl(),ct.updateQueue=s),s.memoCache=n,s=n.data[n.index],s===void 0)for(s=n.data[n.index]=Array(t),o=0;o<t;o++)s[o]=A;return n.index++,s}function $i(t,n){return typeof n=="function"?n(t):n}function Il(t){var n=ln();return ff(n,jt,t)}function ff(t,n,s){var o=t.queue;if(o===null)throw Error(a(311));o.lastRenderedReducer=s;var u=t.baseQueue,d=o.pending;if(d!==null){if(u!==null){var S=u.next;u.next=d.next,d.next=S}n.baseQueue=u=d,o.pending=null}if(d=t.baseState,u===null)t.memoizedState=d;else{n=u.next;var C=S=null,V=null,ae=n,de=!1;do{var ge=ae.lane&-536870913;if(ge!==ae.lane?(bt&ge)===ge:(Ji&ge)===ge){var re=ae.revertLane;if(re===0)V!==null&&(V=V.next={lane:0,revertLane:0,gesture:null,action:ae.action,hasEagerState:ae.hasEagerState,eagerState:ae.eagerState,next:null}),ge===Js&&(de=!0);else if((Ji&re)===re){ae=ae.next,re===Js&&(de=!0);continue}else ge={lane:0,revertLane:ae.revertLane,gesture:null,action:ae.action,hasEagerState:ae.hasEagerState,eagerState:ae.eagerState,next:null},V===null?(C=V=ge,S=d):V=V.next=ge,ct.lanes|=re,La|=re;ge=ae.action,vs&&s(d,ge),d=ae.hasEagerState?ae.eagerState:s(d,ge)}else re={lane:ge,revertLane:ae.revertLane,gesture:ae.gesture,action:ae.action,hasEagerState:ae.hasEagerState,eagerState:ae.eagerState,next:null},V===null?(C=V=re,S=d):V=V.next=re,ct.lanes|=ge,La|=ge;ae=ae.next}while(ae!==null&&ae!==n);if(V===null?S=d:V.next=C,!Zn(d,t.memoizedState)&&(hn=!0,de&&(s=$s,s!==null)))throw s;t.memoizedState=d,t.baseState=S,t.baseQueue=V,o.lastRenderedState=d}return u===null&&(o.lanes=0),[t.memoizedState,o.dispatch]}function hf(t){var n=ln(),s=n.queue;if(s===null)throw Error(a(311));s.lastRenderedReducer=t;var o=s.dispatch,u=s.pending,d=n.memoizedState;if(u!==null){s.pending=null;var S=u=u.next;do d=t(d,S.action),S=S.next;while(S!==u);Zn(d,n.memoizedState)||(hn=!0),n.memoizedState=d,n.baseQueue===null&&(n.baseState=d),s.lastRenderedState=d}return[d,o]}function Om(t,n,s){var o=ct,u=ln(),d=At;if(d){if(s===void 0)throw Error(a(407));s=s()}else s=n();var S=!Zn((jt||u).memoizedState,s);if(S&&(u.memoizedState=s,hn=!0),u=u.queue,mf(Bm.bind(null,o,u,t),[t]),u.getSnapshot!==n||S||fn!==null&&fn.memoizedState.tag&1){if(o.flags|=2048,sr(9,{destroy:void 0},zm.bind(null,o,u,s,n),null),Kt===null)throw Error(a(349));d||(Ji&127)!==0||Pm(o,n,s)}return s}function Pm(t,n,s){t.flags|=16384,t={getSnapshot:n,value:s},n=ct.updateQueue,n===null?(n=zl(),ct.updateQueue=n,n.stores=[t]):(s=n.stores,s===null?n.stores=[t]:s.push(t))}function zm(t,n,s,o){n.value=s,n.getSnapshot=o,Im(n)&&Fm(t)}function Bm(t,n,s){return s(function(){Im(n)&&Fm(t)})}function Im(t){var n=t.getSnapshot;t=t.value;try{var s=n();return!Zn(t,s)}catch{return!0}}function Fm(t){var n=cs(t,2);n!==null&&Wn(n,t,2)}function df(t){var n=Bn();if(typeof t=="function"){var s=t;if(t=s(),vs){Qe(!0);try{s()}finally{Qe(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:$i,lastRenderedState:t},n}function Hm(t,n,s,o){return t.baseState=s,ff(t,jt,typeof o=="function"?o:$i)}function Ry(t,n,s,o,u){if(Vl(t))throw Error(a(485));if(t=n.action,t!==null){var d={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(S){d.listeners.push(S)}};L.T!==null?s(!0):d.isTransition=!1,o(d),s=n.pending,s===null?(d.next=n.pending=d,Vm(n,d)):(d.next=s.next,n.pending=s.next=d)}}function Vm(t,n){var s=n.action,o=n.payload,u=t.state;if(n.isTransition){var d=L.T,S={};L.T=S;try{var C=s(u,o),V=L.S;V!==null&&V(S,C),Gm(t,n,C)}catch(ae){pf(t,n,ae)}finally{d!==null&&S.types!==null&&(d.types=S.types),L.T=d}}else try{d=s(u,o),Gm(t,n,d)}catch(ae){pf(t,n,ae)}}function Gm(t,n,s){s!==null&&typeof s=="object"&&typeof s.then=="function"?s.then(function(o){km(t,n,o)},function(o){return pf(t,n,o)}):km(t,n,s)}function km(t,n,s){n.status="fulfilled",n.value=s,jm(n),t.state=s,n=t.pending,n!==null&&(s=n.next,s===n?t.pending=null:(s=s.next,n.next=s,Vm(t,s)))}function pf(t,n,s){var o=t.pending;if(t.pending=null,o!==null){o=o.next;do n.status="rejected",n.reason=s,jm(n),n=n.next;while(n!==o)}t.action=null}function jm(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function Xm(t,n){return n}function Wm(t,n){if(At){var s=Kt.formState;if(s!==null){e:{var o=ct;if(At){if($t){t:{for(var u=$t,d=fi;u.nodeType!==8;){if(!d){u=null;break t}if(u=di(u.nextSibling),u===null){u=null;break t}}d=u.data,u=d==="F!"||d==="F"?u:null}if(u){$t=di(u.nextSibling),o=u.data==="F!";break e}}Ea(o)}o=!1}o&&(n=s[0])}}return s=Bn(),s.memoizedState=s.baseState=n,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Xm,lastRenderedState:n},s.queue=o,s=f0.bind(null,ct,o),o.dispatch=s,o=df(!1),d=yf.bind(null,ct,!1,o.queue),o=Bn(),u={state:n,dispatch:null,action:t,pending:null},o.queue=u,s=Ry.bind(null,ct,u,d,s),u.dispatch=s,o.memoizedState=t,[n,s,!1]}function qm(t){var n=ln();return Ym(n,jt,t)}function Ym(t,n,s){if(n=ff(t,n,Xm)[0],t=Il($i)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var o=xo(n)}catch(S){throw S===er?Rl:S}else o=n;n=ln();var u=n.queue,d=u.dispatch;return s!==n.memoizedState&&(ct.flags|=2048,sr(9,{destroy:void 0},Cy.bind(null,u,s),null)),[o,d,t]}function Cy(t,n){t.action=n}function Zm(t){var n=ln(),s=jt;if(s!==null)return Ym(n,s,t);ln(),n=n.memoizedState,s=ln();var o=s.queue.dispatch;return s.memoizedState=t,[n,o,!1]}function sr(t,n,s,o){return t={tag:t,create:s,deps:o,inst:n,next:null},n=ct.updateQueue,n===null&&(n=zl(),ct.updateQueue=n),s=n.lastEffect,s===null?n.lastEffect=t.next=t:(o=s.next,s.next=t,t.next=o,n.lastEffect=t),t}function Km(){return ln().memoizedState}function Fl(t,n,s,o){var u=Bn();ct.flags|=t,u.memoizedState=sr(1|n,{destroy:void 0},s,o===void 0?null:o)}function Hl(t,n,s,o){var u=ln();o=o===void 0?null:o;var d=u.memoizedState.inst;jt!==null&&o!==null&&sf(o,jt.memoizedState.deps)?u.memoizedState=sr(n,d,s,o):(ct.flags|=t,u.memoizedState=sr(1|n,d,s,o))}function Qm(t,n){Fl(8390656,8,t,n)}function mf(t,n){Hl(2048,8,t,n)}function Dy(t){ct.flags|=4;var n=ct.updateQueue;if(n===null)n=zl(),ct.updateQueue=n,n.events=[t];else{var s=n.events;s===null?n.events=[t]:s.push(t)}}function Jm(t){var n=ln().memoizedState;return Dy({ref:n,nextImpl:t}),function(){if((Pt&2)!==0)throw Error(a(440));return n.impl.apply(void 0,arguments)}}function $m(t,n){return Hl(4,2,t,n)}function e0(t,n){return Hl(4,4,t,n)}function t0(t,n){if(typeof n=="function"){t=t();var s=n(t);return function(){typeof s=="function"?s():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function n0(t,n,s){s=s!=null?s.concat([t]):null,Hl(4,4,t0.bind(null,n,t),s)}function gf(){}function i0(t,n){var s=ln();n=n===void 0?null:n;var o=s.memoizedState;return n!==null&&sf(n,o[1])?o[0]:(s.memoizedState=[t,n],t)}function a0(t,n){var s=ln();n=n===void 0?null:n;var o=s.memoizedState;if(n!==null&&sf(n,o[1]))return o[0];if(o=t(),vs){Qe(!0);try{t()}finally{Qe(!1)}}return s.memoizedState=[o,n],o}function _f(t,n,s){return s===void 0||(Ji&1073741824)!==0&&(bt&261930)===0?t.memoizedState=n:(t.memoizedState=s,t=sg(),ct.lanes|=t,La|=t,s)}function s0(t,n,s,o){return Zn(s,n)?s:nr.current!==null?(t=_f(t,s,o),Zn(t,n)||(hn=!0),t):(Ji&42)===0||(Ji&1073741824)!==0&&(bt&261930)===0?(hn=!0,t.memoizedState=s):(t=sg(),ct.lanes|=t,La|=t,n)}function r0(t,n,s,o,u){var d=k.p;k.p=d!==0&&8>d?d:8;var S=L.T,C={};L.T=C,yf(t,!1,n,s);try{var V=u(),ae=L.S;if(ae!==null&&ae(C,V),V!==null&&typeof V=="object"&&typeof V.then=="function"){var de=Ty(V,o);yo(t,n,de,ti(t))}else yo(t,n,o,ti(t))}catch(ge){yo(t,n,{then:function(){},status:"rejected",reason:ge},ti())}finally{k.p=d,S!==null&&C.types!==null&&(S.types=C.types),L.T=S}}function Ny(){}function vf(t,n,s,o){if(t.tag!==5)throw Error(a(476));var u=o0(t).queue;r0(t,u,n,Y,s===null?Ny:function(){return l0(t),s(o)})}function o0(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:Y,baseState:Y,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:$i,lastRenderedState:Y},next:null};var s={};return n.next={memoizedState:s,baseState:s,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:$i,lastRenderedState:s},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function l0(t){var n=o0(t);n.next===null&&(n=t.alternate.memoizedState),yo(t,n.next.queue,{},ti())}function xf(){return wn(Bo)}function c0(){return ln().memoizedState}function u0(){return ln().memoizedState}function Uy(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var s=ti();t=wa(s);var o=Ra(n,t,s);o!==null&&(Wn(o,n,s),mo(o,n,s)),n={cache:qu()},t.payload=n;return}n=n.return}}function Ly(t,n,s){var o=ti();s={lane:o,revertLane:0,gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},Vl(t)?h0(n,s):(s=zu(t,n,s,o),s!==null&&(Wn(s,t,o),d0(s,n,o)))}function f0(t,n,s){var o=ti();yo(t,n,s,o)}function yo(t,n,s,o){var u={lane:o,revertLane:0,gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null};if(Vl(t))h0(n,u);else{var d=t.alternate;if(t.lanes===0&&(d===null||d.lanes===0)&&(d=n.lastRenderedReducer,d!==null))try{var S=n.lastRenderedState,C=d(S,s);if(u.hasEagerState=!0,u.eagerState=C,Zn(C,S))return Sl(t,n,u,0),Kt===null&&yl(),!1}catch{}finally{}if(s=zu(t,n,u,o),s!==null)return Wn(s,t,o),d0(s,n,o),!0}return!1}function yf(t,n,s,o){if(o={lane:2,revertLane:Jf(),gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},Vl(t)){if(n)throw Error(a(479))}else n=zu(t,s,o,2),n!==null&&Wn(n,t,2)}function Vl(t){var n=t.alternate;return t===ct||n!==null&&n===ct}function h0(t,n){ir=Ol=!0;var s=t.pending;s===null?n.next=n:(n.next=s.next,s.next=n),t.pending=n}function d0(t,n,s){if((s&4194048)!==0){var o=n.lanes;o&=t.pendingLanes,s|=o,n.lanes=s,Li(t,s)}}var So={readContext:wn,use:Bl,useCallback:an,useContext:an,useEffect:an,useImperativeHandle:an,useLayoutEffect:an,useInsertionEffect:an,useMemo:an,useReducer:an,useRef:an,useState:an,useDebugValue:an,useDeferredValue:an,useTransition:an,useSyncExternalStore:an,useId:an,useHostTransitionStatus:an,useFormState:an,useActionState:an,useOptimistic:an,useMemoCache:an,useCacheRefresh:an};So.useEffectEvent=an;var p0={readContext:wn,use:Bl,useCallback:function(t,n){return Bn().memoizedState=[t,n===void 0?null:n],t},useContext:wn,useEffect:Qm,useImperativeHandle:function(t,n,s){s=s!=null?s.concat([t]):null,Fl(4194308,4,t0.bind(null,n,t),s)},useLayoutEffect:function(t,n){return Fl(4194308,4,t,n)},useInsertionEffect:function(t,n){Fl(4,2,t,n)},useMemo:function(t,n){var s=Bn();n=n===void 0?null:n;var o=t();if(vs){Qe(!0);try{t()}finally{Qe(!1)}}return s.memoizedState=[o,n],o},useReducer:function(t,n,s){var o=Bn();if(s!==void 0){var u=s(n);if(vs){Qe(!0);try{s(n)}finally{Qe(!1)}}}else u=n;return o.memoizedState=o.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},o.queue=t,t=t.dispatch=Ly.bind(null,ct,t),[o.memoizedState,t]},useRef:function(t){var n=Bn();return t={current:t},n.memoizedState=t},useState:function(t){t=df(t);var n=t.queue,s=f0.bind(null,ct,n);return n.dispatch=s,[t.memoizedState,s]},useDebugValue:gf,useDeferredValue:function(t,n){var s=Bn();return _f(s,t,n)},useTransition:function(){var t=df(!1);return t=r0.bind(null,ct,t.queue,!0,!1),Bn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,s){var o=ct,u=Bn();if(At){if(s===void 0)throw Error(a(407));s=s()}else{if(s=n(),Kt===null)throw Error(a(349));(bt&127)!==0||Pm(o,n,s)}u.memoizedState=s;var d={value:s,getSnapshot:n};return u.queue=d,Qm(Bm.bind(null,o,d,t),[t]),o.flags|=2048,sr(9,{destroy:void 0},zm.bind(null,o,d,s,n),null),s},useId:function(){var t=Bn(),n=Kt.identifierPrefix;if(At){var s=zi,o=Pi;s=(o&~(1<<32-Ie(o)-1)).toString(32)+s,n="_"+n+"R_"+s,s=Pl++,0<s&&(n+="H"+s.toString(32)),n+="_"}else s=Ay++,n="_"+n+"r_"+s.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:xf,useFormState:Wm,useActionState:Wm,useOptimistic:function(t){var n=Bn();n.memoizedState=n.baseState=t;var s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=s,n=yf.bind(null,ct,!0,s),s.dispatch=n,[t,n]},useMemoCache:uf,useCacheRefresh:function(){return Bn().memoizedState=Uy.bind(null,ct)},useEffectEvent:function(t){var n=Bn(),s={impl:t};return n.memoizedState=s,function(){if((Pt&2)!==0)throw Error(a(440));return s.impl.apply(void 0,arguments)}}},Sf={readContext:wn,use:Bl,useCallback:i0,useContext:wn,useEffect:mf,useImperativeHandle:n0,useInsertionEffect:$m,useLayoutEffect:e0,useMemo:a0,useReducer:Il,useRef:Km,useState:function(){return Il($i)},useDebugValue:gf,useDeferredValue:function(t,n){var s=ln();return s0(s,jt.memoizedState,t,n)},useTransition:function(){var t=Il($i)[0],n=ln().memoizedState;return[typeof t=="boolean"?t:xo(t),n]},useSyncExternalStore:Om,useId:c0,useHostTransitionStatus:xf,useFormState:qm,useActionState:qm,useOptimistic:function(t,n){var s=ln();return Hm(s,jt,t,n)},useMemoCache:uf,useCacheRefresh:u0};Sf.useEffectEvent=Jm;var m0={readContext:wn,use:Bl,useCallback:i0,useContext:wn,useEffect:mf,useImperativeHandle:n0,useInsertionEffect:$m,useLayoutEffect:e0,useMemo:a0,useReducer:hf,useRef:Km,useState:function(){return hf($i)},useDebugValue:gf,useDeferredValue:function(t,n){var s=ln();return jt===null?_f(s,t,n):s0(s,jt.memoizedState,t,n)},useTransition:function(){var t=hf($i)[0],n=ln().memoizedState;return[typeof t=="boolean"?t:xo(t),n]},useSyncExternalStore:Om,useId:c0,useHostTransitionStatus:xf,useFormState:Zm,useActionState:Zm,useOptimistic:function(t,n){var s=ln();return jt!==null?Hm(s,jt,t,n):(s.baseState=t,[t,s.queue.dispatch])},useMemoCache:uf,useCacheRefresh:u0};m0.useEffectEvent=Jm;function Mf(t,n,s,o){n=t.memoizedState,s=s(o,n),s=s==null?n:_({},n,s),t.memoizedState=s,t.lanes===0&&(t.updateQueue.baseState=s)}var bf={enqueueSetState:function(t,n,s){t=t._reactInternals;var o=ti(),u=wa(o);u.payload=n,s!=null&&(u.callback=s),n=Ra(t,u,o),n!==null&&(Wn(n,t,o),mo(n,t,o))},enqueueReplaceState:function(t,n,s){t=t._reactInternals;var o=ti(),u=wa(o);u.tag=1,u.payload=n,s!=null&&(u.callback=s),n=Ra(t,u,o),n!==null&&(Wn(n,t,o),mo(n,t,o))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var s=ti(),o=wa(s);o.tag=2,n!=null&&(o.callback=n),n=Ra(t,o,s),n!==null&&(Wn(n,t,s),mo(n,t,s))}};function g0(t,n,s,o,u,d,S){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(o,d,S):n.prototype&&n.prototype.isPureReactComponent?!ro(s,o)||!ro(u,d):!0}function _0(t,n,s,o){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(s,o),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(s,o),n.state!==t&&bf.enqueueReplaceState(n,n.state,null)}function xs(t,n){var s=n;if("ref"in n){s={};for(var o in n)o!=="ref"&&(s[o]=n[o])}if(t=t.defaultProps){s===n&&(s=_({},s));for(var u in t)s[u]===void 0&&(s[u]=t[u])}return s}function v0(t){xl(t)}function x0(t){console.error(t)}function y0(t){xl(t)}function Gl(t,n){try{var s=t.onUncaughtError;s(n.value,{componentStack:n.stack})}catch(o){setTimeout(function(){throw o})}}function S0(t,n,s){try{var o=t.onCaughtError;o(s.value,{componentStack:s.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function Ef(t,n,s){return s=wa(s),s.tag=3,s.payload={element:null},s.callback=function(){Gl(t,n)},s}function M0(t){return t=wa(t),t.tag=3,t}function b0(t,n,s,o){var u=s.type.getDerivedStateFromError;if(typeof u=="function"){var d=o.value;t.payload=function(){return u(d)},t.callback=function(){S0(n,s,o)}}var S=s.stateNode;S!==null&&typeof S.componentDidCatch=="function"&&(t.callback=function(){S0(n,s,o),typeof u!="function"&&(Oa===null?Oa=new Set([this]):Oa.add(this));var C=o.stack;this.componentDidCatch(o.value,{componentStack:C!==null?C:""})})}function Oy(t,n,s,o,u){if(s.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(n=s.alternate,n!==null&&Qs(n,s,u,!0),s=Qn.current,s!==null){switch(s.tag){case 31:case 13:return hi===null?ec():s.alternate===null&&sn===0&&(sn=3),s.flags&=-257,s.flags|=65536,s.lanes=u,o===Cl?s.flags|=16384:(n=s.updateQueue,n===null?s.updateQueue=new Set([o]):n.add(o),Zf(t,o,u)),!1;case 22:return s.flags|=65536,o===Cl?s.flags|=16384:(n=s.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([o])},s.updateQueue=n):(s=n.retryQueue,s===null?n.retryQueue=new Set([o]):s.add(o)),Zf(t,o,u)),!1}throw Error(a(435,s.tag))}return Zf(t,o,u),ec(),!1}if(At)return n=Qn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,o!==Gu&&(t=Error(a(422),{cause:o}),co(li(t,s)))):(o!==Gu&&(n=Error(a(423),{cause:o}),co(li(n,s))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,o=li(o,s),u=Ef(t.stateNode,o,u),$u(t,u),sn!==4&&(sn=2)),!1;var d=Error(a(520),{cause:o});if(d=li(d,s),Co===null?Co=[d]:Co.push(d),sn!==4&&(sn=2),n===null)return!0;o=li(o,s),s=n;do{switch(s.tag){case 3:return s.flags|=65536,t=u&-u,s.lanes|=t,t=Ef(s.stateNode,o,t),$u(s,t),!1;case 1:if(n=s.type,d=s.stateNode,(s.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||d!==null&&typeof d.componentDidCatch=="function"&&(Oa===null||!Oa.has(d))))return s.flags|=65536,u&=-u,s.lanes|=u,u=M0(u),b0(u,t,s,o),$u(s,u),!1}s=s.return}while(s!==null);return!1}var Tf=Error(a(461)),hn=!1;function Rn(t,n,s,o){n.child=t===null?wm(n,null,s,o):_s(n,t.child,s,o)}function E0(t,n,s,o,u){s=s.render;var d=n.ref;if("ref"in o){var S={};for(var C in o)C!=="ref"&&(S[C]=o[C])}else S=o;return ds(n),o=rf(t,n,s,S,d,u),C=of(),t!==null&&!hn?(lf(t,n,u),ea(t,n,u)):(At&&C&&Hu(n),n.flags|=1,Rn(t,n,o,u),n.child)}function T0(t,n,s,o,u){if(t===null){var d=s.type;return typeof d=="function"&&!Bu(d)&&d.defaultProps===void 0&&s.compare===null?(n.tag=15,n.type=d,A0(t,n,d,o,u)):(t=bl(s.type,null,o,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(d=t.child,!Lf(t,u)){var S=d.memoizedProps;if(s=s.compare,s=s!==null?s:ro,s(S,o)&&t.ref===n.ref)return ea(t,n,u)}return n.flags|=1,t=Yi(d,o),t.ref=n.ref,t.return=n,n.child=t}function A0(t,n,s,o,u){if(t!==null){var d=t.memoizedProps;if(ro(d,o)&&t.ref===n.ref)if(hn=!1,n.pendingProps=o=d,Lf(t,u))(t.flags&131072)!==0&&(hn=!0);else return n.lanes=t.lanes,ea(t,n,u)}return Af(t,n,s,o,u)}function w0(t,n,s,o){var u=o.children,d=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),o.mode==="hidden"){if((n.flags&128)!==0){if(d=d!==null?d.baseLanes|s:s,t!==null){for(o=n.child=t.child,u=0;o!==null;)u=u|o.lanes|o.childLanes,o=o.sibling;o=u&~d}else o=0,n.child=null;return R0(t,n,d,s,o)}if((s&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&wl(n,d!==null?d.cachePool:null),d!==null?Dm(n,d):tf(),Nm(n);else return o=n.lanes=536870912,R0(t,n,d!==null?d.baseLanes|s:s,s,o)}else d!==null?(wl(n,d.cachePool),Dm(n,d),Da(),n.memoizedState=null):(t!==null&&wl(n,null),tf(),Da());return Rn(t,n,u,s),n.child}function Mo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function R0(t,n,s,o,u){var d=Zu();return d=d===null?null:{parent:un._currentValue,pool:d},n.memoizedState={baseLanes:s,cachePool:d},t!==null&&wl(n,null),tf(),Nm(n),t!==null&&Qs(t,n,o,!0),n.childLanes=u,null}function kl(t,n){return n=Xl({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function C0(t,n,s){return _s(n,t.child,null,s),t=kl(n,n.pendingProps),t.flags|=2,Jn(n),n.memoizedState=null,t}function Py(t,n,s){var o=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(At){if(o.mode==="hidden")return t=kl(n,o),n.lanes=536870912,Mo(null,t);if(af(n),(t=$t)?(t=Vg(t,fi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ma!==null?{id:Pi,overflow:zi}:null,retryLane:536870912,hydrationErrors:null},s=hm(t),s.return=n,n.child=s,An=n,$t=null)):t=null,t===null)throw Ea(n);return n.lanes=536870912,null}return kl(n,o)}var d=t.memoizedState;if(d!==null){var S=d.dehydrated;if(af(n),u)if(n.flags&256)n.flags&=-257,n=C0(t,n,s);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(a(558));else if(hn||Qs(t,n,s,!1),u=(s&t.childLanes)!==0,hn||u){if(o=Kt,o!==null&&(S=zs(o,s),S!==0&&S!==d.retryLane))throw d.retryLane=S,cs(t,S),Wn(o,t,S),Tf;ec(),n=C0(t,n,s)}else t=d.treeContext,$t=di(S.nextSibling),An=n,At=!0,ba=null,fi=!1,t!==null&&mm(n,t),n=kl(n,o),n.flags|=4096;return n}return t=Yi(t.child,{mode:o.mode,children:o.children}),t.ref=n.ref,n.child=t,t.return=n,t}function jl(t,n){var s=n.ref;if(s===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof s!="function"&&typeof s!="object")throw Error(a(284));(t===null||t.ref!==s)&&(n.flags|=4194816)}}function Af(t,n,s,o,u){return ds(n),s=rf(t,n,s,o,void 0,u),o=of(),t!==null&&!hn?(lf(t,n,u),ea(t,n,u)):(At&&o&&Hu(n),n.flags|=1,Rn(t,n,s,u),n.child)}function D0(t,n,s,o,u,d){return ds(n),n.updateQueue=null,s=Lm(n,o,s,u),Um(t),o=of(),t!==null&&!hn?(lf(t,n,d),ea(t,n,d)):(At&&o&&Hu(n),n.flags|=1,Rn(t,n,s,d),n.child)}function N0(t,n,s,o,u){if(ds(n),n.stateNode===null){var d=qs,S=s.contextType;typeof S=="object"&&S!==null&&(d=wn(S)),d=new s(o,d),n.memoizedState=d.state!==null&&d.state!==void 0?d.state:null,d.updater=bf,n.stateNode=d,d._reactInternals=n,d=n.stateNode,d.props=o,d.state=n.memoizedState,d.refs={},Qu(n),S=s.contextType,d.context=typeof S=="object"&&S!==null?wn(S):qs,d.state=n.memoizedState,S=s.getDerivedStateFromProps,typeof S=="function"&&(Mf(n,s,S,o),d.state=n.memoizedState),typeof s.getDerivedStateFromProps=="function"||typeof d.getSnapshotBeforeUpdate=="function"||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(S=d.state,typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount(),S!==d.state&&bf.enqueueReplaceState(d,d.state,null),_o(n,o,d,u),go(),d.state=n.memoizedState),typeof d.componentDidMount=="function"&&(n.flags|=4194308),o=!0}else if(t===null){d=n.stateNode;var C=n.memoizedProps,V=xs(s,C);d.props=V;var ae=d.context,de=s.contextType;S=qs,typeof de=="object"&&de!==null&&(S=wn(de));var ge=s.getDerivedStateFromProps;de=typeof ge=="function"||typeof d.getSnapshotBeforeUpdate=="function",C=n.pendingProps!==C,de||typeof d.UNSAFE_componentWillReceiveProps!="function"&&typeof d.componentWillReceiveProps!="function"||(C||ae!==S)&&_0(n,d,o,S),Aa=!1;var re=n.memoizedState;d.state=re,_o(n,o,d,u),go(),ae=n.memoizedState,C||re!==ae||Aa?(typeof ge=="function"&&(Mf(n,s,ge,o),ae=n.memoizedState),(V=Aa||g0(n,s,V,o,re,ae,S))?(de||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount()),typeof d.componentDidMount=="function"&&(n.flags|=4194308)):(typeof d.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=o,n.memoizedState=ae),d.props=o,d.state=ae,d.context=S,o=V):(typeof d.componentDidMount=="function"&&(n.flags|=4194308),o=!1)}else{d=n.stateNode,Ju(t,n),S=n.memoizedProps,de=xs(s,S),d.props=de,ge=n.pendingProps,re=d.context,ae=s.contextType,V=qs,typeof ae=="object"&&ae!==null&&(V=wn(ae)),C=s.getDerivedStateFromProps,(ae=typeof C=="function"||typeof d.getSnapshotBeforeUpdate=="function")||typeof d.UNSAFE_componentWillReceiveProps!="function"&&typeof d.componentWillReceiveProps!="function"||(S!==ge||re!==V)&&_0(n,d,o,V),Aa=!1,re=n.memoizedState,d.state=re,_o(n,o,d,u),go();var ue=n.memoizedState;S!==ge||re!==ue||Aa||t!==null&&t.dependencies!==null&&Tl(t.dependencies)?(typeof C=="function"&&(Mf(n,s,C,o),ue=n.memoizedState),(de=Aa||g0(n,s,de,o,re,ue,V)||t!==null&&t.dependencies!==null&&Tl(t.dependencies))?(ae||typeof d.UNSAFE_componentWillUpdate!="function"&&typeof d.componentWillUpdate!="function"||(typeof d.componentWillUpdate=="function"&&d.componentWillUpdate(o,ue,V),typeof d.UNSAFE_componentWillUpdate=="function"&&d.UNSAFE_componentWillUpdate(o,ue,V)),typeof d.componentDidUpdate=="function"&&(n.flags|=4),typeof d.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof d.componentDidUpdate!="function"||S===t.memoizedProps&&re===t.memoizedState||(n.flags|=4),typeof d.getSnapshotBeforeUpdate!="function"||S===t.memoizedProps&&re===t.memoizedState||(n.flags|=1024),n.memoizedProps=o,n.memoizedState=ue),d.props=o,d.state=ue,d.context=V,o=de):(typeof d.componentDidUpdate!="function"||S===t.memoizedProps&&re===t.memoizedState||(n.flags|=4),typeof d.getSnapshotBeforeUpdate!="function"||S===t.memoizedProps&&re===t.memoizedState||(n.flags|=1024),o=!1)}return d=o,jl(t,n),o=(n.flags&128)!==0,d||o?(d=n.stateNode,s=o&&typeof s.getDerivedStateFromError!="function"?null:d.render(),n.flags|=1,t!==null&&o?(n.child=_s(n,t.child,null,u),n.child=_s(n,null,s,u)):Rn(t,n,s,u),n.memoizedState=d.state,t=n.child):t=ea(t,n,u),t}function U0(t,n,s,o){return fs(),n.flags|=256,Rn(t,n,s,o),n.child}var wf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Rf(t){return{baseLanes:t,cachePool:Sm()}}function Cf(t,n,s){return t=t!==null?t.childLanes&~s:0,n&&(t|=ei),t}function L0(t,n,s){var o=n.pendingProps,u=!1,d=(n.flags&128)!==0,S;if((S=d)||(S=t!==null&&t.memoizedState===null?!1:(on.current&2)!==0),S&&(u=!0,n.flags&=-129),S=(n.flags&32)!==0,n.flags&=-33,t===null){if(At){if(u?Ca(n):Da(),(t=$t)?(t=Vg(t,fi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ma!==null?{id:Pi,overflow:zi}:null,retryLane:536870912,hydrationErrors:null},s=hm(t),s.return=n,n.child=s,An=n,$t=null)):t=null,t===null)throw Ea(n);return fh(t)?n.lanes=32:n.lanes=536870912,null}var C=o.children;return o=o.fallback,u?(Da(),u=n.mode,C=Xl({mode:"hidden",children:C},u),o=us(o,u,s,null),C.return=n,o.return=n,C.sibling=o,n.child=C,o=n.child,o.memoizedState=Rf(s),o.childLanes=Cf(t,S,s),n.memoizedState=wf,Mo(null,o)):(Ca(n),Df(n,C))}var V=t.memoizedState;if(V!==null&&(C=V.dehydrated,C!==null)){if(d)n.flags&256?(Ca(n),n.flags&=-257,n=Nf(t,n,s)):n.memoizedState!==null?(Da(),n.child=t.child,n.flags|=128,n=null):(Da(),C=o.fallback,u=n.mode,o=Xl({mode:"visible",children:o.children},u),C=us(C,u,s,null),C.flags|=2,o.return=n,C.return=n,o.sibling=C,n.child=o,_s(n,t.child,null,s),o=n.child,o.memoizedState=Rf(s),o.childLanes=Cf(t,S,s),n.memoizedState=wf,n=Mo(null,o));else if(Ca(n),fh(C)){if(S=C.nextSibling&&C.nextSibling.dataset,S)var ae=S.dgst;S=ae,o=Error(a(419)),o.stack="",o.digest=S,co({value:o,source:null,stack:null}),n=Nf(t,n,s)}else if(hn||Qs(t,n,s,!1),S=(s&t.childLanes)!==0,hn||S){if(S=Kt,S!==null&&(o=zs(S,s),o!==0&&o!==V.retryLane))throw V.retryLane=o,cs(t,o),Wn(S,t,o),Tf;uh(C)||ec(),n=Nf(t,n,s)}else uh(C)?(n.flags|=192,n.child=t.child,n=null):(t=V.treeContext,$t=di(C.nextSibling),An=n,At=!0,ba=null,fi=!1,t!==null&&mm(n,t),n=Df(n,o.children),n.flags|=4096);return n}return u?(Da(),C=o.fallback,u=n.mode,V=t.child,ae=V.sibling,o=Yi(V,{mode:"hidden",children:o.children}),o.subtreeFlags=V.subtreeFlags&65011712,ae!==null?C=Yi(ae,C):(C=us(C,u,s,null),C.flags|=2),C.return=n,o.return=n,o.sibling=C,n.child=o,Mo(null,o),o=n.child,C=t.child.memoizedState,C===null?C=Rf(s):(u=C.cachePool,u!==null?(V=un._currentValue,u=u.parent!==V?{parent:V,pool:V}:u):u=Sm(),C={baseLanes:C.baseLanes|s,cachePool:u}),o.memoizedState=C,o.childLanes=Cf(t,S,s),n.memoizedState=wf,Mo(t.child,o)):(Ca(n),s=t.child,t=s.sibling,s=Yi(s,{mode:"visible",children:o.children}),s.return=n,s.sibling=null,t!==null&&(S=n.deletions,S===null?(n.deletions=[t],n.flags|=16):S.push(t)),n.child=s,n.memoizedState=null,s)}function Df(t,n){return n=Xl({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function Xl(t,n){return t=Kn(22,t,null,n),t.lanes=0,t}function Nf(t,n,s){return _s(n,t.child,null,s),t=Df(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function O0(t,n,s){t.lanes|=n;var o=t.alternate;o!==null&&(o.lanes|=n),Xu(t.return,n,s)}function Uf(t,n,s,o,u,d){var S=t.memoizedState;S===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:o,tail:s,tailMode:u,treeForkCount:d}:(S.isBackwards=n,S.rendering=null,S.renderingStartTime=0,S.last=o,S.tail=s,S.tailMode=u,S.treeForkCount=d)}function P0(t,n,s){var o=n.pendingProps,u=o.revealOrder,d=o.tail;o=o.children;var S=on.current,C=(S&2)!==0;if(C?(S=S&1|2,n.flags|=128):S&=1,xe(on,S),Rn(t,n,o,s),o=At?lo:0,!C&&t!==null&&(t.flags&128)!==0)e:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&O0(t,s,n);else if(t.tag===19)O0(t,s,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break e;for(;t.sibling===null;){if(t.return===null||t.return===n)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"forwards":for(s=n.child,u=null;s!==null;)t=s.alternate,t!==null&&Ll(t)===null&&(u=s),s=s.sibling;s=u,s===null?(u=n.child,n.child=null):(u=s.sibling,s.sibling=null),Uf(n,!1,u,s,d,o);break;case"backwards":case"unstable_legacy-backwards":for(s=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&Ll(t)===null){n.child=u;break}t=u.sibling,u.sibling=s,s=u,u=t}Uf(n,!0,s,null,d,o);break;case"together":Uf(n,!1,null,null,void 0,o);break;default:n.memoizedState=null}return n.child}function ea(t,n,s){if(t!==null&&(n.dependencies=t.dependencies),La|=n.lanes,(s&n.childLanes)===0)if(t!==null){if(Qs(t,n,s,!1),(s&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(a(153));if(n.child!==null){for(t=n.child,s=Yi(t,t.pendingProps),n.child=s,s.return=n;t.sibling!==null;)t=t.sibling,s=s.sibling=Yi(t,t.pendingProps),s.return=n;s.sibling=null}return n.child}function Lf(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&Tl(t)))}function zy(t,n,s){switch(n.tag){case 3:De(n,n.stateNode.containerInfo),Ta(n,un,t.memoizedState.cache),fs();break;case 27:case 5:Fe(n);break;case 4:De(n,n.stateNode.containerInfo);break;case 10:Ta(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,af(n),null;break;case 13:var o=n.memoizedState;if(o!==null)return o.dehydrated!==null?(Ca(n),n.flags|=128,null):(s&n.child.childLanes)!==0?L0(t,n,s):(Ca(n),t=ea(t,n,s),t!==null?t.sibling:null);Ca(n);break;case 19:var u=(t.flags&128)!==0;if(o=(s&n.childLanes)!==0,o||(Qs(t,n,s,!1),o=(s&n.childLanes)!==0),u){if(o)return P0(t,n,s);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),xe(on,on.current),o)break;return null;case 22:return n.lanes=0,w0(t,n,s,n.pendingProps);case 24:Ta(n,un,t.memoizedState.cache)}return ea(t,n,s)}function z0(t,n,s){if(t!==null)if(t.memoizedProps!==n.pendingProps)hn=!0;else{if(!Lf(t,s)&&(n.flags&128)===0)return hn=!1,zy(t,n,s);hn=(t.flags&131072)!==0}else hn=!1,At&&(n.flags&1048576)!==0&&pm(n,lo,n.index);switch(n.lanes=0,n.tag){case 16:e:{var o=n.pendingProps;if(t=ms(n.elementType),n.type=t,typeof t=="function")Bu(t)?(o=xs(t,o),n.tag=1,n=N0(null,n,t,o,s)):(n.tag=0,n=Af(null,n,t,o,s));else{if(t!=null){var u=t.$$typeof;if(u===N){n.tag=11,n=E0(null,n,t,o,s);break e}else if(u===H){n.tag=14,n=T0(null,n,t,o,s);break e}}throw n=ee(t)||t,Error(a(306,n,""))}}return n;case 0:return Af(t,n,n.type,n.pendingProps,s);case 1:return o=n.type,u=xs(o,n.pendingProps),N0(t,n,o,u,s);case 3:e:{if(De(n,n.stateNode.containerInfo),t===null)throw Error(a(387));o=n.pendingProps;var d=n.memoizedState;u=d.element,Ju(t,n),_o(n,o,null,s);var S=n.memoizedState;if(o=S.cache,Ta(n,un,o),o!==d.cache&&Wu(n,[un],s,!0),go(),o=S.element,d.isDehydrated)if(d={element:o,isDehydrated:!1,cache:S.cache},n.updateQueue.baseState=d,n.memoizedState=d,n.flags&256){n=U0(t,n,o,s);break e}else if(o!==u){u=li(Error(a(424)),n),co(u),n=U0(t,n,o,s);break e}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for($t=di(t.firstChild),An=n,At=!0,ba=null,fi=!0,s=wm(n,null,o,s),n.child=s;s;)s.flags=s.flags&-3|4096,s=s.sibling}else{if(fs(),o===u){n=ea(t,n,s);break e}Rn(t,n,o,s)}n=n.child}return n;case 26:return jl(t,n),t===null?(s=qg(n.type,null,n.pendingProps,null))?n.memoizedState=s:At||(s=n.type,t=n.pendingProps,o=oc(se.current).createElement(s),o[cn]=n,o[En]=t,Cn(o,s,t),ye(o),n.stateNode=o):n.memoizedState=qg(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return Fe(n),t===null&&At&&(o=n.stateNode=jg(n.type,n.pendingProps,se.current),An=n,fi=!0,u=$t,Ia(n.type)?(hh=u,$t=di(o.firstChild)):$t=u),Rn(t,n,n.pendingProps.children,s),jl(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&At&&((u=o=$t)&&(o=hS(o,n.type,n.pendingProps,fi),o!==null?(n.stateNode=o,An=n,$t=di(o.firstChild),fi=!1,u=!0):u=!1),u||Ea(n)),Fe(n),u=n.type,d=n.pendingProps,S=t!==null?t.memoizedProps:null,o=d.children,oh(u,d)?o=null:S!==null&&oh(u,S)&&(n.flags|=32),n.memoizedState!==null&&(u=rf(t,n,wy,null,null,s),Bo._currentValue=u),jl(t,n),Rn(t,n,o,s),n.child;case 6:return t===null&&At&&((t=s=$t)&&(s=dS(s,n.pendingProps,fi),s!==null?(n.stateNode=s,An=n,$t=null,t=!0):t=!1),t||Ea(n)),null;case 13:return L0(t,n,s);case 4:return De(n,n.stateNode.containerInfo),o=n.pendingProps,t===null?n.child=_s(n,null,o,s):Rn(t,n,o,s),n.child;case 11:return E0(t,n,n.type,n.pendingProps,s);case 7:return Rn(t,n,n.pendingProps,s),n.child;case 8:return Rn(t,n,n.pendingProps.children,s),n.child;case 12:return Rn(t,n,n.pendingProps.children,s),n.child;case 10:return o=n.pendingProps,Ta(n,n.type,o.value),Rn(t,n,o.children,s),n.child;case 9:return u=n.type._context,o=n.pendingProps.children,ds(n),u=wn(u),o=o(u),n.flags|=1,Rn(t,n,o,s),n.child;case 14:return T0(t,n,n.type,n.pendingProps,s);case 15:return A0(t,n,n.type,n.pendingProps,s);case 19:return P0(t,n,s);case 31:return Py(t,n,s);case 22:return w0(t,n,s,n.pendingProps);case 24:return ds(n),o=wn(un),t===null?(u=Zu(),u===null&&(u=Kt,d=qu(),u.pooledCache=d,d.refCount++,d!==null&&(u.pooledCacheLanes|=s),u=d),n.memoizedState={parent:o,cache:u},Qu(n),Ta(n,un,u)):((t.lanes&s)!==0&&(Ju(t,n),_o(n,null,null,s),go()),u=t.memoizedState,d=n.memoizedState,u.parent!==o?(u={parent:o,cache:o},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),Ta(n,un,o)):(o=d.cache,Ta(n,un,o),o!==u.cache&&Wu(n,[un],s,!0))),Rn(t,n,n.pendingProps.children,s),n.child;case 29:throw n.pendingProps}throw Error(a(156,n.tag))}function ta(t){t.flags|=4}function Of(t,n,s,o,u){if((n=(t.mode&32)!==0)&&(n=!1),n){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(cg())t.flags|=8192;else throw gs=Cl,Ku}else t.flags&=-16777217}function B0(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Jg(n))if(cg())t.flags|=8192;else throw gs=Cl,Ku}function Wl(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Ht():536870912,t.lanes|=n,cr|=n)}function bo(t,n){if(!At)switch(t.tailMode){case"hidden":n=t.tail;for(var s=null;n!==null;)n.alternate!==null&&(s=n),n=n.sibling;s===null?t.tail=null:s.sibling=null;break;case"collapsed":s=t.tail;for(var o=null;s!==null;)s.alternate!==null&&(o=s),s=s.sibling;o===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:o.sibling=null}}function en(t){var n=t.alternate!==null&&t.alternate.child===t.child,s=0,o=0;if(n)for(var u=t.child;u!==null;)s|=u.lanes|u.childLanes,o|=u.subtreeFlags&65011712,o|=u.flags&65011712,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)s|=u.lanes|u.childLanes,o|=u.subtreeFlags,o|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=o,t.childLanes=s,n}function By(t,n,s){var o=n.pendingProps;switch(Vu(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return en(n),null;case 1:return en(n),null;case 3:return s=n.stateNode,o=null,t!==null&&(o=t.memoizedState.cache),n.memoizedState.cache!==o&&(n.flags|=2048),Qi(un),Be(),s.pendingContext&&(s.context=s.pendingContext,s.pendingContext=null),(t===null||t.child===null)&&(Ks(n)?ta(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,ku())),en(n),null;case 26:var u=n.type,d=n.memoizedState;return t===null?(ta(n),d!==null?(en(n),B0(n,d)):(en(n),Of(n,u,null,o,s))):d?d!==t.memoizedState?(ta(n),en(n),B0(n,d)):(en(n),n.flags&=-16777217):(t=t.memoizedProps,t!==o&&ta(n),en(n),Of(n,u,t,o,s)),null;case 27:if(it(n),s=se.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==o&&ta(n);else{if(!o){if(n.stateNode===null)throw Error(a(166));return en(n),null}t=Ee.current,Ks(n)?gm(n):(t=jg(u,o,s),n.stateNode=t,ta(n))}return en(n),null;case 5:if(it(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==o&&ta(n);else{if(!o){if(n.stateNode===null)throw Error(a(166));return en(n),null}if(d=Ee.current,Ks(n))gm(n);else{var S=oc(se.current);switch(d){case 1:d=S.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:d=S.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":d=S.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":d=S.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":d=S.createElement("div"),d.innerHTML="<script><\/script>",d=d.removeChild(d.firstChild);break;case"select":d=typeof o.is=="string"?S.createElement("select",{is:o.is}):S.createElement("select"),o.multiple?d.multiple=!0:o.size&&(d.size=o.size);break;default:d=typeof o.is=="string"?S.createElement(u,{is:o.is}):S.createElement(u)}}d[cn]=n,d[En]=o;e:for(S=n.child;S!==null;){if(S.tag===5||S.tag===6)d.appendChild(S.stateNode);else if(S.tag!==4&&S.tag!==27&&S.child!==null){S.child.return=S,S=S.child;continue}if(S===n)break e;for(;S.sibling===null;){if(S.return===null||S.return===n)break e;S=S.return}S.sibling.return=S.return,S=S.sibling}n.stateNode=d;e:switch(Cn(d,u,o),u){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break e;case"img":o=!0;break e;default:o=!1}o&&ta(n)}}return en(n),Of(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,s),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==o&&ta(n);else{if(typeof o!="string"&&n.stateNode===null)throw Error(a(166));if(t=se.current,Ks(n)){if(t=n.stateNode,s=n.memoizedProps,o=null,u=An,u!==null)switch(u.tag){case 27:case 5:o=u.memoizedProps}t[cn]=n,t=!!(t.nodeValue===s||o!==null&&o.suppressHydrationWarning===!0||Lg(t.nodeValue,s)),t||Ea(n,!0)}else t=oc(t).createTextNode(o),t[cn]=n,n.stateNode=t}return en(n),null;case 31:if(s=n.memoizedState,t===null||t.memoizedState!==null){if(o=Ks(n),s!==null){if(t===null){if(!o)throw Error(a(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(a(557));t[cn]=n}else fs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;en(n),t=!1}else s=ku(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=s),t=!0;if(!t)return n.flags&256?(Jn(n),n):(Jn(n),null);if((n.flags&128)!==0)throw Error(a(558))}return en(n),null;case 13:if(o=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=Ks(n),o!==null&&o.dehydrated!==null){if(t===null){if(!u)throw Error(a(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(a(317));u[cn]=n}else fs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;en(n),u=!1}else u=ku(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(Jn(n),n):(Jn(n),null)}return Jn(n),(n.flags&128)!==0?(n.lanes=s,n):(s=o!==null,t=t!==null&&t.memoizedState!==null,s&&(o=n.child,u=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(u=o.alternate.memoizedState.cachePool.pool),d=null,o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(d=o.memoizedState.cachePool.pool),d!==u&&(o.flags|=2048)),s!==t&&s&&(n.child.flags|=8192),Wl(n,n.updateQueue),en(n),null);case 4:return Be(),t===null&&nh(n.stateNode.containerInfo),en(n),null;case 10:return Qi(n.type),en(n),null;case 19:if(te(on),o=n.memoizedState,o===null)return en(n),null;if(u=(n.flags&128)!==0,d=o.rendering,d===null)if(u)bo(o,!1);else{if(sn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(d=Ll(t),d!==null){for(n.flags|=128,bo(o,!1),t=d.updateQueue,n.updateQueue=t,Wl(n,t),n.subtreeFlags=0,t=s,s=n.child;s!==null;)fm(s,t),s=s.sibling;return xe(on,on.current&1|2),At&&Zi(n,o.treeForkCount),n.child}t=t.sibling}o.tail!==null&&w()>Ql&&(n.flags|=128,u=!0,bo(o,!1),n.lanes=4194304)}else{if(!u)if(t=Ll(d),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,Wl(n,t),bo(o,!0),o.tail===null&&o.tailMode==="hidden"&&!d.alternate&&!At)return en(n),null}else 2*w()-o.renderingStartTime>Ql&&s!==536870912&&(n.flags|=128,u=!0,bo(o,!1),n.lanes=4194304);o.isBackwards?(d.sibling=n.child,n.child=d):(t=o.last,t!==null?t.sibling=d:n.child=d,o.last=d)}return o.tail!==null?(t=o.tail,o.rendering=t,o.tail=t.sibling,o.renderingStartTime=w(),t.sibling=null,s=on.current,xe(on,u?s&1|2:s&1),At&&Zi(n,o.treeForkCount),t):(en(n),null);case 22:case 23:return Jn(n),nf(),o=n.memoizedState!==null,t!==null?t.memoizedState!==null!==o&&(n.flags|=8192):o&&(n.flags|=8192),o?(s&536870912)!==0&&(n.flags&128)===0&&(en(n),n.subtreeFlags&6&&(n.flags|=8192)):en(n),s=n.updateQueue,s!==null&&Wl(n,s.retryQueue),s=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(s=t.memoizedState.cachePool.pool),o=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(o=n.memoizedState.cachePool.pool),o!==s&&(n.flags|=2048),t!==null&&te(ps),null;case 24:return s=null,t!==null&&(s=t.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),Qi(un),en(n),null;case 25:return null;case 30:return null}throw Error(a(156,n.tag))}function Iy(t,n){switch(Vu(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return Qi(un),Be(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return it(n),null;case 31:if(n.memoizedState!==null){if(Jn(n),n.alternate===null)throw Error(a(340));fs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(Jn(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(a(340));fs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return te(on),null;case 4:return Be(),null;case 10:return Qi(n.type),null;case 22:case 23:return Jn(n),nf(),t!==null&&te(ps),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return Qi(un),null;case 25:return null;default:return null}}function I0(t,n){switch(Vu(n),n.tag){case 3:Qi(un),Be();break;case 26:case 27:case 5:it(n);break;case 4:Be();break;case 31:n.memoizedState!==null&&Jn(n);break;case 13:Jn(n);break;case 19:te(on);break;case 10:Qi(n.type);break;case 22:case 23:Jn(n),nf(),t!==null&&te(ps);break;case 24:Qi(un)}}function Eo(t,n){try{var s=n.updateQueue,o=s!==null?s.lastEffect:null;if(o!==null){var u=o.next;s=u;do{if((s.tag&t)===t){o=void 0;var d=s.create,S=s.inst;o=d(),S.destroy=o}s=s.next}while(s!==u)}}catch(C){Gt(n,n.return,C)}}function Na(t,n,s){try{var o=n.updateQueue,u=o!==null?o.lastEffect:null;if(u!==null){var d=u.next;o=d;do{if((o.tag&t)===t){var S=o.inst,C=S.destroy;if(C!==void 0){S.destroy=void 0,u=n;var V=s,ae=C;try{ae()}catch(de){Gt(u,V,de)}}}o=o.next}while(o!==d)}}catch(de){Gt(n,n.return,de)}}function F0(t){var n=t.updateQueue;if(n!==null){var s=t.stateNode;try{Cm(n,s)}catch(o){Gt(t,t.return,o)}}}function H0(t,n,s){s.props=xs(t.type,t.memoizedProps),s.state=t.memoizedState;try{s.componentWillUnmount()}catch(o){Gt(t,n,o)}}function To(t,n){try{var s=t.ref;if(s!==null){switch(t.tag){case 26:case 27:case 5:var o=t.stateNode;break;case 30:o=t.stateNode;break;default:o=t.stateNode}typeof s=="function"?t.refCleanup=s(o):s.current=o}}catch(u){Gt(t,n,u)}}function Bi(t,n){var s=t.ref,o=t.refCleanup;if(s!==null)if(typeof o=="function")try{o()}catch(u){Gt(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof s=="function")try{s(null)}catch(u){Gt(t,n,u)}else s.current=null}function V0(t){var n=t.type,s=t.memoizedProps,o=t.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":s.autoFocus&&o.focus();break e;case"img":s.src?o.src=s.src:s.srcSet&&(o.srcset=s.srcSet)}}catch(u){Gt(t,t.return,u)}}function Pf(t,n,s){try{var o=t.stateNode;rS(o,t.type,s,n),o[En]=n}catch(u){Gt(t,t.return,u)}}function G0(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Ia(t.type)||t.tag===4}function zf(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||G0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Ia(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Bf(t,n,s){var o=t.tag;if(o===5||o===6)t=t.stateNode,n?(s.nodeType===9?s.body:s.nodeName==="HTML"?s.ownerDocument.body:s).insertBefore(t,n):(n=s.nodeType===9?s.body:s.nodeName==="HTML"?s.ownerDocument.body:s,n.appendChild(t),s=s._reactRootContainer,s!=null||n.onclick!==null||(n.onclick=Wi));else if(o!==4&&(o===27&&Ia(t.type)&&(s=t.stateNode,n=null),t=t.child,t!==null))for(Bf(t,n,s),t=t.sibling;t!==null;)Bf(t,n,s),t=t.sibling}function ql(t,n,s){var o=t.tag;if(o===5||o===6)t=t.stateNode,n?s.insertBefore(t,n):s.appendChild(t);else if(o!==4&&(o===27&&Ia(t.type)&&(s=t.stateNode),t=t.child,t!==null))for(ql(t,n,s),t=t.sibling;t!==null;)ql(t,n,s),t=t.sibling}function k0(t){var n=t.stateNode,s=t.memoizedProps;try{for(var o=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Cn(n,o,s),n[cn]=t,n[En]=s}catch(d){Gt(t,t.return,d)}}var na=!1,dn=!1,If=!1,j0=typeof WeakSet=="function"?WeakSet:Set,Sn=null;function Fy(t,n){if(t=t.containerInfo,sh=pc,t=nm(t),Du(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else e:{s=(s=t.ownerDocument)&&s.defaultView||window;var o=s.getSelection&&s.getSelection();if(o&&o.rangeCount!==0){s=o.anchorNode;var u=o.anchorOffset,d=o.focusNode;o=o.focusOffset;try{s.nodeType,d.nodeType}catch{s=null;break e}var S=0,C=-1,V=-1,ae=0,de=0,ge=t,re=null;t:for(;;){for(var ue;ge!==s||u!==0&&ge.nodeType!==3||(C=S+u),ge!==d||o!==0&&ge.nodeType!==3||(V=S+o),ge.nodeType===3&&(S+=ge.nodeValue.length),(ue=ge.firstChild)!==null;)re=ge,ge=ue;for(;;){if(ge===t)break t;if(re===s&&++ae===u&&(C=S),re===d&&++de===o&&(V=S),(ue=ge.nextSibling)!==null)break;ge=re,re=ge.parentNode}ge=ue}s=C===-1||V===-1?null:{start:C,end:V}}else s=null}s=s||{start:0,end:0}}else s=null;for(rh={focusedElem:t,selectionRange:s},pc=!1,Sn=n;Sn!==null;)if(n=Sn,t=n.child,(n.subtreeFlags&1028)!==0&&t!==null)t.return=n,Sn=t;else for(;Sn!==null;){switch(n=Sn,d=n.alternate,t=n.flags,n.tag){case 0:if((t&4)!==0&&(t=n.updateQueue,t=t!==null?t.events:null,t!==null))for(s=0;s<t.length;s++)u=t[s],u.ref.impl=u.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&d!==null){t=void 0,s=n,u=d.memoizedProps,d=d.memoizedState,o=s.stateNode;try{var ke=xs(s.type,u);t=o.getSnapshotBeforeUpdate(ke,d),o.__reactInternalSnapshotBeforeUpdate=t}catch(at){Gt(s,s.return,at)}}break;case 3:if((t&1024)!==0){if(t=n.stateNode.containerInfo,s=t.nodeType,s===9)ch(t);else if(s===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":ch(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(a(163))}if(t=n.sibling,t!==null){t.return=n.return,Sn=t;break}Sn=n.return}}function X0(t,n,s){var o=s.flags;switch(s.tag){case 0:case 11:case 15:aa(t,s),o&4&&Eo(5,s);break;case 1:if(aa(t,s),o&4)if(t=s.stateNode,n===null)try{t.componentDidMount()}catch(S){Gt(s,s.return,S)}else{var u=xs(s.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(S){Gt(s,s.return,S)}}o&64&&F0(s),o&512&&To(s,s.return);break;case 3:if(aa(t,s),o&64&&(t=s.updateQueue,t!==null)){if(n=null,s.child!==null)switch(s.child.tag){case 27:case 5:n=s.child.stateNode;break;case 1:n=s.child.stateNode}try{Cm(t,n)}catch(S){Gt(s,s.return,S)}}break;case 27:n===null&&o&4&&k0(s);case 26:case 5:aa(t,s),n===null&&o&4&&V0(s),o&512&&To(s,s.return);break;case 12:aa(t,s);break;case 31:aa(t,s),o&4&&Y0(t,s);break;case 13:aa(t,s),o&4&&Z0(t,s),o&64&&(t=s.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(s=Yy.bind(null,s),pS(t,s))));break;case 22:if(o=s.memoizedState!==null||na,!o){n=n!==null&&n.memoizedState!==null||dn,u=na;var d=dn;na=o,(dn=n)&&!d?sa(t,s,(s.subtreeFlags&8772)!==0):aa(t,s),na=u,dn=d}break;case 30:break;default:aa(t,s)}}function W0(t){var n=t.alternate;n!==null&&(t.alternate=null,W0(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&D(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var tn=null,Gn=!1;function ia(t,n,s){for(s=s.child;s!==null;)q0(t,n,s),s=s.sibling}function q0(t,n,s){if(Re&&typeof Re.onCommitFiberUnmount=="function")try{Re.onCommitFiberUnmount(Te,s)}catch{}switch(s.tag){case 26:dn||Bi(s,n),ia(t,n,s),s.memoizedState?s.memoizedState.count--:s.stateNode&&(s=s.stateNode,s.parentNode.removeChild(s));break;case 27:dn||Bi(s,n);var o=tn,u=Gn;Ia(s.type)&&(tn=s.stateNode,Gn=!1),ia(t,n,s),Oo(s.stateNode),tn=o,Gn=u;break;case 5:dn||Bi(s,n);case 6:if(o=tn,u=Gn,tn=null,ia(t,n,s),tn=o,Gn=u,tn!==null)if(Gn)try{(tn.nodeType===9?tn.body:tn.nodeName==="HTML"?tn.ownerDocument.body:tn).removeChild(s.stateNode)}catch(d){Gt(s,n,d)}else try{tn.removeChild(s.stateNode)}catch(d){Gt(s,n,d)}break;case 18:tn!==null&&(Gn?(t=tn,Fg(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,s.stateNode),_r(t)):Fg(tn,s.stateNode));break;case 4:o=tn,u=Gn,tn=s.stateNode.containerInfo,Gn=!0,ia(t,n,s),tn=o,Gn=u;break;case 0:case 11:case 14:case 15:Na(2,s,n),dn||Na(4,s,n),ia(t,n,s);break;case 1:dn||(Bi(s,n),o=s.stateNode,typeof o.componentWillUnmount=="function"&&H0(s,n,o)),ia(t,n,s);break;case 21:ia(t,n,s);break;case 22:dn=(o=dn)||s.memoizedState!==null,ia(t,n,s),dn=o;break;default:ia(t,n,s)}}function Y0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{_r(t)}catch(s){Gt(n,n.return,s)}}}function Z0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{_r(t)}catch(s){Gt(n,n.return,s)}}function Hy(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new j0),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new j0),n;default:throw Error(a(435,t.tag))}}function Yl(t,n){var s=Hy(t);n.forEach(function(o){if(!s.has(o)){s.add(o);var u=Zy.bind(null,t,o);o.then(u,u)}})}function kn(t,n){var s=n.deletions;if(s!==null)for(var o=0;o<s.length;o++){var u=s[o],d=t,S=n,C=S;e:for(;C!==null;){switch(C.tag){case 27:if(Ia(C.type)){tn=C.stateNode,Gn=!1;break e}break;case 5:tn=C.stateNode,Gn=!1;break e;case 3:case 4:tn=C.stateNode.containerInfo,Gn=!0;break e}C=C.return}if(tn===null)throw Error(a(160));q0(d,S,u),tn=null,Gn=!1,d=u.alternate,d!==null&&(d.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)K0(n,t),n=n.sibling}var Mi=null;function K0(t,n){var s=t.alternate,o=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:kn(n,t),jn(t),o&4&&(Na(3,t,t.return),Eo(3,t),Na(5,t,t.return));break;case 1:kn(n,t),jn(t),o&512&&(dn||s===null||Bi(s,s.return)),o&64&&na&&(t=t.updateQueue,t!==null&&(o=t.callbacks,o!==null&&(s=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=s===null?o:s.concat(o))));break;case 26:var u=Mi;if(kn(n,t),jn(t),o&512&&(dn||s===null||Bi(s,s.return)),o&4){var d=s!==null?s.memoizedState:null;if(o=t.memoizedState,s===null)if(o===null)if(t.stateNode===null){e:{o=t.type,s=t.memoizedProps,u=u.ownerDocument||u;t:switch(o){case"title":d=u.getElementsByTagName("title")[0],(!d||d[as]||d[cn]||d.namespaceURI==="http://www.w3.org/2000/svg"||d.hasAttribute("itemprop"))&&(d=u.createElement(o),u.head.insertBefore(d,u.querySelector("head > title"))),Cn(d,o,s),d[cn]=t,ye(d),o=d;break e;case"link":var S=Kg("link","href",u).get(o+(s.href||""));if(S){for(var C=0;C<S.length;C++)if(d=S[C],d.getAttribute("href")===(s.href==null||s.href===""?null:s.href)&&d.getAttribute("rel")===(s.rel==null?null:s.rel)&&d.getAttribute("title")===(s.title==null?null:s.title)&&d.getAttribute("crossorigin")===(s.crossOrigin==null?null:s.crossOrigin)){S.splice(C,1);break t}}d=u.createElement(o),Cn(d,o,s),u.head.appendChild(d);break;case"meta":if(S=Kg("meta","content",u).get(o+(s.content||""))){for(C=0;C<S.length;C++)if(d=S[C],d.getAttribute("content")===(s.content==null?null:""+s.content)&&d.getAttribute("name")===(s.name==null?null:s.name)&&d.getAttribute("property")===(s.property==null?null:s.property)&&d.getAttribute("http-equiv")===(s.httpEquiv==null?null:s.httpEquiv)&&d.getAttribute("charset")===(s.charSet==null?null:s.charSet)){S.splice(C,1);break t}}d=u.createElement(o),Cn(d,o,s),u.head.appendChild(d);break;default:throw Error(a(468,o))}d[cn]=t,ye(d),o=d}t.stateNode=o}else Qg(u,t.type,t.stateNode);else t.stateNode=Zg(u,o,t.memoizedProps);else d!==o?(d===null?s.stateNode!==null&&(s=s.stateNode,s.parentNode.removeChild(s)):d.count--,o===null?Qg(u,t.type,t.stateNode):Zg(u,o,t.memoizedProps)):o===null&&t.stateNode!==null&&Pf(t,t.memoizedProps,s.memoizedProps)}break;case 27:kn(n,t),jn(t),o&512&&(dn||s===null||Bi(s,s.return)),s!==null&&o&4&&Pf(t,t.memoizedProps,s.memoizedProps);break;case 5:if(kn(n,t),jn(t),o&512&&(dn||s===null||Bi(s,s.return)),t.flags&32){u=t.stateNode;try{Hs(u,"")}catch(ke){Gt(t,t.return,ke)}}o&4&&t.stateNode!=null&&(u=t.memoizedProps,Pf(t,u,s!==null?s.memoizedProps:u)),o&1024&&(If=!0);break;case 6:if(kn(n,t),jn(t),o&4){if(t.stateNode===null)throw Error(a(162));o=t.memoizedProps,s=t.stateNode;try{s.nodeValue=o}catch(ke){Gt(t,t.return,ke)}}break;case 3:if(uc=null,u=Mi,Mi=lc(n.containerInfo),kn(n,t),Mi=u,jn(t),o&4&&s!==null&&s.memoizedState.isDehydrated)try{_r(n.containerInfo)}catch(ke){Gt(t,t.return,ke)}If&&(If=!1,Q0(t));break;case 4:o=Mi,Mi=lc(t.stateNode.containerInfo),kn(n,t),jn(t),Mi=o;break;case 12:kn(n,t),jn(t);break;case 31:kn(n,t),jn(t),o&4&&(o=t.updateQueue,o!==null&&(t.updateQueue=null,Yl(t,o)));break;case 13:kn(n,t),jn(t),t.child.flags&8192&&t.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(Kl=w()),o&4&&(o=t.updateQueue,o!==null&&(t.updateQueue=null,Yl(t,o)));break;case 22:u=t.memoizedState!==null;var V=s!==null&&s.memoizedState!==null,ae=na,de=dn;if(na=ae||u,dn=de||V,kn(n,t),dn=de,na=ae,jn(t),o&8192)e:for(n=t.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,u&&(s===null||V||na||dn||ys(t)),s=null,n=t;;){if(n.tag===5||n.tag===26){if(s===null){V=s=n;try{if(d=V.stateNode,u)S=d.style,typeof S.setProperty=="function"?S.setProperty("display","none","important"):S.display="none";else{C=V.stateNode;var ge=V.memoizedProps.style,re=ge!=null&&ge.hasOwnProperty("display")?ge.display:null;C.style.display=re==null||typeof re=="boolean"?"":(""+re).trim()}}catch(ke){Gt(V,V.return,ke)}}}else if(n.tag===6){if(s===null){V=n;try{V.stateNode.nodeValue=u?"":V.memoizedProps}catch(ke){Gt(V,V.return,ke)}}}else if(n.tag===18){if(s===null){V=n;try{var ue=V.stateNode;u?Hg(ue,!0):Hg(V.stateNode,!1)}catch(ke){Gt(V,V.return,ke)}}}else if((n.tag!==22&&n.tag!==23||n.memoizedState===null||n===t)&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break e;for(;n.sibling===null;){if(n.return===null||n.return===t)break e;s===n&&(s=null),n=n.return}s===n&&(s=null),n.sibling.return=n.return,n=n.sibling}o&4&&(o=t.updateQueue,o!==null&&(s=o.retryQueue,s!==null&&(o.retryQueue=null,Yl(t,s))));break;case 19:kn(n,t),jn(t),o&4&&(o=t.updateQueue,o!==null&&(t.updateQueue=null,Yl(t,o)));break;case 30:break;case 21:break;default:kn(n,t),jn(t)}}function jn(t){var n=t.flags;if(n&2){try{for(var s,o=t.return;o!==null;){if(G0(o)){s=o;break}o=o.return}if(s==null)throw Error(a(160));switch(s.tag){case 27:var u=s.stateNode,d=zf(t);ql(t,d,u);break;case 5:var S=s.stateNode;s.flags&32&&(Hs(S,""),s.flags&=-33);var C=zf(t);ql(t,C,S);break;case 3:case 4:var V=s.stateNode.containerInfo,ae=zf(t);Bf(t,ae,V);break;default:throw Error(a(161))}}catch(de){Gt(t,t.return,de)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function Q0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;Q0(n),n.tag===5&&n.flags&1024&&n.stateNode.reset(),t=t.sibling}}function aa(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)X0(t,n.alternate,n),n=n.sibling}function ys(t){for(t=t.child;t!==null;){var n=t;switch(n.tag){case 0:case 11:case 14:case 15:Na(4,n,n.return),ys(n);break;case 1:Bi(n,n.return);var s=n.stateNode;typeof s.componentWillUnmount=="function"&&H0(n,n.return,s),ys(n);break;case 27:Oo(n.stateNode);case 26:case 5:Bi(n,n.return),ys(n);break;case 22:n.memoizedState===null&&ys(n);break;case 30:ys(n);break;default:ys(n)}t=t.sibling}}function sa(t,n,s){for(s=s&&(n.subtreeFlags&8772)!==0,n=n.child;n!==null;){var o=n.alternate,u=t,d=n,S=d.flags;switch(d.tag){case 0:case 11:case 15:sa(u,d,s),Eo(4,d);break;case 1:if(sa(u,d,s),o=d,u=o.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(ae){Gt(o,o.return,ae)}if(o=d,u=o.updateQueue,u!==null){var C=o.stateNode;try{var V=u.shared.hiddenCallbacks;if(V!==null)for(u.shared.hiddenCallbacks=null,u=0;u<V.length;u++)Rm(V[u],C)}catch(ae){Gt(o,o.return,ae)}}s&&S&64&&F0(d),To(d,d.return);break;case 27:k0(d);case 26:case 5:sa(u,d,s),s&&o===null&&S&4&&V0(d),To(d,d.return);break;case 12:sa(u,d,s);break;case 31:sa(u,d,s),s&&S&4&&Y0(u,d);break;case 13:sa(u,d,s),s&&S&4&&Z0(u,d);break;case 22:d.memoizedState===null&&sa(u,d,s),To(d,d.return);break;case 30:break;default:sa(u,d,s)}n=n.sibling}}function Ff(t,n){var s=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(s=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==s&&(t!=null&&t.refCount++,s!=null&&uo(s))}function Hf(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&uo(t))}function bi(t,n,s,o){if(n.subtreeFlags&10256)for(n=n.child;n!==null;)J0(t,n,s,o),n=n.sibling}function J0(t,n,s,o){var u=n.flags;switch(n.tag){case 0:case 11:case 15:bi(t,n,s,o),u&2048&&Eo(9,n);break;case 1:bi(t,n,s,o);break;case 3:bi(t,n,s,o),u&2048&&(t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&uo(t)));break;case 12:if(u&2048){bi(t,n,s,o),t=n.stateNode;try{var d=n.memoizedProps,S=d.id,C=d.onPostCommit;typeof C=="function"&&C(S,n.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(V){Gt(n,n.return,V)}}else bi(t,n,s,o);break;case 31:bi(t,n,s,o);break;case 13:bi(t,n,s,o);break;case 23:break;case 22:d=n.stateNode,S=n.alternate,n.memoizedState!==null?d._visibility&2?bi(t,n,s,o):Ao(t,n):d._visibility&2?bi(t,n,s,o):(d._visibility|=2,rr(t,n,s,o,(n.subtreeFlags&10256)!==0||!1)),u&2048&&Ff(S,n);break;case 24:bi(t,n,s,o),u&2048&&Hf(n.alternate,n);break;default:bi(t,n,s,o)}}function rr(t,n,s,o,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var d=t,S=n,C=s,V=o,ae=S.flags;switch(S.tag){case 0:case 11:case 15:rr(d,S,C,V,u),Eo(8,S);break;case 23:break;case 22:var de=S.stateNode;S.memoizedState!==null?de._visibility&2?rr(d,S,C,V,u):Ao(d,S):(de._visibility|=2,rr(d,S,C,V,u)),u&&ae&2048&&Ff(S.alternate,S);break;case 24:rr(d,S,C,V,u),u&&ae&2048&&Hf(S.alternate,S);break;default:rr(d,S,C,V,u)}n=n.sibling}}function Ao(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var s=t,o=n,u=o.flags;switch(o.tag){case 22:Ao(s,o),u&2048&&Ff(o.alternate,o);break;case 24:Ao(s,o),u&2048&&Hf(o.alternate,o);break;default:Ao(s,o)}n=n.sibling}}var wo=8192;function or(t,n,s){if(t.subtreeFlags&wo)for(t=t.child;t!==null;)$0(t,n,s),t=t.sibling}function $0(t,n,s){switch(t.tag){case 26:or(t,n,s),t.flags&wo&&t.memoizedState!==null&&AS(s,Mi,t.memoizedState,t.memoizedProps);break;case 5:or(t,n,s);break;case 3:case 4:var o=Mi;Mi=lc(t.stateNode.containerInfo),or(t,n,s),Mi=o;break;case 22:t.memoizedState===null&&(o=t.alternate,o!==null&&o.memoizedState!==null?(o=wo,wo=16777216,or(t,n,s),wo=o):or(t,n,s));break;default:or(t,n,s)}}function eg(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Ro(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var s=0;s<n.length;s++){var o=n[s];Sn=o,ng(o,t)}eg(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)tg(t),t=t.sibling}function tg(t){switch(t.tag){case 0:case 11:case 15:Ro(t),t.flags&2048&&Na(9,t,t.return);break;case 3:Ro(t);break;case 12:Ro(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Zl(t)):Ro(t);break;default:Ro(t)}}function Zl(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var s=0;s<n.length;s++){var o=n[s];Sn=o,ng(o,t)}eg(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Na(8,n,n.return),Zl(n);break;case 22:s=n.stateNode,s._visibility&2&&(s._visibility&=-3,Zl(n));break;default:Zl(n)}t=t.sibling}}function ng(t,n){for(;Sn!==null;){var s=Sn;switch(s.tag){case 0:case 11:case 15:Na(8,s,n);break;case 23:case 22:if(s.memoizedState!==null&&s.memoizedState.cachePool!==null){var o=s.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:uo(s.memoizedState.cache)}if(o=s.child,o!==null)o.return=s,Sn=o;else e:for(s=t;Sn!==null;){o=Sn;var u=o.sibling,d=o.return;if(W0(o),o===s){Sn=null;break e}if(u!==null){u.return=d,Sn=u;break e}Sn=d}}}var Vy={getCacheForType:function(t){var n=wn(un),s=n.data.get(t);return s===void 0&&(s=t(),n.data.set(t,s)),s},cacheSignal:function(){return wn(un).controller.signal}},Gy=typeof WeakMap=="function"?WeakMap:Map,Pt=0,Kt=null,_t=null,bt=0,Vt=0,$n=null,Ua=!1,lr=!1,Vf=!1,ra=0,sn=0,La=0,Ss=0,Gf=0,ei=0,cr=0,Co=null,Xn=null,kf=!1,Kl=0,ig=0,Ql=1/0,Jl=null,Oa=null,_n=0,Pa=null,ur=null,oa=0,jf=0,Xf=null,ag=null,Do=0,Wf=null;function ti(){return(Pt&2)!==0&&bt!==0?bt&-bt:L.T!==null?Jf():is()}function sg(){if(ei===0)if((bt&536870912)===0||At){var t=Ce;Ce<<=1,(Ce&3932160)===0&&(Ce=262144),ei=t}else ei=536870912;return t=Qn.current,t!==null&&(t.flags|=32),ei}function Wn(t,n,s){(t===Kt&&(Vt===2||Vt===9)||t.cancelPendingCommit!==null)&&(fr(t,0),za(t,bt,ei,!1)),Pn(t,s),((Pt&2)===0||t!==Kt)&&(t===Kt&&((Pt&2)===0&&(Ss|=s),sn===4&&za(t,bt,ei,!1)),Ii(t))}function rg(t,n,s){if((Pt&6)!==0)throw Error(a(327));var o=!s&&(n&127)===0&&(n&t.expiredLanes)===0||Ge(t,n),u=o?Xy(t,n):Yf(t,n,!0),d=o;do{if(u===0){lr&&!o&&za(t,n,0,!1);break}else{if(s=t.current.alternate,d&&!ky(s)){u=Yf(t,n,!1),d=!1;continue}if(u===2){if(d=n,t.errorRecoveryDisabledLanes&d)var S=0;else S=t.pendingLanes&-536870913,S=S!==0?S:S&536870912?536870912:0;if(S!==0){n=S;e:{var C=t;u=Co;var V=C.current.memoizedState.isDehydrated;if(V&&(fr(C,S).flags|=256),S=Yf(C,S,!1),S!==2){if(Vf&&!V){C.errorRecoveryDisabledLanes|=d,Ss|=d,u=4;break e}d=Xn,Xn=u,d!==null&&(Xn===null?Xn=d:Xn.push.apply(Xn,d))}u=S}if(d=!1,u!==2)continue}}if(u===1){fr(t,0),za(t,n,0,!0);break}e:{switch(o=t,d=u,d){case 0:case 1:throw Error(a(345));case 4:if((n&4194048)!==n)break;case 6:za(o,n,ei,!Ua);break e;case 2:Xn=null;break;case 3:case 5:break;default:throw Error(a(329))}if((n&62914560)===n&&(u=Kl+300-w(),10<u)){if(za(o,n,ei,!Ua),_e(o,0,!0)!==0)break e;oa=n,o.timeoutHandle=Bg(og.bind(null,o,s,Xn,Jl,kf,n,ei,Ss,cr,Ua,d,"Throttled",-0,0),u);break e}og(o,s,Xn,Jl,kf,n,ei,Ss,cr,Ua,d,null,-0,0)}}break}while(!0);Ii(t)}function og(t,n,s,o,u,d,S,C,V,ae,de,ge,re,ue){if(t.timeoutHandle=-1,ge=n.subtreeFlags,ge&8192||(ge&16785408)===16785408){ge={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Wi},$0(n,d,ge);var ke=(d&62914560)===d?Kl-w():(d&4194048)===d?ig-w():0;if(ke=wS(ge,ke),ke!==null){oa=d,t.cancelPendingCommit=ke(mg.bind(null,t,n,d,s,o,u,S,C,V,de,ge,null,re,ue)),za(t,d,S,!ae);return}}mg(t,n,d,s,o,u,S,C,V)}function ky(t){for(var n=t;;){var s=n.tag;if((s===0||s===11||s===15)&&n.flags&16384&&(s=n.updateQueue,s!==null&&(s=s.stores,s!==null)))for(var o=0;o<s.length;o++){var u=s[o],d=u.getSnapshot;u=u.value;try{if(!Zn(d(),u))return!1}catch{return!1}}if(s=n.child,n.subtreeFlags&16384&&s!==null)s.return=n,n=s;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function za(t,n,s,o){n&=~Gf,n&=~Ss,t.suspendedLanes|=n,t.pingedLanes&=~n,o&&(t.warmLanes|=n),o=t.expirationTimes;for(var u=n;0<u;){var d=31-Ie(u),S=1<<d;o[d]=-1,u&=~S}s!==0&&Kr(t,s,n)}function $l(){return(Pt&6)===0?(No(0),!1):!0}function qf(){if(_t!==null){if(Vt===0)var t=_t.return;else t=_t,Ki=hs=null,cf(t),tr=null,ho=0,t=_t;for(;t!==null;)I0(t.alternate,t),t=t.return;_t=null}}function fr(t,n){var s=t.timeoutHandle;s!==-1&&(t.timeoutHandle=-1,cS(s)),s=t.cancelPendingCommit,s!==null&&(t.cancelPendingCommit=null,s()),oa=0,qf(),Kt=t,_t=s=Yi(t.current,null),bt=n,Vt=0,$n=null,Ua=!1,lr=Ge(t,n),Vf=!1,cr=ei=Gf=Ss=La=sn=0,Xn=Co=null,kf=!1,(n&8)!==0&&(n|=n&32);var o=t.entangledLanes;if(o!==0)for(t=t.entanglements,o&=n;0<o;){var u=31-Ie(o),d=1<<u;n|=t[u],o&=~d}return ra=n,yl(),s}function lg(t,n){ct=null,L.H=So,n===er||n===Rl?(n=Em(),Vt=3):n===Ku?(n=Em(),Vt=4):Vt=n===Tf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,$n=n,_t===null&&(sn=1,Gl(t,li(n,t.current)))}function cg(){var t=Qn.current;return t===null?!0:(bt&4194048)===bt?hi===null:(bt&62914560)===bt||(bt&536870912)!==0?t===hi:!1}function ug(){var t=L.H;return L.H=So,t===null?So:t}function fg(){var t=L.A;return L.A=Vy,t}function ec(){sn=4,Ua||(bt&4194048)!==bt&&Qn.current!==null||(lr=!0),(La&134217727)===0&&(Ss&134217727)===0||Kt===null||za(Kt,bt,ei,!1)}function Yf(t,n,s){var o=Pt;Pt|=2;var u=ug(),d=fg();(Kt!==t||bt!==n)&&(Jl=null,fr(t,n)),n=!1;var S=sn;e:do try{if(Vt!==0&&_t!==null){var C=_t,V=$n;switch(Vt){case 8:qf(),S=6;break e;case 3:case 2:case 9:case 6:Qn.current===null&&(n=!0);var ae=Vt;if(Vt=0,$n=null,hr(t,C,V,ae),s&&lr){S=0;break e}break;default:ae=Vt,Vt=0,$n=null,hr(t,C,V,ae)}}jy(),S=sn;break}catch(de){lg(t,de)}while(!0);return n&&t.shellSuspendCounter++,Ki=hs=null,Pt=o,L.H=u,L.A=d,_t===null&&(Kt=null,bt=0,yl()),S}function jy(){for(;_t!==null;)hg(_t)}function Xy(t,n){var s=Pt;Pt|=2;var o=ug(),u=fg();Kt!==t||bt!==n?(Jl=null,Ql=w()+500,fr(t,n)):lr=Ge(t,n);e:do try{if(Vt!==0&&_t!==null){n=_t;var d=$n;t:switch(Vt){case 1:Vt=0,$n=null,hr(t,n,d,1);break;case 2:case 9:if(Mm(d)){Vt=0,$n=null,dg(n);break}n=function(){Vt!==2&&Vt!==9||Kt!==t||(Vt=7),Ii(t)},d.then(n,n);break e;case 3:Vt=7;break e;case 4:Vt=5;break e;case 7:Mm(d)?(Vt=0,$n=null,dg(n)):(Vt=0,$n=null,hr(t,n,d,7));break;case 5:var S=null;switch(_t.tag){case 26:S=_t.memoizedState;case 5:case 27:var C=_t;if(S?Jg(S):C.stateNode.complete){Vt=0,$n=null;var V=C.sibling;if(V!==null)_t=V;else{var ae=C.return;ae!==null?(_t=ae,tc(ae)):_t=null}break t}}Vt=0,$n=null,hr(t,n,d,5);break;case 6:Vt=0,$n=null,hr(t,n,d,6);break;case 8:qf(),sn=6;break e;default:throw Error(a(462))}}Wy();break}catch(de){lg(t,de)}while(!0);return Ki=hs=null,L.H=o,L.A=u,Pt=s,_t!==null?0:(Kt=null,bt=0,yl(),sn)}function Wy(){for(;_t!==null&&!Ot();)hg(_t)}function hg(t){var n=z0(t.alternate,t,ra);t.memoizedProps=t.pendingProps,n===null?tc(t):_t=n}function dg(t){var n=t,s=n.alternate;switch(n.tag){case 15:case 0:n=D0(s,n,n.pendingProps,n.type,void 0,bt);break;case 11:n=D0(s,n,n.pendingProps,n.type.render,n.ref,bt);break;case 5:cf(n);default:I0(s,n),n=_t=fm(n,ra),n=z0(s,n,ra)}t.memoizedProps=t.pendingProps,n===null?tc(t):_t=n}function hr(t,n,s,o){Ki=hs=null,cf(n),tr=null,ho=0;var u=n.return;try{if(Oy(t,u,n,s,bt)){sn=1,Gl(t,li(s,t.current)),_t=null;return}}catch(d){if(u!==null)throw _t=u,d;sn=1,Gl(t,li(s,t.current)),_t=null;return}n.flags&32768?(At||o===1?t=!0:lr||(bt&536870912)!==0?t=!1:(Ua=t=!0,(o===2||o===9||o===3||o===6)&&(o=Qn.current,o!==null&&o.tag===13&&(o.flags|=16384))),pg(n,t)):tc(n)}function tc(t){var n=t;do{if((n.flags&32768)!==0){pg(n,Ua);return}t=n.return;var s=By(n.alternate,n,ra);if(s!==null){_t=s;return}if(n=n.sibling,n!==null){_t=n;return}_t=n=t}while(n!==null);sn===0&&(sn=5)}function pg(t,n){do{var s=Iy(t.alternate,t);if(s!==null){s.flags&=32767,_t=s;return}if(s=t.return,s!==null&&(s.flags|=32768,s.subtreeFlags=0,s.deletions=null),!n&&(t=t.sibling,t!==null)){_t=t;return}_t=t=s}while(t!==null);sn=6,_t=null}function mg(t,n,s,o,u,d,S,C,V){t.cancelPendingCommit=null;do nc();while(_n!==0);if((Pt&6)!==0)throw Error(a(327));if(n!==null){if(n===t.current)throw Error(a(177));if(d=n.lanes|n.childLanes,d|=Pu,ri(t,s,d,S,C,V),t===Kt&&(_t=Kt=null,bt=0),ur=n,Pa=t,oa=s,jf=d,Xf=u,ag=o,(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,Ky(he,function(){return yg(),null})):(t.callbackNode=null,t.callbackPriority=0),o=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||o){o=L.T,L.T=null,u=k.p,k.p=2,S=Pt,Pt|=4;try{Fy(t,n,s)}finally{Pt=S,k.p=u,L.T=o}}_n=1,gg(),_g(),vg()}}function gg(){if(_n===1){_n=0;var t=Pa,n=ur,s=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||s){s=L.T,L.T=null;var o=k.p;k.p=2;var u=Pt;Pt|=4;try{K0(n,t);var d=rh,S=nm(t.containerInfo),C=d.focusedElem,V=d.selectionRange;if(S!==C&&C&&C.ownerDocument&&tm(C.ownerDocument.documentElement,C)){if(V!==null&&Du(C)){var ae=V.start,de=V.end;if(de===void 0&&(de=ae),"selectionStart"in C)C.selectionStart=ae,C.selectionEnd=Math.min(de,C.value.length);else{var ge=C.ownerDocument||document,re=ge&&ge.defaultView||window;if(re.getSelection){var ue=re.getSelection(),ke=C.textContent.length,at=Math.min(V.start,ke),Wt=V.end===void 0?at:Math.min(V.end,ke);!ue.extend&&at>Wt&&(S=Wt,Wt=at,at=S);var Q=em(C,at),j=em(C,Wt);if(Q&&j&&(ue.rangeCount!==1||ue.anchorNode!==Q.node||ue.anchorOffset!==Q.offset||ue.focusNode!==j.node||ue.focusOffset!==j.offset)){var ie=ge.createRange();ie.setStart(Q.node,Q.offset),ue.removeAllRanges(),at>Wt?(ue.addRange(ie),ue.extend(j.node,j.offset)):(ie.setEnd(j.node,j.offset),ue.addRange(ie))}}}}for(ge=[],ue=C;ue=ue.parentNode;)ue.nodeType===1&&ge.push({element:ue,left:ue.scrollLeft,top:ue.scrollTop});for(typeof C.focus=="function"&&C.focus(),C=0;C<ge.length;C++){var me=ge[C];me.element.scrollLeft=me.left,me.element.scrollTop=me.top}}pc=!!sh,rh=sh=null}finally{Pt=u,k.p=o,L.T=s}}t.current=n,_n=2}}function _g(){if(_n===2){_n=0;var t=Pa,n=ur,s=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||s){s=L.T,L.T=null;var o=k.p;k.p=2;var u=Pt;Pt|=4;try{X0(t,n.alternate,n)}finally{Pt=u,k.p=o,L.T=s}}_n=3}}function vg(){if(_n===4||_n===3){_n=0,P();var t=Pa,n=ur,s=oa,o=ag;(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?_n=5:(_n=0,ur=Pa=null,xg(t,t.pendingLanes));var u=t.pendingLanes;if(u===0&&(Oa=null),Is(s),n=n.stateNode,Re&&typeof Re.onCommitFiberRoot=="function")try{Re.onCommitFiberRoot(Te,n,void 0,(n.current.flags&128)===128)}catch{}if(o!==null){n=L.T,u=k.p,k.p=2,L.T=null;try{for(var d=t.onRecoverableError,S=0;S<o.length;S++){var C=o[S];d(C.value,{componentStack:C.stack})}}finally{L.T=n,k.p=u}}(oa&3)!==0&&nc(),Ii(t),u=t.pendingLanes,(s&261930)!==0&&(u&42)!==0?t===Wf?Do++:(Do=0,Wf=t):Do=0,No(0)}}function xg(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,uo(n)))}function nc(){return gg(),_g(),vg(),yg()}function yg(){if(_n!==5)return!1;var t=Pa,n=jf;jf=0;var s=Is(oa),o=L.T,u=k.p;try{k.p=32>s?32:s,L.T=null,s=Xf,Xf=null;var d=Pa,S=oa;if(_n=0,ur=Pa=null,oa=0,(Pt&6)!==0)throw Error(a(331));var C=Pt;if(Pt|=4,tg(d.current),J0(d,d.current,S,s),Pt=C,No(0,!1),Re&&typeof Re.onPostCommitFiberRoot=="function")try{Re.onPostCommitFiberRoot(Te,d)}catch{}return!0}finally{k.p=u,L.T=o,xg(t,n)}}function Sg(t,n,s){n=li(s,n),n=Ef(t.stateNode,n,2),t=Ra(t,n,2),t!==null&&(Pn(t,2),Ii(t))}function Gt(t,n,s){if(t.tag===3)Sg(t,t,s);else for(;n!==null;){if(n.tag===3){Sg(n,t,s);break}else if(n.tag===1){var o=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(Oa===null||!Oa.has(o))){t=li(s,t),s=M0(2),o=Ra(n,s,2),o!==null&&(b0(s,o,n,t),Pn(o,2),Ii(o));break}}n=n.return}}function Zf(t,n,s){var o=t.pingCache;if(o===null){o=t.pingCache=new Gy;var u=new Set;o.set(n,u)}else u=o.get(n),u===void 0&&(u=new Set,o.set(n,u));u.has(s)||(Vf=!0,u.add(s),t=qy.bind(null,t,n,s),n.then(t,t))}function qy(t,n,s){var o=t.pingCache;o!==null&&o.delete(n),t.pingedLanes|=t.suspendedLanes&s,t.warmLanes&=~s,Kt===t&&(bt&s)===s&&(sn===4||sn===3&&(bt&62914560)===bt&&300>w()-Kl?(Pt&2)===0&&fr(t,0):Gf|=s,cr===bt&&(cr=0)),Ii(t)}function Mg(t,n){n===0&&(n=Ht()),t=cs(t,n),t!==null&&(Pn(t,n),Ii(t))}function Yy(t){var n=t.memoizedState,s=0;n!==null&&(s=n.retryLane),Mg(t,s)}function Zy(t,n){var s=0;switch(t.tag){case 31:case 13:var o=t.stateNode,u=t.memoizedState;u!==null&&(s=u.retryLane);break;case 19:o=t.stateNode;break;case 22:o=t.stateNode._retryCache;break;default:throw Error(a(314))}o!==null&&o.delete(n),Mg(t,s)}function Ky(t,n){return Ue(t,n)}var ic=null,dr=null,Kf=!1,ac=!1,Qf=!1,Ba=0;function Ii(t){t!==dr&&t.next===null&&(dr===null?ic=dr=t:dr=dr.next=t),ac=!0,Kf||(Kf=!0,Jy())}function No(t,n){if(!Qf&&ac){Qf=!0;do for(var s=!1,o=ic;o!==null;){if(t!==0){var u=o.pendingLanes;if(u===0)var d=0;else{var S=o.suspendedLanes,C=o.pingedLanes;d=(1<<31-Ie(42|t)+1)-1,d&=u&~(S&~C),d=d&201326741?d&201326741|1:d?d|2:0}d!==0&&(s=!0,Ag(o,d))}else d=bt,d=_e(o,o===Kt?d:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),(d&3)===0||Ge(o,d)||(s=!0,Ag(o,d));o=o.next}while(s);Qf=!1}}function Qy(){bg()}function bg(){ac=Kf=!1;var t=0;Ba!==0&&lS()&&(t=Ba);for(var n=w(),s=null,o=ic;o!==null;){var u=o.next,d=Eg(o,n);d===0?(o.next=null,s===null?ic=u:s.next=u,u===null&&(dr=s)):(s=o,(t!==0||(d&3)!==0)&&(ac=!0)),o=u}_n!==0&&_n!==5||No(t),Ba!==0&&(Ba=0)}function Eg(t,n){for(var s=t.suspendedLanes,o=t.pingedLanes,u=t.expirationTimes,d=t.pendingLanes&-62914561;0<d;){var S=31-Ie(d),C=1<<S,V=u[S];V===-1?((C&s)===0||(C&o)!==0)&&(u[S]=rt(C,n)):V<=n&&(t.expiredLanes|=C),d&=~C}if(n=Kt,s=bt,s=_e(t,t===n?s:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o=t.callbackNode,s===0||t===n&&(Vt===2||Vt===9)||t.cancelPendingCommit!==null)return o!==null&&o!==null&&St(o),t.callbackNode=null,t.callbackPriority=0;if((s&3)===0||Ge(t,s)){if(n=s&-s,n===t.callbackPriority)return n;switch(o!==null&&St(o),Is(s)){case 2:case 8:s=Se;break;case 32:s=he;break;case 268435456:s=we;break;default:s=he}return o=Tg.bind(null,t),s=Ue(s,o),t.callbackPriority=n,t.callbackNode=s,n}return o!==null&&o!==null&&St(o),t.callbackPriority=2,t.callbackNode=null,2}function Tg(t,n){if(_n!==0&&_n!==5)return t.callbackNode=null,t.callbackPriority=0,null;var s=t.callbackNode;if(nc()&&t.callbackNode!==s)return null;var o=bt;return o=_e(t,t===Kt?o:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o===0?null:(rg(t,o,n),Eg(t,w()),t.callbackNode!=null&&t.callbackNode===s?Tg.bind(null,t):null)}function Ag(t,n){if(nc())return null;rg(t,n,!0)}function Jy(){uS(function(){(Pt&6)!==0?Ue(pe,Qy):bg()})}function Jf(){if(Ba===0){var t=Js;t===0&&(t=Ae,Ae<<=1,(Ae&261888)===0&&(Ae=256)),Ba=t}return Ba}function wg(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:hl(""+t)}function Rg(t,n){var s=n.ownerDocument.createElement("input");return s.name=n.name,s.value=n.value,t.id&&s.setAttribute("form",t.id),n.parentNode.insertBefore(s,n),t=new FormData(t),s.parentNode.removeChild(s),t}function $y(t,n,s,o,u){if(n==="submit"&&s&&s.stateNode===u){var d=wg((u[En]||null).action),S=o.submitter;S&&(n=(n=S[En]||null)?wg(n.formAction):S.getAttribute("formAction"),n!==null&&(d=n,S=null));var C=new gl("action","action",null,o,u);t.push({event:C,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(Ba!==0){var V=S?Rg(u,S):new FormData(u);vf(s,{pending:!0,data:V,method:u.method,action:d},null,V)}}else typeof d=="function"&&(C.preventDefault(),V=S?Rg(u,S):new FormData(u),vf(s,{pending:!0,data:V,method:u.method,action:d},d,V))},currentTarget:u}]})}}for(var $f=0;$f<Ou.length;$f++){var eh=Ou[$f],eS=eh.toLowerCase(),tS=eh[0].toUpperCase()+eh.slice(1);Si(eS,"on"+tS)}Si(sm,"onAnimationEnd"),Si(rm,"onAnimationIteration"),Si(om,"onAnimationStart"),Si("dblclick","onDoubleClick"),Si("focusin","onFocus"),Si("focusout","onBlur"),Si(_y,"onTransitionRun"),Si(vy,"onTransitionStart"),Si(xy,"onTransitionCancel"),Si(lm,"onTransitionEnd"),Je("onMouseEnter",["mouseout","mouseover"]),Je("onMouseLeave",["mouseout","mouseover"]),Je("onPointerEnter",["pointerout","pointerover"]),Je("onPointerLeave",["pointerout","pointerover"]),ze("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),ze("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),ze("onBeforeInput",["compositionend","keypress","textInput","paste"]),ze("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),ze("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),ze("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Uo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),nS=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Uo));function Cg(t,n){n=(n&4)!==0;for(var s=0;s<t.length;s++){var o=t[s],u=o.event;o=o.listeners;e:{var d=void 0;if(n)for(var S=o.length-1;0<=S;S--){var C=o[S],V=C.instance,ae=C.currentTarget;if(C=C.listener,V!==d&&u.isPropagationStopped())break e;d=C,u.currentTarget=ae;try{d(u)}catch(de){xl(de)}u.currentTarget=null,d=V}else for(S=0;S<o.length;S++){if(C=o[S],V=C.instance,ae=C.currentTarget,C=C.listener,V!==d&&u.isPropagationStopped())break e;d=C,u.currentTarget=ae;try{d(u)}catch(de){xl(de)}u.currentTarget=null,d=V}}}}function vt(t,n){var s=n[Jr];s===void 0&&(s=n[Jr]=new Set);var o=t+"__bubble";s.has(o)||(Dg(n,t,2,!1),s.add(o))}function th(t,n,s){var o=0;n&&(o|=4),Dg(s,t,o,n)}var sc="_reactListening"+Math.random().toString(36).slice(2);function nh(t){if(!t[sc]){t[sc]=!0,Oe.forEach(function(s){s!=="selectionchange"&&(nS.has(s)||th(s,!1,t),th(s,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[sc]||(n[sc]=!0,th("selectionchange",!1,n))}}function Dg(t,n,s,o){switch(s_(n)){case 2:var u=DS;break;case 8:u=NS;break;default:u=_h}s=u.bind(null,n,s,t),u=void 0,!Su||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),o?u!==void 0?t.addEventListener(n,s,{capture:!0,passive:u}):t.addEventListener(n,s,!0):u!==void 0?t.addEventListener(n,s,{passive:u}):t.addEventListener(n,s,!1)}function ih(t,n,s,o,u){var d=o;if((n&1)===0&&(n&2)===0&&o!==null)e:for(;;){if(o===null)return;var S=o.tag;if(S===3||S===4){var C=o.stateNode.containerInfo;if(C===u)break;if(S===4)for(S=o.return;S!==null;){var V=S.tag;if((V===3||V===4)&&S.stateNode.containerInfo===u)return;S=S.return}for(;C!==null;){if(S=K(C),S===null)return;if(V=S.tag,V===5||V===6||V===26||V===27){o=d=S;continue e}C=C.parentNode}}o=o.return}Pp(function(){var ae=d,de=xu(s),ge=[];e:{var re=cm.get(t);if(re!==void 0){var ue=gl,ke=t;switch(t){case"keypress":if(pl(s)===0)break e;case"keydown":case"keyup":ue=Zx;break;case"focusin":ke="focus",ue=Tu;break;case"focusout":ke="blur",ue=Tu;break;case"beforeblur":case"afterblur":ue=Tu;break;case"click":if(s.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ue=Ip;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ue=Bx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ue=Jx;break;case sm:case rm:case om:ue=Hx;break;case lm:ue=ey;break;case"scroll":case"scrollend":ue=Px;break;case"wheel":ue=ny;break;case"copy":case"cut":case"paste":ue=Gx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ue=Hp;break;case"toggle":case"beforetoggle":ue=ay}var at=(n&4)!==0,Wt=!at&&(t==="scroll"||t==="scrollend"),Q=at?re!==null?re+"Capture":null:re;at=[];for(var j=ae,ie;j!==null;){var me=j;if(ie=me.stateNode,me=me.tag,me!==5&&me!==26&&me!==27||ie===null||Q===null||(me=$r(j,Q),me!=null&&at.push(Lo(j,me,ie))),Wt)break;j=j.return}0<at.length&&(re=new ue(re,ke,null,s,de),ge.push({event:re,listeners:at}))}}if((n&7)===0){e:{if(re=t==="mouseover"||t==="pointerover",ue=t==="mouseout"||t==="pointerout",re&&s!==vu&&(ke=s.relatedTarget||s.fromElement)&&(K(ke)||ke[ya]))break e;if((ue||re)&&(re=de.window===de?de:(re=de.ownerDocument)?re.defaultView||re.parentWindow:window,ue?(ke=s.relatedTarget||s.toElement,ue=ae,ke=ke?K(ke):null,ke!==null&&(Wt=c(ke),at=ke.tag,ke!==Wt||at!==5&&at!==27&&at!==6)&&(ke=null)):(ue=null,ke=ae),ue!==ke)){if(at=Ip,me="onMouseLeave",Q="onMouseEnter",j="mouse",(t==="pointerout"||t==="pointerover")&&(at=Hp,me="onPointerLeave",Q="onPointerEnter",j="pointer"),Wt=ue==null?re:ce(ue),ie=ke==null?re:ce(ke),re=new at(me,j+"leave",ue,s,de),re.target=Wt,re.relatedTarget=ie,me=null,K(de)===ae&&(at=new at(Q,j+"enter",ke,s,de),at.target=ie,at.relatedTarget=Wt,me=at),Wt=me,ue&&ke)t:{for(at=iS,Q=ue,j=ke,ie=0,me=Q;me;me=at(me))ie++;me=0;for(var et=j;et;et=at(et))me++;for(;0<ie-me;)Q=at(Q),ie--;for(;0<me-ie;)j=at(j),me--;for(;ie--;){if(Q===j||j!==null&&Q===j.alternate){at=Q;break t}Q=at(Q),j=at(j)}at=null}else at=null;ue!==null&&Ng(ge,re,ue,at,!1),ke!==null&&Wt!==null&&Ng(ge,Wt,ke,at,!0)}}e:{if(re=ae?ce(ae):window,ue=re.nodeName&&re.nodeName.toLowerCase(),ue==="select"||ue==="input"&&re.type==="file")var Nt=Yp;else if(Wp(re))if(Zp)Nt=py;else{Nt=hy;var qe=fy}else ue=re.nodeName,!ue||ue.toLowerCase()!=="input"||re.type!=="checkbox"&&re.type!=="radio"?ae&&_u(ae.elementType)&&(Nt=Yp):Nt=dy;if(Nt&&(Nt=Nt(t,ae))){qp(ge,Nt,s,de);break e}qe&&qe(t,re,ae),t==="focusout"&&ae&&re.type==="number"&&ae.memoizedProps.value!=null&&gn(re,"number",re.value)}switch(qe=ae?ce(ae):window,t){case"focusin":(Wp(qe)||qe.contentEditable==="true")&&(js=qe,Nu=ae,oo=null);break;case"focusout":oo=Nu=js=null;break;case"mousedown":Uu=!0;break;case"contextmenu":case"mouseup":case"dragend":Uu=!1,im(ge,s,de);break;case"selectionchange":if(gy)break;case"keydown":case"keyup":im(ge,s,de)}var ut;if(wu)e:{switch(t){case"compositionstart":var Et="onCompositionStart";break e;case"compositionend":Et="onCompositionEnd";break e;case"compositionupdate":Et="onCompositionUpdate";break e}Et=void 0}else ks?jp(t,s)&&(Et="onCompositionEnd"):t==="keydown"&&s.keyCode===229&&(Et="onCompositionStart");Et&&(Vp&&s.locale!=="ko"&&(ks||Et!=="onCompositionStart"?Et==="onCompositionEnd"&&ks&&(ut=zp()):(Sa=de,Mu="value"in Sa?Sa.value:Sa.textContent,ks=!0)),qe=rc(ae,Et),0<qe.length&&(Et=new Fp(Et,t,null,s,de),ge.push({event:Et,listeners:qe}),ut?Et.data=ut:(ut=Xp(s),ut!==null&&(Et.data=ut)))),(ut=ry?oy(t,s):ly(t,s))&&(Et=rc(ae,"onBeforeInput"),0<Et.length&&(qe=new Fp("onBeforeInput","beforeinput",null,s,de),ge.push({event:qe,listeners:Et}),qe.data=ut)),$y(ge,t,ae,s,de)}Cg(ge,n)})}function Lo(t,n,s){return{instance:t,listener:n,currentTarget:s}}function rc(t,n){for(var s=n+"Capture",o=[];t!==null;){var u=t,d=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||d===null||(u=$r(t,s),u!=null&&o.unshift(Lo(t,u,d)),u=$r(t,n),u!=null&&o.push(Lo(t,u,d))),t.tag===3)return o;t=t.return}return[]}function iS(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Ng(t,n,s,o,u){for(var d=n._reactName,S=[];s!==null&&s!==o;){var C=s,V=C.alternate,ae=C.stateNode;if(C=C.tag,V!==null&&V===o)break;C!==5&&C!==26&&C!==27||ae===null||(V=ae,u?(ae=$r(s,d),ae!=null&&S.unshift(Lo(s,ae,V))):u||(ae=$r(s,d),ae!=null&&S.push(Lo(s,ae,V)))),s=s.return}S.length!==0&&t.push({event:n,listeners:S})}var aS=/\r\n?/g,sS=/\u0000|\uFFFD/g;function Ug(t){return(typeof t=="string"?t:""+t).replace(aS,`
`).replace(sS,"")}function Lg(t,n){return n=Ug(n),Ug(t)===n}function Xt(t,n,s,o,u,d){switch(s){case"children":typeof o=="string"?n==="body"||n==="textarea"&&o===""||Hs(t,o):(typeof o=="number"||typeof o=="bigint")&&n!=="body"&&Hs(t,""+o);break;case"className":Ft(t,"class",o);break;case"tabIndex":Ft(t,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":Ft(t,s,o);break;case"style":Lp(t,o,d);break;case"data":if(n!=="object"){Ft(t,"data",o);break}case"src":case"href":if(o===""&&(n!=="a"||s!=="href")){t.removeAttribute(s);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(s);break}o=hl(""+o),t.setAttribute(s,o);break;case"action":case"formAction":if(typeof o=="function"){t.setAttribute(s,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof d=="function"&&(s==="formAction"?(n!=="input"&&Xt(t,n,"name",u.name,u,null),Xt(t,n,"formEncType",u.formEncType,u,null),Xt(t,n,"formMethod",u.formMethod,u,null),Xt(t,n,"formTarget",u.formTarget,u,null)):(Xt(t,n,"encType",u.encType,u,null),Xt(t,n,"method",u.method,u,null),Xt(t,n,"target",u.target,u,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(s);break}o=hl(""+o),t.setAttribute(s,o);break;case"onClick":o!=null&&(t.onclick=Wi);break;case"onScroll":o!=null&&vt("scroll",t);break;case"onScrollEnd":o!=null&&vt("scrollend",t);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(a(61));if(s=o.__html,s!=null){if(u.children!=null)throw Error(a(60));t.innerHTML=s}}break;case"multiple":t.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"muted":t.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){t.removeAttribute("xlink:href");break}s=hl(""+o),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",s);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(s,""+o):t.removeAttribute(s);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(s,""):t.removeAttribute(s);break;case"capture":case"download":o===!0?t.setAttribute(s,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(s,o):t.removeAttribute(s);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?t.setAttribute(s,o):t.removeAttribute(s);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?t.removeAttribute(s):t.setAttribute(s,o);break;case"popover":vt("beforetoggle",t),vt("toggle",t),Zt(t,"popover",o);break;case"xlinkActuate":gt(t,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":gt(t,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":gt(t,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":gt(t,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":gt(t,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":gt(t,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":gt(t,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":gt(t,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":gt(t,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":Zt(t,"is",o);break;case"innerText":case"textContent":break;default:(!(2<s.length)||s[0]!=="o"&&s[0]!=="O"||s[1]!=="n"&&s[1]!=="N")&&(s=Lx.get(s)||s,Zt(t,s,o))}}function ah(t,n,s,o,u,d){switch(s){case"style":Lp(t,o,d);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(a(61));if(s=o.__html,s!=null){if(u.children!=null)throw Error(a(60));t.innerHTML=s}}break;case"children":typeof o=="string"?Hs(t,o):(typeof o=="number"||typeof o=="bigint")&&Hs(t,""+o);break;case"onScroll":o!=null&&vt("scroll",t);break;case"onScrollEnd":o!=null&&vt("scrollend",t);break;case"onClick":o!=null&&(t.onclick=Wi);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Xe.hasOwnProperty(s))e:{if(s[0]==="o"&&s[1]==="n"&&(u=s.endsWith("Capture"),n=s.slice(2,u?s.length-7:void 0),d=t[En]||null,d=d!=null?d[s]:null,typeof d=="function"&&t.removeEventListener(n,d,u),typeof o=="function")){typeof d!="function"&&d!==null&&(s in t?t[s]=null:t.hasAttribute(s)&&t.removeAttribute(s)),t.addEventListener(n,o,u);break e}s in t?t[s]=o:o===!0?t.setAttribute(s,""):Zt(t,s,o)}}}function Cn(t,n,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":vt("error",t),vt("load",t);var o=!1,u=!1,d;for(d in s)if(s.hasOwnProperty(d)){var S=s[d];if(S!=null)switch(d){case"src":o=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(a(137,n));default:Xt(t,n,d,S,s,null)}}u&&Xt(t,n,"srcSet",s.srcSet,s,null),o&&Xt(t,n,"src",s.src,s,null);return;case"input":vt("invalid",t);var C=d=S=u=null,V=null,ae=null;for(o in s)if(s.hasOwnProperty(o)){var de=s[o];if(de!=null)switch(o){case"name":u=de;break;case"type":S=de;break;case"checked":V=de;break;case"defaultChecked":ae=de;break;case"value":d=de;break;case"defaultValue":C=de;break;case"children":case"dangerouslySetInnerHTML":if(de!=null)throw Error(a(137,n));break;default:Xt(t,n,o,de,s,null)}}zn(t,d,C,V,ae,S,u,!1);return;case"select":vt("invalid",t),o=S=d=null;for(u in s)if(s.hasOwnProperty(u)&&(C=s[u],C!=null))switch(u){case"value":d=C;break;case"defaultValue":S=C;break;case"multiple":o=C;default:Xt(t,n,u,C,s,null)}n=d,s=S,t.multiple=!!o,n!=null?rn(t,!!o,n,!1):s!=null&&rn(t,!!o,s,!0);return;case"textarea":vt("invalid",t),d=u=o=null;for(S in s)if(s.hasOwnProperty(S)&&(C=s[S],C!=null))switch(S){case"value":o=C;break;case"defaultValue":u=C;break;case"children":d=C;break;case"dangerouslySetInnerHTML":if(C!=null)throw Error(a(91));break;default:Xt(t,n,S,C,s,null)}Oi(t,o,u,d);return;case"option":for(V in s)if(s.hasOwnProperty(V)&&(o=s[V],o!=null))switch(V){case"selected":t.selected=o&&typeof o!="function"&&typeof o!="symbol";break;default:Xt(t,n,V,o,s,null)}return;case"dialog":vt("beforetoggle",t),vt("toggle",t),vt("cancel",t),vt("close",t);break;case"iframe":case"object":vt("load",t);break;case"video":case"audio":for(o=0;o<Uo.length;o++)vt(Uo[o],t);break;case"image":vt("error",t),vt("load",t);break;case"details":vt("toggle",t);break;case"embed":case"source":case"link":vt("error",t),vt("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(ae in s)if(s.hasOwnProperty(ae)&&(o=s[ae],o!=null))switch(ae){case"children":case"dangerouslySetInnerHTML":throw Error(a(137,n));default:Xt(t,n,ae,o,s,null)}return;default:if(_u(n)){for(de in s)s.hasOwnProperty(de)&&(o=s[de],o!==void 0&&ah(t,n,de,o,s,void 0));return}}for(C in s)s.hasOwnProperty(C)&&(o=s[C],o!=null&&Xt(t,n,C,o,s,null))}function rS(t,n,s,o){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,d=null,S=null,C=null,V=null,ae=null,de=null;for(ue in s){var ge=s[ue];if(s.hasOwnProperty(ue)&&ge!=null)switch(ue){case"checked":break;case"value":break;case"defaultValue":V=ge;default:o.hasOwnProperty(ue)||Xt(t,n,ue,null,o,ge)}}for(var re in o){var ue=o[re];if(ge=s[re],o.hasOwnProperty(re)&&(ue!=null||ge!=null))switch(re){case"type":d=ue;break;case"name":u=ue;break;case"checked":ae=ue;break;case"defaultChecked":de=ue;break;case"value":S=ue;break;case"defaultValue":C=ue;break;case"children":case"dangerouslySetInnerHTML":if(ue!=null)throw Error(a(137,n));break;default:ue!==ge&&Xt(t,n,re,ue,o,ge)}}Nn(t,S,C,V,ae,de,d,u);return;case"select":ue=S=C=re=null;for(d in s)if(V=s[d],s.hasOwnProperty(d)&&V!=null)switch(d){case"value":break;case"multiple":ue=V;default:o.hasOwnProperty(d)||Xt(t,n,d,null,o,V)}for(u in o)if(d=o[u],V=s[u],o.hasOwnProperty(u)&&(d!=null||V!=null))switch(u){case"value":re=d;break;case"defaultValue":C=d;break;case"multiple":S=d;default:d!==V&&Xt(t,n,u,d,o,V)}n=C,s=S,o=ue,re!=null?rn(t,!!s,re,!1):!!o!=!!s&&(n!=null?rn(t,!!s,n,!0):rn(t,!!s,s?[]:"",!1));return;case"textarea":ue=re=null;for(C in s)if(u=s[C],s.hasOwnProperty(C)&&u!=null&&!o.hasOwnProperty(C))switch(C){case"value":break;case"children":break;default:Xt(t,n,C,null,o,u)}for(S in o)if(u=o[S],d=s[S],o.hasOwnProperty(S)&&(u!=null||d!=null))switch(S){case"value":re=u;break;case"defaultValue":ue=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(a(91));break;default:u!==d&&Xt(t,n,S,u,o,d)}Fs(t,re,ue);return;case"option":for(var ke in s)if(re=s[ke],s.hasOwnProperty(ke)&&re!=null&&!o.hasOwnProperty(ke))switch(ke){case"selected":t.selected=!1;break;default:Xt(t,n,ke,null,o,re)}for(V in o)if(re=o[V],ue=s[V],o.hasOwnProperty(V)&&re!==ue&&(re!=null||ue!=null))switch(V){case"selected":t.selected=re&&typeof re!="function"&&typeof re!="symbol";break;default:Xt(t,n,V,re,o,ue)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var at in s)re=s[at],s.hasOwnProperty(at)&&re!=null&&!o.hasOwnProperty(at)&&Xt(t,n,at,null,o,re);for(ae in o)if(re=o[ae],ue=s[ae],o.hasOwnProperty(ae)&&re!==ue&&(re!=null||ue!=null))switch(ae){case"children":case"dangerouslySetInnerHTML":if(re!=null)throw Error(a(137,n));break;default:Xt(t,n,ae,re,o,ue)}return;default:if(_u(n)){for(var Wt in s)re=s[Wt],s.hasOwnProperty(Wt)&&re!==void 0&&!o.hasOwnProperty(Wt)&&ah(t,n,Wt,void 0,o,re);for(de in o)re=o[de],ue=s[de],!o.hasOwnProperty(de)||re===ue||re===void 0&&ue===void 0||ah(t,n,de,re,o,ue);return}}for(var Q in s)re=s[Q],s.hasOwnProperty(Q)&&re!=null&&!o.hasOwnProperty(Q)&&Xt(t,n,Q,null,o,re);for(ge in o)re=o[ge],ue=s[ge],!o.hasOwnProperty(ge)||re===ue||re==null&&ue==null||Xt(t,n,ge,re,o,ue)}function Og(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function oS(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,s=performance.getEntriesByType("resource"),o=0;o<s.length;o++){var u=s[o],d=u.transferSize,S=u.initiatorType,C=u.duration;if(d&&C&&Og(S)){for(S=0,C=u.responseEnd,o+=1;o<s.length;o++){var V=s[o],ae=V.startTime;if(ae>C)break;var de=V.transferSize,ge=V.initiatorType;de&&Og(ge)&&(V=V.responseEnd,S+=de*(V<C?1:(C-ae)/(V-ae)))}if(--o,n+=8*(d+S)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var sh=null,rh=null;function oc(t){return t.nodeType===9?t:t.ownerDocument}function Pg(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function zg(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function oh(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var lh=null;function lS(){var t=window.event;return t&&t.type==="popstate"?t===lh?!1:(lh=t,!0):(lh=null,!1)}var Bg=typeof setTimeout=="function"?setTimeout:void 0,cS=typeof clearTimeout=="function"?clearTimeout:void 0,Ig=typeof Promise=="function"?Promise:void 0,uS=typeof queueMicrotask=="function"?queueMicrotask:typeof Ig<"u"?function(t){return Ig.resolve(null).then(t).catch(fS)}:Bg;function fS(t){setTimeout(function(){throw t})}function Ia(t){return t==="head"}function Fg(t,n){var s=n,o=0;do{var u=s.nextSibling;if(t.removeChild(s),u&&u.nodeType===8)if(s=u.data,s==="/$"||s==="/&"){if(o===0){t.removeChild(u),_r(n);return}o--}else if(s==="$"||s==="$?"||s==="$~"||s==="$!"||s==="&")o++;else if(s==="html")Oo(t.ownerDocument.documentElement);else if(s==="head"){s=t.ownerDocument.head,Oo(s);for(var d=s.firstChild;d;){var S=d.nextSibling,C=d.nodeName;d[as]||C==="SCRIPT"||C==="STYLE"||C==="LINK"&&d.rel.toLowerCase()==="stylesheet"||s.removeChild(d),d=S}}else s==="body"&&Oo(t.ownerDocument.body);s=u}while(s);_r(n)}function Hg(t,n){var s=t;t=0;do{var o=s.nextSibling;if(s.nodeType===1?n?(s._stashedDisplay=s.style.display,s.style.display="none"):(s.style.display=s._stashedDisplay||"",s.getAttribute("style")===""&&s.removeAttribute("style")):s.nodeType===3&&(n?(s._stashedText=s.nodeValue,s.nodeValue=""):s.nodeValue=s._stashedText||""),o&&o.nodeType===8)if(s=o.data,s==="/$"){if(t===0)break;t--}else s!=="$"&&s!=="$?"&&s!=="$~"&&s!=="$!"||t++;s=o}while(s)}function ch(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var s=n;switch(n=n.nextSibling,s.nodeName){case"HTML":case"HEAD":case"BODY":ch(s),D(s);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(s.rel.toLowerCase()==="stylesheet")continue}t.removeChild(s)}}function hS(t,n,s,o){for(;t.nodeType===1;){var u=s;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!o&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(o){if(!t[as])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(d=t.getAttribute("rel"),d==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(d!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(d=t.getAttribute("src"),(d!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&d&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var d=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===d)return t}else return t;if(t=di(t.nextSibling),t===null)break}return null}function dS(t,n,s){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!s||(t=di(t.nextSibling),t===null))return null;return t}function Vg(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=di(t.nextSibling),t===null))return null;return t}function uh(t){return t.data==="$?"||t.data==="$~"}function fh(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function pS(t,n){var s=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||s.readyState!=="loading")n();else{var o=function(){n(),s.removeEventListener("DOMContentLoaded",o)};s.addEventListener("DOMContentLoaded",o),t._reactRetry=o}}function di(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var hh=null;function Gg(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var s=t.data;if(s==="/$"||s==="/&"){if(n===0)return di(t.nextSibling);n--}else s!=="$"&&s!=="$!"&&s!=="$?"&&s!=="$~"&&s!=="&"||n++}t=t.nextSibling}return null}function kg(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var s=t.data;if(s==="$"||s==="$!"||s==="$?"||s==="$~"||s==="&"){if(n===0)return t;n--}else s!=="/$"&&s!=="/&"||n++}t=t.previousSibling}return null}function jg(t,n,s){switch(n=oc(s),t){case"html":if(t=n.documentElement,!t)throw Error(a(452));return t;case"head":if(t=n.head,!t)throw Error(a(453));return t;case"body":if(t=n.body,!t)throw Error(a(454));return t;default:throw Error(a(451))}}function Oo(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);D(t)}var pi=new Map,Xg=new Set;function lc(t){return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var la=k.d;k.d={f:mS,r:gS,D:_S,C:vS,L:xS,m:yS,X:MS,S:SS,M:bS};function mS(){var t=la.f(),n=$l();return t||n}function gS(t){var n=le(t);n!==null&&n.tag===5&&n.type==="form"?l0(n):la.r(t)}var pr=typeof document>"u"?null:document;function Wg(t,n,s){var o=pr;if(o&&typeof n=="string"&&n){var u=Mt(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof s=="string"&&(u+='[crossorigin="'+s+'"]'),Xg.has(u)||(Xg.add(u),t={rel:t,crossOrigin:s,href:n},o.querySelector(u)===null&&(n=o.createElement("link"),Cn(n,"link",t),ye(n),o.head.appendChild(n)))}}function _S(t){la.D(t),Wg("dns-prefetch",t,null)}function vS(t,n){la.C(t,n),Wg("preconnect",t,n)}function xS(t,n,s){la.L(t,n,s);var o=pr;if(o&&t&&n){var u='link[rel="preload"][as="'+Mt(n)+'"]';n==="image"&&s&&s.imageSrcSet?(u+='[imagesrcset="'+Mt(s.imageSrcSet)+'"]',typeof s.imageSizes=="string"&&(u+='[imagesizes="'+Mt(s.imageSizes)+'"]')):u+='[href="'+Mt(t)+'"]';var d=u;switch(n){case"style":d=mr(t);break;case"script":d=gr(t)}pi.has(d)||(t=_({rel:"preload",href:n==="image"&&s&&s.imageSrcSet?void 0:t,as:n},s),pi.set(d,t),o.querySelector(u)!==null||n==="style"&&o.querySelector(Po(d))||n==="script"&&o.querySelector(zo(d))||(n=o.createElement("link"),Cn(n,"link",t),ye(n),o.head.appendChild(n)))}}function yS(t,n){la.m(t,n);var s=pr;if(s&&t){var o=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+Mt(o)+'"][href="'+Mt(t)+'"]',d=u;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":d=gr(t)}if(!pi.has(d)&&(t=_({rel:"modulepreload",href:t},n),pi.set(d,t),s.querySelector(u)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(s.querySelector(zo(d)))return}o=s.createElement("link"),Cn(o,"link",t),ye(o),s.head.appendChild(o)}}}function SS(t,n,s){la.S(t,n,s);var o=pr;if(o&&t){var u=J(o).hoistableStyles,d=mr(t);n=n||"default";var S=u.get(d);if(!S){var C={loading:0,preload:null};if(S=o.querySelector(Po(d)))C.loading=5;else{t=_({rel:"stylesheet",href:t,"data-precedence":n},s),(s=pi.get(d))&&dh(t,s);var V=S=o.createElement("link");ye(V),Cn(V,"link",t),V._p=new Promise(function(ae,de){V.onload=ae,V.onerror=de}),V.addEventListener("load",function(){C.loading|=1}),V.addEventListener("error",function(){C.loading|=2}),C.loading|=4,cc(S,n,o)}S={type:"stylesheet",instance:S,count:1,state:C},u.set(d,S)}}}function MS(t,n){la.X(t,n);var s=pr;if(s&&t){var o=J(s).hoistableScripts,u=gr(t),d=o.get(u);d||(d=s.querySelector(zo(u)),d||(t=_({src:t,async:!0},n),(n=pi.get(u))&&ph(t,n),d=s.createElement("script"),ye(d),Cn(d,"link",t),s.head.appendChild(d)),d={type:"script",instance:d,count:1,state:null},o.set(u,d))}}function bS(t,n){la.M(t,n);var s=pr;if(s&&t){var o=J(s).hoistableScripts,u=gr(t),d=o.get(u);d||(d=s.querySelector(zo(u)),d||(t=_({src:t,async:!0,type:"module"},n),(n=pi.get(u))&&ph(t,n),d=s.createElement("script"),ye(d),Cn(d,"link",t),s.head.appendChild(d)),d={type:"script",instance:d,count:1,state:null},o.set(u,d))}}function qg(t,n,s,o){var u=(u=se.current)?lc(u):null;if(!u)throw Error(a(446));switch(t){case"meta":case"title":return null;case"style":return typeof s.precedence=="string"&&typeof s.href=="string"?(n=mr(s.href),s=J(u).hoistableStyles,o=s.get(n),o||(o={type:"style",instance:null,count:0,state:null},s.set(n,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(s.rel==="stylesheet"&&typeof s.href=="string"&&typeof s.precedence=="string"){t=mr(s.href);var d=J(u).hoistableStyles,S=d.get(t);if(S||(u=u.ownerDocument||u,S={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},d.set(t,S),(d=u.querySelector(Po(t)))&&!d._p&&(S.instance=d,S.state.loading=5),pi.has(t)||(s={rel:"preload",as:"style",href:s.href,crossOrigin:s.crossOrigin,integrity:s.integrity,media:s.media,hrefLang:s.hrefLang,referrerPolicy:s.referrerPolicy},pi.set(t,s),d||ES(u,t,s,S.state))),n&&o===null)throw Error(a(528,""));return S}if(n&&o!==null)throw Error(a(529,""));return null;case"script":return n=s.async,s=s.src,typeof s=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(n=gr(s),s=J(u).hoistableScripts,o=s.get(n),o||(o={type:"script",instance:null,count:0,state:null},s.set(n,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(a(444,t))}}function mr(t){return'href="'+Mt(t)+'"'}function Po(t){return'link[rel="stylesheet"]['+t+"]"}function Yg(t){return _({},t,{"data-precedence":t.precedence,precedence:null})}function ES(t,n,s,o){t.querySelector('link[rel="preload"][as="style"]['+n+"]")?o.loading=1:(n=t.createElement("link"),o.preload=n,n.addEventListener("load",function(){return o.loading|=1}),n.addEventListener("error",function(){return o.loading|=2}),Cn(n,"link",s),ye(n),t.head.appendChild(n))}function gr(t){return'[src="'+Mt(t)+'"]'}function zo(t){return"script[async]"+t}function Zg(t,n,s){if(n.count++,n.instance===null)switch(n.type){case"style":var o=t.querySelector('style[data-href~="'+Mt(s.href)+'"]');if(o)return n.instance=o,ye(o),o;var u=_({},s,{"data-href":s.href,"data-precedence":s.precedence,href:null,precedence:null});return o=(t.ownerDocument||t).createElement("style"),ye(o),Cn(o,"style",u),cc(o,s.precedence,t),n.instance=o;case"stylesheet":u=mr(s.href);var d=t.querySelector(Po(u));if(d)return n.state.loading|=4,n.instance=d,ye(d),d;o=Yg(s),(u=pi.get(u))&&dh(o,u),d=(t.ownerDocument||t).createElement("link"),ye(d);var S=d;return S._p=new Promise(function(C,V){S.onload=C,S.onerror=V}),Cn(d,"link",o),n.state.loading|=4,cc(d,s.precedence,t),n.instance=d;case"script":return d=gr(s.src),(u=t.querySelector(zo(d)))?(n.instance=u,ye(u),u):(o=s,(u=pi.get(d))&&(o=_({},s),ph(o,u)),t=t.ownerDocument||t,u=t.createElement("script"),ye(u),Cn(u,"link",o),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(a(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(o=n.instance,n.state.loading|=4,cc(o,s.precedence,t));return n.instance}function cc(t,n,s){for(var o=s.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=o.length?o[o.length-1]:null,d=u,S=0;S<o.length;S++){var C=o[S];if(C.dataset.precedence===n)d=C;else if(d!==u)break}d?d.parentNode.insertBefore(t,d.nextSibling):(n=s.nodeType===9?s.head:s,n.insertBefore(t,n.firstChild))}function dh(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function ph(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var uc=null;function Kg(t,n,s){if(uc===null){var o=new Map,u=uc=new Map;u.set(s,o)}else u=uc,o=u.get(s),o||(o=new Map,u.set(s,o));if(o.has(t))return o;for(o.set(t,null),s=s.getElementsByTagName(t),u=0;u<s.length;u++){var d=s[u];if(!(d[as]||d[cn]||t==="link"&&d.getAttribute("rel")==="stylesheet")&&d.namespaceURI!=="http://www.w3.org/2000/svg"){var S=d.getAttribute(n)||"";S=t+S;var C=o.get(S);C?C.push(d):o.set(S,[d])}}return o}function Qg(t,n,s){t=t.ownerDocument||t,t.head.insertBefore(s,n==="title"?t.querySelector("head > title"):null)}function TS(t,n,s){if(s===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Jg(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function AS(t,n,s,o){if(s.type==="stylesheet"&&(typeof o.media!="string"||matchMedia(o.media).matches!==!1)&&(s.state.loading&4)===0){if(s.instance===null){var u=mr(o.href),d=n.querySelector(Po(u));if(d){n=d._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=fc.bind(t),n.then(t,t)),s.state.loading|=4,s.instance=d,ye(d);return}d=n.ownerDocument||n,o=Yg(o),(u=pi.get(u))&&dh(o,u),d=d.createElement("link"),ye(d);var S=d;S._p=new Promise(function(C,V){S.onload=C,S.onerror=V}),Cn(d,"link",o),s.instance=d}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(s,n),(n=s.state.preload)&&(s.state.loading&3)===0&&(t.count++,s=fc.bind(t),n.addEventListener("load",s),n.addEventListener("error",s))}}var mh=0;function wS(t,n){return t.stylesheets&&t.count===0&&dc(t,t.stylesheets),0<t.count||0<t.imgCount?function(s){var o=setTimeout(function(){if(t.stylesheets&&dc(t,t.stylesheets),t.unsuspend){var d=t.unsuspend;t.unsuspend=null,d()}},6e4+n);0<t.imgBytes&&mh===0&&(mh=62500*oS());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&dc(t,t.stylesheets),t.unsuspend)){var d=t.unsuspend;t.unsuspend=null,d()}},(t.imgBytes>mh?50:800)+n);return t.unsuspend=s,function(){t.unsuspend=null,clearTimeout(o),clearTimeout(u)}}:null}function fc(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)dc(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var hc=null;function dc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,hc=new Map,n.forEach(RS,t),hc=null,fc.call(t))}function RS(t,n){if(!(n.state.loading&4)){var s=hc.get(t);if(s)var o=s.get(null);else{s=new Map,hc.set(t,s);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),d=0;d<u.length;d++){var S=u[d];(S.nodeName==="LINK"||S.getAttribute("media")!=="not all")&&(s.set(S.dataset.precedence,S),o=S)}o&&s.set(null,o)}u=n.instance,S=u.getAttribute("data-precedence"),d=s.get(S)||o,d===o&&s.set(null,u),s.set(S,u),this.count++,o=fc.bind(this),u.addEventListener("load",o),u.addEventListener("error",o),d?d.parentNode.insertBefore(u,d.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var Bo={$$typeof:U,Provider:null,Consumer:null,_currentValue:Y,_currentValue2:Y,_threadCount:0};function CS(t,n,s,o,u,d,S,C,V){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Rt(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Rt(0),this.hiddenUpdates=Rt(null),this.identifierPrefix=o,this.onUncaughtError=u,this.onCaughtError=d,this.onRecoverableError=S,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=V,this.incompleteTransitions=new Map}function $g(t,n,s,o,u,d,S,C,V,ae,de,ge){return t=new CS(t,n,s,S,V,ae,de,ge,C),n=1,d===!0&&(n|=24),d=Kn(3,null,null,n),t.current=d,d.stateNode=t,n=qu(),n.refCount++,t.pooledCache=n,n.refCount++,d.memoizedState={element:o,isDehydrated:s,cache:n},Qu(d),t}function e_(t){return t?(t=qs,t):qs}function t_(t,n,s,o,u,d){u=e_(u),o.context===null?o.context=u:o.pendingContext=u,o=wa(n),o.payload={element:s},d=d===void 0?null:d,d!==null&&(o.callback=d),s=Ra(t,o,n),s!==null&&(Wn(s,t,n),mo(s,t,n))}function n_(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var s=t.retryLane;t.retryLane=s!==0&&s<n?s:n}}function gh(t,n){n_(t,n),(t=t.alternate)&&n_(t,n)}function i_(t){if(t.tag===13||t.tag===31){var n=cs(t,67108864);n!==null&&Wn(n,t,67108864),gh(t,67108864)}}function a_(t){if(t.tag===13||t.tag===31){var n=ti();n=Bs(n);var s=cs(t,n);s!==null&&Wn(s,t,n),gh(t,n)}}var pc=!0;function DS(t,n,s,o){var u=L.T;L.T=null;var d=k.p;try{k.p=2,_h(t,n,s,o)}finally{k.p=d,L.T=u}}function NS(t,n,s,o){var u=L.T;L.T=null;var d=k.p;try{k.p=8,_h(t,n,s,o)}finally{k.p=d,L.T=u}}function _h(t,n,s,o){if(pc){var u=vh(o);if(u===null)ih(t,n,o,mc,s),r_(t,o);else if(LS(u,t,n,s,o))o.stopPropagation();else if(r_(t,o),n&4&&-1<US.indexOf(t)){for(;u!==null;){var d=le(u);if(d!==null)switch(d.tag){case 3:if(d=d.stateNode,d.current.memoizedState.isDehydrated){var S=be(d.pendingLanes);if(S!==0){var C=d;for(C.pendingLanes|=2,C.entangledLanes|=2;S;){var V=1<<31-Ie(S);C.entanglements[1]|=V,S&=~V}Ii(d),(Pt&6)===0&&(Ql=w()+500,No(0))}}break;case 31:case 13:C=cs(d,2),C!==null&&Wn(C,d,2),$l(),gh(d,2)}if(d=vh(o),d===null&&ih(t,n,o,mc,s),d===u)break;u=d}u!==null&&o.stopPropagation()}else ih(t,n,o,null,s)}}function vh(t){return t=xu(t),xh(t)}var mc=null;function xh(t){if(mc=null,t=K(t),t!==null){var n=c(t);if(n===null)t=null;else{var s=n.tag;if(s===13){if(t=f(n),t!==null)return t;t=null}else if(s===31){if(t=h(n),t!==null)return t;t=null}else if(s===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return mc=t,null}function s_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(ne()){case pe:return 2;case Se:return 8;case he:case Ke:return 32;case we:return 268435456;default:return 32}default:return 32}}var yh=!1,Fa=null,Ha=null,Va=null,Io=new Map,Fo=new Map,Ga=[],US="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function r_(t,n){switch(t){case"focusin":case"focusout":Fa=null;break;case"dragenter":case"dragleave":Ha=null;break;case"mouseover":case"mouseout":Va=null;break;case"pointerover":case"pointerout":Io.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Fo.delete(n.pointerId)}}function Ho(t,n,s,o,u,d){return t===null||t.nativeEvent!==d?(t={blockedOn:n,domEventName:s,eventSystemFlags:o,nativeEvent:d,targetContainers:[u]},n!==null&&(n=le(n),n!==null&&i_(n)),t):(t.eventSystemFlags|=o,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function LS(t,n,s,o,u){switch(n){case"focusin":return Fa=Ho(Fa,t,n,s,o,u),!0;case"dragenter":return Ha=Ho(Ha,t,n,s,o,u),!0;case"mouseover":return Va=Ho(Va,t,n,s,o,u),!0;case"pointerover":var d=u.pointerId;return Io.set(d,Ho(Io.get(d)||null,t,n,s,o,u)),!0;case"gotpointercapture":return d=u.pointerId,Fo.set(d,Ho(Fo.get(d)||null,t,n,s,o,u)),!0}return!1}function o_(t){var n=K(t.target);if(n!==null){var s=c(n);if(s!==null){if(n=s.tag,n===13){if(n=f(s),n!==null){t.blockedOn=n,Qr(t.priority,function(){a_(s)});return}}else if(n===31){if(n=h(s),n!==null){t.blockedOn=n,Qr(t.priority,function(){a_(s)});return}}else if(n===3&&s.stateNode.current.memoizedState.isDehydrated){t.blockedOn=s.tag===3?s.stateNode.containerInfo:null;return}}}t.blockedOn=null}function gc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var s=vh(t.nativeEvent);if(s===null){s=t.nativeEvent;var o=new s.constructor(s.type,s);vu=o,s.target.dispatchEvent(o),vu=null}else return n=le(s),n!==null&&i_(n),t.blockedOn=s,!1;n.shift()}return!0}function l_(t,n,s){gc(t)&&s.delete(n)}function OS(){yh=!1,Fa!==null&&gc(Fa)&&(Fa=null),Ha!==null&&gc(Ha)&&(Ha=null),Va!==null&&gc(Va)&&(Va=null),Io.forEach(l_),Fo.forEach(l_)}function _c(t,n){t.blockedOn===n&&(t.blockedOn=null,yh||(yh=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,OS)))}var vc=null;function c_(t){vc!==t&&(vc=t,r.unstable_scheduleCallback(r.unstable_NormalPriority,function(){vc===t&&(vc=null);for(var n=0;n<t.length;n+=3){var s=t[n],o=t[n+1],u=t[n+2];if(typeof o!="function"){if(xh(o||s)===null)continue;break}var d=le(s);d!==null&&(t.splice(n,3),n-=3,vf(d,{pending:!0,data:u,method:s.method,action:o},o,u))}}))}function _r(t){function n(V){return _c(V,t)}Fa!==null&&_c(Fa,t),Ha!==null&&_c(Ha,t),Va!==null&&_c(Va,t),Io.forEach(n),Fo.forEach(n);for(var s=0;s<Ga.length;s++){var o=Ga[s];o.blockedOn===t&&(o.blockedOn=null)}for(;0<Ga.length&&(s=Ga[0],s.blockedOn===null);)o_(s),s.blockedOn===null&&Ga.shift();if(s=(t.ownerDocument||t).$$reactFormReplay,s!=null)for(o=0;o<s.length;o+=3){var u=s[o],d=s[o+1],S=u[En]||null;if(typeof d=="function")S||c_(s);else if(S){var C=null;if(d&&d.hasAttribute("formAction")){if(u=d,S=d[En]||null)C=S.formAction;else if(xh(u)!==null)continue}else C=S.action;typeof C=="function"?s[o+1]=C:(s.splice(o,3),o-=3),c_(s)}}}function u_(){function t(d){d.canIntercept&&d.info==="react-transition"&&d.intercept({handler:function(){return new Promise(function(S){return u=S})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),o||setTimeout(s,20)}function s(){if(!o&&!navigation.transition){var d=navigation.currentEntry;d&&d.url!=null&&navigation.navigate(d.url,{state:d.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var o=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(s,100),function(){o=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function Sh(t){this._internalRoot=t}xc.prototype.render=Sh.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(a(409));var s=n.current,o=ti();t_(s,o,t,n,null,null)},xc.prototype.unmount=Sh.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;t_(t.current,2,null,t,null,null),$l(),n[ya]=null}};function xc(t){this._internalRoot=t}xc.prototype.unstable_scheduleHydration=function(t){if(t){var n=is();t={blockedOn:null,target:t,priority:n};for(var s=0;s<Ga.length&&n!==0&&n<Ga[s].priority;s++);Ga.splice(s,0,t),s===0&&o_(t)}};var f_=e.version;if(f_!=="19.2.8")throw Error(a(527,f_,"19.2.8"));k.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(a(188)):(t=Object.keys(t).join(","),Error(a(268,t)));return t=p(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var PS={bundleType:0,version:"19.2.8",rendererPackageName:"react-dom",currentDispatcherRef:L,reconcilerVersion:"19.2.8"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var yc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!yc.isDisabled&&yc.supportsFiber)try{Te=yc.inject(PS),Re=yc}catch{}}return Go.createRoot=function(t,n){if(!l(t))throw Error(a(299));var s=!1,o="",u=v0,d=x0,S=y0;return n!=null&&(n.unstable_strictMode===!0&&(s=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(d=n.onCaughtError),n.onRecoverableError!==void 0&&(S=n.onRecoverableError)),n=$g(t,1,!1,null,null,s,o,null,u,d,S,u_),t[ya]=n.current,nh(t),new Sh(n)},Go.hydrateRoot=function(t,n,s){if(!l(t))throw Error(a(299));var o=!1,u="",d=v0,S=x0,C=y0,V=null;return s!=null&&(s.unstable_strictMode===!0&&(o=!0),s.identifierPrefix!==void 0&&(u=s.identifierPrefix),s.onUncaughtError!==void 0&&(d=s.onUncaughtError),s.onCaughtError!==void 0&&(S=s.onCaughtError),s.onRecoverableError!==void 0&&(C=s.onRecoverableError),s.formState!==void 0&&(V=s.formState)),n=$g(t,1,!0,n,s??null,o,u,V,d,S,C,u_),n.context=e_(null),s=n.current,o=ti(),o=Bs(o),u=wa(o),u.callback=null,Ra(s,u,o),s=o,n.current.lanes=s,Pn(n,s),Ii(n),t[ya]=n.current,nh(t),new xc(n)},Go.version="19.2.8",Go}var S_;function XS(){if(S_)return Eh.exports;S_=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(e){console.error(e)}}return r(),Eh.exports=jS(),Eh.exports}var WS=XS();function qS(){pt.useLayoutEffect(()=>{const r=document.querySelector("#root header"),e=[...document.querySelectorAll("#root main > section, #root footer, .demo-end")],i=()=>r.getBoundingClientRect().bottom;let a=innerWidth,l=innerHeight,c,f=0,h=0,m=0,p=!1;function v(){if(p||a!==innerWidth||l!==innerHeight)return;const g=i();if(c=e.find(U=>U.getBoundingClientRect().bottom>g)||e.at(-1),c.id==="faq"){const U=[...c.querySelectorAll("[data-question]")].find(N=>{const F=N.getBoundingClientRect();return F.top<=g&&F.bottom>g});U&&(c=U)}const z=c.getBoundingClientRect();f=Math.max(0,Math.min(1,(g-z.top)/Math.max(1,z.height)))}function _(){if(!(c!=null&&c.isConnected))return;const g=c.getBoundingClientRect(),z=g.top+f*g.height-i();Math.abs(z)>1&&window.scrollBy({top:z,behavior:"instant"})}function x(){cancelAnimationFrame(h),clearTimeout(m),p=!1}function y(){const g=a!==innerWidth||a>l!=innerWidth>innerHeight;if(a=innerWidth,l=innerHeight,!g&&!p){v();return}x(),p=!0,h=requestAnimationFrame(_),m=setTimeout(()=>{_(),p=!1,v()},180)}const E=new AbortController,T={passive:!0,signal:E.signal};window.addEventListener("scroll",v,T),window.addEventListener("resize",y,T);for(const g of["pointerdown","wheel","keydown"])window.addEventListener(g,x,T);const M=new ResizeObserver(v);return M.observe(document.querySelector("#root main")),v(),()=>{E.abort(),x(),M.disconnect()}},[])}/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jv=(...r)=>r.filter((e,i,a)=>!!e&&e.trim()!==""&&a.indexOf(e)===i).join(" ").trim();/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YS=r=>r.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ZS=r=>r.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,i,a)=>a?a.toUpperCase():i.toLowerCase());/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const M_=r=>{const e=ZS(r);return e.charAt(0).toUpperCase()+e.slice(1)};/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Rh={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KS=r=>{for(const e in r)if(e.startsWith("aria-")||e==="role"||e==="title")return!0;return!1},QS=pt.createContext({}),JS=()=>pt.useContext(QS),$S=pt.forwardRef(({color:r,size:e,strokeWidth:i,absoluteStrokeWidth:a,className:l="",children:c,iconNode:f,...h},m)=>{const{size:p=24,strokeWidth:v=2,absoluteStrokeWidth:_=!1,color:x="currentColor",className:y=""}=JS()??{},E=a??_?Number(i??v)*24/Number(e??p):i??v;return pt.createElement("svg",{ref:m,...Rh,width:e??p??Rh.width,height:e??p??Rh.height,stroke:r??x,strokeWidth:E,className:jv("lucide",y,l),...!c&&!KS(h)&&{"aria-hidden":"true"},...h},[...f.map(([T,M])=>pt.createElement(T,M)),...Array.isArray(c)?c:[c]])});/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qt=(r,e)=>{const i=pt.forwardRef(({className:a,...l},c)=>pt.createElement($S,{ref:c,iconNode:e,className:jv(`lucide-${YS(M_(r))}`,`lucide-${r}`,a),...l}));return i.displayName=M_(r),i};/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eM=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]],tM=Qt("activity",eM);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nM=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],Xv=Qt("arrow-left",nM);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iM=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",key:"hh9hay"}],["path",{d:"m3.3 7 8.7 5 8.7-5",key:"g66t2b"}],["path",{d:"M12 22V12",key:"d0xqtd"}]],rp=Qt("box",iM);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aM=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],sM=Qt("check",aM);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rM=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],oM=Qt("chevron-down",rM);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lM=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],cM=Qt("chevron-right",lM);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uM=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],hd=Qt("circle-check",uM);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fM=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]],hM=Qt("circle-question-mark",fM);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dM=[["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M17 20v2",key:"1rnc9c"}],["path",{d:"M17 2v2",key:"11trls"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M2 17h2",key:"7oei6x"}],["path",{d:"M2 7h2",key:"asdhe0"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"M20 17h2",key:"1fpfkl"}],["path",{d:"M20 7h2",key:"1o8tra"}],["path",{d:"M7 20v2",key:"4gnj0m"}],["path",{d:"M7 2v2",key:"1i4yhu"}],["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2",key:"1vbyd7"}],["rect",{x:"8",y:"8",width:"8",height:"8",rx:"1",key:"z9xiuo"}]],pM=Qt("cpu",dM);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mM=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],nl=Qt("download",mM);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gM=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],Wv=Qt("eye",gM);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _M=[["circle",{cx:"6",cy:"15",r:"4",key:"vux9w4"}],["circle",{cx:"18",cy:"15",r:"4",key:"18o8ve"}],["path",{d:"M14 15a2 2 0 0 0-2-2 2 2 0 0 0-2 2",key:"1ag4bs"}],["path",{d:"M2.5 13 5 7c.7-1.3 1.4-2 3-2",key:"1hm1gs"}],["path",{d:"M21.5 13 19 7c-.7-1.3-1.5-2-3-2",key:"1r31ai"}]],vM=Qt("glasses",_M);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xM=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]],yM=Qt("globe",xM);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SM=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],MM=Qt("layers",SM);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bM=[["path",{d:"M4 5h16",key:"1tepv9"}],["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 19h16",key:"1djgab"}]],EM=Qt("menu",bM);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TM=[["path",{d:"M5 12h14",key:"1ays0h"}]],AM=Qt("minus",TM);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wM=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1",key:"kaeet6"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1",key:"1wsw3u"}]],RM=Qt("pause",wM);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const CM=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],DM=Qt("play",CM);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NM=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],UM=Qt("plus",NM);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LM=[["path",{d:"M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z",key:"rib7q0"}],["path",{d:"M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z",key:"1ymkrd"}]],OM=Qt("quote",LM);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PM=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],zM=Qt("rotate-ccw",PM);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BM=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],IM=Qt("shield-check",BM);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FM=[["path",{d:"M10 8h4",key:"1sr2af"}],["path",{d:"M12 21v-9",key:"17s77i"}],["path",{d:"M12 8V3",key:"13r4qs"}],["path",{d:"M17 16h4",key:"h1uq16"}],["path",{d:"M19 12V3",key:"o1uvq1"}],["path",{d:"M19 21v-5",key:"qua636"}],["path",{d:"M3 14h4",key:"bcjad9"}],["path",{d:"M5 10V3",key:"cb8scm"}],["path",{d:"M5 21v-7",key:"1w1uti"}]],HM=Qt("sliders-vertical",FM);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VM=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],op=Qt("sparkles",VM);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GM=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]],kM=Qt("star",GM);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jM=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],XM=Qt("x",jM);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WM=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]],qM=Qt("zap",WM);function YM(){const[r,e]=pt.useState(!1);return R.jsxs("header",{className:"sticky top-0 z-50 glass-cyber border-b border-emerald-500/10 bg-[#050811]/85 backdrop-blur-xl",children:[R.jsx("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",children:R.jsxs("div",{className:"flex items-center justify-between h-20",children:[R.jsxs("div",{className:"flex items-center space-x-3",children:[R.jsx("div",{className:"w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 via-teal-400 to-cyan-500 p-0.5 shadow-lg shadow-emerald-500/20",children:R.jsx("div",{className:"w-full h-full bg-[#050811] rounded-[10px] flex items-center justify-center",children:R.jsx(rp,{className:"w-5 h-5 text-emerald-400 animate-pulse"})})}),R.jsxs("div",{children:[R.jsxs("div",{className:"flex items-center space-x-2",children:[R.jsxs("span",{className:"font-bold text-xl tracking-tight text-white font-heading",children:["Hyper",R.jsx("span",{className:"text-emerald-400",children:"Render"})]}),R.jsx("span",{className:"hidden sm:inline text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/30",children:"Studio demo"})]}),R.jsx("p",{className:"text-xs text-slate-400 hidden sm:block",children:"Interactive 3D portfolio"})]})]}),R.jsxs("nav",{className:"hidden xl:flex items-center space-x-7 text-sm font-medium text-slate-300",children:[R.jsx("a",{href:"#playground",className:"hover:text-emerald-400 transition-colors",children:"3D Studio"}),R.jsx("a",{href:"#features",className:"hover:text-emerald-400 transition-colors",children:"Features"}),R.jsx("a",{href:"#gallery",className:"hover:text-emerald-400 transition-colors",children:"Asset Library"}),R.jsx("a",{href:"#pricing",className:"hover:text-emerald-400 transition-colors",children:"Pricing"}),R.jsx("a",{href:"#faq",className:"hover:text-emerald-400 transition-colors",children:"FAQ"}),R.jsxs("a",{href:"../index.html",className:"inline-flex items-center space-x-1.5 text-amber-400 hover:text-amber-300 font-semibold px-3 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/20 transition-all hover:bg-amber-500/20",children:[R.jsx(Xv,{className:"w-4 h-4"}),R.jsx("span",{children:"Portfolio"})]})]}),R.jsx("div",{className:"hidden xl:flex items-center space-x-4",children:R.jsxs("a",{href:"#playground",className:"relative inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white transition-all bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 rounded-xl shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:scale-[1.02] active:scale-[0.98]",children:[R.jsx(op,{className:"w-4 h-4 mr-2"}),R.jsx("span",{children:"Open demo studio"}),R.jsx(cM,{className:"w-4 h-4 ml-1"})]})}),R.jsxs("div",{className:"xl:hidden flex items-center space-x-3",children:[R.jsx("a",{href:"../index.html",className:"text-xs font-semibold px-2.5 py-1.5 rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/20",children:"← Portfolio"}),R.jsx("button",{"aria-label":"Navigation menu","aria-controls":"mobile-nav","aria-expanded":r,onClick:()=>e(!r),className:"p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900 focus:outline-none",children:r?R.jsx(XM,{className:"w-6 h-6"}):R.jsx(EM,{className:"w-6 h-6"})})]})]})}),r&&R.jsxs("div",{id:"mobile-nav",className:"xl:hidden absolute inset-x-0 top-full max-h-[calc(100dvh-80px)] overflow-auto glass-cyber border-t border-emerald-500/10 px-4 pt-3 pb-6 space-y-3",children:[R.jsx("a",{href:"#playground",onClick:()=>e(!1),className:"block py-2 text-slate-300 hover:text-emerald-400",children:"3D Studio"}),R.jsx("a",{href:"#features",onClick:()=>e(!1),className:"block py-2 text-slate-300 hover:text-emerald-400",children:"Features"}),R.jsx("a",{href:"#gallery",onClick:()=>e(!1),className:"block py-2 text-slate-300 hover:text-emerald-400",children:"Asset Library"}),R.jsx("a",{href:"#pricing",onClick:()=>e(!1),className:"block py-2 text-slate-300 hover:text-emerald-400",children:"Pricing"}),R.jsx("a",{href:"#faq",onClick:()=>e(!1),className:"block py-2 text-slate-300 hover:text-emerald-400",children:"FAQ"}),R.jsx("div",{className:"pt-2",children:R.jsx("a",{href:"#playground",onClick:()=>e(!1),className:"w-full inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-xl",children:"Open demo studio"})})]})]})}const ZM="modulepreload",KM=function(r,e){return new URL(r,e).href},b_={},QM=function(e,i,a){let l=Promise.resolve();if(i&&i.length>0){let f=function(v){return Promise.all(v.map(_=>Promise.resolve(_).then(x=>({status:"fulfilled",value:x}),x=>({status:"rejected",reason:x}))))};const h=document.getElementsByTagName("link"),m=document.querySelector("meta[property=csp-nonce]"),p=(m==null?void 0:m.nonce)||(m==null?void 0:m.getAttribute("nonce"));l=f(i.map(v=>{if(v=KM(v,a),v in b_)return;b_[v]=!0;const _=v.endsWith(".css"),x=_?'[rel="stylesheet"]':"";if(!!a)for(let T=h.length-1;T>=0;T--){const M=h[T];if(M.href===v&&(!_||M.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${v}"]${x}`))return;const E=document.createElement("link");if(E.rel=_?"stylesheet":ZM,_||(E.as="script"),E.crossOrigin="",E.href=v,p&&E.setAttribute("nonce",p),document.head.appendChild(E),_)return new Promise((T,M)=>{E.addEventListener("load",T),E.addEventListener("error",()=>M(new Error(`Unable to preload CSS for ${v}`)))})}))}function c(f){const h=new Event("vite:preloadError",{cancelable:!0});if(h.payload=f,window.dispatchEvent(h),!h.defaultPrevented)throw f}return l.then(f=>{for(const h of f||[])h.status==="rejected"&&c(h.reason);return e().catch(c)})};/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const lp="180",JM=0,E_=1,$M=2,qv=1,e1=2,ma=3,$a=0,Hn=1,ga=2,Qa=0,Br=1,T_=2,A_=3,w_=4,t1=5,Ds=100,n1=101,i1=102,a1=103,s1=104,r1=200,o1=201,l1=202,c1=203,dd=204,pd=205,u1=206,f1=207,h1=208,d1=209,p1=210,m1=211,g1=212,_1=213,v1=214,md=0,gd=1,_d=2,Fr=3,vd=4,xd=5,yd=6,Sd=7,cp=0,x1=1,y1=2,Ja=0,S1=1,M1=2,b1=3,Yv=4,E1=5,T1=6,A1=7,R_="attached",w1="detached",Zv=300,Hr=301,Vr=302,Md=303,bd=304,lu=306,Ed=1e3,Us=1001,Td=1002,si=1003,R1=1004,Sc=1005,Vi=1006,Ch=1007,Ls=1008,ki=1009,Kv=1010,Qv=1011,il=1012,up=1013,Os=1014,Ci=1015,cl=1016,fp=1017,hp=1018,al=1020,Jv=35902,$v=35899,ex=1021,tx=1022,vi=1023,sl=1026,rl=1027,dp=1028,pp=1029,nx=1030,mp=1031,gp=1033,Zc=33776,Kc=33777,Qc=33778,Jc=33779,Ad=35840,wd=35841,Rd=35842,Cd=35843,Dd=36196,Nd=37492,Ud=37496,Ld=37808,Od=37809,Pd=37810,zd=37811,Bd=37812,Id=37813,Fd=37814,Hd=37815,Vd=37816,Gd=37817,kd=37818,jd=37819,Xd=37820,Wd=37821,qd=36492,Yd=36494,Zd=36495,Kd=36283,Qd=36284,Jd=36285,$d=36286,eu=2300,ep=2301,Dh=2302,C_=2400,D_=2401,N_=2402,C1=2500,hR=0,dR=1,pR=2,D1=3200,N1=3201,_p=0,U1=1,Ka="",_i="srgb",Gr="srgb-linear",tu="linear",qt="srgb",vr=7680,U_=519,L1=512,O1=513,P1=514,ix=515,z1=516,B1=517,I1=518,F1=519,tp=35044,L_="300 es",Gi=2e3,nu=2001;class Xr{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const a=this._listeners;a[e]===void 0&&(a[e]=[]),a[e].indexOf(i)===-1&&a[e].push(i)}hasEventListener(e,i){const a=this._listeners;return a===void 0?!1:a[e]!==void 0&&a[e].indexOf(i)!==-1}removeEventListener(e,i){const a=this._listeners;if(a===void 0)return;const l=a[e];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const a=i[e.type];if(a!==void 0){e.target=this;const l=a.slice(0);for(let c=0,f=l.length;c<f;c++)l[c].call(this,e);e.target=null}}}const Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let O_=1234567;const el=Math.PI/180,kr=180/Math.PI;function Di(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,a=Math.random()*4294967295|0;return(Ln[r&255]+Ln[r>>8&255]+Ln[r>>16&255]+Ln[r>>24&255]+"-"+Ln[e&255]+Ln[e>>8&255]+"-"+Ln[e>>16&15|64]+Ln[e>>24&255]+"-"+Ln[i&63|128]+Ln[i>>8&255]+"-"+Ln[i>>16&255]+Ln[i>>24&255]+Ln[a&255]+Ln[a>>8&255]+Ln[a>>16&255]+Ln[a>>24&255]).toLowerCase()}function xt(r,e,i){return Math.max(e,Math.min(i,r))}function vp(r,e){return(r%e+e)%e}function H1(r,e,i,a,l){return a+(r-e)*(l-a)/(i-e)}function V1(r,e,i){return r!==e?(i-r)/(e-r):0}function tl(r,e,i){return(1-i)*r+i*e}function G1(r,e,i,a){return tl(r,e,1-Math.exp(-i*a))}function k1(r,e=1){return e-Math.abs(vp(r,e*2)-e)}function j1(r,e,i){return r<=e?0:r>=i?1:(r=(r-e)/(i-e),r*r*(3-2*r))}function X1(r,e,i){return r<=e?0:r>=i?1:(r=(r-e)/(i-e),r*r*r*(r*(r*6-15)+10))}function W1(r,e){return r+Math.floor(Math.random()*(e-r+1))}function q1(r,e){return r+Math.random()*(e-r)}function Y1(r){return r*(.5-Math.random())}function Z1(r){r!==void 0&&(O_=r);let e=O_+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function K1(r){return r*el}function Q1(r){return r*kr}function J1(r){return(r&r-1)===0&&r!==0}function $1(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function eb(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function tb(r,e,i,a,l){const c=Math.cos,f=Math.sin,h=c(i/2),m=f(i/2),p=c((e+a)/2),v=f((e+a)/2),_=c((e-a)/2),x=f((e-a)/2),y=c((a-e)/2),E=f((a-e)/2);switch(l){case"XYX":r.set(h*v,m*_,m*x,h*p);break;case"YZY":r.set(m*x,h*v,m*_,h*p);break;case"ZXZ":r.set(m*_,m*x,h*v,h*p);break;case"XZX":r.set(h*v,m*E,m*y,h*p);break;case"YXY":r.set(m*y,h*v,m*E,h*p);break;case"ZYZ":r.set(m*E,m*y,h*v,h*p);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function wi(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function kt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const P_={DEG2RAD:el,RAD2DEG:kr,generateUUID:Di,clamp:xt,euclideanModulo:vp,mapLinear:H1,inverseLerp:V1,lerp:tl,damp:G1,pingpong:k1,smoothstep:j1,smootherstep:X1,randInt:W1,randFloat:q1,randFloatSpread:Y1,seededRandom:Z1,degToRad:K1,radToDeg:Q1,isPowerOfTwo:J1,ceilPowerOfTwo:$1,floorPowerOfTwo:eb,setQuaternionFromProperEuler:tb,normalize:kt,denormalize:wi};class wt{constructor(e=0,i=0){wt.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,a=this.y,l=e.elements;return this.x=l[0]*i+l[3]*a+l[6],this.y=l[1]*i+l[4]*a+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=xt(this.x,e.x,i.x),this.y=xt(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=xt(this.x,e,i),this.y=xt(this.y,e,i),this}clampLength(e,i){const a=this.length();return this.divideScalar(a||1).multiplyScalar(xt(a,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const a=this.dot(e)/i;return Math.acos(xt(a,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,a=this.y-e.y;return i*i+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,a){return this.x=e.x+(i.x-e.x)*a,this.y=e.y+(i.y-e.y)*a,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const a=Math.cos(i),l=Math.sin(i),c=this.x-e.x,f=this.y-e.y;return this.x=c*a-f*l+e.x,this.y=c*l+f*a+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Wr{constructor(e=0,i=0,a=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=a,this._w=l}static slerpFlat(e,i,a,l,c,f,h){let m=a[l+0],p=a[l+1],v=a[l+2],_=a[l+3];const x=c[f+0],y=c[f+1],E=c[f+2],T=c[f+3];if(h===0){e[i+0]=m,e[i+1]=p,e[i+2]=v,e[i+3]=_;return}if(h===1){e[i+0]=x,e[i+1]=y,e[i+2]=E,e[i+3]=T;return}if(_!==T||m!==x||p!==y||v!==E){let M=1-h;const g=m*x+p*y+v*E+_*T,z=g>=0?1:-1,U=1-g*g;if(U>Number.EPSILON){const F=Math.sqrt(U),I=Math.atan2(F,g*z);M=Math.sin(M*I)/F,h=Math.sin(h*I)/F}const N=h*z;if(m=m*M+x*N,p=p*M+y*N,v=v*M+E*N,_=_*M+T*N,M===1-h){const F=1/Math.sqrt(m*m+p*p+v*v+_*_);m*=F,p*=F,v*=F,_*=F}}e[i]=m,e[i+1]=p,e[i+2]=v,e[i+3]=_}static multiplyQuaternionsFlat(e,i,a,l,c,f){const h=a[l],m=a[l+1],p=a[l+2],v=a[l+3],_=c[f],x=c[f+1],y=c[f+2],E=c[f+3];return e[i]=h*E+v*_+m*y-p*x,e[i+1]=m*E+v*x+p*_-h*y,e[i+2]=p*E+v*y+h*x-m*_,e[i+3]=v*E-h*_-m*x-p*y,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,a,l){return this._x=e,this._y=i,this._z=a,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const a=e._x,l=e._y,c=e._z,f=e._order,h=Math.cos,m=Math.sin,p=h(a/2),v=h(l/2),_=h(c/2),x=m(a/2),y=m(l/2),E=m(c/2);switch(f){case"XYZ":this._x=x*v*_+p*y*E,this._y=p*y*_-x*v*E,this._z=p*v*E+x*y*_,this._w=p*v*_-x*y*E;break;case"YXZ":this._x=x*v*_+p*y*E,this._y=p*y*_-x*v*E,this._z=p*v*E-x*y*_,this._w=p*v*_+x*y*E;break;case"ZXY":this._x=x*v*_-p*y*E,this._y=p*y*_+x*v*E,this._z=p*v*E+x*y*_,this._w=p*v*_-x*y*E;break;case"ZYX":this._x=x*v*_-p*y*E,this._y=p*y*_+x*v*E,this._z=p*v*E-x*y*_,this._w=p*v*_+x*y*E;break;case"YZX":this._x=x*v*_+p*y*E,this._y=p*y*_+x*v*E,this._z=p*v*E-x*y*_,this._w=p*v*_-x*y*E;break;case"XZY":this._x=x*v*_-p*y*E,this._y=p*y*_-x*v*E,this._z=p*v*E+x*y*_,this._w=p*v*_+x*y*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+f)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const a=i/2,l=Math.sin(a);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(a),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,a=i[0],l=i[4],c=i[8],f=i[1],h=i[5],m=i[9],p=i[2],v=i[6],_=i[10],x=a+h+_;if(x>0){const y=.5/Math.sqrt(x+1);this._w=.25/y,this._x=(v-m)*y,this._y=(c-p)*y,this._z=(f-l)*y}else if(a>h&&a>_){const y=2*Math.sqrt(1+a-h-_);this._w=(v-m)/y,this._x=.25*y,this._y=(l+f)/y,this._z=(c+p)/y}else if(h>_){const y=2*Math.sqrt(1+h-a-_);this._w=(c-p)/y,this._x=(l+f)/y,this._y=.25*y,this._z=(m+v)/y}else{const y=2*Math.sqrt(1+_-a-h);this._w=(f-l)/y,this._x=(c+p)/y,this._y=(m+v)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let a=e.dot(i)+1;return a<1e-8?(a=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=a):(this._x=0,this._y=-e.z,this._z=e.y,this._w=a)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=a),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xt(this.dot(e),-1,1)))}rotateTowards(e,i){const a=this.angleTo(e);if(a===0)return this;const l=Math.min(1,i/a);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const a=e._x,l=e._y,c=e._z,f=e._w,h=i._x,m=i._y,p=i._z,v=i._w;return this._x=a*v+f*h+l*p-c*m,this._y=l*v+f*m+c*h-a*p,this._z=c*v+f*p+a*m-l*h,this._w=f*v-a*h-l*m-c*p,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const a=this._x,l=this._y,c=this._z,f=this._w;let h=f*e._w+a*e._x+l*e._y+c*e._z;if(h<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,h=-h):this.copy(e),h>=1)return this._w=f,this._x=a,this._y=l,this._z=c,this;const m=1-h*h;if(m<=Number.EPSILON){const y=1-i;return this._w=y*f+i*this._w,this._x=y*a+i*this._x,this._y=y*l+i*this._y,this._z=y*c+i*this._z,this.normalize(),this}const p=Math.sqrt(m),v=Math.atan2(p,h),_=Math.sin((1-i)*v)/p,x=Math.sin(i*v)/p;return this._w=f*_+this._w*x,this._x=a*_+this._x*x,this._y=l*_+this._y*x,this._z=c*_+this._z*x,this._onChangeCallback(),this}slerpQuaternions(e,i,a){return this.copy(e).slerp(i,a)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),a=Math.random(),l=Math.sqrt(1-a),c=Math.sqrt(a);return this.set(l*Math.sin(e),l*Math.cos(e),c*Math.sin(i),c*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Z{constructor(e=0,i=0,a=0){Z.prototype.isVector3=!0,this.x=e,this.y=i,this.z=a}set(e,i,a){return a===void 0&&(a=this.z),this.x=e,this.y=i,this.z=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(z_.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(z_.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,a=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[3]*a+c[6]*l,this.y=c[1]*i+c[4]*a+c[7]*l,this.z=c[2]*i+c[5]*a+c[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,a=this.y,l=this.z,c=e.elements,f=1/(c[3]*i+c[7]*a+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*a+c[8]*l+c[12])*f,this.y=(c[1]*i+c[5]*a+c[9]*l+c[13])*f,this.z=(c[2]*i+c[6]*a+c[10]*l+c[14])*f,this}applyQuaternion(e){const i=this.x,a=this.y,l=this.z,c=e.x,f=e.y,h=e.z,m=e.w,p=2*(f*l-h*a),v=2*(h*i-c*l),_=2*(c*a-f*i);return this.x=i+m*p+f*_-h*v,this.y=a+m*v+h*p-c*_,this.z=l+m*_+c*v-f*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,a=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[4]*a+c[8]*l,this.y=c[1]*i+c[5]*a+c[9]*l,this.z=c[2]*i+c[6]*a+c[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=xt(this.x,e.x,i.x),this.y=xt(this.y,e.y,i.y),this.z=xt(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=xt(this.x,e,i),this.y=xt(this.y,e,i),this.z=xt(this.z,e,i),this}clampLength(e,i){const a=this.length();return this.divideScalar(a||1).multiplyScalar(xt(a,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,a){return this.x=e.x+(i.x-e.x)*a,this.y=e.y+(i.y-e.y)*a,this.z=e.z+(i.z-e.z)*a,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const a=e.x,l=e.y,c=e.z,f=i.x,h=i.y,m=i.z;return this.x=l*m-c*h,this.y=c*f-a*m,this.z=a*h-l*f,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const a=e.dot(this)/i;return this.copy(e).multiplyScalar(a)}projectOnPlane(e){return Nh.copy(this).projectOnVector(e),this.sub(Nh)}reflect(e){return this.sub(Nh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const a=this.dot(e)/i;return Math.acos(xt(a,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,a=this.y-e.y,l=this.z-e.z;return i*i+a*a+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,a){const l=Math.sin(i)*e;return this.x=l*Math.sin(a),this.y=Math.cos(i)*e,this.z=l*Math.cos(a),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,a){return this.x=e*Math.sin(i),this.y=a,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),a=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=a,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,a=Math.sqrt(1-i*i);return this.x=a*Math.cos(e),this.y=i,this.z=a*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Nh=new Z,z_=new Wr;class ft{constructor(e,i,a,l,c,f,h,m,p){ft.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,a,l,c,f,h,m,p)}set(e,i,a,l,c,f,h,m,p){const v=this.elements;return v[0]=e,v[1]=l,v[2]=h,v[3]=i,v[4]=c,v[5]=m,v[6]=a,v[7]=f,v[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,a=e.elements;return i[0]=a[0],i[1]=a[1],i[2]=a[2],i[3]=a[3],i[4]=a[4],i[5]=a[5],i[6]=a[6],i[7]=a[7],i[8]=a[8],this}extractBasis(e,i,a){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),a.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const a=e.elements,l=i.elements,c=this.elements,f=a[0],h=a[3],m=a[6],p=a[1],v=a[4],_=a[7],x=a[2],y=a[5],E=a[8],T=l[0],M=l[3],g=l[6],z=l[1],U=l[4],N=l[7],F=l[2],I=l[5],H=l[8];return c[0]=f*T+h*z+m*F,c[3]=f*M+h*U+m*I,c[6]=f*g+h*N+m*H,c[1]=p*T+v*z+_*F,c[4]=p*M+v*U+_*I,c[7]=p*g+v*N+_*H,c[2]=x*T+y*z+E*F,c[5]=x*M+y*U+E*I,c[8]=x*g+y*N+E*H,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],a=e[1],l=e[2],c=e[3],f=e[4],h=e[5],m=e[6],p=e[7],v=e[8];return i*f*v-i*h*p-a*c*v+a*h*m+l*c*p-l*f*m}invert(){const e=this.elements,i=e[0],a=e[1],l=e[2],c=e[3],f=e[4],h=e[5],m=e[6],p=e[7],v=e[8],_=v*f-h*p,x=h*m-v*c,y=p*c-f*m,E=i*_+a*x+l*y;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/E;return e[0]=_*T,e[1]=(l*p-v*a)*T,e[2]=(h*a-l*f)*T,e[3]=x*T,e[4]=(v*i-l*m)*T,e[5]=(l*c-h*i)*T,e[6]=y*T,e[7]=(a*m-p*i)*T,e[8]=(f*i-a*c)*T,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,a,l,c,f,h){const m=Math.cos(c),p=Math.sin(c);return this.set(a*m,a*p,-a*(m*f+p*h)+f+e,-l*p,l*m,-l*(-p*f+m*h)+h+i,0,0,1),this}scale(e,i){return this.premultiply(Uh.makeScale(e,i)),this}rotate(e){return this.premultiply(Uh.makeRotation(-e)),this}translate(e,i){return this.premultiply(Uh.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),a=Math.sin(e);return this.set(i,-a,0,a,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,a=e.elements;for(let l=0;l<9;l++)if(i[l]!==a[l])return!1;return!0}fromArray(e,i=0){for(let a=0;a<9;a++)this.elements[a]=e[a+i];return this}toArray(e=[],i=0){const a=this.elements;return e[i]=a[0],e[i+1]=a[1],e[i+2]=a[2],e[i+3]=a[3],e[i+4]=a[4],e[i+5]=a[5],e[i+6]=a[6],e[i+7]=a[7],e[i+8]=a[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Uh=new ft;function ax(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function ol(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function nb(){const r=ol("canvas");return r.style.display="block",r}const B_={};function ll(r){r in B_||(B_[r]=!0,console.warn(r))}function ib(r,e,i){return new Promise(function(a,l){function c(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:l();break;case r.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:a()}}setTimeout(c,i)})}const I_=new ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),F_=new ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ab(){const r={enabled:!0,workingColorSpace:Gr,spaces:{},convert:function(l,c,f){return this.enabled===!1||c===f||!c||!f||(this.spaces[c].transfer===qt&&(l.r=va(l.r),l.g=va(l.g),l.b=va(l.b)),this.spaces[c].primaries!==this.spaces[f].primaries&&(l.applyMatrix3(this.spaces[c].toXYZ),l.applyMatrix3(this.spaces[f].fromXYZ)),this.spaces[f].transfer===qt&&(l.r=Ir(l.r),l.g=Ir(l.g),l.b=Ir(l.b))),l},workingToColorSpace:function(l,c){return this.convert(l,this.workingColorSpace,c)},colorSpaceToWorking:function(l,c){return this.convert(l,c,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===Ka?tu:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,c=this.workingColorSpace){return l.fromArray(this.spaces[c].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,c,f){return l.copy(this.spaces[c].toXYZ).multiply(this.spaces[f].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(l,c){return ll("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(l,c)},toWorkingColorSpace:function(l,c){return ll("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(l,c)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],a=[.3127,.329];return r.define({[Gr]:{primaries:e,whitePoint:a,transfer:tu,toXYZ:I_,fromXYZ:F_,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:_i},outputColorSpaceConfig:{drawingBufferColorSpace:_i}},[_i]:{primaries:e,whitePoint:a,transfer:qt,toXYZ:I_,fromXYZ:F_,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:_i}}}),r}const Lt=ab();function va(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Ir(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let xr;class sb{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let a;if(e instanceof HTMLCanvasElement)a=e;else{xr===void 0&&(xr=ol("canvas")),xr.width=e.width,xr.height=e.height;const l=xr.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),a=xr}return a.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=ol("canvas");i.width=e.width,i.height=e.height;const a=i.getContext("2d");a.drawImage(e,0,0,e.width,e.height);const l=a.getImageData(0,0,e.width,e.height),c=l.data;for(let f=0;f<c.length;f++)c[f]=va(c[f]/255)*255;return a.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let a=0;a<i.length;a++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[a]=Math.floor(va(i[a]/255)*255):i[a]=va(i[a]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let rb=0;class xp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rb++}),this.uuid=Di(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):i instanceof VideoFrame?e.set(i.displayHeight,i.displayWidth,0):i!==null?e.set(i.width,i.height,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const a={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let f=0,h=l.length;f<h;f++)l[f].isDataTexture?c.push(Lh(l[f].image)):c.push(Lh(l[f]))}else c=Lh(l);a.url=c}return i||(e.images[this.uuid]=a),a}}function Lh(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?sb.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ob=0;const Oh=new Z;class Dn extends Xr{constructor(e=Dn.DEFAULT_IMAGE,i=Dn.DEFAULT_MAPPING,a=Us,l=Us,c=Vi,f=Ls,h=vi,m=ki,p=Dn.DEFAULT_ANISOTROPY,v=Ka){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ob++}),this.uuid=Di(),this.name="",this.source=new xp(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=a,this.wrapT=l,this.magFilter=c,this.minFilter=f,this.anisotropy=p,this.format=h,this.internalFormat=null,this.type=m,this.offset=new wt(0,0),this.repeat=new wt(1,1),this.center=new wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Oh).x}get height(){return this.source.getSize(Oh).y}get depth(){return this.source.getSize(Oh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const a=e[i];if(a===void 0){console.warn(`THREE.Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Texture.setValues(): property '${i}' does not exist.`);continue}l&&a&&l.isVector2&&a.isVector2||l&&a&&l.isVector3&&a.isVector3||l&&a&&l.isMatrix3&&a.isMatrix3?l.copy(a):this[i]=a}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const a={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(a.userData=this.userData),i||(e.textures[this.uuid]=a),a}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zv)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ed:e.x=e.x-Math.floor(e.x);break;case Us:e.x=e.x<0?0:1;break;case Td:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ed:e.y=e.y-Math.floor(e.y);break;case Us:e.y=e.y<0?0:1;break;case Td:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=Zv;Dn.DEFAULT_ANISOTROPY=1;class zt{constructor(e=0,i=0,a=0,l=1){zt.prototype.isVector4=!0,this.x=e,this.y=i,this.z=a,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,a,l){return this.x=e,this.y=i,this.z=a,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,a=this.y,l=this.z,c=this.w,f=e.elements;return this.x=f[0]*i+f[4]*a+f[8]*l+f[12]*c,this.y=f[1]*i+f[5]*a+f[9]*l+f[13]*c,this.z=f[2]*i+f[6]*a+f[10]*l+f[14]*c,this.w=f[3]*i+f[7]*a+f[11]*l+f[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,a,l,c;const m=e.elements,p=m[0],v=m[4],_=m[8],x=m[1],y=m[5],E=m[9],T=m[2],M=m[6],g=m[10];if(Math.abs(v-x)<.01&&Math.abs(_-T)<.01&&Math.abs(E-M)<.01){if(Math.abs(v+x)<.1&&Math.abs(_+T)<.1&&Math.abs(E+M)<.1&&Math.abs(p+y+g-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const U=(p+1)/2,N=(y+1)/2,F=(g+1)/2,I=(v+x)/4,H=(_+T)/4,q=(E+M)/4;return U>N&&U>F?U<.01?(a=0,l=.707106781,c=.707106781):(a=Math.sqrt(U),l=I/a,c=H/a):N>F?N<.01?(a=.707106781,l=0,c=.707106781):(l=Math.sqrt(N),a=I/l,c=q/l):F<.01?(a=.707106781,l=.707106781,c=0):(c=Math.sqrt(F),a=H/c,l=q/c),this.set(a,l,c,i),this}let z=Math.sqrt((M-E)*(M-E)+(_-T)*(_-T)+(x-v)*(x-v));return Math.abs(z)<.001&&(z=1),this.x=(M-E)/z,this.y=(_-T)/z,this.z=(x-v)/z,this.w=Math.acos((p+y+g-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=xt(this.x,e.x,i.x),this.y=xt(this.y,e.y,i.y),this.z=xt(this.z,e.z,i.z),this.w=xt(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=xt(this.x,e,i),this.y=xt(this.y,e,i),this.z=xt(this.z,e,i),this.w=xt(this.w,e,i),this}clampLength(e,i){const a=this.length();return this.divideScalar(a||1).multiplyScalar(xt(a,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,a){return this.x=e.x+(i.x-e.x)*a,this.y=e.y+(i.y-e.y)*a,this.z=e.z+(i.z-e.z)*a,this.w=e.w+(i.w-e.w)*a,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class lb extends Xr{constructor(e=1,i=1,a={}){super(),a=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},a),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=a.depth,this.scissor=new zt(0,0,e,i),this.scissorTest=!1,this.viewport=new zt(0,0,e,i);const l={width:e,height:i,depth:a.depth},c=new Dn(l);this.textures=[];const f=a.count;for(let h=0;h<f;h++)this.textures[h]=c.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this._setTextureOptions(a),this.depthBuffer=a.depthBuffer,this.stencilBuffer=a.stencilBuffer,this.resolveDepthBuffer=a.resolveDepthBuffer,this.resolveStencilBuffer=a.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=a.depthTexture,this.samples=a.samples,this.multiview=a.multiview}_setTextureOptions(e={}){const i={minFilter:Vi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let a=0;a<this.textures.length;a++)this.textures[a].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,a=1){if(this.width!==e||this.height!==i||this.depth!==a){this.width=e,this.height=i,this.depth=a;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=a,this.textures[l].isArrayTexture=this.textures[l].image.depth>1;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,a=e.textures.length;i<a;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new xp(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ps extends lb{constructor(e=1,i=1,a={}){super(e,i,a),this.isWebGLRenderTarget=!0}}class sx extends Dn{constructor(e=null,i=1,a=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:a,depth:l},this.magFilter=si,this.minFilter=si,this.wrapR=Us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class cb extends Dn{constructor(e=null,i=1,a=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:a,depth:l},this.magFilter=si,this.minFilter=si,this.wrapR=Us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ji{constructor(e=new Z(1/0,1/0,1/0),i=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,a=e.length;i<a;i+=3)this.expandByPoint(Ei.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,a=e.count;i<a;i++)this.expandByPoint(Ei.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,a=e.length;i<a;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const a=Ei.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(a),this.max.copy(e).add(a),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const a=e.geometry;if(a!==void 0){const c=a.getAttribute("position");if(i===!0&&c!==void 0&&e.isInstancedMesh!==!0)for(let f=0,h=c.count;f<h;f++)e.isMesh===!0?e.getVertexPosition(f,Ei):Ei.fromBufferAttribute(c,f),Ei.applyMatrix4(e.matrixWorld),this.expandByPoint(Ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Mc.copy(e.boundingBox)):(a.boundingBox===null&&a.computeBoundingBox(),Mc.copy(a.boundingBox)),Mc.applyMatrix4(e.matrixWorld),this.union(Mc)}const l=e.children;for(let c=0,f=l.length;c<f;c++)this.expandByObject(l[c],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ei),Ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,a;return e.normal.x>0?(i=e.normal.x*this.min.x,a=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,a=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,a+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,a+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,a+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,a+=e.normal.z*this.min.z),i<=-e.constant&&a>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ko),bc.subVectors(this.max,ko),yr.subVectors(e.a,ko),Sr.subVectors(e.b,ko),Mr.subVectors(e.c,ko),ja.subVectors(Sr,yr),Xa.subVectors(Mr,Sr),Ms.subVectors(yr,Mr);let i=[0,-ja.z,ja.y,0,-Xa.z,Xa.y,0,-Ms.z,Ms.y,ja.z,0,-ja.x,Xa.z,0,-Xa.x,Ms.z,0,-Ms.x,-ja.y,ja.x,0,-Xa.y,Xa.x,0,-Ms.y,Ms.x,0];return!Ph(i,yr,Sr,Mr,bc)||(i=[1,0,0,0,1,0,0,0,1],!Ph(i,yr,Sr,Mr,bc))?!1:(Ec.crossVectors(ja,Xa),i=[Ec.x,Ec.y,Ec.z],Ph(i,yr,Sr,Mr,bc))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ca[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ca[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ca[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ca[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ca[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ca[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ca[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ca[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ca),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ca=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],Ei=new Z,Mc=new ji,yr=new Z,Sr=new Z,Mr=new Z,ja=new Z,Xa=new Z,Ms=new Z,ko=new Z,bc=new Z,Ec=new Z,bs=new Z;function Ph(r,e,i,a,l){for(let c=0,f=r.length-3;c<=f;c+=3){bs.fromArray(r,c);const h=l.x*Math.abs(bs.x)+l.y*Math.abs(bs.y)+l.z*Math.abs(bs.z),m=e.dot(bs),p=i.dot(bs),v=a.dot(bs);if(Math.max(-Math.max(m,p,v),Math.min(m,p,v))>h)return!1}return!0}const ub=new ji,jo=new Z,zh=new Z;class xa{constructor(e=new Z,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const a=this.center;i!==void 0?a.copy(i):ub.setFromPoints(e).getCenter(a);let l=0;for(let c=0,f=e.length;c<f;c++)l=Math.max(l,a.distanceToSquared(e[c]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const a=this.center.distanceToSquared(e);return i.copy(e),a>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;jo.subVectors(e,this.center);const i=jo.lengthSq();if(i>this.radius*this.radius){const a=Math.sqrt(i),l=(a-this.radius)*.5;this.center.addScaledVector(jo,l/a),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(jo.copy(e.center).add(zh)),this.expandByPoint(jo.copy(e.center).sub(zh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const ua=new Z,Bh=new Z,Tc=new Z,Wa=new Z,Ih=new Z,Ac=new Z,Fh=new Z;class cu{constructor(e=new Z,i=new Z(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ua)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const a=i.dot(this.direction);return a<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,a)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=ua.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(ua.copy(this.origin).addScaledVector(this.direction,i),ua.distanceToSquared(e))}distanceSqToSegment(e,i,a,l){Bh.copy(e).add(i).multiplyScalar(.5),Tc.copy(i).sub(e).normalize(),Wa.copy(this.origin).sub(Bh);const c=e.distanceTo(i)*.5,f=-this.direction.dot(Tc),h=Wa.dot(this.direction),m=-Wa.dot(Tc),p=Wa.lengthSq(),v=Math.abs(1-f*f);let _,x,y,E;if(v>0)if(_=f*m-h,x=f*h-m,E=c*v,_>=0)if(x>=-E)if(x<=E){const T=1/v;_*=T,x*=T,y=_*(_+f*x+2*h)+x*(f*_+x+2*m)+p}else x=c,_=Math.max(0,-(f*x+h)),y=-_*_+x*(x+2*m)+p;else x=-c,_=Math.max(0,-(f*x+h)),y=-_*_+x*(x+2*m)+p;else x<=-E?(_=Math.max(0,-(-f*c+h)),x=_>0?-c:Math.min(Math.max(-c,-m),c),y=-_*_+x*(x+2*m)+p):x<=E?(_=0,x=Math.min(Math.max(-c,-m),c),y=x*(x+2*m)+p):(_=Math.max(0,-(f*c+h)),x=_>0?c:Math.min(Math.max(-c,-m),c),y=-_*_+x*(x+2*m)+p);else x=f>0?-c:c,_=Math.max(0,-(f*x+h)),y=-_*_+x*(x+2*m)+p;return a&&a.copy(this.origin).addScaledVector(this.direction,_),l&&l.copy(Bh).addScaledVector(Tc,x),y}intersectSphere(e,i){ua.subVectors(e.center,this.origin);const a=ua.dot(this.direction),l=ua.dot(ua)-a*a,c=e.radius*e.radius;if(l>c)return null;const f=Math.sqrt(c-l),h=a-f,m=a+f;return m<0?null:h<0?this.at(m,i):this.at(h,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const a=-(this.origin.dot(e.normal)+e.constant)/i;return a>=0?a:null}intersectPlane(e,i){const a=this.distanceToPlane(e);return a===null?null:this.at(a,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let a,l,c,f,h,m;const p=1/this.direction.x,v=1/this.direction.y,_=1/this.direction.z,x=this.origin;return p>=0?(a=(e.min.x-x.x)*p,l=(e.max.x-x.x)*p):(a=(e.max.x-x.x)*p,l=(e.min.x-x.x)*p),v>=0?(c=(e.min.y-x.y)*v,f=(e.max.y-x.y)*v):(c=(e.max.y-x.y)*v,f=(e.min.y-x.y)*v),a>f||c>l||((c>a||isNaN(a))&&(a=c),(f<l||isNaN(l))&&(l=f),_>=0?(h=(e.min.z-x.z)*_,m=(e.max.z-x.z)*_):(h=(e.max.z-x.z)*_,m=(e.min.z-x.z)*_),a>m||h>l)||((h>a||a!==a)&&(a=h),(m<l||l!==l)&&(l=m),l<0)?null:this.at(a>=0?a:l,i)}intersectsBox(e){return this.intersectBox(e,ua)!==null}intersectTriangle(e,i,a,l,c){Ih.subVectors(i,e),Ac.subVectors(a,e),Fh.crossVectors(Ih,Ac);let f=this.direction.dot(Fh),h;if(f>0){if(l)return null;h=1}else if(f<0)h=-1,f=-f;else return null;Wa.subVectors(this.origin,e);const m=h*this.direction.dot(Ac.crossVectors(Wa,Ac));if(m<0)return null;const p=h*this.direction.dot(Ih.cross(Wa));if(p<0||m+p>f)return null;const v=-h*Wa.dot(Fh);return v<0?null:this.at(v/f,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Tt{constructor(e,i,a,l,c,f,h,m,p,v,_,x,y,E,T,M){Tt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,a,l,c,f,h,m,p,v,_,x,y,E,T,M)}set(e,i,a,l,c,f,h,m,p,v,_,x,y,E,T,M){const g=this.elements;return g[0]=e,g[4]=i,g[8]=a,g[12]=l,g[1]=c,g[5]=f,g[9]=h,g[13]=m,g[2]=p,g[6]=v,g[10]=_,g[14]=x,g[3]=y,g[7]=E,g[11]=T,g[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Tt().fromArray(this.elements)}copy(e){const i=this.elements,a=e.elements;return i[0]=a[0],i[1]=a[1],i[2]=a[2],i[3]=a[3],i[4]=a[4],i[5]=a[5],i[6]=a[6],i[7]=a[7],i[8]=a[8],i[9]=a[9],i[10]=a[10],i[11]=a[11],i[12]=a[12],i[13]=a[13],i[14]=a[14],i[15]=a[15],this}copyPosition(e){const i=this.elements,a=e.elements;return i[12]=a[12],i[13]=a[13],i[14]=a[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,a){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),a.setFromMatrixColumn(this,2),this}makeBasis(e,i,a){return this.set(e.x,i.x,a.x,0,e.y,i.y,a.y,0,e.z,i.z,a.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,a=e.elements,l=1/br.setFromMatrixColumn(e,0).length(),c=1/br.setFromMatrixColumn(e,1).length(),f=1/br.setFromMatrixColumn(e,2).length();return i[0]=a[0]*l,i[1]=a[1]*l,i[2]=a[2]*l,i[3]=0,i[4]=a[4]*c,i[5]=a[5]*c,i[6]=a[6]*c,i[7]=0,i[8]=a[8]*f,i[9]=a[9]*f,i[10]=a[10]*f,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,a=e.x,l=e.y,c=e.z,f=Math.cos(a),h=Math.sin(a),m=Math.cos(l),p=Math.sin(l),v=Math.cos(c),_=Math.sin(c);if(e.order==="XYZ"){const x=f*v,y=f*_,E=h*v,T=h*_;i[0]=m*v,i[4]=-m*_,i[8]=p,i[1]=y+E*p,i[5]=x-T*p,i[9]=-h*m,i[2]=T-x*p,i[6]=E+y*p,i[10]=f*m}else if(e.order==="YXZ"){const x=m*v,y=m*_,E=p*v,T=p*_;i[0]=x+T*h,i[4]=E*h-y,i[8]=f*p,i[1]=f*_,i[5]=f*v,i[9]=-h,i[2]=y*h-E,i[6]=T+x*h,i[10]=f*m}else if(e.order==="ZXY"){const x=m*v,y=m*_,E=p*v,T=p*_;i[0]=x-T*h,i[4]=-f*_,i[8]=E+y*h,i[1]=y+E*h,i[5]=f*v,i[9]=T-x*h,i[2]=-f*p,i[6]=h,i[10]=f*m}else if(e.order==="ZYX"){const x=f*v,y=f*_,E=h*v,T=h*_;i[0]=m*v,i[4]=E*p-y,i[8]=x*p+T,i[1]=m*_,i[5]=T*p+x,i[9]=y*p-E,i[2]=-p,i[6]=h*m,i[10]=f*m}else if(e.order==="YZX"){const x=f*m,y=f*p,E=h*m,T=h*p;i[0]=m*v,i[4]=T-x*_,i[8]=E*_+y,i[1]=_,i[5]=f*v,i[9]=-h*v,i[2]=-p*v,i[6]=y*_+E,i[10]=x-T*_}else if(e.order==="XZY"){const x=f*m,y=f*p,E=h*m,T=h*p;i[0]=m*v,i[4]=-_,i[8]=p*v,i[1]=x*_+T,i[5]=f*v,i[9]=y*_-E,i[2]=E*_-y,i[6]=h*v,i[10]=T*_+x}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fb,e,hb)}lookAt(e,i,a){const l=this.elements;return ni.subVectors(e,i),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),qa.crossVectors(a,ni),qa.lengthSq()===0&&(Math.abs(a.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),qa.crossVectors(a,ni)),qa.normalize(),wc.crossVectors(ni,qa),l[0]=qa.x,l[4]=wc.x,l[8]=ni.x,l[1]=qa.y,l[5]=wc.y,l[9]=ni.y,l[2]=qa.z,l[6]=wc.z,l[10]=ni.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const a=e.elements,l=i.elements,c=this.elements,f=a[0],h=a[4],m=a[8],p=a[12],v=a[1],_=a[5],x=a[9],y=a[13],E=a[2],T=a[6],M=a[10],g=a[14],z=a[3],U=a[7],N=a[11],F=a[15],I=l[0],H=l[4],q=l[8],b=l[12],A=l[1],O=l[5],X=l[9],$=l[13],ee=l[2],oe=l[6],L=l[10],k=l[14],Y=l[3],ve=l[7],Me=l[11],B=l[15];return c[0]=f*I+h*A+m*ee+p*Y,c[4]=f*H+h*O+m*oe+p*ve,c[8]=f*q+h*X+m*L+p*Me,c[12]=f*b+h*$+m*k+p*B,c[1]=v*I+_*A+x*ee+y*Y,c[5]=v*H+_*O+x*oe+y*ve,c[9]=v*q+_*X+x*L+y*Me,c[13]=v*b+_*$+x*k+y*B,c[2]=E*I+T*A+M*ee+g*Y,c[6]=E*H+T*O+M*oe+g*ve,c[10]=E*q+T*X+M*L+g*Me,c[14]=E*b+T*$+M*k+g*B,c[3]=z*I+U*A+N*ee+F*Y,c[7]=z*H+U*O+N*oe+F*ve,c[11]=z*q+U*X+N*L+F*Me,c[15]=z*b+U*$+N*k+F*B,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],a=e[4],l=e[8],c=e[12],f=e[1],h=e[5],m=e[9],p=e[13],v=e[2],_=e[6],x=e[10],y=e[14],E=e[3],T=e[7],M=e[11],g=e[15];return E*(+c*m*_-l*p*_-c*h*x+a*p*x+l*h*y-a*m*y)+T*(+i*m*y-i*p*x+c*f*x-l*f*y+l*p*v-c*m*v)+M*(+i*p*_-i*h*y-c*f*_+a*f*y+c*h*v-a*p*v)+g*(-l*h*v-i*m*_+i*h*x+l*f*_-a*f*x+a*m*v)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,a){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=a),this}invert(){const e=this.elements,i=e[0],a=e[1],l=e[2],c=e[3],f=e[4],h=e[5],m=e[6],p=e[7],v=e[8],_=e[9],x=e[10],y=e[11],E=e[12],T=e[13],M=e[14],g=e[15],z=_*M*p-T*x*p+T*m*y-h*M*y-_*m*g+h*x*g,U=E*x*p-v*M*p-E*m*y+f*M*y+v*m*g-f*x*g,N=v*T*p-E*_*p+E*h*y-f*T*y-v*h*g+f*_*g,F=E*_*m-v*T*m-E*h*x+f*T*x+v*h*M-f*_*M,I=i*z+a*U+l*N+c*F;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const H=1/I;return e[0]=z*H,e[1]=(T*x*c-_*M*c-T*l*y+a*M*y+_*l*g-a*x*g)*H,e[2]=(h*M*c-T*m*c+T*l*p-a*M*p-h*l*g+a*m*g)*H,e[3]=(_*m*c-h*x*c-_*l*p+a*x*p+h*l*y-a*m*y)*H,e[4]=U*H,e[5]=(v*M*c-E*x*c+E*l*y-i*M*y-v*l*g+i*x*g)*H,e[6]=(E*m*c-f*M*c-E*l*p+i*M*p+f*l*g-i*m*g)*H,e[7]=(f*x*c-v*m*c+v*l*p-i*x*p-f*l*y+i*m*y)*H,e[8]=N*H,e[9]=(E*_*c-v*T*c-E*a*y+i*T*y+v*a*g-i*_*g)*H,e[10]=(f*T*c-E*h*c+E*a*p-i*T*p-f*a*g+i*h*g)*H,e[11]=(v*h*c-f*_*c-v*a*p+i*_*p+f*a*y-i*h*y)*H,e[12]=F*H,e[13]=(v*T*l-E*_*l+E*a*x-i*T*x-v*a*M+i*_*M)*H,e[14]=(E*h*l-f*T*l-E*a*m+i*T*m+f*a*M-i*h*M)*H,e[15]=(f*_*l-v*h*l+v*a*m-i*_*m-f*a*x+i*h*x)*H,this}scale(e){const i=this.elements,a=e.x,l=e.y,c=e.z;return i[0]*=a,i[4]*=l,i[8]*=c,i[1]*=a,i[5]*=l,i[9]*=c,i[2]*=a,i[6]*=l,i[10]*=c,i[3]*=a,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],a=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,a,l))}makeTranslation(e,i,a){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,a,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),a=Math.sin(e);return this.set(1,0,0,0,0,i,-a,0,0,a,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),a=Math.sin(e);return this.set(i,0,a,0,0,1,0,0,-a,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),a=Math.sin(e);return this.set(i,-a,0,0,a,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const a=Math.cos(i),l=Math.sin(i),c=1-a,f=e.x,h=e.y,m=e.z,p=c*f,v=c*h;return this.set(p*f+a,p*h-l*m,p*m+l*h,0,p*h+l*m,v*h+a,v*m-l*f,0,p*m-l*h,v*m+l*f,c*m*m+a,0,0,0,0,1),this}makeScale(e,i,a){return this.set(e,0,0,0,0,i,0,0,0,0,a,0,0,0,0,1),this}makeShear(e,i,a,l,c,f){return this.set(1,a,c,0,e,1,f,0,i,l,1,0,0,0,0,1),this}compose(e,i,a){const l=this.elements,c=i._x,f=i._y,h=i._z,m=i._w,p=c+c,v=f+f,_=h+h,x=c*p,y=c*v,E=c*_,T=f*v,M=f*_,g=h*_,z=m*p,U=m*v,N=m*_,F=a.x,I=a.y,H=a.z;return l[0]=(1-(T+g))*F,l[1]=(y+N)*F,l[2]=(E-U)*F,l[3]=0,l[4]=(y-N)*I,l[5]=(1-(x+g))*I,l[6]=(M+z)*I,l[7]=0,l[8]=(E+U)*H,l[9]=(M-z)*H,l[10]=(1-(x+T))*H,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,a){const l=this.elements;let c=br.set(l[0],l[1],l[2]).length();const f=br.set(l[4],l[5],l[6]).length(),h=br.set(l[8],l[9],l[10]).length();this.determinant()<0&&(c=-c),e.x=l[12],e.y=l[13],e.z=l[14],Ti.copy(this);const p=1/c,v=1/f,_=1/h;return Ti.elements[0]*=p,Ti.elements[1]*=p,Ti.elements[2]*=p,Ti.elements[4]*=v,Ti.elements[5]*=v,Ti.elements[6]*=v,Ti.elements[8]*=_,Ti.elements[9]*=_,Ti.elements[10]*=_,i.setFromRotationMatrix(Ti),a.x=c,a.y=f,a.z=h,this}makePerspective(e,i,a,l,c,f,h=Gi,m=!1){const p=this.elements,v=2*c/(i-e),_=2*c/(a-l),x=(i+e)/(i-e),y=(a+l)/(a-l);let E,T;if(m)E=c/(f-c),T=f*c/(f-c);else if(h===Gi)E=-(f+c)/(f-c),T=-2*f*c/(f-c);else if(h===nu)E=-f/(f-c),T=-f*c/(f-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return p[0]=v,p[4]=0,p[8]=x,p[12]=0,p[1]=0,p[5]=_,p[9]=y,p[13]=0,p[2]=0,p[6]=0,p[10]=E,p[14]=T,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,a,l,c,f,h=Gi,m=!1){const p=this.elements,v=2/(i-e),_=2/(a-l),x=-(i+e)/(i-e),y=-(a+l)/(a-l);let E,T;if(m)E=1/(f-c),T=f/(f-c);else if(h===Gi)E=-2/(f-c),T=-(f+c)/(f-c);else if(h===nu)E=-1/(f-c),T=-c/(f-c);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return p[0]=v,p[4]=0,p[8]=0,p[12]=x,p[1]=0,p[5]=_,p[9]=0,p[13]=y,p[2]=0,p[6]=0,p[10]=E,p[14]=T,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,a=e.elements;for(let l=0;l<16;l++)if(i[l]!==a[l])return!1;return!0}fromArray(e,i=0){for(let a=0;a<16;a++)this.elements[a]=e[a+i];return this}toArray(e=[],i=0){const a=this.elements;return e[i]=a[0],e[i+1]=a[1],e[i+2]=a[2],e[i+3]=a[3],e[i+4]=a[4],e[i+5]=a[5],e[i+6]=a[6],e[i+7]=a[7],e[i+8]=a[8],e[i+9]=a[9],e[i+10]=a[10],e[i+11]=a[11],e[i+12]=a[12],e[i+13]=a[13],e[i+14]=a[14],e[i+15]=a[15],e}}const br=new Z,Ti=new Tt,fb=new Z(0,0,0),hb=new Z(1,1,1),qa=new Z,wc=new Z,ni=new Z,H_=new Tt,V_=new Wr;class Ni{constructor(e=0,i=0,a=0,l=Ni.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=a,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,a,l=this._order){return this._x=e,this._y=i,this._z=a,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,a=!0){const l=e.elements,c=l[0],f=l[4],h=l[8],m=l[1],p=l[5],v=l[9],_=l[2],x=l[6],y=l[10];switch(i){case"XYZ":this._y=Math.asin(xt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-v,y),this._z=Math.atan2(-f,c)):(this._x=Math.atan2(x,p),this._z=0);break;case"YXZ":this._x=Math.asin(-xt(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(h,y),this._z=Math.atan2(m,p)):(this._y=Math.atan2(-_,c),this._z=0);break;case"ZXY":this._x=Math.asin(xt(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-_,y),this._z=Math.atan2(-f,p)):(this._y=0,this._z=Math.atan2(m,c));break;case"ZYX":this._y=Math.asin(-xt(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(x,y),this._z=Math.atan2(m,c)):(this._x=0,this._z=Math.atan2(-f,p));break;case"YZX":this._z=Math.asin(xt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-v,p),this._y=Math.atan2(-_,c)):(this._x=0,this._y=Math.atan2(h,y));break;case"XZY":this._z=Math.asin(-xt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(x,p),this._y=Math.atan2(h,c)):(this._x=Math.atan2(-v,y),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,a===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,a){return H_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(H_,i,a)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return V_.setFromEuler(this),this.setFromQuaternion(V_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ni.DEFAULT_ORDER="XYZ";class rx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let db=0;const G_=new Z,Er=new Wr,fa=new Tt,Rc=new Z,Xo=new Z,pb=new Z,mb=new Wr,k_=new Z(1,0,0),j_=new Z(0,1,0),X_=new Z(0,0,1),W_={type:"added"},gb={type:"removed"},Tr={type:"childadded",child:null},Hh={type:"childremoved",child:null};class nn extends Xr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:db++}),this.uuid=Di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=nn.DEFAULT_UP.clone();const e=new Z,i=new Ni,a=new Wr,l=new Z(1,1,1);function c(){a.setFromEuler(i,!1)}function f(){i.setFromQuaternion(a,void 0,!1)}i._onChange(c),a._onChange(f),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:a},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new Tt},normalMatrix:{value:new ft}}),this.matrix=new Tt,this.matrixWorld=new Tt,this.matrixAutoUpdate=nn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return Er.setFromAxisAngle(e,i),this.quaternion.multiply(Er),this}rotateOnWorldAxis(e,i){return Er.setFromAxisAngle(e,i),this.quaternion.premultiply(Er),this}rotateX(e){return this.rotateOnAxis(k_,e)}rotateY(e){return this.rotateOnAxis(j_,e)}rotateZ(e){return this.rotateOnAxis(X_,e)}translateOnAxis(e,i){return G_.copy(e).applyQuaternion(this.quaternion),this.position.add(G_.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(k_,e)}translateY(e){return this.translateOnAxis(j_,e)}translateZ(e){return this.translateOnAxis(X_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fa.copy(this.matrixWorld).invert())}lookAt(e,i,a){e.isVector3?Rc.copy(e):Rc.set(e,i,a);const l=this.parent;this.updateWorldMatrix(!0,!1),Xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fa.lookAt(Xo,Rc,this.up):fa.lookAt(Rc,Xo,this.up),this.quaternion.setFromRotationMatrix(fa),l&&(fa.extractRotation(l.matrixWorld),Er.setFromRotationMatrix(fa),this.quaternion.premultiply(Er.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(W_),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.remove(arguments[a]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(gb),Hh.child=e,this.dispatchEvent(Hh),Hh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fa.multiply(e.parent.matrixWorld)),e.applyMatrix4(fa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(W_),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let a=0,l=this.children.length;a<l;a++){const f=this.children[a].getObjectByProperty(e,i);if(f!==void 0)return f}}getObjectsByProperty(e,i,a=[]){this[e]===i&&a.push(this);const l=this.children;for(let c=0,f=l.length;c<f;c++)l[c].getObjectsByProperty(e,i,a);return a}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xo,e,pb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xo,mb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let a=0,l=i.length;a<l;a++)i[a].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let a=0,l=i.length;a<l;a++)i[a].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let a=0,l=i.length;a<l;a++)i[a].updateMatrixWorld(e)}updateWorldMatrix(e,i){const a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let c=0,f=l.length;c<f;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",a={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},a.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(h=>({...h})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function c(h,m){return h[m.uuid]===void 0&&(h[m.uuid]=m.toJSON(e)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const m=h.shapes;if(Array.isArray(m))for(let p=0,v=m.length;p<v;p++){const _=m[p];c(e.shapes,_)}else c(e.shapes,m)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let m=0,p=this.material.length;m<p;m++)h.push(c(e.materials,this.material[m]));l.material=h}else l.material=c(e.materials,this.material);if(this.children.length>0){l.children=[];for(let h=0;h<this.children.length;h++)l.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let h=0;h<this.animations.length;h++){const m=this.animations[h];l.animations.push(c(e.animations,m))}}if(i){const h=f(e.geometries),m=f(e.materials),p=f(e.textures),v=f(e.images),_=f(e.shapes),x=f(e.skeletons),y=f(e.animations),E=f(e.nodes);h.length>0&&(a.geometries=h),m.length>0&&(a.materials=m),p.length>0&&(a.textures=p),v.length>0&&(a.images=v),_.length>0&&(a.shapes=_),x.length>0&&(a.skeletons=x),y.length>0&&(a.animations=y),E.length>0&&(a.nodes=E)}return a.object=l,a;function f(h){const m=[];for(const p in h){const v=h[p];delete v.metadata,m.push(v)}return m}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let a=0;a<e.children.length;a++){const l=e.children[a];this.add(l.clone())}return this}}nn.DEFAULT_UP=new Z(0,1,0);nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ai=new Z,ha=new Z,Vh=new Z,da=new Z,Ar=new Z,wr=new Z,q_=new Z,Gh=new Z,kh=new Z,jh=new Z,Xh=new zt,Wh=new zt,qh=new zt;class Ri{constructor(e=new Z,i=new Z,a=new Z){this.a=e,this.b=i,this.c=a}static getNormal(e,i,a,l){l.subVectors(a,i),Ai.subVectors(e,i),l.cross(Ai);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(e,i,a,l,c){Ai.subVectors(l,i),ha.subVectors(a,i),Vh.subVectors(e,i);const f=Ai.dot(Ai),h=Ai.dot(ha),m=Ai.dot(Vh),p=ha.dot(ha),v=ha.dot(Vh),_=f*p-h*h;if(_===0)return c.set(0,0,0),null;const x=1/_,y=(p*m-h*v)*x,E=(f*v-h*m)*x;return c.set(1-y-E,E,y)}static containsPoint(e,i,a,l){return this.getBarycoord(e,i,a,l,da)===null?!1:da.x>=0&&da.y>=0&&da.x+da.y<=1}static getInterpolation(e,i,a,l,c,f,h,m){return this.getBarycoord(e,i,a,l,da)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(c,da.x),m.addScaledVector(f,da.y),m.addScaledVector(h,da.z),m)}static getInterpolatedAttribute(e,i,a,l,c,f){return Xh.setScalar(0),Wh.setScalar(0),qh.setScalar(0),Xh.fromBufferAttribute(e,i),Wh.fromBufferAttribute(e,a),qh.fromBufferAttribute(e,l),f.setScalar(0),f.addScaledVector(Xh,c.x),f.addScaledVector(Wh,c.y),f.addScaledVector(qh,c.z),f}static isFrontFacing(e,i,a,l){return Ai.subVectors(a,i),ha.subVectors(e,i),Ai.cross(ha).dot(l)<0}set(e,i,a){return this.a.copy(e),this.b.copy(i),this.c.copy(a),this}setFromPointsAndIndices(e,i,a,l){return this.a.copy(e[i]),this.b.copy(e[a]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,a,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,a),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ai.subVectors(this.c,this.b),ha.subVectors(this.a,this.b),Ai.cross(ha).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ri.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Ri.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,a,l,c){return Ri.getInterpolation(e,this.a,this.b,this.c,i,a,l,c)}containsPoint(e){return Ri.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ri.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const a=this.a,l=this.b,c=this.c;let f,h;Ar.subVectors(l,a),wr.subVectors(c,a),Gh.subVectors(e,a);const m=Ar.dot(Gh),p=wr.dot(Gh);if(m<=0&&p<=0)return i.copy(a);kh.subVectors(e,l);const v=Ar.dot(kh),_=wr.dot(kh);if(v>=0&&_<=v)return i.copy(l);const x=m*_-v*p;if(x<=0&&m>=0&&v<=0)return f=m/(m-v),i.copy(a).addScaledVector(Ar,f);jh.subVectors(e,c);const y=Ar.dot(jh),E=wr.dot(jh);if(E>=0&&y<=E)return i.copy(c);const T=y*p-m*E;if(T<=0&&p>=0&&E<=0)return h=p/(p-E),i.copy(a).addScaledVector(wr,h);const M=v*E-y*_;if(M<=0&&_-v>=0&&y-E>=0)return q_.subVectors(c,l),h=(_-v)/(_-v+(y-E)),i.copy(l).addScaledVector(q_,h);const g=1/(M+T+x);return f=T*g,h=x*g,i.copy(a).addScaledVector(Ar,f).addScaledVector(wr,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const ox={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ya={h:0,s:0,l:0},Cc={h:0,s:0,l:0};function Yh(r,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?r+(e-r)*6*i:i<1/2?e:i<2/3?r+(e-r)*6*(2/3-i):r}class mt{constructor(e,i,a){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,a)}set(e,i,a){if(i===void 0&&a===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,a);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=_i){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Lt.colorSpaceToWorking(this,i),this}setRGB(e,i,a,l=Lt.workingColorSpace){return this.r=e,this.g=i,this.b=a,Lt.colorSpaceToWorking(this,l),this}setHSL(e,i,a,l=Lt.workingColorSpace){if(e=vp(e,1),i=xt(i,0,1),a=xt(a,0,1),i===0)this.r=this.g=this.b=a;else{const c=a<=.5?a*(1+i):a+i-a*i,f=2*a-c;this.r=Yh(f,c,e+1/3),this.g=Yh(f,c,e),this.b=Yh(f,c,e-1/3)}return Lt.colorSpaceToWorking(this,l),this}setStyle(e,i=_i){function a(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const f=l[1],h=l[2];switch(f){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return a(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return a(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return a(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=l[1],f=c.length;if(f===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(f===6)return this.setHex(parseInt(c,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=_i){const a=ox[e.toLowerCase()];return a!==void 0?this.setHex(a,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=va(e.r),this.g=va(e.g),this.b=va(e.b),this}copyLinearToSRGB(e){return this.r=Ir(e.r),this.g=Ir(e.g),this.b=Ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_i){return Lt.workingToColorSpace(On.copy(this),e),Math.round(xt(On.r*255,0,255))*65536+Math.round(xt(On.g*255,0,255))*256+Math.round(xt(On.b*255,0,255))}getHexString(e=_i){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Lt.workingColorSpace){Lt.workingToColorSpace(On.copy(this),i);const a=On.r,l=On.g,c=On.b,f=Math.max(a,l,c),h=Math.min(a,l,c);let m,p;const v=(h+f)/2;if(h===f)m=0,p=0;else{const _=f-h;switch(p=v<=.5?_/(f+h):_/(2-f-h),f){case a:m=(l-c)/_+(l<c?6:0);break;case l:m=(c-a)/_+2;break;case c:m=(a-l)/_+4;break}m/=6}return e.h=m,e.s=p,e.l=v,e}getRGB(e,i=Lt.workingColorSpace){return Lt.workingToColorSpace(On.copy(this),i),e.r=On.r,e.g=On.g,e.b=On.b,e}getStyle(e=_i){Lt.workingToColorSpace(On.copy(this),e);const i=On.r,a=On.g,l=On.b;return e!==_i?`color(${e} ${i.toFixed(3)} ${a.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(a*255)},${Math.round(l*255)})`}offsetHSL(e,i,a){return this.getHSL(Ya),this.setHSL(Ya.h+e,Ya.s+i,Ya.l+a)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,a){return this.r=e.r+(i.r-e.r)*a,this.g=e.g+(i.g-e.g)*a,this.b=e.b+(i.b-e.b)*a,this}lerpHSL(e,i){this.getHSL(Ya),e.getHSL(Cc);const a=tl(Ya.h,Cc.h,i),l=tl(Ya.s,Cc.s,i),c=tl(Ya.l,Cc.l,i);return this.setHSL(a,l,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,a=this.g,l=this.b,c=e.elements;return this.r=c[0]*i+c[3]*a+c[6]*l,this.g=c[1]*i+c[4]*a+c[7]*l,this.b=c[2]*i+c[5]*a+c[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const On=new mt;mt.NAMES=ox;let _b=0;class ts extends Xr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_b++}),this.uuid=Di(),this.name="",this.type="Material",this.blending=Br,this.side=$a,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dd,this.blendDst=pd,this.blendEquation=Ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mt(0,0,0),this.blendAlpha=0,this.depthFunc=Fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=U_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vr,this.stencilZFail=vr,this.stencilZPass=vr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const a=e[i];if(a===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(a):l&&l.isVector3&&a&&a.isVector3?l.copy(a):this[i]=a}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const a={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.color&&this.color.isColor&&(a.color=this.color.getHex()),this.roughness!==void 0&&(a.roughness=this.roughness),this.metalness!==void 0&&(a.metalness=this.metalness),this.sheen!==void 0&&(a.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(a.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(a.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(a.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(a.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(a.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(a.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(a.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(a.shininess=this.shininess),this.clearcoat!==void 0&&(a.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(a.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(a.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(a.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(a.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,a.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(a.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(a.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(a.dispersion=this.dispersion),this.iridescence!==void 0&&(a.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(a.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(a.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(a.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(a.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(a.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(a.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(a.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(a.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(a.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(a.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(a.lightMap=this.lightMap.toJSON(e).uuid,a.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(a.aoMap=this.aoMap.toJSON(e).uuid,a.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(a.bumpMap=this.bumpMap.toJSON(e).uuid,a.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(a.normalMap=this.normalMap.toJSON(e).uuid,a.normalMapType=this.normalMapType,a.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(a.displacementMap=this.displacementMap.toJSON(e).uuid,a.displacementScale=this.displacementScale,a.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(a.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(a.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(a.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(a.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(a.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(a.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(a.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(a.combine=this.combine)),this.envMapRotation!==void 0&&(a.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(a.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(a.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(a.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(a.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(a.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(a.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(a.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(a.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(a.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(a.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(a.size=this.size),this.shadowSide!==null&&(a.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(a.sizeAttenuation=this.sizeAttenuation),this.blending!==Br&&(a.blending=this.blending),this.side!==$a&&(a.side=this.side),this.vertexColors===!0&&(a.vertexColors=!0),this.opacity<1&&(a.opacity=this.opacity),this.transparent===!0&&(a.transparent=!0),this.blendSrc!==dd&&(a.blendSrc=this.blendSrc),this.blendDst!==pd&&(a.blendDst=this.blendDst),this.blendEquation!==Ds&&(a.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(a.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(a.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(a.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(a.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(a.blendAlpha=this.blendAlpha),this.depthFunc!==Fr&&(a.depthFunc=this.depthFunc),this.depthTest===!1&&(a.depthTest=this.depthTest),this.depthWrite===!1&&(a.depthWrite=this.depthWrite),this.colorWrite===!1&&(a.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(a.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==U_&&(a.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(a.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(a.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vr&&(a.stencilFail=this.stencilFail),this.stencilZFail!==vr&&(a.stencilZFail=this.stencilZFail),this.stencilZPass!==vr&&(a.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(a.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(a.rotation=this.rotation),this.polygonOffset===!0&&(a.polygonOffset=!0),this.polygonOffsetFactor!==0&&(a.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(a.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(a.linewidth=this.linewidth),this.dashSize!==void 0&&(a.dashSize=this.dashSize),this.gapSize!==void 0&&(a.gapSize=this.gapSize),this.scale!==void 0&&(a.scale=this.scale),this.dithering===!0&&(a.dithering=!0),this.alphaTest>0&&(a.alphaTest=this.alphaTest),this.alphaHash===!0&&(a.alphaHash=!0),this.alphaToCoverage===!0&&(a.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(a.premultipliedAlpha=!0),this.forceSinglePass===!0&&(a.forceSinglePass=!0),this.wireframe===!0&&(a.wireframe=!0),this.wireframeLinewidth>1&&(a.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(a.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(a.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(a.flatShading=!0),this.visible===!1&&(a.visible=!1),this.toneMapped===!1&&(a.toneMapped=!1),this.fog===!1&&(a.fog=!1),Object.keys(this.userData).length>0&&(a.userData=this.userData);function l(c){const f=[];for(const h in c){const m=c[h];delete m.metadata,f.push(m)}return f}if(i){const c=l(e.textures),f=l(e.images);c.length>0&&(a.textures=c),f.length>0&&(a.images=f)}return a}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let a=null;if(i!==null){const l=i.length;a=new Array(l);for(let c=0;c!==l;++c)a[c]=i[c].clone()}return this.clippingPlanes=a,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class yp extends ts{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=cp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const pn=new Z,Dc=new wt;let vb=0;class xi{constructor(e,i,a=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vb++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=a,this.usage=tp,this.updateRanges=[],this.gpuType=Ci,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,a){e*=this.itemSize,a*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[e+l]=i.array[a+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,a=this.count;i<a;i++)Dc.fromBufferAttribute(this,i),Dc.applyMatrix3(e),this.setXY(i,Dc.x,Dc.y);else if(this.itemSize===3)for(let i=0,a=this.count;i<a;i++)pn.fromBufferAttribute(this,i),pn.applyMatrix3(e),this.setXYZ(i,pn.x,pn.y,pn.z);return this}applyMatrix4(e){for(let i=0,a=this.count;i<a;i++)pn.fromBufferAttribute(this,i),pn.applyMatrix4(e),this.setXYZ(i,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let i=0,a=this.count;i<a;i++)pn.fromBufferAttribute(this,i),pn.applyNormalMatrix(e),this.setXYZ(i,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let i=0,a=this.count;i<a;i++)pn.fromBufferAttribute(this,i),pn.transformDirection(e),this.setXYZ(i,pn.x,pn.y,pn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let a=this.array[e*this.itemSize+i];return this.normalized&&(a=wi(a,this.array)),a}setComponent(e,i,a){return this.normalized&&(a=kt(a,this.array)),this.array[e*this.itemSize+i]=a,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=wi(i,this.array)),i}setX(e,i){return this.normalized&&(i=kt(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=wi(i,this.array)),i}setY(e,i){return this.normalized&&(i=kt(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=wi(i,this.array)),i}setZ(e,i){return this.normalized&&(i=kt(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=wi(i,this.array)),i}setW(e,i){return this.normalized&&(i=kt(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,a){return e*=this.itemSize,this.normalized&&(i=kt(i,this.array),a=kt(a,this.array)),this.array[e+0]=i,this.array[e+1]=a,this}setXYZ(e,i,a,l){return e*=this.itemSize,this.normalized&&(i=kt(i,this.array),a=kt(a,this.array),l=kt(l,this.array)),this.array[e+0]=i,this.array[e+1]=a,this.array[e+2]=l,this}setXYZW(e,i,a,l,c){return e*=this.itemSize,this.normalized&&(i=kt(i,this.array),a=kt(a,this.array),l=kt(l,this.array),c=kt(c,this.array)),this.array[e+0]=i,this.array[e+1]=a,this.array[e+2]=l,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==tp&&(e.usage=this.usage),e}}class lx extends xi{constructor(e,i,a){super(new Uint16Array(e),i,a)}}class cx extends xi{constructor(e,i,a){super(new Uint32Array(e),i,a)}}class bn extends xi{constructor(e,i,a){super(new Float32Array(e),i,a)}}let xb=0;const mi=new Tt,Zh=new nn,Rr=new Z,ii=new ji,Wo=new ji,Mn=new Z;class yi extends Xr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xb++}),this.uuid=Di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ax(e)?cx:lx)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,a=0){this.groups.push({start:e,count:i,materialIndex:a})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const a=this.attributes.normal;if(a!==void 0){const c=new ft().getNormalMatrix(e);a.applyNormalMatrix(c),a.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return mi.makeRotationFromQuaternion(e),this.applyMatrix4(mi),this}rotateX(e){return mi.makeRotationX(e),this.applyMatrix4(mi),this}rotateY(e){return mi.makeRotationY(e),this.applyMatrix4(mi),this}rotateZ(e){return mi.makeRotationZ(e),this.applyMatrix4(mi),this}translate(e,i,a){return mi.makeTranslation(e,i,a),this.applyMatrix4(mi),this}scale(e,i,a){return mi.makeScale(e,i,a),this.applyMatrix4(mi),this}lookAt(e){return Zh.lookAt(e),Zh.updateMatrix(),this.applyMatrix4(Zh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rr).negate(),this.translate(Rr.x,Rr.y,Rr.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const a=[];for(let l=0,c=e.length;l<c;l++){const f=e[l];a.push(f.x,f.y,f.z||0)}this.setAttribute("position",new bn(a,3))}else{const a=Math.min(e.length,i.count);for(let l=0;l<a;l++){const c=e[l];i.setXYZ(l,c.x,c.y,c.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ji);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let a=0,l=i.length;a<l;a++){const c=i[a];ii.setFromBufferAttribute(c),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,ii.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xa);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(e){const a=this.boundingSphere.center;if(ii.setFromBufferAttribute(e),i)for(let c=0,f=i.length;c<f;c++){const h=i[c];Wo.setFromBufferAttribute(h),this.morphTargetsRelative?(Mn.addVectors(ii.min,Wo.min),ii.expandByPoint(Mn),Mn.addVectors(ii.max,Wo.max),ii.expandByPoint(Mn)):(ii.expandByPoint(Wo.min),ii.expandByPoint(Wo.max))}ii.getCenter(a);let l=0;for(let c=0,f=e.count;c<f;c++)Mn.fromBufferAttribute(e,c),l=Math.max(l,a.distanceToSquared(Mn));if(i)for(let c=0,f=i.length;c<f;c++){const h=i[c],m=this.morphTargetsRelative;for(let p=0,v=h.count;p<v;p++)Mn.fromBufferAttribute(h,p),m&&(Rr.fromBufferAttribute(e,p),Mn.add(Rr)),l=Math.max(l,a.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const a=i.position,l=i.normal,c=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xi(new Float32Array(4*a.count),4));const f=this.getAttribute("tangent"),h=[],m=[];for(let q=0;q<a.count;q++)h[q]=new Z,m[q]=new Z;const p=new Z,v=new Z,_=new Z,x=new wt,y=new wt,E=new wt,T=new Z,M=new Z;function g(q,b,A){p.fromBufferAttribute(a,q),v.fromBufferAttribute(a,b),_.fromBufferAttribute(a,A),x.fromBufferAttribute(c,q),y.fromBufferAttribute(c,b),E.fromBufferAttribute(c,A),v.sub(p),_.sub(p),y.sub(x),E.sub(x);const O=1/(y.x*E.y-E.x*y.y);isFinite(O)&&(T.copy(v).multiplyScalar(E.y).addScaledVector(_,-y.y).multiplyScalar(O),M.copy(_).multiplyScalar(y.x).addScaledVector(v,-E.x).multiplyScalar(O),h[q].add(T),h[b].add(T),h[A].add(T),m[q].add(M),m[b].add(M),m[A].add(M))}let z=this.groups;z.length===0&&(z=[{start:0,count:e.count}]);for(let q=0,b=z.length;q<b;++q){const A=z[q],O=A.start,X=A.count;for(let $=O,ee=O+X;$<ee;$+=3)g(e.getX($+0),e.getX($+1),e.getX($+2))}const U=new Z,N=new Z,F=new Z,I=new Z;function H(q){F.fromBufferAttribute(l,q),I.copy(F);const b=h[q];U.copy(b),U.sub(F.multiplyScalar(F.dot(b))).normalize(),N.crossVectors(I,b);const O=N.dot(m[q])<0?-1:1;f.setXYZW(q,U.x,U.y,U.z,O)}for(let q=0,b=z.length;q<b;++q){const A=z[q],O=A.start,X=A.count;for(let $=O,ee=O+X;$<ee;$+=3)H(e.getX($+0)),H(e.getX($+1)),H(e.getX($+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let a=this.getAttribute("normal");if(a===void 0)a=new xi(new Float32Array(i.count*3),3),this.setAttribute("normal",a);else for(let x=0,y=a.count;x<y;x++)a.setXYZ(x,0,0,0);const l=new Z,c=new Z,f=new Z,h=new Z,m=new Z,p=new Z,v=new Z,_=new Z;if(e)for(let x=0,y=e.count;x<y;x+=3){const E=e.getX(x+0),T=e.getX(x+1),M=e.getX(x+2);l.fromBufferAttribute(i,E),c.fromBufferAttribute(i,T),f.fromBufferAttribute(i,M),v.subVectors(f,c),_.subVectors(l,c),v.cross(_),h.fromBufferAttribute(a,E),m.fromBufferAttribute(a,T),p.fromBufferAttribute(a,M),h.add(v),m.add(v),p.add(v),a.setXYZ(E,h.x,h.y,h.z),a.setXYZ(T,m.x,m.y,m.z),a.setXYZ(M,p.x,p.y,p.z)}else for(let x=0,y=i.count;x<y;x+=3)l.fromBufferAttribute(i,x+0),c.fromBufferAttribute(i,x+1),f.fromBufferAttribute(i,x+2),v.subVectors(f,c),_.subVectors(l,c),v.cross(_),a.setXYZ(x+0,v.x,v.y,v.z),a.setXYZ(x+1,v.x,v.y,v.z),a.setXYZ(x+2,v.x,v.y,v.z);this.normalizeNormals(),a.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,a=e.count;i<a;i++)Mn.fromBufferAttribute(e,i),Mn.normalize(),e.setXYZ(i,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function e(h,m){const p=h.array,v=h.itemSize,_=h.normalized,x=new p.constructor(m.length*v);let y=0,E=0;for(let T=0,M=m.length;T<M;T++){h.isInterleavedBufferAttribute?y=m[T]*h.data.stride+h.offset:y=m[T]*v;for(let g=0;g<v;g++)x[E++]=p[y++]}return new xi(x,v,_)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new yi,a=this.index.array,l=this.attributes;for(const h in l){const m=l[h],p=e(m,a);i.setAttribute(h,p)}const c=this.morphAttributes;for(const h in c){const m=[],p=c[h];for(let v=0,_=p.length;v<_;v++){const x=p[v],y=e(x,a);m.push(y)}i.morphAttributes[h]=m}i.morphTargetsRelative=this.morphTargetsRelative;const f=this.groups;for(let h=0,m=f.length;h<m;h++){const p=f[h];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const m=this.parameters;for(const p in m)m[p]!==void 0&&(e[p]=m[p]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const a=this.attributes;for(const m in a){const p=a[m];e.data.attributes[m]=p.toJSON(e.data)}const l={};let c=!1;for(const m in this.morphAttributes){const p=this.morphAttributes[m],v=[];for(let _=0,x=p.length;_<x;_++){const y=p[_];v.push(y.toJSON(e.data))}v.length>0&&(l[m]=v,c=!0)}c&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const f=this.groups;f.length>0&&(e.data.groups=JSON.parse(JSON.stringify(f)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere=h.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const a=e.index;a!==null&&this.setIndex(a.clone());const l=e.attributes;for(const p in l){const v=l[p];this.setAttribute(p,v.clone(i))}const c=e.morphAttributes;for(const p in c){const v=[],_=c[p];for(let x=0,y=_.length;x<y;x++)v.push(_[x].clone(i));this.morphAttributes[p]=v}this.morphTargetsRelative=e.morphTargetsRelative;const f=e.groups;for(let p=0,v=f.length;p<v;p++){const _=f[p];this.addGroup(_.start,_.count,_.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const m=e.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Y_=new Tt,Es=new cu,Nc=new xa,Z_=new Z,Uc=new Z,Lc=new Z,Oc=new Z,Kh=new Z,Pc=new Z,K_=new Z,zc=new Z;class mn extends nn{constructor(e=new yi,i=new yp){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,a=Object.keys(i);if(a.length>0){const l=i[a[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,f=l.length;c<f;c++){const h=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}getVertexPosition(e,i){const a=this.geometry,l=a.attributes.position,c=a.morphAttributes.position,f=a.morphTargetsRelative;i.fromBufferAttribute(l,e);const h=this.morphTargetInfluences;if(c&&h){Pc.set(0,0,0);for(let m=0,p=c.length;m<p;m++){const v=h[m],_=c[m];v!==0&&(Kh.fromBufferAttribute(_,e),f?Pc.addScaledVector(Kh,v):Pc.addScaledVector(Kh.sub(i),v))}i.add(Pc)}return i}raycast(e,i){const a=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(a.boundingSphere===null&&a.computeBoundingSphere(),Nc.copy(a.boundingSphere),Nc.applyMatrix4(c),Es.copy(e.ray).recast(e.near),!(Nc.containsPoint(Es.origin)===!1&&(Es.intersectSphere(Nc,Z_)===null||Es.origin.distanceToSquared(Z_)>(e.far-e.near)**2))&&(Y_.copy(c).invert(),Es.copy(e.ray).applyMatrix4(Y_),!(a.boundingBox!==null&&Es.intersectsBox(a.boundingBox)===!1)&&this._computeIntersections(e,i,Es)))}_computeIntersections(e,i,a){let l;const c=this.geometry,f=this.material,h=c.index,m=c.attributes.position,p=c.attributes.uv,v=c.attributes.uv1,_=c.attributes.normal,x=c.groups,y=c.drawRange;if(h!==null)if(Array.isArray(f))for(let E=0,T=x.length;E<T;E++){const M=x[E],g=f[M.materialIndex],z=Math.max(M.start,y.start),U=Math.min(h.count,Math.min(M.start+M.count,y.start+y.count));for(let N=z,F=U;N<F;N+=3){const I=h.getX(N),H=h.getX(N+1),q=h.getX(N+2);l=Bc(this,g,e,a,p,v,_,I,H,q),l&&(l.faceIndex=Math.floor(N/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,y.start),T=Math.min(h.count,y.start+y.count);for(let M=E,g=T;M<g;M+=3){const z=h.getX(M),U=h.getX(M+1),N=h.getX(M+2);l=Bc(this,f,e,a,p,v,_,z,U,N),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(m!==void 0)if(Array.isArray(f))for(let E=0,T=x.length;E<T;E++){const M=x[E],g=f[M.materialIndex],z=Math.max(M.start,y.start),U=Math.min(m.count,Math.min(M.start+M.count,y.start+y.count));for(let N=z,F=U;N<F;N+=3){const I=N,H=N+1,q=N+2;l=Bc(this,g,e,a,p,v,_,I,H,q),l&&(l.faceIndex=Math.floor(N/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,y.start),T=Math.min(m.count,y.start+y.count);for(let M=E,g=T;M<g;M+=3){const z=M,U=M+1,N=M+2;l=Bc(this,f,e,a,p,v,_,z,U,N),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function yb(r,e,i,a,l,c,f,h){let m;if(e.side===Hn?m=a.intersectTriangle(f,c,l,!0,h):m=a.intersectTriangle(l,c,f,e.side===$a,h),m===null)return null;zc.copy(h),zc.applyMatrix4(r.matrixWorld);const p=i.ray.origin.distanceTo(zc);return p<i.near||p>i.far?null:{distance:p,point:zc.clone(),object:r}}function Bc(r,e,i,a,l,c,f,h,m,p){r.getVertexPosition(h,Uc),r.getVertexPosition(m,Lc),r.getVertexPosition(p,Oc);const v=yb(r,e,i,a,Uc,Lc,Oc,K_);if(v){const _=new Z;Ri.getBarycoord(K_,Uc,Lc,Oc,_),l&&(v.uv=Ri.getInterpolatedAttribute(l,h,m,p,_,new wt)),c&&(v.uv1=Ri.getInterpolatedAttribute(c,h,m,p,_,new wt)),f&&(v.normal=Ri.getInterpolatedAttribute(f,h,m,p,_,new Z),v.normal.dot(a.direction)>0&&v.normal.multiplyScalar(-1));const x={a:h,b:m,c:p,normal:new Z,materialIndex:0};Ri.getNormal(Uc,Lc,Oc,x.normal),v.face=x,v.barycoord=_}return v}class ns extends yi{constructor(e=1,i=1,a=1,l=1,c=1,f=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:a,widthSegments:l,heightSegments:c,depthSegments:f};const h=this;l=Math.floor(l),c=Math.floor(c),f=Math.floor(f);const m=[],p=[],v=[],_=[];let x=0,y=0;E("z","y","x",-1,-1,a,i,e,f,c,0),E("z","y","x",1,-1,a,i,-e,f,c,1),E("x","z","y",1,1,e,a,i,l,f,2),E("x","z","y",1,-1,e,a,-i,l,f,3),E("x","y","z",1,-1,e,i,a,l,c,4),E("x","y","z",-1,-1,e,i,-a,l,c,5),this.setIndex(m),this.setAttribute("position",new bn(p,3)),this.setAttribute("normal",new bn(v,3)),this.setAttribute("uv",new bn(_,2));function E(T,M,g,z,U,N,F,I,H,q,b){const A=N/H,O=F/q,X=N/2,$=F/2,ee=I/2,oe=H+1,L=q+1;let k=0,Y=0;const ve=new Z;for(let Me=0;Me<L;Me++){const B=Me*O-$;for(let te=0;te<oe;te++){const xe=te*A-X;ve[T]=xe*z,ve[M]=B*U,ve[g]=ee,p.push(ve.x,ve.y,ve.z),ve[T]=0,ve[M]=0,ve[g]=I>0?1:-1,v.push(ve.x,ve.y,ve.z),_.push(te/H),_.push(1-Me/q),k+=1}}for(let Me=0;Me<q;Me++)for(let B=0;B<H;B++){const te=x+B+oe*Me,xe=x+B+oe*(Me+1),Ee=x+(B+1)+oe*(Me+1),Ne=x+(B+1)+oe*Me;m.push(te,xe,Ne),m.push(xe,Ee,Ne),Y+=6}h.addGroup(y,Y,b),y+=Y,x+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ns(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function jr(r){const e={};for(const i in r){e[i]={};for(const a in r[i]){const l=r[i][a];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][a]=null):e[i][a]=l.clone():Array.isArray(l)?e[i][a]=l.slice():e[i][a]=l}}return e}function Fn(r){const e={};for(let i=0;i<r.length;i++){const a=jr(r[i]);for(const l in a)e[l]=a[l]}return e}function Sb(r){const e=[];for(let i=0;i<r.length;i++)e.push(r[i].clone());return e}function ux(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Lt.workingColorSpace}const Mb={clone:jr,merge:Fn};var bb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Eb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class es extends ts{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bb,this.fragmentShader=Eb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=jr(e.uniforms),this.uniformsGroups=Sb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const f=this.uniforms[l].value;f&&f.isTexture?i.uniforms[l]={type:"t",value:f.toJSON(e).uuid}:f&&f.isColor?i.uniforms[l]={type:"c",value:f.getHex()}:f&&f.isVector2?i.uniforms[l]={type:"v2",value:f.toArray()}:f&&f.isVector3?i.uniforms[l]={type:"v3",value:f.toArray()}:f&&f.isVector4?i.uniforms[l]={type:"v4",value:f.toArray()}:f&&f.isMatrix3?i.uniforms[l]={type:"m3",value:f.toArray()}:f&&f.isMatrix4?i.uniforms[l]={type:"m4",value:f.toArray()}:i.uniforms[l]={value:f}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const a={};for(const l in this.extensions)this.extensions[l]===!0&&(a[l]=!0);return Object.keys(a).length>0&&(i.extensions=a),i}}class fx extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Tt,this.projectionMatrix=new Tt,this.projectionMatrixInverse=new Tt,this.coordinateSystem=Gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Za=new Z,Q_=new wt,J_=new wt;class ai extends fx{constructor(e=50,i=1,a=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=a,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=kr*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(el*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return kr*2*Math.atan(Math.tan(el*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,a){Za.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Za.x,Za.y).multiplyScalar(-e/Za.z),Za.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(Za.x,Za.y).multiplyScalar(-e/Za.z)}getViewSize(e,i){return this.getViewBounds(e,Q_,J_),i.subVectors(J_,Q_)}setViewOffset(e,i,a,l,c,f){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=a,this.view.offsetY=l,this.view.width=c,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(el*.5*this.fov)/this.zoom,a=2*i,l=this.aspect*a,c=-.5*l;const f=this.view;if(this.view!==null&&this.view.enabled){const m=f.fullWidth,p=f.fullHeight;c+=f.offsetX*l/m,i-=f.offsetY*a/p,l*=f.width/m,a*=f.height/p}const h=this.filmOffset;h!==0&&(c+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-a,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const Cr=-90,Dr=1;class Tb extends nn{constructor(e,i,a){super(),this.type="CubeCamera",this.renderTarget=a,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new ai(Cr,Dr,e,i);l.layers=this.layers,this.add(l);const c=new ai(Cr,Dr,e,i);c.layers=this.layers,this.add(c);const f=new ai(Cr,Dr,e,i);f.layers=this.layers,this.add(f);const h=new ai(Cr,Dr,e,i);h.layers=this.layers,this.add(h);const m=new ai(Cr,Dr,e,i);m.layers=this.layers,this.add(m);const p=new ai(Cr,Dr,e,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[a,l,c,f,h,m]=i;for(const p of i)this.remove(p);if(e===Gi)a.up.set(0,1,0),a.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),f.up.set(0,0,1),f.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(e===nu)a.up.set(0,-1,0),a.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),f.up.set(0,0,-1),f.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of i)this.add(p),p.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:a,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,f,h,m,p,v]=this.children,_=e.getRenderTarget(),x=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const T=a.texture.generateMipmaps;a.texture.generateMipmaps=!1,e.setRenderTarget(a,0,l),e.render(i,c),e.setRenderTarget(a,1,l),e.render(i,f),e.setRenderTarget(a,2,l),e.render(i,h),e.setRenderTarget(a,3,l),e.render(i,m),e.setRenderTarget(a,4,l),e.render(i,p),a.texture.generateMipmaps=T,e.setRenderTarget(a,5,l),e.render(i,v),e.setRenderTarget(_,x,y),e.xr.enabled=E,a.texture.needsPMREMUpdate=!0}}class hx extends Dn{constructor(e=[],i=Hr,a,l,c,f,h,m,p,v){super(e,i,a,l,c,f,h,m,p,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ab extends Ps{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const a={width:e,height:e,depth:1},l=[a,a,a,a,a,a];this.texture=new hx(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const a={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new ns(5,5,5),c=new es({name:"CubemapFromEquirect",uniforms:jr(a.uniforms),vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,side:Hn,blending:Qa});c.uniforms.tEquirect.value=i;const f=new mn(l,c),h=i.minFilter;return i.minFilter===Ls&&(i.minFilter=Vi),new Tb(1,10,this).update(e,f),i.minFilter=h,f.geometry.dispose(),f.material.dispose(),this}clear(e,i=!0,a=!0,l=!0){const c=e.getRenderTarget();for(let f=0;f<6;f++)e.setRenderTarget(this,f),e.clear(i,a,l);e.setRenderTarget(c)}}class Jo extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const wb={type:"move"};class Qh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const a of e.hand.values())this._getHandJoint(i,a)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,a){let l=null,c=null,f=null;const h=this._targetRay,m=this._grip,p=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(p&&e.hand){f=!0;for(const T of e.hand.values()){const M=i.getJointPose(T,a),g=this._getHandJoint(p,T);M!==null&&(g.matrix.fromArray(M.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=M.radius),g.visible=M!==null}const v=p.joints["index-finger-tip"],_=p.joints["thumb-tip"],x=v.position.distanceTo(_.position),y=.02,E=.005;p.inputState.pinching&&x>y+E?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&x<=y-E&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else m!==null&&e.gripSpace&&(c=i.getPose(e.gripSpace,a),c!==null&&(m.matrix.fromArray(c.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,c.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(c.linearVelocity)):m.hasLinearVelocity=!1,c.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(c.angularVelocity)):m.hasAngularVelocity=!1));h!==null&&(l=i.getPose(e.targetRaySpace,a),l===null&&c!==null&&(l=c),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(wb)))}return h!==null&&(h.visible=l!==null),m!==null&&(m.visible=c!==null),p!==null&&(p.visible=f!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const a=new Jo;a.matrixAutoUpdate=!1,a.visible=!1,e.joints[i.jointName]=a,e.add(a)}return e.joints[i.jointName]}}class dx extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ni,this.environmentIntensity=1,this.environmentRotation=new Ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class mR{constructor(e,i){this.isInterleavedBuffer=!0,this.array=e,this.stride=i,this.count=e!==void 0?e.length/i:0,this.usage=tp,this.updateRanges=[],this.version=0,this.uuid=Di()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,i,a){e*=this.stride,a*=i.stride;for(let l=0,c=this.stride;l<c;l++)this.array[e+l]=i.array[a+l];return this}set(e,i=0){return this.array.set(e,i),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Di()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),a=new this.constructor(i,this.stride);return a.setUsage(this.usage),a}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Di()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const In=new Z;class px{constructor(e,i,a,l=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=i,this.offset=a,this.normalized=l}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let i=0,a=this.data.count;i<a;i++)In.fromBufferAttribute(this,i),In.applyMatrix4(e),this.setXYZ(i,In.x,In.y,In.z);return this}applyNormalMatrix(e){for(let i=0,a=this.count;i<a;i++)In.fromBufferAttribute(this,i),In.applyNormalMatrix(e),this.setXYZ(i,In.x,In.y,In.z);return this}transformDirection(e){for(let i=0,a=this.count;i<a;i++)In.fromBufferAttribute(this,i),In.transformDirection(e),this.setXYZ(i,In.x,In.y,In.z);return this}getComponent(e,i){let a=this.array[e*this.data.stride+this.offset+i];return this.normalized&&(a=wi(a,this.array)),a}setComponent(e,i,a){return this.normalized&&(a=kt(a,this.array)),this.data.array[e*this.data.stride+this.offset+i]=a,this}setX(e,i){return this.normalized&&(i=kt(i,this.array)),this.data.array[e*this.data.stride+this.offset]=i,this}setY(e,i){return this.normalized&&(i=kt(i,this.array)),this.data.array[e*this.data.stride+this.offset+1]=i,this}setZ(e,i){return this.normalized&&(i=kt(i,this.array)),this.data.array[e*this.data.stride+this.offset+2]=i,this}setW(e,i){return this.normalized&&(i=kt(i,this.array)),this.data.array[e*this.data.stride+this.offset+3]=i,this}getX(e){let i=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(i=wi(i,this.array)),i}getY(e){let i=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(i=wi(i,this.array)),i}getZ(e){let i=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(i=wi(i,this.array)),i}getW(e){let i=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(i=wi(i,this.array)),i}setXY(e,i,a){return e=e*this.data.stride+this.offset,this.normalized&&(i=kt(i,this.array),a=kt(a,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=a,this}setXYZ(e,i,a,l){return e=e*this.data.stride+this.offset,this.normalized&&(i=kt(i,this.array),a=kt(a,this.array),l=kt(l,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=a,this.data.array[e+2]=l,this}setXYZW(e,i,a,l,c){return e=e*this.data.stride+this.offset,this.normalized&&(i=kt(i,this.array),a=kt(a,this.array),l=kt(l,this.array),c=kt(c,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=a,this.data.array[e+2]=l,this.data.array[e+3]=c,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let a=0;a<this.count;a++){const l=a*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)i.push(this.data.array[l+c])}return new xi(new this.array.constructor(i),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new px(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let a=0;a<this.count;a++){const l=a*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)i.push(this.data.array[l+c])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const $_=new Z,ev=new zt,tv=new zt,Rb=new Z,nv=new Tt,Ic=new Z,Jh=new xa,iv=new Tt,$h=new cu;class gR extends mn{constructor(e,i){super(e,i),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=R_,this.bindMatrix=new Tt,this.bindMatrixInverse=new Tt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ji),this.boundingBox.makeEmpty();const i=e.getAttribute("position");for(let a=0;a<i.count;a++)this.getVertexPosition(a,Ic),this.boundingBox.expandByPoint(Ic)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new xa),this.boundingSphere.makeEmpty();const i=e.getAttribute("position");for(let a=0;a<i.count;a++)this.getVertexPosition(a,Ic),this.boundingSphere.expandByPoint(Ic)}copy(e,i){return super.copy(e,i),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,i){const a=this.material,l=this.matrixWorld;a!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jh.copy(this.boundingSphere),Jh.applyMatrix4(l),e.ray.intersectsSphere(Jh)!==!1&&(iv.copy(l).invert(),$h.copy(e.ray).applyMatrix4(iv),!(this.boundingBox!==null&&$h.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,i,$h)))}getVertexPosition(e,i){return super.getVertexPosition(e,i),this.applyBoneTransform(e,i),i}bind(e,i){this.skeleton=e,i===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),i=this.matrixWorld),this.bindMatrix.copy(i),this.bindMatrixInverse.copy(i).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new zt,i=this.geometry.attributes.skinWeight;for(let a=0,l=i.count;a<l;a++){e.fromBufferAttribute(i,a);const c=1/e.manhattanLength();c!==1/0?e.multiplyScalar(c):e.set(1,0,0,0),i.setXYZW(a,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===R_?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===w1?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,i){const a=this.skeleton,l=this.geometry;ev.fromBufferAttribute(l.attributes.skinIndex,e),tv.fromBufferAttribute(l.attributes.skinWeight,e),$_.copy(i).applyMatrix4(this.bindMatrix),i.set(0,0,0);for(let c=0;c<4;c++){const f=tv.getComponent(c);if(f!==0){const h=ev.getComponent(c);nv.multiplyMatrices(a.bones[h].matrixWorld,a.boneInverses[h]),i.addScaledVector(Rb.copy($_).applyMatrix4(nv),f)}}return i.applyMatrix4(this.bindMatrixInverse)}}class Cb extends nn{constructor(){super(),this.isBone=!0,this.type="Bone"}}class mx extends Dn{constructor(e=null,i=1,a=1,l,c,f,h,m,p=si,v=si,_,x){super(null,f,h,m,p,v,l,c,_,x),this.isDataTexture=!0,this.image={data:e,width:i,height:a},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const av=new Tt,Db=new Tt;class gx{constructor(e=[],i=[]){this.uuid=Di(),this.bones=e.slice(0),this.boneInverses=i,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,i=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),i.length===0)this.calculateInverses();else if(e.length!==i.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let a=0,l=this.bones.length;a<l;a++)this.boneInverses.push(new Tt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,i=this.bones.length;e<i;e++){const a=new Tt;this.bones[e]&&a.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(a)}}pose(){for(let e=0,i=this.bones.length;e<i;e++){const a=this.bones[e];a&&a.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,i=this.bones.length;e<i;e++){const a=this.bones[e];a&&(a.parent&&a.parent.isBone?(a.matrix.copy(a.parent.matrixWorld).invert(),a.matrix.multiply(a.matrixWorld)):a.matrix.copy(a.matrixWorld),a.matrix.decompose(a.position,a.quaternion,a.scale))}}update(){const e=this.bones,i=this.boneInverses,a=this.boneMatrices,l=this.boneTexture;for(let c=0,f=e.length;c<f;c++){const h=e[c]?e[c].matrixWorld:Db;av.multiplyMatrices(h,i[c]),av.toArray(a,c*16)}l!==null&&(l.needsUpdate=!0)}clone(){return new gx(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const i=new Float32Array(e*e*4);i.set(this.boneMatrices);const a=new mx(i,e,e,vi,Ci);return a.needsUpdate=!0,this.boneMatrices=i,this.boneTexture=a,this}getBoneByName(e){for(let i=0,a=this.bones.length;i<a;i++){const l=this.bones[i];if(l.name===e)return l}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,i){this.uuid=e.uuid;for(let a=0,l=e.bones.length;a<l;a++){const c=e.bones[a];let f=i[c];f===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",c),f=new Cb),this.bones.push(f),this.boneInverses.push(new Tt().fromArray(e.boneInverses[a]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const i=this.bones,a=this.boneInverses;for(let l=0,c=i.length;l<c;l++){const f=i[l];e.bones.push(f.uuid);const h=a[l];e.boneInverses.push(h.toArray())}return e}}class sv extends xi{constructor(e,i,a,l=1){super(e,i,a),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=l}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Nr=new Tt,rv=new Tt,Fc=[],ov=new ji,Nb=new Tt,qo=new mn,Yo=new xa;class Ub extends mn{constructor(e,i,a){super(e,i),this.isInstancedMesh=!0,this.instanceMatrix=new sv(new Float32Array(a*16),16),this.instanceColor=null,this.morphTexture=null,this.count=a,this.boundingBox=null,this.boundingSphere=null;for(let l=0;l<a;l++)this.setMatrixAt(l,Nb)}computeBoundingBox(){const e=this.geometry,i=this.count;this.boundingBox===null&&(this.boundingBox=new ji),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let a=0;a<i;a++)this.getMatrixAt(a,Nr),ov.copy(e.boundingBox).applyMatrix4(Nr),this.boundingBox.union(ov)}computeBoundingSphere(){const e=this.geometry,i=this.count;this.boundingSphere===null&&(this.boundingSphere=new xa),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let a=0;a<i;a++)this.getMatrixAt(a,Nr),Yo.copy(e.boundingSphere).applyMatrix4(Nr),this.boundingSphere.union(Yo)}copy(e,i){return super.copy(e,i),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,i){i.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,i){i.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,i){const a=i.morphTargetInfluences,l=this.morphTexture.source.data.data,c=a.length+1,f=e*c+1;for(let h=0;h<a.length;h++)a[h]=l[f+h]}raycast(e,i){const a=this.matrixWorld,l=this.count;if(qo.geometry=this.geometry,qo.material=this.material,qo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yo.copy(this.boundingSphere),Yo.applyMatrix4(a),e.ray.intersectsSphere(Yo)!==!1))for(let c=0;c<l;c++){this.getMatrixAt(c,Nr),rv.multiplyMatrices(a,Nr),qo.matrixWorld=rv,qo.raycast(e,Fc);for(let f=0,h=Fc.length;f<h;f++){const m=Fc[f];m.instanceId=c,m.object=this,i.push(m)}Fc.length=0}}setColorAt(e,i){this.instanceColor===null&&(this.instanceColor=new sv(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),i.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,i){i.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,i){const a=i.morphTargetInfluences,l=a.length+1;this.morphTexture===null&&(this.morphTexture=new mx(new Float32Array(l*this.count),l,this.count,dp,Ci));const c=this.morphTexture.source.data.data;let f=0;for(let p=0;p<a.length;p++)f+=a[p];const h=this.geometry.morphTargetsRelative?1:1-f,m=l*e;c[m]=h,c.set(a,m+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ed=new Z,Lb=new Z,Ob=new ft;class Rs{constructor(e=new Z(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,a,l){return this.normal.set(e,i,a),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,a){const l=ed.subVectors(a,i).cross(Lb.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const a=e.delta(ed),l=this.normal.dot(a);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:i.copy(e.start).addScaledVector(a,c)}intersectsLine(e){const i=this.distanceToPoint(e.start),a=this.distanceToPoint(e.end);return i<0&&a>0||a<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const a=i||Ob.getNormalMatrix(e),l=this.coplanarPoint(ed).applyMatrix4(e),c=this.normal.applyMatrix3(a).normalize();return this.constant=-l.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ts=new xa,Pb=new wt(.5,.5),Hc=new Z;class Sp{constructor(e=new Rs,i=new Rs,a=new Rs,l=new Rs,c=new Rs,f=new Rs){this.planes=[e,i,a,l,c,f]}set(e,i,a,l,c,f){const h=this.planes;return h[0].copy(e),h[1].copy(i),h[2].copy(a),h[3].copy(l),h[4].copy(c),h[5].copy(f),this}copy(e){const i=this.planes;for(let a=0;a<6;a++)i[a].copy(e.planes[a]);return this}setFromProjectionMatrix(e,i=Gi,a=!1){const l=this.planes,c=e.elements,f=c[0],h=c[1],m=c[2],p=c[3],v=c[4],_=c[5],x=c[6],y=c[7],E=c[8],T=c[9],M=c[10],g=c[11],z=c[12],U=c[13],N=c[14],F=c[15];if(l[0].setComponents(p-f,y-v,g-E,F-z).normalize(),l[1].setComponents(p+f,y+v,g+E,F+z).normalize(),l[2].setComponents(p+h,y+_,g+T,F+U).normalize(),l[3].setComponents(p-h,y-_,g-T,F-U).normalize(),a)l[4].setComponents(m,x,M,N).normalize(),l[5].setComponents(p-m,y-x,g-M,F-N).normalize();else if(l[4].setComponents(p-m,y-x,g-M,F-N).normalize(),i===Gi)l[5].setComponents(p+m,y+x,g+M,F+N).normalize();else if(i===nu)l[5].setComponents(m,x,M,N).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Ts.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(e){Ts.center.set(0,0,0);const i=Pb.distanceTo(e.center);return Ts.radius=.7071067811865476+i,Ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(e){const i=this.planes,a=e.center,l=-e.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(a)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let a=0;a<6;a++){const l=i[a];if(Hc.x=l.normal.x>0?e.max.x:e.min.x,Hc.y=l.normal.y>0?e.max.y:e.min.y,Hc.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(Hc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let a=0;a<6;a++)if(i[a].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class zb extends ts{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new mt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const iu=new Z,au=new Z,lv=new Tt,Zo=new cu,Vc=new xa,td=new Z,cv=new Z;class _x extends nn{constructor(e=new yi,i=new zb){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,a=[0];for(let l=1,c=i.count;l<c;l++)iu.fromBufferAttribute(i,l-1),au.fromBufferAttribute(i,l),a[l]=a[l-1],a[l]+=iu.distanceTo(au);e.setAttribute("lineDistance",new bn(a,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,i){const a=this.geometry,l=this.matrixWorld,c=e.params.Line.threshold,f=a.drawRange;if(a.boundingSphere===null&&a.computeBoundingSphere(),Vc.copy(a.boundingSphere),Vc.applyMatrix4(l),Vc.radius+=c,e.ray.intersectsSphere(Vc)===!1)return;lv.copy(l).invert(),Zo.copy(e.ray).applyMatrix4(lv);const h=c/((this.scale.x+this.scale.y+this.scale.z)/3),m=h*h,p=this.isLineSegments?2:1,v=a.index,x=a.attributes.position;if(v!==null){const y=Math.max(0,f.start),E=Math.min(v.count,f.start+f.count);for(let T=y,M=E-1;T<M;T+=p){const g=v.getX(T),z=v.getX(T+1),U=Gc(this,e,Zo,m,g,z,T);U&&i.push(U)}if(this.isLineLoop){const T=v.getX(E-1),M=v.getX(y),g=Gc(this,e,Zo,m,T,M,E-1);g&&i.push(g)}}else{const y=Math.max(0,f.start),E=Math.min(x.count,f.start+f.count);for(let T=y,M=E-1;T<M;T+=p){const g=Gc(this,e,Zo,m,T,T+1,T);g&&i.push(g)}if(this.isLineLoop){const T=Gc(this,e,Zo,m,E-1,y,E-1);T&&i.push(T)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,a=Object.keys(i);if(a.length>0){const l=i[a[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,f=l.length;c<f;c++){const h=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}}function Gc(r,e,i,a,l,c,f){const h=r.geometry.attributes.position;if(iu.fromBufferAttribute(h,l),au.fromBufferAttribute(h,c),i.distanceSqToSegment(iu,au,td,cv)>a)return;td.applyMatrix4(r.matrixWorld);const p=e.ray.origin.distanceTo(td);if(!(p<e.near||p>e.far))return{distance:p,point:cv.clone().applyMatrix4(r.matrixWorld),index:f,face:null,faceIndex:null,barycoord:null,object:r}}const uv=new Z,fv=new Z;class _R extends _x{constructor(e,i){super(e,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,a=[];for(let l=0,c=i.count;l<c;l+=2)uv.fromBufferAttribute(i,l),fv.fromBufferAttribute(i,l+1),a[l]=l===0?0:a[l-1],a[l+1]=a[l]+uv.distanceTo(fv);e.setAttribute("lineDistance",new bn(a,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class vR extends _x{constructor(e,i){super(e,i),this.isLineLoop=!0,this.type="LineLoop"}}class Bb extends ts{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const hv=new Tt,np=new cu,kc=new xa,jc=new Z;class xR extends nn{constructor(e=new yi,i=new Bb){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,i){const a=this.geometry,l=this.matrixWorld,c=e.params.Points.threshold,f=a.drawRange;if(a.boundingSphere===null&&a.computeBoundingSphere(),kc.copy(a.boundingSphere),kc.applyMatrix4(l),kc.radius+=c,e.ray.intersectsSphere(kc)===!1)return;hv.copy(l).invert(),np.copy(e.ray).applyMatrix4(hv);const h=c/((this.scale.x+this.scale.y+this.scale.z)/3),m=h*h,p=a.index,_=a.attributes.position;if(p!==null){const x=Math.max(0,f.start),y=Math.min(p.count,f.start+f.count);for(let E=x,T=y;E<T;E++){const M=p.getX(E);jc.fromBufferAttribute(_,M),dv(jc,M,m,l,e,i,this)}}else{const x=Math.max(0,f.start),y=Math.min(_.count,f.start+f.count);for(let E=x,T=y;E<T;E++)jc.fromBufferAttribute(_,E),dv(jc,E,m,l,e,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,a=Object.keys(i);if(a.length>0){const l=i[a[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,f=l.length;c<f;c++){const h=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}}function dv(r,e,i,a,l,c,f){const h=np.distanceSqToPoint(r);if(h<i){const m=new Z;np.closestPointToPoint(r,m),m.applyMatrix4(a);const p=l.ray.origin.distanceTo(m);if(p<l.near||p>l.far)return;c.push({distance:p,distanceToRay:Math.sqrt(h),point:m,index:e,face:null,faceIndex:null,barycoord:null,object:f})}}class yR extends Dn{constructor(e,i,a,l,c,f,h,m,p,v,_,x){super(null,f,h,m,p,v,l,c,_,x),this.isCompressedTexture=!0,this.image={width:i,height:a},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}}class vx extends Dn{constructor(e,i,a=Os,l,c,f,h=si,m=si,p,v=sl,_=1){if(v!==sl&&v!==rl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const x={width:e,height:i,depth:_};super(x,l,c,f,h,m,v,a,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new xp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class xx extends Dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Mp extends yi{constructor(e=1,i=1,a=1,l=32,c=1,f=!1,h=0,m=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:a,radialSegments:l,heightSegments:c,openEnded:f,thetaStart:h,thetaLength:m};const p=this;l=Math.floor(l),c=Math.floor(c);const v=[],_=[],x=[],y=[];let E=0;const T=[],M=a/2;let g=0;z(),f===!1&&(e>0&&U(!0),i>0&&U(!1)),this.setIndex(v),this.setAttribute("position",new bn(_,3)),this.setAttribute("normal",new bn(x,3)),this.setAttribute("uv",new bn(y,2));function z(){const N=new Z,F=new Z;let I=0;const H=(i-e)/a;for(let q=0;q<=c;q++){const b=[],A=q/c,O=A*(i-e)+e;for(let X=0;X<=l;X++){const $=X/l,ee=$*m+h,oe=Math.sin(ee),L=Math.cos(ee);F.x=O*oe,F.y=-A*a+M,F.z=O*L,_.push(F.x,F.y,F.z),N.set(oe,H,L).normalize(),x.push(N.x,N.y,N.z),y.push($,1-A),b.push(E++)}T.push(b)}for(let q=0;q<l;q++)for(let b=0;b<c;b++){const A=T[b][q],O=T[b+1][q],X=T[b+1][q+1],$=T[b][q+1];(e>0||b!==0)&&(v.push(A,O,$),I+=3),(i>0||b!==c-1)&&(v.push(O,X,$),I+=3)}p.addGroup(g,I,0),g+=I}function U(N){const F=E,I=new wt,H=new Z;let q=0;const b=N===!0?e:i,A=N===!0?1:-1;for(let X=1;X<=l;X++)_.push(0,M*A,0),x.push(0,A,0),y.push(.5,.5),E++;const O=E;for(let X=0;X<=l;X++){const ee=X/l*m+h,oe=Math.cos(ee),L=Math.sin(ee);H.x=b*L,H.y=M*A,H.z=b*oe,_.push(H.x,H.y,H.z),x.push(0,A,0),I.x=oe*.5+.5,I.y=L*.5*A+.5,y.push(I.x,I.y),E++}for(let X=0;X<l;X++){const $=F+X,ee=O+X;N===!0?v.push(ee,ee+1,$):v.push(ee+1,ee,$),q+=3}p.addGroup(g,q,N===!0?1:2),g+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mp(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class uu extends yi{constructor(e=1,i=1,a=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:a,heightSegments:l};const c=e/2,f=i/2,h=Math.floor(a),m=Math.floor(l),p=h+1,v=m+1,_=e/h,x=i/m,y=[],E=[],T=[],M=[];for(let g=0;g<v;g++){const z=g*x-f;for(let U=0;U<p;U++){const N=U*_-c;E.push(N,-z,0),T.push(0,0,1),M.push(U/h),M.push(1-g/m)}}for(let g=0;g<m;g++)for(let z=0;z<h;z++){const U=z+p*g,N=z+p*(g+1),F=z+1+p*(g+1),I=z+1+p*g;y.push(U,N,I),y.push(N,F,I)}this.setIndex(y),this.setAttribute("position",new bn(E,3)),this.setAttribute("normal",new bn(T,3)),this.setAttribute("uv",new bn(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new uu(e.width,e.height,e.widthSegments,e.heightSegments)}}class bp extends yi{constructor(e=1,i=32,a=16,l=0,c=Math.PI*2,f=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:a,phiStart:l,phiLength:c,thetaStart:f,thetaLength:h},i=Math.max(3,Math.floor(i)),a=Math.max(2,Math.floor(a));const m=Math.min(f+h,Math.PI);let p=0;const v=[],_=new Z,x=new Z,y=[],E=[],T=[],M=[];for(let g=0;g<=a;g++){const z=[],U=g/a;let N=0;g===0&&f===0?N=.5/i:g===a&&m===Math.PI&&(N=-.5/i);for(let F=0;F<=i;F++){const I=F/i;_.x=-e*Math.cos(l+I*c)*Math.sin(f+U*h),_.y=e*Math.cos(f+U*h),_.z=e*Math.sin(l+I*c)*Math.sin(f+U*h),E.push(_.x,_.y,_.z),x.copy(_).normalize(),T.push(x.x,x.y,x.z),M.push(I+N,1-U),z.push(p++)}v.push(z)}for(let g=0;g<a;g++)for(let z=0;z<i;z++){const U=v[g][z+1],N=v[g][z],F=v[g+1][z],I=v[g+1][z+1];(g!==0||f>0)&&y.push(U,N,I),(g!==a-1||m<Math.PI)&&y.push(N,F,I)}this.setIndex(y),this.setAttribute("position",new bn(E,3)),this.setAttribute("normal",new bn(T,3)),this.setAttribute("uv",new bn(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bp(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ep extends yi{constructor(e=1,i=.4,a=12,l=48,c=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:i,radialSegments:a,tubularSegments:l,arc:c},a=Math.floor(a),l=Math.floor(l);const f=[],h=[],m=[],p=[],v=new Z,_=new Z,x=new Z;for(let y=0;y<=a;y++)for(let E=0;E<=l;E++){const T=E/l*c,M=y/a*Math.PI*2;_.x=(e+i*Math.cos(M))*Math.cos(T),_.y=(e+i*Math.cos(M))*Math.sin(T),_.z=i*Math.sin(M),h.push(_.x,_.y,_.z),v.x=e*Math.cos(T),v.y=e*Math.sin(T),x.subVectors(_,v).normalize(),m.push(x.x,x.y,x.z),p.push(E/l),p.push(y/a)}for(let y=1;y<=a;y++)for(let E=1;E<=l;E++){const T=(l+1)*y+E-1,M=(l+1)*(y-1)+E-1,g=(l+1)*(y-1)+E,z=(l+1)*y+E;f.push(T,M,z),f.push(M,g,z)}this.setIndex(f),this.setAttribute("position",new bn(h,3)),this.setAttribute("normal",new bn(m,3)),this.setAttribute("uv",new bn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ep(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class su extends ts{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_p,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class SR extends su{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new wt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return xt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(i){this.ior=(1+.4*i)/(1-.4*i)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new mt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new mt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new mt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Ib extends ts{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_p,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=cp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Fb extends ts{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=D1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Hb extends ts{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Xc(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Vb(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Gb(r){function e(l,c){return r[l]-r[c]}const i=r.length,a=new Array(i);for(let l=0;l!==i;++l)a[l]=l;return a.sort(e),a}function pv(r,e,i){const a=r.length,l=new r.constructor(a);for(let c=0,f=0;f!==a;++c){const h=i[c]*e;for(let m=0;m!==e;++m)l[f++]=r[h+m]}return l}function yx(r,e,i,a){let l=1,c=r[0];for(;c!==void 0&&c[a]===void 0;)c=r[l++];if(c===void 0)return;let f=c[a];if(f!==void 0)if(Array.isArray(f))do f=c[a],f!==void 0&&(e.push(c.time),i.push(...f)),c=r[l++];while(c!==void 0);else if(f.toArray!==void 0)do f=c[a],f!==void 0&&(e.push(c.time),f.toArray(i,i.length)),c=r[l++];while(c!==void 0);else do f=c[a],f!==void 0&&(e.push(c.time),i.push(f)),c=r[l++];while(c!==void 0)}class fu{constructor(e,i,a,l){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=l!==void 0?l:new i.constructor(a),this.sampleValues=i,this.valueSize=a,this.settings=null,this.DefaultSettings_={}}evaluate(e){const i=this.parameterPositions;let a=this._cachedIndex,l=i[a],c=i[a-1];e:{t:{let f;n:{i:if(!(e<l)){for(let h=a+2;;){if(l===void 0){if(e<c)break i;return a=i.length,this._cachedIndex=a,this.copySampleValue_(a-1)}if(a===h)break;if(c=l,l=i[++a],e<l)break t}f=i.length;break n}if(!(e>=c)){const h=i[1];e<h&&(a=2,c=h);for(let m=a-2;;){if(c===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===m)break;if(l=c,c=i[--a-1],e>=c)break t}f=a,a=0;break n}break e}for(;a<f;){const h=a+f>>>1;e<i[h]?f=h:a=h+1}if(l=i[a],c=i[a-1],c===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(l===void 0)return a=i.length,this._cachedIndex=a,this.copySampleValue_(a-1)}this._cachedIndex=a,this.intervalChanged_(a,c,l)}return this.interpolate_(a,c,e,l)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const i=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l;for(let f=0;f!==l;++f)i[f]=a[c+f];return i}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class kb extends fu{constructor(e,i,a,l){super(e,i,a,l),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:C_,endingEnd:C_}}intervalChanged_(e,i,a){const l=this.parameterPositions;let c=e-2,f=e+1,h=l[c],m=l[f];if(h===void 0)switch(this.getSettings_().endingStart){case D_:c=e,h=2*i-a;break;case N_:c=l.length-2,h=i+l[c]-l[c+1];break;default:c=e,h=a}if(m===void 0)switch(this.getSettings_().endingEnd){case D_:f=e,m=2*a-i;break;case N_:f=1,m=a+l[1]-l[0];break;default:f=e-1,m=i}const p=(a-i)*.5,v=this.valueSize;this._weightPrev=p/(i-h),this._weightNext=p/(m-a),this._offsetPrev=c*v,this._offsetNext=f*v}interpolate_(e,i,a,l){const c=this.resultBuffer,f=this.sampleValues,h=this.valueSize,m=e*h,p=m-h,v=this._offsetPrev,_=this._offsetNext,x=this._weightPrev,y=this._weightNext,E=(a-i)/(l-i),T=E*E,M=T*E,g=-x*M+2*x*T-x*E,z=(1+x)*M+(-1.5-2*x)*T+(-.5+x)*E+1,U=(-1-y)*M+(1.5+y)*T+.5*E,N=y*M-y*T;for(let F=0;F!==h;++F)c[F]=g*f[v+F]+z*f[p+F]+U*f[m+F]+N*f[_+F];return c}}class jb extends fu{constructor(e,i,a,l){super(e,i,a,l)}interpolate_(e,i,a,l){const c=this.resultBuffer,f=this.sampleValues,h=this.valueSize,m=e*h,p=m-h,v=(a-i)/(l-i),_=1-v;for(let x=0;x!==h;++x)c[x]=f[p+x]*_+f[m+x]*v;return c}}class Xb extends fu{constructor(e,i,a,l){super(e,i,a,l)}interpolate_(e){return this.copySampleValue_(e-1)}}class Ui{constructor(e,i,a,l){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(i===void 0||i.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Xc(i,this.TimeBufferType),this.values=Xc(a,this.ValueBufferType),this.setInterpolation(l||this.DefaultInterpolation)}static toJSON(e){const i=e.constructor;let a;if(i.toJSON!==this.toJSON)a=i.toJSON(e);else{a={name:e.name,times:Xc(e.times,Array),values:Xc(e.values,Array)};const l=e.getInterpolation();l!==e.DefaultInterpolation&&(a.interpolation=l)}return a.type=e.ValueTypeName,a}InterpolantFactoryMethodDiscrete(e){return new Xb(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new jb(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new kb(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let i;switch(e){case eu:i=this.InterpolantFactoryMethodDiscrete;break;case ep:i=this.InterpolantFactoryMethodLinear;break;case Dh:i=this.InterpolantFactoryMethodSmooth;break}if(i===void 0){const a="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(a);return console.warn("THREE.KeyframeTrack:",a),this}return this.createInterpolant=i,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return eu;case this.InterpolantFactoryMethodLinear:return ep;case this.InterpolantFactoryMethodSmooth:return Dh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const i=this.times;for(let a=0,l=i.length;a!==l;++a)i[a]+=e}return this}scale(e){if(e!==1){const i=this.times;for(let a=0,l=i.length;a!==l;++a)i[a]*=e}return this}trim(e,i){const a=this.times,l=a.length;let c=0,f=l-1;for(;c!==l&&a[c]<e;)++c;for(;f!==-1&&a[f]>i;)--f;if(++f,c!==0||f!==l){c>=f&&(f=Math.max(f,1),c=f-1);const h=this.getValueSize();this.times=a.slice(c,f),this.values=this.values.slice(c*h,f*h)}return this}validate(){let e=!0;const i=this.getValueSize();i-Math.floor(i)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const a=this.times,l=this.values,c=a.length;c===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let f=null;for(let h=0;h!==c;h++){const m=a[h];if(typeof m=="number"&&isNaN(m)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,h,m),e=!1;break}if(f!==null&&f>m){console.error("THREE.KeyframeTrack: Out of order keys.",this,h,m,f),e=!1;break}f=m}if(l!==void 0&&Vb(l))for(let h=0,m=l.length;h!==m;++h){const p=l[h];if(isNaN(p)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,h,p),e=!1;break}}return e}optimize(){const e=this.times.slice(),i=this.values.slice(),a=this.getValueSize(),l=this.getInterpolation()===Dh,c=e.length-1;let f=1;for(let h=1;h<c;++h){let m=!1;const p=e[h],v=e[h+1];if(p!==v&&(h!==1||p!==e[0]))if(l)m=!0;else{const _=h*a,x=_-a,y=_+a;for(let E=0;E!==a;++E){const T=i[_+E];if(T!==i[x+E]||T!==i[y+E]){m=!0;break}}}if(m){if(h!==f){e[f]=e[h];const _=h*a,x=f*a;for(let y=0;y!==a;++y)i[x+y]=i[_+y]}++f}}if(c>0){e[f]=e[c];for(let h=c*a,m=f*a,p=0;p!==a;++p)i[m+p]=i[h+p];++f}return f!==e.length?(this.times=e.slice(0,f),this.values=i.slice(0,f*a)):(this.times=e,this.values=i),this}clone(){const e=this.times.slice(),i=this.values.slice(),a=this.constructor,l=new a(this.name,e,i);return l.createInterpolant=this.createInterpolant,l}}Ui.prototype.ValueTypeName="";Ui.prototype.TimeBufferType=Float32Array;Ui.prototype.ValueBufferType=Float32Array;Ui.prototype.DefaultInterpolation=ep;class qr extends Ui{constructor(e,i,a){super(e,i,a)}}qr.prototype.ValueTypeName="bool";qr.prototype.ValueBufferType=Array;qr.prototype.DefaultInterpolation=eu;qr.prototype.InterpolantFactoryMethodLinear=void 0;qr.prototype.InterpolantFactoryMethodSmooth=void 0;class Sx extends Ui{constructor(e,i,a,l){super(e,i,a,l)}}Sx.prototype.ValueTypeName="color";class ru extends Ui{constructor(e,i,a,l){super(e,i,a,l)}}ru.prototype.ValueTypeName="number";class Wb extends fu{constructor(e,i,a,l){super(e,i,a,l)}interpolate_(e,i,a,l){const c=this.resultBuffer,f=this.sampleValues,h=this.valueSize,m=(a-i)/(l-i);let p=e*h;for(let v=p+h;p!==v;p+=4)Wr.slerpFlat(c,0,f,p-h,f,p,m);return c}}class hu extends Ui{constructor(e,i,a,l){super(e,i,a,l)}InterpolantFactoryMethodLinear(e){return new Wb(this.times,this.values,this.getValueSize(),e)}}hu.prototype.ValueTypeName="quaternion";hu.prototype.InterpolantFactoryMethodSmooth=void 0;class Yr extends Ui{constructor(e,i,a){super(e,i,a)}}Yr.prototype.ValueTypeName="string";Yr.prototype.ValueBufferType=Array;Yr.prototype.DefaultInterpolation=eu;Yr.prototype.InterpolantFactoryMethodLinear=void 0;Yr.prototype.InterpolantFactoryMethodSmooth=void 0;class ou extends Ui{constructor(e,i,a,l){super(e,i,a,l)}}ou.prototype.ValueTypeName="vector";class MR{constructor(e="",i=-1,a=[],l=C1){this.name=e,this.tracks=a,this.duration=i,this.blendMode=l,this.uuid=Di(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const i=[],a=e.tracks,l=1/(e.fps||1);for(let f=0,h=a.length;f!==h;++f)i.push(Yb(a[f]).scale(l));const c=new this(e.name,e.duration,i,e.blendMode);return c.uuid=e.uuid,c.userData=JSON.parse(e.userData||"{}"),c}static toJSON(e){const i=[],a=e.tracks,l={name:e.name,duration:e.duration,tracks:i,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let c=0,f=a.length;c!==f;++c)i.push(Ui.toJSON(a[c]));return l}static CreateFromMorphTargetSequence(e,i,a,l){const c=i.length,f=[];for(let h=0;h<c;h++){let m=[],p=[];m.push((h+c-1)%c,h,(h+1)%c),p.push(0,1,0);const v=Gb(m);m=pv(m,1,v),p=pv(p,1,v),!l&&m[0]===0&&(m.push(c),p.push(p[0])),f.push(new ru(".morphTargetInfluences["+i[h].name+"]",m,p).scale(1/a))}return new this(e,-1,f)}static findByName(e,i){let a=e;if(!Array.isArray(e)){const l=e;a=l.geometry&&l.geometry.animations||l.animations}for(let l=0;l<a.length;l++)if(a[l].name===i)return a[l];return null}static CreateClipsFromMorphTargetSequences(e,i,a){const l={},c=/^([\w-]*?)([\d]+)$/;for(let h=0,m=e.length;h<m;h++){const p=e[h],v=p.name.match(c);if(v&&v.length>1){const _=v[1];let x=l[_];x||(l[_]=x=[]),x.push(p)}}const f=[];for(const h in l)f.push(this.CreateFromMorphTargetSequence(h,l[h],i,a));return f}static parseAnimation(e,i){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const a=function(_,x,y,E,T){if(y.length!==0){const M=[],g=[];yx(y,M,g,E),M.length!==0&&T.push(new _(x,M,g))}},l=[],c=e.name||"default",f=e.fps||30,h=e.blendMode;let m=e.length||-1;const p=e.hierarchy||[];for(let _=0;_<p.length;_++){const x=p[_].keys;if(!(!x||x.length===0))if(x[0].morphTargets){const y={};let E;for(E=0;E<x.length;E++)if(x[E].morphTargets)for(let T=0;T<x[E].morphTargets.length;T++)y[x[E].morphTargets[T]]=-1;for(const T in y){const M=[],g=[];for(let z=0;z!==x[E].morphTargets.length;++z){const U=x[E];M.push(U.time),g.push(U.morphTarget===T?1:0)}l.push(new ru(".morphTargetInfluence["+T+"]",M,g))}m=y.length*f}else{const y=".bones["+i[_].name+"]";a(ou,y+".position",x,"pos",l),a(hu,y+".quaternion",x,"rot",l),a(ou,y+".scale",x,"scl",l)}}return l.length===0?null:new this(c,m,l,h)}resetDuration(){const e=this.tracks;let i=0;for(let a=0,l=e.length;a!==l;++a){const c=this.tracks[a];i=Math.max(i,c.times[c.times.length-1])}return this.duration=i,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let i=0;i<this.tracks.length;i++)e=e&&this.tracks[i].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let a=0;a<this.tracks.length;a++)e.push(this.tracks[a].clone());const i=new this.constructor(this.name,this.duration,e,this.blendMode);return i.userData=JSON.parse(JSON.stringify(this.userData)),i}toJSON(){return this.constructor.toJSON(this)}}function qb(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ru;case"vector":case"vector2":case"vector3":case"vector4":return ou;case"color":return Sx;case"quaternion":return hu;case"bool":case"boolean":return qr;case"string":return Yr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function Yb(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=qb(r.type);if(r.times===void 0){const i=[],a=[];yx(r.keys,i,a,"value"),r.times=i,r.values=a}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}const _a={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class Zb{constructor(e,i,a){const l=this;let c=!1,f=0,h=0,m;const p=[];this.onStart=void 0,this.onLoad=e,this.onProgress=i,this.onError=a,this.abortController=new AbortController,this.itemStart=function(v){h++,c===!1&&l.onStart!==void 0&&l.onStart(v,f,h),c=!0},this.itemEnd=function(v){f++,l.onProgress!==void 0&&l.onProgress(v,f,h),f===h&&(c=!1,l.onLoad!==void 0&&l.onLoad())},this.itemError=function(v){l.onError!==void 0&&l.onError(v)},this.resolveURL=function(v){return m?m(v):v},this.setURLModifier=function(v){return m=v,this},this.addHandler=function(v,_){return p.push(v,_),this},this.removeHandler=function(v){const _=p.indexOf(v);return _!==-1&&p.splice(_,2),this},this.getHandler=function(v){for(let _=0,x=p.length;_<x;_+=2){const y=p[_],E=p[_+1];if(y.global&&(y.lastIndex=0),y.test(v))return E}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Kb=new Zb;class ul{constructor(e){this.manager=e!==void 0?e:Kb,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,i){const a=this;return new Promise(function(l,c){a.load(e,l,i,c)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}ul.DEFAULT_MATERIAL_NAME="__DEFAULT";const pa={};class Qb extends Error{constructor(e,i){super(e),this.response=i}}class bR extends ul{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,i,a,l){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const c=_a.get(`file:${e}`);if(c!==void 0)return this.manager.itemStart(e),setTimeout(()=>{i&&i(c),this.manager.itemEnd(e)},0),c;if(pa[e]!==void 0){pa[e].push({onLoad:i,onProgress:a,onError:l});return}pa[e]=[],pa[e].push({onLoad:i,onProgress:a,onError:l});const f=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),h=this.mimeType,m=this.responseType;fetch(f).then(p=>{if(p.status===200||p.status===0){if(p.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||p.body===void 0||p.body.getReader===void 0)return p;const v=pa[e],_=p.body.getReader(),x=p.headers.get("X-File-Size")||p.headers.get("Content-Length"),y=x?parseInt(x):0,E=y!==0;let T=0;const M=new ReadableStream({start(g){z();function z(){_.read().then(({done:U,value:N})=>{if(U)g.close();else{T+=N.byteLength;const F=new ProgressEvent("progress",{lengthComputable:E,loaded:T,total:y});for(let I=0,H=v.length;I<H;I++){const q=v[I];q.onProgress&&q.onProgress(F)}g.enqueue(N),z()}},U=>{g.error(U)})}}});return new Response(M)}else throw new Qb(`fetch for "${p.url}" responded with ${p.status}: ${p.statusText}`,p)}).then(p=>{switch(m){case"arraybuffer":return p.arrayBuffer();case"blob":return p.blob();case"document":return p.text().then(v=>new DOMParser().parseFromString(v,h));case"json":return p.json();default:if(h==="")return p.text();{const _=/charset="?([^;"\s]*)"?/i.exec(h),x=_&&_[1]?_[1].toLowerCase():void 0,y=new TextDecoder(x);return p.arrayBuffer().then(E=>y.decode(E))}}}).then(p=>{_a.add(`file:${e}`,p);const v=pa[e];delete pa[e];for(let _=0,x=v.length;_<x;_++){const y=v[_];y.onLoad&&y.onLoad(p)}}).catch(p=>{const v=pa[e];if(v===void 0)throw this.manager.itemError(e),p;delete pa[e];for(let _=0,x=v.length;_<x;_++){const y=v[_];y.onError&&y.onError(p)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Ur=new WeakMap;class Jb extends ul{constructor(e){super(e)}load(e,i,a,l){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const c=this,f=_a.get(`image:${e}`);if(f!==void 0){if(f.complete===!0)c.manager.itemStart(e),setTimeout(function(){i&&i(f),c.manager.itemEnd(e)},0);else{let _=Ur.get(f);_===void 0&&(_=[],Ur.set(f,_)),_.push({onLoad:i,onError:l})}return f}const h=ol("img");function m(){v(),i&&i(this);const _=Ur.get(this)||[];for(let x=0;x<_.length;x++){const y=_[x];y.onLoad&&y.onLoad(this)}Ur.delete(this),c.manager.itemEnd(e)}function p(_){v(),l&&l(_),_a.remove(`image:${e}`);const x=Ur.get(this)||[];for(let y=0;y<x.length;y++){const E=x[y];E.onError&&E.onError(_)}Ur.delete(this),c.manager.itemError(e),c.manager.itemEnd(e)}function v(){h.removeEventListener("load",m,!1),h.removeEventListener("error",p,!1)}return h.addEventListener("load",m,!1),h.addEventListener("error",p,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(h.crossOrigin=this.crossOrigin),_a.add(`image:${e}`,h),c.manager.itemStart(e),h.src=e,h}}class ER extends ul{constructor(e){super(e)}load(e,i,a,l){const c=new Dn,f=new Jb(this.manager);return f.setCrossOrigin(this.crossOrigin),f.setPath(this.path),f.load(e,function(h){c.image=h,c.needsUpdate=!0,i!==void 0&&i(c)},a,l),c}}class du extends nn{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new mt(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}class $b extends du{constructor(e,i,a){super(e,a),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new mt(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}}const nd=new Tt,mv=new Z,gv=new Z;class Tp{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new wt(512,512),this.mapType=ki,this.map=null,this.mapPass=null,this.matrix=new Tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sp,this._frameExtents=new wt(1,1),this._viewportCount=1,this._viewports=[new zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,a=this.matrix;mv.setFromMatrixPosition(e.matrixWorld),i.position.copy(mv),gv.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(gv),i.updateMatrixWorld(),nd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nd,i.coordinateSystem,i.reversedDepth),i.reversedDepth?a.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):a.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),a.multiply(nd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class eE extends Tp{constructor(){super(new ai(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const i=this.camera,a=kr*2*e.angle*this.focus,l=this.mapSize.width/this.mapSize.height*this.aspect,c=e.distance||i.far;(a!==i.fov||l!==i.aspect||c!==i.far)&&(i.fov=a,i.aspect=l,i.far=c,i.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class TR extends du{constructor(e,i,a=0,l=Math.PI/3,c=0,f=2){super(e,i),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.distance=a,this.angle=l,this.penumbra=c,this.decay=f,this.map=null,this.shadow=new eE}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,i){return super.copy(e,i),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const _v=new Tt,Ko=new Z,id=new Z;class tE extends Tp{constructor(){super(new ai(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new wt(4,2),this._viewportCount=6,this._viewports=[new zt(2,1,1,1),new zt(0,1,1,1),new zt(3,1,1,1),new zt(1,1,1,1),new zt(3,0,1,1),new zt(1,0,1,1)],this._cubeDirections=[new Z(1,0,0),new Z(-1,0,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,1,0),new Z(0,-1,0)],this._cubeUps=[new Z(0,1,0),new Z(0,1,0),new Z(0,1,0),new Z(0,1,0),new Z(0,0,1),new Z(0,0,-1)]}updateMatrices(e,i=0){const a=this.camera,l=this.matrix,c=e.distance||a.far;c!==a.far&&(a.far=c,a.updateProjectionMatrix()),Ko.setFromMatrixPosition(e.matrixWorld),a.position.copy(Ko),id.copy(a.position),id.add(this._cubeDirections[i]),a.up.copy(this._cubeUps[i]),a.lookAt(id),a.updateMatrixWorld(),l.makeTranslation(-Ko.x,-Ko.y,-Ko.z),_v.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_v,a.coordinateSystem,a.reversedDepth)}}class nE extends du{constructor(e,i,a=0,l=2){super(e,i),this.isPointLight=!0,this.type="PointLight",this.distance=a,this.decay=l,this.shadow=new tE}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,i){return super.copy(e,i),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Ap extends fx{constructor(e=-1,i=1,a=1,l=-1,c=.1,f=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=a,this.bottom=l,this.near=c,this.far=f,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,a,l,c,f){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=a,this.view.offsetY=l,this.view.width=c,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),a=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=a-e,f=a+e,h=l+i,m=l-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=p*this.view.offsetX,f=c+p*this.view.width,h-=v*this.view.offsetY,m=h-v*this.view.height}this.projectionMatrix.makeOrthographic(c,f,h,m,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class iE extends Tp{constructor(){super(new Ap(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class vv extends du{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new iE}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class AR{static extractUrlBase(e){const i=e.lastIndexOf("/");return i===-1?"./":e.slice(0,i+1)}static resolveURL(e,i){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(i)&&/^\//.test(e)&&(i=i.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:i+e)}}const ad=new WeakMap;class wR extends ul{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,i,a,l){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const c=this,f=_a.get(`image-bitmap:${e}`);if(f!==void 0){if(c.manager.itemStart(e),f.then){f.then(p=>{if(ad.has(f)===!0)l&&l(ad.get(f)),c.manager.itemError(e),c.manager.itemEnd(e);else return i&&i(p),c.manager.itemEnd(e),p});return}return setTimeout(function(){i&&i(f),c.manager.itemEnd(e)},0),f}const h={};h.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",h.headers=this.requestHeader,h.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const m=fetch(e,h).then(function(p){return p.blob()}).then(function(p){return createImageBitmap(p,Object.assign(c.options,{colorSpaceConversion:"none"}))}).then(function(p){return _a.add(`image-bitmap:${e}`,p),i&&i(p),c.manager.itemEnd(e),p}).catch(function(p){l&&l(p),ad.set(m,p),_a.remove(`image-bitmap:${e}`),c.manager.itemError(e),c.manager.itemEnd(e)});_a.add(`image-bitmap:${e}`,m),c.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class aE extends ai{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const wp="\\[\\]\\.:\\/",sE=new RegExp("["+wp+"]","g"),Rp="[^"+wp+"]",rE="[^"+wp.replace("\\.","")+"]",oE=/((?:WC+[\/:])*)/.source.replace("WC",Rp),lE=/(WCOD+)?/.source.replace("WCOD",rE),cE=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rp),uE=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rp),fE=new RegExp("^"+oE+lE+cE+uE+"$"),hE=["material","materials","bones","map"];class dE{constructor(e,i,a){const l=a||Yt.parseTrackName(i);this._targetGroup=e,this._bindings=e.subscribe_(i,l)}getValue(e,i){this.bind();const a=this._targetGroup.nCachedObjects_,l=this._bindings[a];l!==void 0&&l.getValue(e,i)}setValue(e,i){const a=this._bindings;for(let l=this._targetGroup.nCachedObjects_,c=a.length;l!==c;++l)a[l].setValue(e,i)}bind(){const e=this._bindings;for(let i=this._targetGroup.nCachedObjects_,a=e.length;i!==a;++i)e[i].bind()}unbind(){const e=this._bindings;for(let i=this._targetGroup.nCachedObjects_,a=e.length;i!==a;++i)e[i].unbind()}}class Yt{constructor(e,i,a){this.path=i,this.parsedPath=a||Yt.parseTrackName(i),this.node=Yt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,i,a){return e&&e.isAnimationObjectGroup?new Yt.Composite(e,i,a):new Yt(e,i,a)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(sE,"")}static parseTrackName(e){const i=fE.exec(e);if(i===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const a={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},l=a.nodeName&&a.nodeName.lastIndexOf(".");if(l!==void 0&&l!==-1){const c=a.nodeName.substring(l+1);hE.indexOf(c)!==-1&&(a.nodeName=a.nodeName.substring(0,l),a.objectName=c)}if(a.propertyName===null||a.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return a}static findNode(e,i){if(i===void 0||i===""||i==="."||i===-1||i===e.name||i===e.uuid)return e;if(e.skeleton){const a=e.skeleton.getBoneByName(i);if(a!==void 0)return a}if(e.children){const a=function(c){for(let f=0;f<c.length;f++){const h=c[f];if(h.name===i||h.uuid===i)return h;const m=a(h.children);if(m)return m}return null},l=a(e.children);if(l)return l}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,i){e[i]=this.targetObject[this.propertyName]}_getValue_array(e,i){const a=this.resolvedProperty;for(let l=0,c=a.length;l!==c;++l)e[i++]=a[l]}_getValue_arrayElement(e,i){e[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,i){this.resolvedProperty.toArray(e,i)}_setValue_direct(e,i){this.targetObject[this.propertyName]=e[i]}_setValue_direct_setNeedsUpdate(e,i){this.targetObject[this.propertyName]=e[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,i){this.targetObject[this.propertyName]=e[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,i){const a=this.resolvedProperty;for(let l=0,c=a.length;l!==c;++l)a[l]=e[i++]}_setValue_array_setNeedsUpdate(e,i){const a=this.resolvedProperty;for(let l=0,c=a.length;l!==c;++l)a[l]=e[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,i){const a=this.resolvedProperty;for(let l=0,c=a.length;l!==c;++l)a[l]=e[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,i){this.resolvedProperty[this.propertyIndex]=e[i]}_setValue_arrayElement_setNeedsUpdate(e,i){this.resolvedProperty[this.propertyIndex]=e[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,i){this.resolvedProperty[this.propertyIndex]=e[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,i){this.resolvedProperty.fromArray(e,i)}_setValue_fromArray_setNeedsUpdate(e,i){this.resolvedProperty.fromArray(e,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,i){this.resolvedProperty.fromArray(e,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,i){this.bind(),this.getValue(e,i)}_setValue_unbound(e,i){this.bind(),this.setValue(e,i)}bind(){let e=this.node;const i=this.parsedPath,a=i.objectName,l=i.propertyName;let c=i.propertyIndex;if(e||(e=Yt.findNode(this.rootNode,i.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(a){let p=i.objectIndex;switch(a){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let v=0;v<e.length;v++)if(e[v].name===p){p=v;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[a]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[a]}if(p!==void 0){if(e[p]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[p]}}const f=e[l];if(f===void 0){const p=i.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+p+"."+l+" but it wasn't found.",e);return}let h=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?h=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(h=this.Versioning.MatrixWorldNeedsUpdate);let m=this.BindingType.Direct;if(c!==void 0){if(l==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[c]!==void 0&&(c=e.morphTargetDictionary[c])}m=this.BindingType.ArrayElement,this.resolvedProperty=f,this.propertyIndex=c}else f.fromArray!==void 0&&f.toArray!==void 0?(m=this.BindingType.HasFromToArray,this.resolvedProperty=f):Array.isArray(f)?(m=this.BindingType.EntireArray,this.resolvedProperty=f):this.propertyName=l;this.getValue=this.GetterByBindingType[m],this.setValue=this.SetterByBindingTypeAndVersioning[m][h]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Yt.Composite=dE;Yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Yt.prototype.GetterByBindingType=[Yt.prototype._getValue_direct,Yt.prototype._getValue_array,Yt.prototype._getValue_arrayElement,Yt.prototype._getValue_toArray];Yt.prototype.SetterByBindingTypeAndVersioning=[[Yt.prototype._setValue_direct,Yt.prototype._setValue_direct_setNeedsUpdate,Yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_array,Yt.prototype._setValue_array_setNeedsUpdate,Yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_arrayElement,Yt.prototype._setValue_arrayElement_setNeedsUpdate,Yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_fromArray,Yt.prototype._setValue_fromArray_setNeedsUpdate,Yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function xv(r,e,i,a){const l=pE(a);switch(i){case ex:return r*e;case dp:return r*e/l.components*l.byteLength;case pp:return r*e/l.components*l.byteLength;case nx:return r*e*2/l.components*l.byteLength;case mp:return r*e*2/l.components*l.byteLength;case tx:return r*e*3/l.components*l.byteLength;case vi:return r*e*4/l.components*l.byteLength;case gp:return r*e*4/l.components*l.byteLength;case Zc:case Kc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Qc:case Jc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case wd:case Cd:return Math.max(r,16)*Math.max(e,8)/4;case Ad:case Rd:return Math.max(r,8)*Math.max(e,8)/2;case Dd:case Nd:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Ud:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Ld:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Od:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Pd:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case zd:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Bd:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Id:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Fd:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Hd:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Vd:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Gd:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case kd:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case jd:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Xd:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Wd:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case qd:case Yd:case Zd:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Kd:case Qd:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Jd:case $d:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function pE(r){switch(r){case ki:case Kv:return{byteLength:1,components:1};case il:case Qv:case cl:return{byteLength:2,components:1};case fp:case hp:return{byteLength:2,components:4};case Os:case up:case Ci:return{byteLength:4,components:1};case Jv:case $v:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:lp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=lp);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Mx(){let r=null,e=!1,i=null,a=null;function l(c,f){i(c,f),a=r.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(a=r.requestAnimationFrame(l),e=!0)},stop:function(){r.cancelAnimationFrame(a),e=!1},setAnimationLoop:function(c){i=c},setContext:function(c){r=c}}}function mE(r){const e=new WeakMap;function i(h,m){const p=h.array,v=h.usage,_=p.byteLength,x=r.createBuffer();r.bindBuffer(m,x),r.bufferData(m,p,v),h.onUploadCallback();let y;if(p instanceof Float32Array)y=r.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)y=r.HALF_FLOAT;else if(p instanceof Uint16Array)h.isFloat16BufferAttribute?y=r.HALF_FLOAT:y=r.UNSIGNED_SHORT;else if(p instanceof Int16Array)y=r.SHORT;else if(p instanceof Uint32Array)y=r.UNSIGNED_INT;else if(p instanceof Int32Array)y=r.INT;else if(p instanceof Int8Array)y=r.BYTE;else if(p instanceof Uint8Array)y=r.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)y=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:x,type:y,bytesPerElement:p.BYTES_PER_ELEMENT,version:h.version,size:_}}function a(h,m,p){const v=m.array,_=m.updateRanges;if(r.bindBuffer(p,h),_.length===0)r.bufferSubData(p,0,v);else{_.sort((y,E)=>y.start-E.start);let x=0;for(let y=1;y<_.length;y++){const E=_[x],T=_[y];T.start<=E.start+E.count+1?E.count=Math.max(E.count,T.start+T.count-E.start):(++x,_[x]=T)}_.length=x+1;for(let y=0,E=_.length;y<E;y++){const T=_[y];r.bufferSubData(p,T.start*v.BYTES_PER_ELEMENT,v,T.start,T.count)}m.clearUpdateRanges()}m.onUploadCallback()}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function c(h){h.isInterleavedBufferAttribute&&(h=h.data);const m=e.get(h);m&&(r.deleteBuffer(m.buffer),e.delete(h))}function f(h,m){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const v=e.get(h);(!v||v.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const p=e.get(h);if(p===void 0)e.set(h,i(h,m));else if(p.version<h.version){if(p.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");a(p.buffer,h,m),p.version=h.version}}return{get:l,remove:c,update:f}}var gE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_E=`#ifdef USE_ALPHAHASH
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
#endif`,vE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,SE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ME=`#ifdef USE_AOMAP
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
#endif`,bE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,EE=`#ifdef USE_BATCHING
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
#endif`,TE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,AE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,RE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,CE=`#ifdef USE_IRIDESCENCE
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
#endif`,DE=`#ifdef USE_BUMPMAP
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
#endif`,NE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,UE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,LE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,OE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,PE=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,BE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,IE=`#if defined( USE_COLOR_ALPHA )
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
#endif`,FE=`#define PI 3.141592653589793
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
} // validated`,HE=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,VE=`vec3 transformedNormal = objectNormal;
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
#endif`,GE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,XE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,WE="gl_FragColor = linearToOutputTexel( gl_FragColor );",qE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,YE=`#ifdef USE_ENVMAP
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
#endif`,ZE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,KE=`#ifdef USE_ENVMAP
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
#endif`,QE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,JE=`#ifdef USE_ENVMAP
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
#endif`,$E=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,eT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,iT=`#ifdef USE_GRADIENTMAP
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
}`,aT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,oT=`uniform bool receiveShadow;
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
#endif`,lT=`#ifdef USE_ENVMAP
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
#endif`,cT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,uT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dT=`PhysicalMaterial material;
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
#endif`,pT=`struct PhysicalMaterial {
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
}`,mT=`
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
#endif`,gT=`#if defined( RE_IndirectDiffuse )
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
#endif`,_T=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ST=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,MT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ET=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,TT=`#if defined( USE_POINTS_UV )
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
#endif`,AT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,RT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,CT=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,DT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,NT=`#ifdef USE_MORPHTARGETS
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
#endif`,UT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,LT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,OT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,PT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,BT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,IT=`#ifdef USE_NORMALMAP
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
#endif`,FT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,HT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,VT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,GT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,XT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,WT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,YT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ZT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,KT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,QT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,JT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$T=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,eA=`float getShadowMask() {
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
}`,tA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nA=`#ifdef USE_SKINNING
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
#endif`,iA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,aA=`#ifdef USE_SKINNING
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
#endif`,sA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,oA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cA=`#ifdef USE_TRANSMISSION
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
#endif`,uA=`#ifdef USE_TRANSMISSION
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
#endif`,fA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const mA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gA=`uniform sampler2D t2D;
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
}`,_A=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vA=`#ifdef ENVMAP_TYPE_CUBE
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
}`,xA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,SA=`#include <common>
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
}`,MA=`#if DEPTH_PACKING == 3200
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
}`,bA=`#define DISTANCE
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
}`,EA=`#define DISTANCE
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
}`,TA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,AA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wA=`uniform float scale;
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
}`,RA=`uniform vec3 diffuse;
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
}`,CA=`#include <common>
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
}`,DA=`uniform vec3 diffuse;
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
}`,NA=`#define LAMBERT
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
}`,UA=`#define LAMBERT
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
}`,LA=`#define MATCAP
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
}`,OA=`#define MATCAP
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
}`,PA=`#define NORMAL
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
}`,zA=`#define NORMAL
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
}`,BA=`#define PHONG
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
}`,IA=`#define PHONG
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
}`,FA=`#define STANDARD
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
}`,HA=`#define STANDARD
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
}`,VA=`#define TOON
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
}`,GA=`#define TOON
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
}`,kA=`uniform float size;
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
}`,jA=`uniform vec3 diffuse;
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
}`,XA=`#include <common>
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
}`,WA=`uniform vec3 color;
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
}`,qA=`uniform float rotation;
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
}`,YA=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:gE,alphahash_pars_fragment:_E,alphamap_fragment:vE,alphamap_pars_fragment:xE,alphatest_fragment:yE,alphatest_pars_fragment:SE,aomap_fragment:ME,aomap_pars_fragment:bE,batching_pars_vertex:EE,batching_vertex:TE,begin_vertex:AE,beginnormal_vertex:wE,bsdfs:RE,iridescence_fragment:CE,bumpmap_pars_fragment:DE,clipping_planes_fragment:NE,clipping_planes_pars_fragment:UE,clipping_planes_pars_vertex:LE,clipping_planes_vertex:OE,color_fragment:PE,color_pars_fragment:zE,color_pars_vertex:BE,color_vertex:IE,common:FE,cube_uv_reflection_fragment:HE,defaultnormal_vertex:VE,displacementmap_pars_vertex:GE,displacementmap_vertex:kE,emissivemap_fragment:jE,emissivemap_pars_fragment:XE,colorspace_fragment:WE,colorspace_pars_fragment:qE,envmap_fragment:YE,envmap_common_pars_fragment:ZE,envmap_pars_fragment:KE,envmap_pars_vertex:QE,envmap_physical_pars_fragment:lT,envmap_vertex:JE,fog_vertex:$E,fog_pars_vertex:eT,fog_fragment:tT,fog_pars_fragment:nT,gradientmap_pars_fragment:iT,lightmap_pars_fragment:aT,lights_lambert_fragment:sT,lights_lambert_pars_fragment:rT,lights_pars_begin:oT,lights_toon_fragment:cT,lights_toon_pars_fragment:uT,lights_phong_fragment:fT,lights_phong_pars_fragment:hT,lights_physical_fragment:dT,lights_physical_pars_fragment:pT,lights_fragment_begin:mT,lights_fragment_maps:gT,lights_fragment_end:_T,logdepthbuf_fragment:vT,logdepthbuf_pars_fragment:xT,logdepthbuf_pars_vertex:yT,logdepthbuf_vertex:ST,map_fragment:MT,map_pars_fragment:bT,map_particle_fragment:ET,map_particle_pars_fragment:TT,metalnessmap_fragment:AT,metalnessmap_pars_fragment:wT,morphinstance_vertex:RT,morphcolor_vertex:CT,morphnormal_vertex:DT,morphtarget_pars_vertex:NT,morphtarget_vertex:UT,normal_fragment_begin:LT,normal_fragment_maps:OT,normal_pars_fragment:PT,normal_pars_vertex:zT,normal_vertex:BT,normalmap_pars_fragment:IT,clearcoat_normal_fragment_begin:FT,clearcoat_normal_fragment_maps:HT,clearcoat_pars_fragment:VT,iridescence_pars_fragment:GT,opaque_fragment:kT,packing:jT,premultiplied_alpha_fragment:XT,project_vertex:WT,dithering_fragment:qT,dithering_pars_fragment:YT,roughnessmap_fragment:ZT,roughnessmap_pars_fragment:KT,shadowmap_pars_fragment:QT,shadowmap_pars_vertex:JT,shadowmap_vertex:$T,shadowmask_pars_fragment:eA,skinbase_vertex:tA,skinning_pars_vertex:nA,skinning_vertex:iA,skinnormal_vertex:aA,specularmap_fragment:sA,specularmap_pars_fragment:rA,tonemapping_fragment:oA,tonemapping_pars_fragment:lA,transmission_fragment:cA,transmission_pars_fragment:uA,uv_pars_fragment:fA,uv_pars_vertex:hA,uv_vertex:dA,worldpos_vertex:pA,background_vert:mA,background_frag:gA,backgroundCube_vert:_A,backgroundCube_frag:vA,cube_vert:xA,cube_frag:yA,depth_vert:SA,depth_frag:MA,distanceRGBA_vert:bA,distanceRGBA_frag:EA,equirect_vert:TA,equirect_frag:AA,linedashed_vert:wA,linedashed_frag:RA,meshbasic_vert:CA,meshbasic_frag:DA,meshlambert_vert:NA,meshlambert_frag:UA,meshmatcap_vert:LA,meshmatcap_frag:OA,meshnormal_vert:PA,meshnormal_frag:zA,meshphong_vert:BA,meshphong_frag:IA,meshphysical_vert:FA,meshphysical_frag:HA,meshtoon_vert:VA,meshtoon_frag:GA,points_vert:kA,points_frag:jA,shadow_vert:XA,shadow_frag:WA,sprite_vert:qA,sprite_frag:YA},Pe={common:{diffuse:{value:new mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new mt(16777215)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},Fi={basic:{uniforms:Fn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:Fn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new mt(0)}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:Fn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new mt(0)},specular:{value:new mt(1118481)},shininess:{value:30}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:Fn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:Fn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new mt(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:Fn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:Fn([Pe.points,Pe.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:Fn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:Fn([Pe.common,Pe.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:Fn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:Fn([Pe.sprite,Pe.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distanceRGBA:{uniforms:Fn([Pe.common,Pe.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distanceRGBA_vert,fragmentShader:ht.distanceRGBA_frag},shadow:{uniforms:Fn([Pe.lights,Pe.fog,{color:{value:new mt(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};Fi.physical={uniforms:Fn([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new mt(0)},specularColor:{value:new mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};const Wc={r:0,b:0,g:0},As=new Ni,ZA=new Tt;function KA(r,e,i,a,l,c,f){const h=new mt(0);let m=c===!0?0:1,p,v,_=null,x=0,y=null;function E(U){let N=U.isScene===!0?U.background:null;return N&&N.isTexture&&(N=(U.backgroundBlurriness>0?i:e).get(N)),N}function T(U){let N=!1;const F=E(U);F===null?g(h,m):F&&F.isColor&&(g(F,1),N=!0);const I=r.xr.getEnvironmentBlendMode();I==="additive"?a.buffers.color.setClear(0,0,0,1,f):I==="alpha-blend"&&a.buffers.color.setClear(0,0,0,0,f),(r.autoClear||N)&&(a.buffers.depth.setTest(!0),a.buffers.depth.setMask(!0),a.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function M(U,N){const F=E(N);F&&(F.isCubeTexture||F.mapping===lu)?(v===void 0&&(v=new mn(new ns(1,1,1),new es({name:"BackgroundCubeMaterial",uniforms:jr(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(I,H,q){this.matrixWorld.copyPosition(q.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(v)),As.copy(N.backgroundRotation),As.x*=-1,As.y*=-1,As.z*=-1,F.isCubeTexture&&F.isRenderTargetTexture===!1&&(As.y*=-1,As.z*=-1),v.material.uniforms.envMap.value=F,v.material.uniforms.flipEnvMap.value=F.isCubeTexture&&F.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(ZA.makeRotationFromEuler(As)),v.material.toneMapped=Lt.getTransfer(F.colorSpace)!==qt,(_!==F||x!==F.version||y!==r.toneMapping)&&(v.material.needsUpdate=!0,_=F,x=F.version,y=r.toneMapping),v.layers.enableAll(),U.unshift(v,v.geometry,v.material,0,0,null)):F&&F.isTexture&&(p===void 0&&(p=new mn(new uu(2,2),new es({name:"BackgroundMaterial",uniforms:jr(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:$a,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(p)),p.material.uniforms.t2D.value=F,p.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,p.material.toneMapped=Lt.getTransfer(F.colorSpace)!==qt,F.matrixAutoUpdate===!0&&F.updateMatrix(),p.material.uniforms.uvTransform.value.copy(F.matrix),(_!==F||x!==F.version||y!==r.toneMapping)&&(p.material.needsUpdate=!0,_=F,x=F.version,y=r.toneMapping),p.layers.enableAll(),U.unshift(p,p.geometry,p.material,0,0,null))}function g(U,N){U.getRGB(Wc,ux(r)),a.buffers.color.setClear(Wc.r,Wc.g,Wc.b,N,f)}function z(){v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return h},setClearColor:function(U,N=1){h.set(U),m=N,g(h,m)},getClearAlpha:function(){return m},setClearAlpha:function(U){m=U,g(h,m)},render:T,addToRenderList:M,dispose:z}}function QA(r,e){const i=r.getParameter(r.MAX_VERTEX_ATTRIBS),a={},l=x(null);let c=l,f=!1;function h(A,O,X,$,ee){let oe=!1;const L=_($,X,O);c!==L&&(c=L,p(c.object)),oe=y(A,$,X,ee),oe&&E(A,$,X,ee),ee!==null&&e.update(ee,r.ELEMENT_ARRAY_BUFFER),(oe||f)&&(f=!1,N(A,O,X,$),ee!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(ee).buffer))}function m(){return r.createVertexArray()}function p(A){return r.bindVertexArray(A)}function v(A){return r.deleteVertexArray(A)}function _(A,O,X){const $=X.wireframe===!0;let ee=a[A.id];ee===void 0&&(ee={},a[A.id]=ee);let oe=ee[O.id];oe===void 0&&(oe={},ee[O.id]=oe);let L=oe[$];return L===void 0&&(L=x(m()),oe[$]=L),L}function x(A){const O=[],X=[],$=[];for(let ee=0;ee<i;ee++)O[ee]=0,X[ee]=0,$[ee]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:X,attributeDivisors:$,object:A,attributes:{},index:null}}function y(A,O,X,$){const ee=c.attributes,oe=O.attributes;let L=0;const k=X.getAttributes();for(const Y in k)if(k[Y].location>=0){const Me=ee[Y];let B=oe[Y];if(B===void 0&&(Y==="instanceMatrix"&&A.instanceMatrix&&(B=A.instanceMatrix),Y==="instanceColor"&&A.instanceColor&&(B=A.instanceColor)),Me===void 0||Me.attribute!==B||B&&Me.data!==B.data)return!0;L++}return c.attributesNum!==L||c.index!==$}function E(A,O,X,$){const ee={},oe=O.attributes;let L=0;const k=X.getAttributes();for(const Y in k)if(k[Y].location>=0){let Me=oe[Y];Me===void 0&&(Y==="instanceMatrix"&&A.instanceMatrix&&(Me=A.instanceMatrix),Y==="instanceColor"&&A.instanceColor&&(Me=A.instanceColor));const B={};B.attribute=Me,Me&&Me.data&&(B.data=Me.data),ee[Y]=B,L++}c.attributes=ee,c.attributesNum=L,c.index=$}function T(){const A=c.newAttributes;for(let O=0,X=A.length;O<X;O++)A[O]=0}function M(A){g(A,0)}function g(A,O){const X=c.newAttributes,$=c.enabledAttributes,ee=c.attributeDivisors;X[A]=1,$[A]===0&&(r.enableVertexAttribArray(A),$[A]=1),ee[A]!==O&&(r.vertexAttribDivisor(A,O),ee[A]=O)}function z(){const A=c.newAttributes,O=c.enabledAttributes;for(let X=0,$=O.length;X<$;X++)O[X]!==A[X]&&(r.disableVertexAttribArray(X),O[X]=0)}function U(A,O,X,$,ee,oe,L){L===!0?r.vertexAttribIPointer(A,O,X,ee,oe):r.vertexAttribPointer(A,O,X,$,ee,oe)}function N(A,O,X,$){T();const ee=$.attributes,oe=X.getAttributes(),L=O.defaultAttributeValues;for(const k in oe){const Y=oe[k];if(Y.location>=0){let ve=ee[k];if(ve===void 0&&(k==="instanceMatrix"&&A.instanceMatrix&&(ve=A.instanceMatrix),k==="instanceColor"&&A.instanceColor&&(ve=A.instanceColor)),ve!==void 0){const Me=ve.normalized,B=ve.itemSize,te=e.get(ve);if(te===void 0)continue;const xe=te.buffer,Ee=te.type,Ne=te.bytesPerElement,se=Ee===r.INT||Ee===r.UNSIGNED_INT||ve.gpuType===up;if(ve.isInterleavedBufferAttribute){const fe=ve.data,De=fe.stride,Be=ve.offset;if(fe.isInstancedInterleavedBuffer){for(let Fe=0;Fe<Y.locationSize;Fe++)g(Y.location+Fe,fe.meshPerAttribute);A.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Fe=0;Fe<Y.locationSize;Fe++)M(Y.location+Fe);r.bindBuffer(r.ARRAY_BUFFER,xe);for(let Fe=0;Fe<Y.locationSize;Fe++)U(Y.location+Fe,B/Y.locationSize,Ee,Me,De*Ne,(Be+B/Y.locationSize*Fe)*Ne,se)}else{if(ve.isInstancedBufferAttribute){for(let fe=0;fe<Y.locationSize;fe++)g(Y.location+fe,ve.meshPerAttribute);A.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let fe=0;fe<Y.locationSize;fe++)M(Y.location+fe);r.bindBuffer(r.ARRAY_BUFFER,xe);for(let fe=0;fe<Y.locationSize;fe++)U(Y.location+fe,B/Y.locationSize,Ee,Me,B*Ne,B/Y.locationSize*fe*Ne,se)}}else if(L!==void 0){const Me=L[k];if(Me!==void 0)switch(Me.length){case 2:r.vertexAttrib2fv(Y.location,Me);break;case 3:r.vertexAttrib3fv(Y.location,Me);break;case 4:r.vertexAttrib4fv(Y.location,Me);break;default:r.vertexAttrib1fv(Y.location,Me)}}}}z()}function F(){q();for(const A in a){const O=a[A];for(const X in O){const $=O[X];for(const ee in $)v($[ee].object),delete $[ee];delete O[X]}delete a[A]}}function I(A){if(a[A.id]===void 0)return;const O=a[A.id];for(const X in O){const $=O[X];for(const ee in $)v($[ee].object),delete $[ee];delete O[X]}delete a[A.id]}function H(A){for(const O in a){const X=a[O];if(X[A.id]===void 0)continue;const $=X[A.id];for(const ee in $)v($[ee].object),delete $[ee];delete X[A.id]}}function q(){b(),f=!0,c!==l&&(c=l,p(c.object))}function b(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:q,resetDefaultState:b,dispose:F,releaseStatesOfGeometry:I,releaseStatesOfProgram:H,initAttributes:T,enableAttribute:M,disableUnusedAttributes:z}}function JA(r,e,i){let a;function l(p){a=p}function c(p,v){r.drawArrays(a,p,v),i.update(v,a,1)}function f(p,v,_){_!==0&&(r.drawArraysInstanced(a,p,v,_),i.update(v,a,_))}function h(p,v,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(a,p,0,v,0,_);let y=0;for(let E=0;E<_;E++)y+=v[E];i.update(y,a,1)}function m(p,v,_,x){if(_===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let E=0;E<p.length;E++)f(p[E],v[E],x[E]);else{y.multiDrawArraysInstancedWEBGL(a,p,0,v,0,x,0,_);let E=0;for(let T=0;T<_;T++)E+=v[T]*x[T];i.update(E,a,1)}}this.setMode=l,this.render=c,this.renderInstances=f,this.renderMultiDraw=h,this.renderMultiDrawInstances=m}function $A(r,e,i,a){let l;function c(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const H=e.get("EXT_texture_filter_anisotropic");l=r.getParameter(H.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function f(H){return!(H!==vi&&a.convert(H)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(H){const q=H===cl&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(H!==ki&&a.convert(H)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&H!==Ci&&!q)}function m(H){if(H==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";H="mediump"}return H==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=i.precision!==void 0?i.precision:"highp";const v=m(p);v!==p&&(console.warn("THREE.WebGLRenderer:",p,"not supported, using",v,"instead."),p=v);const _=i.logarithmicDepthBuffer===!0,x=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),y=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),E=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=r.getParameter(r.MAX_TEXTURE_SIZE),M=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),g=r.getParameter(r.MAX_VERTEX_ATTRIBS),z=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),U=r.getParameter(r.MAX_VARYING_VECTORS),N=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),F=E>0,I=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:m,textureFormatReadable:f,textureTypeReadable:h,precision:p,logarithmicDepthBuffer:_,reversedDepthBuffer:x,maxTextures:y,maxVertexTextures:E,maxTextureSize:T,maxCubemapSize:M,maxAttributes:g,maxVertexUniforms:z,maxVaryings:U,maxFragmentUniforms:N,vertexTextures:F,maxSamples:I}}function e2(r){const e=this;let i=null,a=0,l=!1,c=!1;const f=new Rs,h=new ft,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(_,x){const y=_.length!==0||x||a!==0||l;return l=x,a=_.length,y},this.beginShadows=function(){c=!0,v(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(_,x){i=v(_,x,0)},this.setState=function(_,x,y){const E=_.clippingPlanes,T=_.clipIntersection,M=_.clipShadows,g=r.get(_);if(!l||E===null||E.length===0||c&&!M)c?v(null):p();else{const z=c?0:a,U=z*4;let N=g.clippingState||null;m.value=N,N=v(E,x,U,y);for(let F=0;F!==U;++F)N[F]=i[F];g.clippingState=N,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=z}};function p(){m.value!==i&&(m.value=i,m.needsUpdate=a>0),e.numPlanes=a,e.numIntersection=0}function v(_,x,y,E){const T=_!==null?_.length:0;let M=null;if(T!==0){if(M=m.value,E!==!0||M===null){const g=y+T*4,z=x.matrixWorldInverse;h.getNormalMatrix(z),(M===null||M.length<g)&&(M=new Float32Array(g));for(let U=0,N=y;U!==T;++U,N+=4)f.copy(_[U]).applyMatrix4(z,h),f.normal.toArray(M,N),M[N+3]=f.constant}m.value=M,m.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,M}}function t2(r){let e=new WeakMap;function i(f,h){return h===Md?f.mapping=Hr:h===bd&&(f.mapping=Vr),f}function a(f){if(f&&f.isTexture){const h=f.mapping;if(h===Md||h===bd)if(e.has(f)){const m=e.get(f).texture;return i(m,f.mapping)}else{const m=f.image;if(m&&m.height>0){const p=new Ab(m.height);return p.fromEquirectangularTexture(r,f),e.set(f,p),f.addEventListener("dispose",l),i(p.texture,f.mapping)}else return null}}return f}function l(f){const h=f.target;h.removeEventListener("dispose",l);const m=e.get(h);m!==void 0&&(e.delete(h),m.dispose())}function c(){e=new WeakMap}return{get:a,dispose:c}}const zr=4,yv=[.125,.215,.35,.446,.526,.582],Ns=20,sd=new Ap,Sv=new mt;let rd=null,od=0,ld=0,cd=!1;const Cs=(1+Math.sqrt(5))/2,Lr=1/Cs,Mv=[new Z(-Cs,Lr,0),new Z(Cs,Lr,0),new Z(-Lr,0,Cs),new Z(Lr,0,Cs),new Z(0,Cs,-Lr),new Z(0,Cs,Lr),new Z(-1,1,-1),new Z(1,1,-1),new Z(-1,1,1),new Z(1,1,1)],n2=new Z;class ip{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,a=.1,l=100,c={}){const{size:f=256,position:h=n2}=c;rd=this._renderer.getRenderTarget(),od=this._renderer.getActiveCubeFace(),ld=this._renderer.getActiveMipmapLevel(),cd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(f);const m=this._allocateTargets();return m.depthBuffer=!0,this._sceneToCubeUV(e,a,l,m,h),i>0&&this._blur(m,0,0,i),this._applyPMREM(m),this._cleanup(m),m}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ev(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(rd,od,ld),this._renderer.xr.enabled=cd,e.scissorTest=!1,qc(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===Hr||e.mapping===Vr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),rd=this._renderer.getRenderTarget(),od=this._renderer.getActiveCubeFace(),ld=this._renderer.getActiveMipmapLevel(),cd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const a=i||this._allocateTargets();return this._textureToCubeUV(e,a),this._applyPMREM(a),this._cleanup(a),a}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,a={magFilter:Vi,minFilter:Vi,generateMipmaps:!1,type:cl,format:vi,colorSpace:Gr,depthBuffer:!1},l=bv(e,i,a);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bv(e,i,a);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=i2(c)),this._blurMaterial=a2(c,e,i)}return l}_compileMaterial(e){const i=new mn(this._lodPlanes[0],e);this._renderer.compile(i,sd)}_sceneToCubeUV(e,i,a,l,c){const m=new ai(90,1,i,a),p=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],_=this._renderer,x=_.autoClear,y=_.toneMapping;_.getClearColor(Sv),_.toneMapping=Ja,_.autoClear=!1,_.state.buffers.depth.getReversed()&&(_.setRenderTarget(l),_.clearDepth(),_.setRenderTarget(null));const T=new yp({name:"PMREM.Background",side:Hn,depthWrite:!1,depthTest:!1}),M=new mn(new ns,T);let g=!1;const z=e.background;z?z.isColor&&(T.color.copy(z),e.background=null,g=!0):(T.color.copy(Sv),g=!0);for(let U=0;U<6;U++){const N=U%3;N===0?(m.up.set(0,p[U],0),m.position.set(c.x,c.y,c.z),m.lookAt(c.x+v[U],c.y,c.z)):N===1?(m.up.set(0,0,p[U]),m.position.set(c.x,c.y,c.z),m.lookAt(c.x,c.y+v[U],c.z)):(m.up.set(0,p[U],0),m.position.set(c.x,c.y,c.z),m.lookAt(c.x,c.y,c.z+v[U]));const F=this._cubeSize;qc(l,N*F,U>2?F:0,F,F),_.setRenderTarget(l),g&&_.render(M,m),_.render(e,m)}M.geometry.dispose(),M.material.dispose(),_.toneMapping=y,_.autoClear=x,e.background=z}_textureToCubeUV(e,i){const a=this._renderer,l=e.mapping===Hr||e.mapping===Vr;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tv()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ev());const c=l?this._cubemapMaterial:this._equirectMaterial,f=new mn(this._lodPlanes[0],c),h=c.uniforms;h.envMap.value=e;const m=this._cubeSize;qc(i,0,0,3*m,2*m),a.setRenderTarget(i),a.render(f,sd)}_applyPMREM(e){const i=this._renderer,a=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let c=1;c<l;c++){const f=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),h=Mv[(l-c-1)%Mv.length];this._blur(e,c-1,c,f,h)}i.autoClear=a}_blur(e,i,a,l,c){const f=this._pingPongRenderTarget;this._halfBlur(e,f,i,a,l,"latitudinal",c),this._halfBlur(f,e,a,a,l,"longitudinal",c)}_halfBlur(e,i,a,l,c,f,h){const m=this._renderer,p=this._blurMaterial;f!=="latitudinal"&&f!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,_=new mn(this._lodPlanes[l],p),x=p.uniforms,y=this._sizeLods[a]-1,E=isFinite(c)?Math.PI/(2*y):2*Math.PI/(2*Ns-1),T=c/E,M=isFinite(c)?1+Math.floor(v*T):Ns;M>Ns&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${Ns}`);const g=[];let z=0;for(let H=0;H<Ns;++H){const q=H/T,b=Math.exp(-q*q/2);g.push(b),H===0?z+=b:H<M&&(z+=2*b)}for(let H=0;H<g.length;H++)g[H]=g[H]/z;x.envMap.value=e.texture,x.samples.value=M,x.weights.value=g,x.latitudinal.value=f==="latitudinal",h&&(x.poleAxis.value=h);const{_lodMax:U}=this;x.dTheta.value=E,x.mipInt.value=U-a;const N=this._sizeLods[l],F=3*N*(l>U-zr?l-U+zr:0),I=4*(this._cubeSize-N);qc(i,F,I,3*N,2*N),m.setRenderTarget(i),m.render(_,sd)}}function i2(r){const e=[],i=[],a=[];let l=r;const c=r-zr+1+yv.length;for(let f=0;f<c;f++){const h=Math.pow(2,l);i.push(h);let m=1/h;f>r-zr?m=yv[f-r+zr-1]:f===0&&(m=0),a.push(m);const p=1/(h-2),v=-p,_=1+p,x=[v,v,_,v,_,_,v,v,_,_,v,_],y=6,E=6,T=3,M=2,g=1,z=new Float32Array(T*E*y),U=new Float32Array(M*E*y),N=new Float32Array(g*E*y);for(let I=0;I<y;I++){const H=I%3*2/3-1,q=I>2?0:-1,b=[H,q,0,H+2/3,q,0,H+2/3,q+1,0,H,q,0,H+2/3,q+1,0,H,q+1,0];z.set(b,T*E*I),U.set(x,M*E*I);const A=[I,I,I,I,I,I];N.set(A,g*E*I)}const F=new yi;F.setAttribute("position",new xi(z,T)),F.setAttribute("uv",new xi(U,M)),F.setAttribute("faceIndex",new xi(N,g)),e.push(F),l>zr&&l--}return{lodPlanes:e,sizeLods:i,sigmas:a}}function bv(r,e,i){const a=new Ps(r,e,i);return a.texture.mapping=lu,a.texture.name="PMREM.cubeUv",a.scissorTest=!0,a}function qc(r,e,i,a,l){r.viewport.set(e,i,a,l),r.scissor.set(e,i,a,l)}function a2(r,e,i){const a=new Float32Array(Ns),l=new Z(0,1,0);return new es({name:"SphericalGaussianBlur",defines:{n:Ns,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:a},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Cp(),fragmentShader:`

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
		`,blending:Qa,depthTest:!1,depthWrite:!1})}function Ev(){return new es({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Cp(),fragmentShader:`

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
		`,blending:Qa,depthTest:!1,depthWrite:!1})}function Tv(){return new es({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qa,depthTest:!1,depthWrite:!1})}function Cp(){return`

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
	`}function s2(r){let e=new WeakMap,i=null;function a(h){if(h&&h.isTexture){const m=h.mapping,p=m===Md||m===bd,v=m===Hr||m===Vr;if(p||v){let _=e.get(h);const x=_!==void 0?_.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==x)return i===null&&(i=new ip(r)),_=p?i.fromEquirectangular(h,_):i.fromCubemap(h,_),_.texture.pmremVersion=h.pmremVersion,e.set(h,_),_.texture;if(_!==void 0)return _.texture;{const y=h.image;return p&&y&&y.height>0||v&&y&&l(y)?(i===null&&(i=new ip(r)),_=p?i.fromEquirectangular(h):i.fromCubemap(h),_.texture.pmremVersion=h.pmremVersion,e.set(h,_),h.addEventListener("dispose",c),_.texture):null}}}return h}function l(h){let m=0;const p=6;for(let v=0;v<p;v++)h[v]!==void 0&&m++;return m===p}function c(h){const m=h.target;m.removeEventListener("dispose",c);const p=e.get(m);p!==void 0&&(e.delete(m),p.dispose())}function f(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:f}}function r2(r){const e={};function i(a){if(e[a]!==void 0)return e[a];let l;switch(a){case"WEBGL_depth_texture":l=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=r.getExtension(a)}return e[a]=l,l}return{has:function(a){return i(a)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(a){const l=i(a);return l===null&&ll("THREE.WebGLRenderer: "+a+" extension not supported."),l}}}function o2(r,e,i,a){const l={},c=new WeakMap;function f(_){const x=_.target;x.index!==null&&e.remove(x.index);for(const E in x.attributes)e.remove(x.attributes[E]);x.removeEventListener("dispose",f),delete l[x.id];const y=c.get(x);y&&(e.remove(y),c.delete(x)),a.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,i.memory.geometries--}function h(_,x){return l[x.id]===!0||(x.addEventListener("dispose",f),l[x.id]=!0,i.memory.geometries++),x}function m(_){const x=_.attributes;for(const y in x)e.update(x[y],r.ARRAY_BUFFER)}function p(_){const x=[],y=_.index,E=_.attributes.position;let T=0;if(y!==null){const z=y.array;T=y.version;for(let U=0,N=z.length;U<N;U+=3){const F=z[U+0],I=z[U+1],H=z[U+2];x.push(F,I,I,H,H,F)}}else if(E!==void 0){const z=E.array;T=E.version;for(let U=0,N=z.length/3-1;U<N;U+=3){const F=U+0,I=U+1,H=U+2;x.push(F,I,I,H,H,F)}}else return;const M=new(ax(x)?cx:lx)(x,1);M.version=T;const g=c.get(_);g&&e.remove(g),c.set(_,M)}function v(_){const x=c.get(_);if(x){const y=_.index;y!==null&&x.version<y.version&&p(_)}else p(_);return c.get(_)}return{get:h,update:m,getWireframeAttribute:v}}function l2(r,e,i){let a;function l(x){a=x}let c,f;function h(x){c=x.type,f=x.bytesPerElement}function m(x,y){r.drawElements(a,y,c,x*f),i.update(y,a,1)}function p(x,y,E){E!==0&&(r.drawElementsInstanced(a,y,c,x*f,E),i.update(y,a,E))}function v(x,y,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(a,y,0,c,x,0,E);let M=0;for(let g=0;g<E;g++)M+=y[g];i.update(M,a,1)}function _(x,y,E,T){if(E===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let g=0;g<x.length;g++)p(x[g]/f,y[g],T[g]);else{M.multiDrawElementsInstancedWEBGL(a,y,0,c,x,0,T,0,E);let g=0;for(let z=0;z<E;z++)g+=y[z]*T[z];i.update(g,a,1)}}this.setMode=l,this.setIndex=h,this.render=m,this.renderInstances=p,this.renderMultiDraw=v,this.renderMultiDrawInstances=_}function c2(r){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function a(c,f,h){switch(i.calls++,f){case r.TRIANGLES:i.triangles+=h*(c/3);break;case r.LINES:i.lines+=h*(c/2);break;case r.LINE_STRIP:i.lines+=h*(c-1);break;case r.LINE_LOOP:i.lines+=h*c;break;case r.POINTS:i.points+=h*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",f);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:a}}function u2(r,e,i){const a=new WeakMap,l=new zt;function c(f,h,m){const p=f.morphTargetInfluences,v=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,_=v!==void 0?v.length:0;let x=a.get(h);if(x===void 0||x.count!==_){let b=function(){H.dispose(),a.delete(h),h.removeEventListener("dispose",b)};x!==void 0&&x.texture.dispose();const y=h.morphAttributes.position!==void 0,E=h.morphAttributes.normal!==void 0,T=h.morphAttributes.color!==void 0,M=h.morphAttributes.position||[],g=h.morphAttributes.normal||[],z=h.morphAttributes.color||[];let U=0;y===!0&&(U=1),E===!0&&(U=2),T===!0&&(U=3);let N=h.attributes.position.count*U,F=1;N>e.maxTextureSize&&(F=Math.ceil(N/e.maxTextureSize),N=e.maxTextureSize);const I=new Float32Array(N*F*4*_),H=new sx(I,N,F,_);H.type=Ci,H.needsUpdate=!0;const q=U*4;for(let A=0;A<_;A++){const O=M[A],X=g[A],$=z[A],ee=N*F*4*A;for(let oe=0;oe<O.count;oe++){const L=oe*q;y===!0&&(l.fromBufferAttribute(O,oe),I[ee+L+0]=l.x,I[ee+L+1]=l.y,I[ee+L+2]=l.z,I[ee+L+3]=0),E===!0&&(l.fromBufferAttribute(X,oe),I[ee+L+4]=l.x,I[ee+L+5]=l.y,I[ee+L+6]=l.z,I[ee+L+7]=0),T===!0&&(l.fromBufferAttribute($,oe),I[ee+L+8]=l.x,I[ee+L+9]=l.y,I[ee+L+10]=l.z,I[ee+L+11]=$.itemSize===4?l.w:1)}}x={count:_,texture:H,size:new wt(N,F)},a.set(h,x),h.addEventListener("dispose",b)}if(f.isInstancedMesh===!0&&f.morphTexture!==null)m.getUniforms().setValue(r,"morphTexture",f.morphTexture,i);else{let y=0;for(let T=0;T<p.length;T++)y+=p[T];const E=h.morphTargetsRelative?1:1-y;m.getUniforms().setValue(r,"morphTargetBaseInfluence",E),m.getUniforms().setValue(r,"morphTargetInfluences",p)}m.getUniforms().setValue(r,"morphTargetsTexture",x.texture,i),m.getUniforms().setValue(r,"morphTargetsTextureSize",x.size)}return{update:c}}function f2(r,e,i,a){let l=new WeakMap;function c(m){const p=a.render.frame,v=m.geometry,_=e.get(m,v);if(l.get(_)!==p&&(e.update(_),l.set(_,p)),m.isInstancedMesh&&(m.hasEventListener("dispose",h)===!1&&m.addEventListener("dispose",h),l.get(m)!==p&&(i.update(m.instanceMatrix,r.ARRAY_BUFFER),m.instanceColor!==null&&i.update(m.instanceColor,r.ARRAY_BUFFER),l.set(m,p))),m.isSkinnedMesh){const x=m.skeleton;l.get(x)!==p&&(x.update(),l.set(x,p))}return _}function f(){l=new WeakMap}function h(m){const p=m.target;p.removeEventListener("dispose",h),i.remove(p.instanceMatrix),p.instanceColor!==null&&i.remove(p.instanceColor)}return{update:c,dispose:f}}const bx=new Dn,Av=new vx(1,1),Ex=new sx,Tx=new cb,Ax=new hx,wv=[],Rv=[],Cv=new Float32Array(16),Dv=new Float32Array(9),Nv=new Float32Array(4);function Zr(r,e,i){const a=r[0];if(a<=0||a>0)return r;const l=e*i;let c=wv[l];if(c===void 0&&(c=new Float32Array(l),wv[l]=c),e!==0){a.toArray(c,0);for(let f=1,h=0;f!==e;++f)h+=i,r[f].toArray(c,h)}return c}function vn(r,e){if(r.length!==e.length)return!1;for(let i=0,a=r.length;i<a;i++)if(r[i]!==e[i])return!1;return!0}function xn(r,e){for(let i=0,a=e.length;i<a;i++)r[i]=e[i]}function pu(r,e){let i=Rv[e];i===void 0&&(i=new Int32Array(e),Rv[e]=i);for(let a=0;a!==e;++a)i[a]=r.allocateTextureUnit();return i}function h2(r,e){const i=this.cache;i[0]!==e&&(r.uniform1f(this.addr,e),i[0]=e)}function d2(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(vn(i,e))return;r.uniform2fv(this.addr,e),xn(i,e)}}function p2(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(vn(i,e))return;r.uniform3fv(this.addr,e),xn(i,e)}}function m2(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(vn(i,e))return;r.uniform4fv(this.addr,e),xn(i,e)}}function g2(r,e){const i=this.cache,a=e.elements;if(a===void 0){if(vn(i,e))return;r.uniformMatrix2fv(this.addr,!1,e),xn(i,e)}else{if(vn(i,a))return;Nv.set(a),r.uniformMatrix2fv(this.addr,!1,Nv),xn(i,a)}}function _2(r,e){const i=this.cache,a=e.elements;if(a===void 0){if(vn(i,e))return;r.uniformMatrix3fv(this.addr,!1,e),xn(i,e)}else{if(vn(i,a))return;Dv.set(a),r.uniformMatrix3fv(this.addr,!1,Dv),xn(i,a)}}function v2(r,e){const i=this.cache,a=e.elements;if(a===void 0){if(vn(i,e))return;r.uniformMatrix4fv(this.addr,!1,e),xn(i,e)}else{if(vn(i,a))return;Cv.set(a),r.uniformMatrix4fv(this.addr,!1,Cv),xn(i,a)}}function x2(r,e){const i=this.cache;i[0]!==e&&(r.uniform1i(this.addr,e),i[0]=e)}function y2(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(vn(i,e))return;r.uniform2iv(this.addr,e),xn(i,e)}}function S2(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(vn(i,e))return;r.uniform3iv(this.addr,e),xn(i,e)}}function M2(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(vn(i,e))return;r.uniform4iv(this.addr,e),xn(i,e)}}function b2(r,e){const i=this.cache;i[0]!==e&&(r.uniform1ui(this.addr,e),i[0]=e)}function E2(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(vn(i,e))return;r.uniform2uiv(this.addr,e),xn(i,e)}}function T2(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(vn(i,e))return;r.uniform3uiv(this.addr,e),xn(i,e)}}function A2(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(vn(i,e))return;r.uniform4uiv(this.addr,e),xn(i,e)}}function w2(r,e,i){const a=this.cache,l=i.allocateTextureUnit();a[0]!==l&&(r.uniform1i(this.addr,l),a[0]=l);let c;this.type===r.SAMPLER_2D_SHADOW?(Av.compareFunction=ix,c=Av):c=bx,i.setTexture2D(e||c,l)}function R2(r,e,i){const a=this.cache,l=i.allocateTextureUnit();a[0]!==l&&(r.uniform1i(this.addr,l),a[0]=l),i.setTexture3D(e||Tx,l)}function C2(r,e,i){const a=this.cache,l=i.allocateTextureUnit();a[0]!==l&&(r.uniform1i(this.addr,l),a[0]=l),i.setTextureCube(e||Ax,l)}function D2(r,e,i){const a=this.cache,l=i.allocateTextureUnit();a[0]!==l&&(r.uniform1i(this.addr,l),a[0]=l),i.setTexture2DArray(e||Ex,l)}function N2(r){switch(r){case 5126:return h2;case 35664:return d2;case 35665:return p2;case 35666:return m2;case 35674:return g2;case 35675:return _2;case 35676:return v2;case 5124:case 35670:return x2;case 35667:case 35671:return y2;case 35668:case 35672:return S2;case 35669:case 35673:return M2;case 5125:return b2;case 36294:return E2;case 36295:return T2;case 36296:return A2;case 35678:case 36198:case 36298:case 36306:case 35682:return w2;case 35679:case 36299:case 36307:return R2;case 35680:case 36300:case 36308:case 36293:return C2;case 36289:case 36303:case 36311:case 36292:return D2}}function U2(r,e){r.uniform1fv(this.addr,e)}function L2(r,e){const i=Zr(e,this.size,2);r.uniform2fv(this.addr,i)}function O2(r,e){const i=Zr(e,this.size,3);r.uniform3fv(this.addr,i)}function P2(r,e){const i=Zr(e,this.size,4);r.uniform4fv(this.addr,i)}function z2(r,e){const i=Zr(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,i)}function B2(r,e){const i=Zr(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,i)}function I2(r,e){const i=Zr(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,i)}function F2(r,e){r.uniform1iv(this.addr,e)}function H2(r,e){r.uniform2iv(this.addr,e)}function V2(r,e){r.uniform3iv(this.addr,e)}function G2(r,e){r.uniform4iv(this.addr,e)}function k2(r,e){r.uniform1uiv(this.addr,e)}function j2(r,e){r.uniform2uiv(this.addr,e)}function X2(r,e){r.uniform3uiv(this.addr,e)}function W2(r,e){r.uniform4uiv(this.addr,e)}function q2(r,e,i){const a=this.cache,l=e.length,c=pu(i,l);vn(a,c)||(r.uniform1iv(this.addr,c),xn(a,c));for(let f=0;f!==l;++f)i.setTexture2D(e[f]||bx,c[f])}function Y2(r,e,i){const a=this.cache,l=e.length,c=pu(i,l);vn(a,c)||(r.uniform1iv(this.addr,c),xn(a,c));for(let f=0;f!==l;++f)i.setTexture3D(e[f]||Tx,c[f])}function Z2(r,e,i){const a=this.cache,l=e.length,c=pu(i,l);vn(a,c)||(r.uniform1iv(this.addr,c),xn(a,c));for(let f=0;f!==l;++f)i.setTextureCube(e[f]||Ax,c[f])}function K2(r,e,i){const a=this.cache,l=e.length,c=pu(i,l);vn(a,c)||(r.uniform1iv(this.addr,c),xn(a,c));for(let f=0;f!==l;++f)i.setTexture2DArray(e[f]||Ex,c[f])}function Q2(r){switch(r){case 5126:return U2;case 35664:return L2;case 35665:return O2;case 35666:return P2;case 35674:return z2;case 35675:return B2;case 35676:return I2;case 5124:case 35670:return F2;case 35667:case 35671:return H2;case 35668:case 35672:return V2;case 35669:case 35673:return G2;case 5125:return k2;case 36294:return j2;case 36295:return X2;case 36296:return W2;case 35678:case 36198:case 36298:case 36306:case 35682:return q2;case 35679:case 36299:case 36307:return Y2;case 35680:case 36300:case 36308:case 36293:return Z2;case 36289:case 36303:case 36311:case 36292:return K2}}class J2{constructor(e,i,a){this.id=e,this.addr=a,this.cache=[],this.type=i.type,this.setValue=N2(i.type)}}class $2{constructor(e,i,a){this.id=e,this.addr=a,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=Q2(i.type)}}class ew{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,a){const l=this.seq;for(let c=0,f=l.length;c!==f;++c){const h=l[c];h.setValue(e,i[h.id],a)}}}const ud=/(\w+)(\])?(\[|\.)?/g;function Uv(r,e){r.seq.push(e),r.map[e.id]=e}function tw(r,e,i){const a=r.name,l=a.length;for(ud.lastIndex=0;;){const c=ud.exec(a),f=ud.lastIndex;let h=c[1];const m=c[2]==="]",p=c[3];if(m&&(h=h|0),p===void 0||p==="["&&f+2===l){Uv(i,p===void 0?new J2(h,r,e):new $2(h,r,e));break}else{let _=i.map[h];_===void 0&&(_=new ew(h),Uv(i,_)),i=_}}}class $c{constructor(e,i){this.seq=[],this.map={};const a=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<a;++l){const c=e.getActiveUniform(i,l),f=e.getUniformLocation(i,c.name);tw(c,f,this)}}setValue(e,i,a,l){const c=this.map[i];c!==void 0&&c.setValue(e,a,l)}setOptional(e,i,a){const l=i[a];l!==void 0&&this.setValue(e,a,l)}static upload(e,i,a,l){for(let c=0,f=i.length;c!==f;++c){const h=i[c],m=a[h.id];m.needsUpdate!==!1&&h.setValue(e,m.value,l)}}static seqWithValue(e,i){const a=[];for(let l=0,c=e.length;l!==c;++l){const f=e[l];f.id in i&&a.push(f)}return a}}function Lv(r,e,i){const a=r.createShader(e);return r.shaderSource(a,i),r.compileShader(a),a}const nw=37297;let iw=0;function aw(r,e){const i=r.split(`
`),a=[],l=Math.max(e-6,0),c=Math.min(e+6,i.length);for(let f=l;f<c;f++){const h=f+1;a.push(`${h===e?">":" "} ${h}: ${i[f]}`)}return a.join(`
`)}const Ov=new ft;function sw(r){Lt._getMatrix(Ov,Lt.workingColorSpace,r);const e=`mat3( ${Ov.elements.map(i=>i.toFixed(4))} )`;switch(Lt.getTransfer(r)){case tu:return[e,"LinearTransferOETF"];case qt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Pv(r,e,i){const a=r.getShaderParameter(e,r.COMPILE_STATUS),c=(r.getShaderInfoLog(e)||"").trim();if(a&&c==="")return"";const f=/ERROR: 0:(\d+)/.exec(c);if(f){const h=parseInt(f[1]);return i.toUpperCase()+`

`+c+`

`+aw(r.getShaderSource(e),h)}else return c}function rw(r,e){const i=sw(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function ow(r,e){let i;switch(e){case S1:i="Linear";break;case M1:i="Reinhard";break;case b1:i="Cineon";break;case Yv:i="ACESFilmic";break;case T1:i="AgX";break;case A1:i="Neutral";break;case E1:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+r+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Yc=new Z;function lw(){Lt.getLuminanceCoefficients(Yc);const r=Yc.x.toFixed(4),e=Yc.y.toFixed(4),i=Yc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cw(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($o).join(`
`)}function uw(r){const e=[];for(const i in r){const a=r[i];a!==!1&&e.push("#define "+i+" "+a)}return e.join(`
`)}function fw(r,e){const i={},a=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let l=0;l<a;l++){const c=r.getActiveAttrib(e,l),f=c.name;let h=1;c.type===r.FLOAT_MAT2&&(h=2),c.type===r.FLOAT_MAT3&&(h=3),c.type===r.FLOAT_MAT4&&(h=4),i[f]={type:c.type,location:r.getAttribLocation(e,f),locationSize:h}}return i}function $o(r){return r!==""}function zv(r,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Bv(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const hw=/^[ \t]*#include +<([\w\d./]+)>/gm;function ap(r){return r.replace(hw,pw)}const dw=new Map;function pw(r,e){let i=ht[e];if(i===void 0){const a=dw.get(e);if(a!==void 0)i=ht[a],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,a);else throw new Error("Can not resolve #include <"+e+">")}return ap(i)}const mw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Iv(r){return r.replace(mw,gw)}function gw(r,e,i,a){let l="";for(let c=parseInt(e);c<parseInt(i);c++)l+=a.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function Fv(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function _w(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===qv?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===e1?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===ma&&(e="SHADOWMAP_TYPE_VSM"),e}function vw(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Hr:case Vr:e="ENVMAP_TYPE_CUBE";break;case lu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function xw(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Vr:e="ENVMAP_MODE_REFRACTION";break}return e}function yw(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case cp:e="ENVMAP_BLENDING_MULTIPLY";break;case x1:e="ENVMAP_BLENDING_MIX";break;case y1:e="ENVMAP_BLENDING_ADD";break}return e}function Sw(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,a=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:a,maxMip:i}}function Mw(r,e,i,a){const l=r.getContext(),c=i.defines;let f=i.vertexShader,h=i.fragmentShader;const m=_w(i),p=vw(i),v=xw(i),_=yw(i),x=Sw(i),y=cw(i),E=uw(c),T=l.createProgram();let M,g,z=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter($o).join(`
`),M.length>0&&(M+=`
`),g=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter($o).join(`
`),g.length>0&&(g+=`
`)):(M=[Fv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($o).join(`
`),g=[Fv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+v:"",i.envMap?"#define "+_:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Ja?"#define TONE_MAPPING":"",i.toneMapping!==Ja?ht.tonemapping_pars_fragment:"",i.toneMapping!==Ja?ow("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,rw("linearToOutputTexel",i.outputColorSpace),lw(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter($o).join(`
`)),f=ap(f),f=zv(f,i),f=Bv(f,i),h=ap(h),h=zv(h,i),h=Bv(h,i),f=Iv(f),h=Iv(h),i.isRawShaderMaterial!==!0&&(z=`#version 300 es
`,M=[y,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,g=["#define varying in",i.glslVersion===L_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===L_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const U=z+M+f,N=z+g+h,F=Lv(l,l.VERTEX_SHADER,U),I=Lv(l,l.FRAGMENT_SHADER,N);l.attachShader(T,F),l.attachShader(T,I),i.index0AttributeName!==void 0?l.bindAttribLocation(T,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(T,0,"position"),l.linkProgram(T);function H(O){if(r.debug.checkShaderErrors){const X=l.getProgramInfoLog(T)||"",$=l.getShaderInfoLog(F)||"",ee=l.getShaderInfoLog(I)||"",oe=X.trim(),L=$.trim(),k=ee.trim();let Y=!0,ve=!0;if(l.getProgramParameter(T,l.LINK_STATUS)===!1)if(Y=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(l,T,F,I);else{const Me=Pv(l,F,"vertex"),B=Pv(l,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(T,l.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+oe+`
`+Me+`
`+B)}else oe!==""?console.warn("THREE.WebGLProgram: Program Info Log:",oe):(L===""||k==="")&&(ve=!1);ve&&(O.diagnostics={runnable:Y,programLog:oe,vertexShader:{log:L,prefix:M},fragmentShader:{log:k,prefix:g}})}l.deleteShader(F),l.deleteShader(I),q=new $c(l,T),b=fw(l,T)}let q;this.getUniforms=function(){return q===void 0&&H(this),q};let b;this.getAttributes=function(){return b===void 0&&H(this),b};let A=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=l.getProgramParameter(T,nw)),A},this.destroy=function(){a.releaseStatesOfProgram(this),l.deleteProgram(T),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=iw++,this.cacheKey=e,this.usedTimes=1,this.program=T,this.vertexShader=F,this.fragmentShader=I,this}let bw=0;class Ew{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,a=e.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(a),f=this._getShaderCacheForMaterial(e);return f.has(l)===!1&&(f.add(l),l.usedTimes++),f.has(c)===!1&&(f.add(c),c.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const a of i)a.usedTimes--,a.usedTimes===0&&this.shaderCache.delete(a.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let a=i.get(e);return a===void 0&&(a=new Set,i.set(e,a)),a}_getShaderStage(e){const i=this.shaderCache;let a=i.get(e);return a===void 0&&(a=new Tw(e),i.set(e,a)),a}}class Tw{constructor(e){this.id=bw++,this.code=e,this.usedTimes=0}}function Aw(r,e,i,a,l,c,f){const h=new rx,m=new Ew,p=new Set,v=[],_=l.logarithmicDepthBuffer,x=l.vertexTextures;let y=l.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(b){return p.add(b),b===0?"uv":`uv${b}`}function M(b,A,O,X,$){const ee=X.fog,oe=$.geometry,L=b.isMeshStandardMaterial?X.environment:null,k=(b.isMeshStandardMaterial?i:e).get(b.envMap||L),Y=k&&k.mapping===lu?k.image.height:null,ve=E[b.type];b.precision!==null&&(y=l.getMaxPrecision(b.precision),y!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",y,"instead."));const Me=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,B=Me!==void 0?Me.length:0;let te=0;oe.morphAttributes.position!==void 0&&(te=1),oe.morphAttributes.normal!==void 0&&(te=2),oe.morphAttributes.color!==void 0&&(te=3);let xe,Ee,Ne,se;if(ve){const Rt=Fi[ve];xe=Rt.vertexShader,Ee=Rt.fragmentShader}else xe=b.vertexShader,Ee=b.fragmentShader,m.update(b),Ne=m.getVertexShaderID(b),se=m.getFragmentShaderID(b);const fe=r.getRenderTarget(),De=r.state.buffers.depth.getReversed(),Be=$.isInstancedMesh===!0,Fe=$.isBatchedMesh===!0,it=!!b.map,Dt=!!b.matcap,G=!!k,yt=!!b.aoMap,tt=!!b.lightMap,nt=!!b.bumpMap,je=!!b.normalMap,Bt=!!b.displacementMap,Ve=!!b.emissiveMap,Ue=!!b.metalnessMap,St=!!b.roughnessMap,Ot=b.anisotropy>0,P=b.clearcoat>0,w=b.dispersion>0,ne=b.iridescence>0,pe=b.sheen>0,Se=b.transmission>0,he=Ot&&!!b.anisotropyMap,Ke=P&&!!b.clearcoatMap,we=P&&!!b.clearcoatNormalMap,Ye=P&&!!b.clearcoatRoughnessMap,Ze=ne&&!!b.iridescenceMap,Te=ne&&!!b.iridescenceThicknessMap,Re=pe&&!!b.sheenColorMap,Qe=pe&&!!b.sheenRoughnessMap,Ie=!!b.specularMap,Le=!!b.specularColorMap,lt=!!b.specularIntensityMap,W=Se&&!!b.transmissionMap,Ae=Se&&!!b.thicknessMap,Ce=!!b.gradientMap,He=!!b.alphaMap,be=b.alphaTest>0,_e=!!b.alphaHash,Ge=!!b.extensions;let rt=Ja;b.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(rt=r.toneMapping);const Ht={shaderID:ve,shaderType:b.type,shaderName:b.name,vertexShader:xe,fragmentShader:Ee,defines:b.defines,customVertexShaderID:Ne,customFragmentShaderID:se,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:y,batching:Fe,batchingColor:Fe&&$._colorsTexture!==null,instancing:Be,instancingColor:Be&&$.instanceColor!==null,instancingMorph:Be&&$.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:fe===null?r.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:Gr,alphaToCoverage:!!b.alphaToCoverage,map:it,matcap:Dt,envMap:G,envMapMode:G&&k.mapping,envMapCubeUVHeight:Y,aoMap:yt,lightMap:tt,bumpMap:nt,normalMap:je,displacementMap:x&&Bt,emissiveMap:Ve,normalMapObjectSpace:je&&b.normalMapType===U1,normalMapTangentSpace:je&&b.normalMapType===_p,metalnessMap:Ue,roughnessMap:St,anisotropy:Ot,anisotropyMap:he,clearcoat:P,clearcoatMap:Ke,clearcoatNormalMap:we,clearcoatRoughnessMap:Ye,dispersion:w,iridescence:ne,iridescenceMap:Ze,iridescenceThicknessMap:Te,sheen:pe,sheenColorMap:Re,sheenRoughnessMap:Qe,specularMap:Ie,specularColorMap:Le,specularIntensityMap:lt,transmission:Se,transmissionMap:W,thicknessMap:Ae,gradientMap:Ce,opaque:b.transparent===!1&&b.blending===Br&&b.alphaToCoverage===!1,alphaMap:He,alphaTest:be,alphaHash:_e,combine:b.combine,mapUv:it&&T(b.map.channel),aoMapUv:yt&&T(b.aoMap.channel),lightMapUv:tt&&T(b.lightMap.channel),bumpMapUv:nt&&T(b.bumpMap.channel),normalMapUv:je&&T(b.normalMap.channel),displacementMapUv:Bt&&T(b.displacementMap.channel),emissiveMapUv:Ve&&T(b.emissiveMap.channel),metalnessMapUv:Ue&&T(b.metalnessMap.channel),roughnessMapUv:St&&T(b.roughnessMap.channel),anisotropyMapUv:he&&T(b.anisotropyMap.channel),clearcoatMapUv:Ke&&T(b.clearcoatMap.channel),clearcoatNormalMapUv:we&&T(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ye&&T(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ze&&T(b.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&T(b.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&T(b.sheenColorMap.channel),sheenRoughnessMapUv:Qe&&T(b.sheenRoughnessMap.channel),specularMapUv:Ie&&T(b.specularMap.channel),specularColorMapUv:Le&&T(b.specularColorMap.channel),specularIntensityMapUv:lt&&T(b.specularIntensityMap.channel),transmissionMapUv:W&&T(b.transmissionMap.channel),thicknessMapUv:Ae&&T(b.thicknessMap.channel),alphaMapUv:He&&T(b.alphaMap.channel),vertexTangents:!!oe.attributes.tangent&&(je||Ot),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!oe.attributes.uv&&(it||He),fog:!!ee,useFog:b.fog===!0,fogExp2:!!ee&&ee.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:De,skinning:$.isSkinnedMesh===!0,morphTargets:oe.morphAttributes.position!==void 0,morphNormals:oe.morphAttributes.normal!==void 0,morphColors:oe.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:te,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:f.numPlanes,numClipIntersection:f.numIntersection,dithering:b.dithering,shadowMapEnabled:r.shadowMap.enabled&&O.length>0,shadowMapType:r.shadowMap.type,toneMapping:rt,decodeVideoTexture:it&&b.map.isVideoTexture===!0&&Lt.getTransfer(b.map.colorSpace)===qt,decodeVideoTextureEmissive:Ve&&b.emissiveMap.isVideoTexture===!0&&Lt.getTransfer(b.emissiveMap.colorSpace)===qt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ga,flipSided:b.side===Hn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ge&&b.extensions.clipCullDistance===!0&&a.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&b.extensions.multiDraw===!0||Fe)&&a.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:a.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ht.vertexUv1s=p.has(1),Ht.vertexUv2s=p.has(2),Ht.vertexUv3s=p.has(3),p.clear(),Ht}function g(b){const A=[];if(b.shaderID?A.push(b.shaderID):(A.push(b.customVertexShaderID),A.push(b.customFragmentShaderID)),b.defines!==void 0)for(const O in b.defines)A.push(O),A.push(b.defines[O]);return b.isRawShaderMaterial===!1&&(z(A,b),U(A,b),A.push(r.outputColorSpace)),A.push(b.customProgramCacheKey),A.join()}function z(b,A){b.push(A.precision),b.push(A.outputColorSpace),b.push(A.envMapMode),b.push(A.envMapCubeUVHeight),b.push(A.mapUv),b.push(A.alphaMapUv),b.push(A.lightMapUv),b.push(A.aoMapUv),b.push(A.bumpMapUv),b.push(A.normalMapUv),b.push(A.displacementMapUv),b.push(A.emissiveMapUv),b.push(A.metalnessMapUv),b.push(A.roughnessMapUv),b.push(A.anisotropyMapUv),b.push(A.clearcoatMapUv),b.push(A.clearcoatNormalMapUv),b.push(A.clearcoatRoughnessMapUv),b.push(A.iridescenceMapUv),b.push(A.iridescenceThicknessMapUv),b.push(A.sheenColorMapUv),b.push(A.sheenRoughnessMapUv),b.push(A.specularMapUv),b.push(A.specularColorMapUv),b.push(A.specularIntensityMapUv),b.push(A.transmissionMapUv),b.push(A.thicknessMapUv),b.push(A.combine),b.push(A.fogExp2),b.push(A.sizeAttenuation),b.push(A.morphTargetsCount),b.push(A.morphAttributeCount),b.push(A.numDirLights),b.push(A.numPointLights),b.push(A.numSpotLights),b.push(A.numSpotLightMaps),b.push(A.numHemiLights),b.push(A.numRectAreaLights),b.push(A.numDirLightShadows),b.push(A.numPointLightShadows),b.push(A.numSpotLightShadows),b.push(A.numSpotLightShadowsWithMaps),b.push(A.numLightProbes),b.push(A.shadowMapType),b.push(A.toneMapping),b.push(A.numClippingPlanes),b.push(A.numClipIntersection),b.push(A.depthPacking)}function U(b,A){h.disableAll(),A.supportsVertexTextures&&h.enable(0),A.instancing&&h.enable(1),A.instancingColor&&h.enable(2),A.instancingMorph&&h.enable(3),A.matcap&&h.enable(4),A.envMap&&h.enable(5),A.normalMapObjectSpace&&h.enable(6),A.normalMapTangentSpace&&h.enable(7),A.clearcoat&&h.enable(8),A.iridescence&&h.enable(9),A.alphaTest&&h.enable(10),A.vertexColors&&h.enable(11),A.vertexAlphas&&h.enable(12),A.vertexUv1s&&h.enable(13),A.vertexUv2s&&h.enable(14),A.vertexUv3s&&h.enable(15),A.vertexTangents&&h.enable(16),A.anisotropy&&h.enable(17),A.alphaHash&&h.enable(18),A.batching&&h.enable(19),A.dispersion&&h.enable(20),A.batchingColor&&h.enable(21),A.gradientMap&&h.enable(22),b.push(h.mask),h.disableAll(),A.fog&&h.enable(0),A.useFog&&h.enable(1),A.flatShading&&h.enable(2),A.logarithmicDepthBuffer&&h.enable(3),A.reversedDepthBuffer&&h.enable(4),A.skinning&&h.enable(5),A.morphTargets&&h.enable(6),A.morphNormals&&h.enable(7),A.morphColors&&h.enable(8),A.premultipliedAlpha&&h.enable(9),A.shadowMapEnabled&&h.enable(10),A.doubleSided&&h.enable(11),A.flipSided&&h.enable(12),A.useDepthPacking&&h.enable(13),A.dithering&&h.enable(14),A.transmission&&h.enable(15),A.sheen&&h.enable(16),A.opaque&&h.enable(17),A.pointsUvs&&h.enable(18),A.decodeVideoTexture&&h.enable(19),A.decodeVideoTextureEmissive&&h.enable(20),A.alphaToCoverage&&h.enable(21),b.push(h.mask)}function N(b){const A=E[b.type];let O;if(A){const X=Fi[A];O=Mb.clone(X.uniforms)}else O=b.uniforms;return O}function F(b,A){let O;for(let X=0,$=v.length;X<$;X++){const ee=v[X];if(ee.cacheKey===A){O=ee,++O.usedTimes;break}}return O===void 0&&(O=new Mw(r,A,b,c),v.push(O)),O}function I(b){if(--b.usedTimes===0){const A=v.indexOf(b);v[A]=v[v.length-1],v.pop(),b.destroy()}}function H(b){m.remove(b)}function q(){m.dispose()}return{getParameters:M,getProgramCacheKey:g,getUniforms:N,acquireProgram:F,releaseProgram:I,releaseShaderCache:H,programs:v,dispose:q}}function ww(){let r=new WeakMap;function e(f){return r.has(f)}function i(f){let h=r.get(f);return h===void 0&&(h={},r.set(f,h)),h}function a(f){r.delete(f)}function l(f,h,m){r.get(f)[h]=m}function c(){r=new WeakMap}return{has:e,get:i,remove:a,update:l,dispose:c}}function Rw(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Hv(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Vv(){const r=[];let e=0;const i=[],a=[],l=[];function c(){e=0,i.length=0,a.length=0,l.length=0}function f(_,x,y,E,T,M){let g=r[e];return g===void 0?(g={id:_.id,object:_,geometry:x,material:y,groupOrder:E,renderOrder:_.renderOrder,z:T,group:M},r[e]=g):(g.id=_.id,g.object=_,g.geometry=x,g.material=y,g.groupOrder=E,g.renderOrder=_.renderOrder,g.z=T,g.group=M),e++,g}function h(_,x,y,E,T,M){const g=f(_,x,y,E,T,M);y.transmission>0?a.push(g):y.transparent===!0?l.push(g):i.push(g)}function m(_,x,y,E,T,M){const g=f(_,x,y,E,T,M);y.transmission>0?a.unshift(g):y.transparent===!0?l.unshift(g):i.unshift(g)}function p(_,x){i.length>1&&i.sort(_||Rw),a.length>1&&a.sort(x||Hv),l.length>1&&l.sort(x||Hv)}function v(){for(let _=e,x=r.length;_<x;_++){const y=r[_];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:i,transmissive:a,transparent:l,init:c,push:h,unshift:m,finish:v,sort:p}}function Cw(){let r=new WeakMap;function e(a,l){const c=r.get(a);let f;return c===void 0?(f=new Vv,r.set(a,[f])):l>=c.length?(f=new Vv,c.push(f)):f=c[l],f}function i(){r=new WeakMap}return{get:e,dispose:i}}function Dw(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new Z,color:new mt};break;case"SpotLight":i={position:new Z,direction:new Z,color:new mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new Z,color:new mt,distance:0,decay:0};break;case"HemisphereLight":i={direction:new Z,skyColor:new mt,groundColor:new mt};break;case"RectAreaLight":i={color:new mt,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return r[e.id]=i,i}}}function Nw(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=i,i}}}let Uw=0;function Lw(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Ow(r){const e=new Dw,i=Nw(),a={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)a.probe.push(new Z);const l=new Z,c=new Tt,f=new Tt;function h(p){let v=0,_=0,x=0;for(let b=0;b<9;b++)a.probe[b].set(0,0,0);let y=0,E=0,T=0,M=0,g=0,z=0,U=0,N=0,F=0,I=0,H=0;p.sort(Lw);for(let b=0,A=p.length;b<A;b++){const O=p[b],X=O.color,$=O.intensity,ee=O.distance,oe=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)v+=X.r*$,_+=X.g*$,x+=X.b*$;else if(O.isLightProbe){for(let L=0;L<9;L++)a.probe[L].addScaledVector(O.sh.coefficients[L],$);H++}else if(O.isDirectionalLight){const L=e.get(O);if(L.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const k=O.shadow,Y=i.get(O);Y.shadowIntensity=k.intensity,Y.shadowBias=k.bias,Y.shadowNormalBias=k.normalBias,Y.shadowRadius=k.radius,Y.shadowMapSize=k.mapSize,a.directionalShadow[y]=Y,a.directionalShadowMap[y]=oe,a.directionalShadowMatrix[y]=O.shadow.matrix,z++}a.directional[y]=L,y++}else if(O.isSpotLight){const L=e.get(O);L.position.setFromMatrixPosition(O.matrixWorld),L.color.copy(X).multiplyScalar($),L.distance=ee,L.coneCos=Math.cos(O.angle),L.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),L.decay=O.decay,a.spot[T]=L;const k=O.shadow;if(O.map&&(a.spotLightMap[F]=O.map,F++,k.updateMatrices(O),O.castShadow&&I++),a.spotLightMatrix[T]=k.matrix,O.castShadow){const Y=i.get(O);Y.shadowIntensity=k.intensity,Y.shadowBias=k.bias,Y.shadowNormalBias=k.normalBias,Y.shadowRadius=k.radius,Y.shadowMapSize=k.mapSize,a.spotShadow[T]=Y,a.spotShadowMap[T]=oe,N++}T++}else if(O.isRectAreaLight){const L=e.get(O);L.color.copy(X).multiplyScalar($),L.halfWidth.set(O.width*.5,0,0),L.halfHeight.set(0,O.height*.5,0),a.rectArea[M]=L,M++}else if(O.isPointLight){const L=e.get(O);if(L.color.copy(O.color).multiplyScalar(O.intensity),L.distance=O.distance,L.decay=O.decay,O.castShadow){const k=O.shadow,Y=i.get(O);Y.shadowIntensity=k.intensity,Y.shadowBias=k.bias,Y.shadowNormalBias=k.normalBias,Y.shadowRadius=k.radius,Y.shadowMapSize=k.mapSize,Y.shadowCameraNear=k.camera.near,Y.shadowCameraFar=k.camera.far,a.pointShadow[E]=Y,a.pointShadowMap[E]=oe,a.pointShadowMatrix[E]=O.shadow.matrix,U++}a.point[E]=L,E++}else if(O.isHemisphereLight){const L=e.get(O);L.skyColor.copy(O.color).multiplyScalar($),L.groundColor.copy(O.groundColor).multiplyScalar($),a.hemi[g]=L,g++}}M>0&&(r.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=Pe.LTC_FLOAT_1,a.rectAreaLTC2=Pe.LTC_FLOAT_2):(a.rectAreaLTC1=Pe.LTC_HALF_1,a.rectAreaLTC2=Pe.LTC_HALF_2)),a.ambient[0]=v,a.ambient[1]=_,a.ambient[2]=x;const q=a.hash;(q.directionalLength!==y||q.pointLength!==E||q.spotLength!==T||q.rectAreaLength!==M||q.hemiLength!==g||q.numDirectionalShadows!==z||q.numPointShadows!==U||q.numSpotShadows!==N||q.numSpotMaps!==F||q.numLightProbes!==H)&&(a.directional.length=y,a.spot.length=T,a.rectArea.length=M,a.point.length=E,a.hemi.length=g,a.directionalShadow.length=z,a.directionalShadowMap.length=z,a.pointShadow.length=U,a.pointShadowMap.length=U,a.spotShadow.length=N,a.spotShadowMap.length=N,a.directionalShadowMatrix.length=z,a.pointShadowMatrix.length=U,a.spotLightMatrix.length=N+F-I,a.spotLightMap.length=F,a.numSpotLightShadowsWithMaps=I,a.numLightProbes=H,q.directionalLength=y,q.pointLength=E,q.spotLength=T,q.rectAreaLength=M,q.hemiLength=g,q.numDirectionalShadows=z,q.numPointShadows=U,q.numSpotShadows=N,q.numSpotMaps=F,q.numLightProbes=H,a.version=Uw++)}function m(p,v){let _=0,x=0,y=0,E=0,T=0;const M=v.matrixWorldInverse;for(let g=0,z=p.length;g<z;g++){const U=p[g];if(U.isDirectionalLight){const N=a.directional[_];N.direction.setFromMatrixPosition(U.matrixWorld),l.setFromMatrixPosition(U.target.matrixWorld),N.direction.sub(l),N.direction.transformDirection(M),_++}else if(U.isSpotLight){const N=a.spot[y];N.position.setFromMatrixPosition(U.matrixWorld),N.position.applyMatrix4(M),N.direction.setFromMatrixPosition(U.matrixWorld),l.setFromMatrixPosition(U.target.matrixWorld),N.direction.sub(l),N.direction.transformDirection(M),y++}else if(U.isRectAreaLight){const N=a.rectArea[E];N.position.setFromMatrixPosition(U.matrixWorld),N.position.applyMatrix4(M),f.identity(),c.copy(U.matrixWorld),c.premultiply(M),f.extractRotation(c),N.halfWidth.set(U.width*.5,0,0),N.halfHeight.set(0,U.height*.5,0),N.halfWidth.applyMatrix4(f),N.halfHeight.applyMatrix4(f),E++}else if(U.isPointLight){const N=a.point[x];N.position.setFromMatrixPosition(U.matrixWorld),N.position.applyMatrix4(M),x++}else if(U.isHemisphereLight){const N=a.hemi[T];N.direction.setFromMatrixPosition(U.matrixWorld),N.direction.transformDirection(M),T++}}}return{setup:h,setupView:m,state:a}}function Gv(r){const e=new Ow(r),i=[],a=[];function l(v){p.camera=v,i.length=0,a.length=0}function c(v){i.push(v)}function f(v){a.push(v)}function h(){e.setup(i)}function m(v){e.setupView(i,v)}const p={lightsArray:i,shadowsArray:a,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:p,setupLights:h,setupLightsView:m,pushLight:c,pushShadow:f}}function Pw(r){let e=new WeakMap;function i(l,c=0){const f=e.get(l);let h;return f===void 0?(h=new Gv(r),e.set(l,[h])):c>=f.length?(h=new Gv(r),f.push(h)):h=f[c],h}function a(){e=new WeakMap}return{get:i,dispose:a}}const zw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bw=`uniform sampler2D shadow_pass;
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
}`;function Iw(r,e,i){let a=new Sp;const l=new wt,c=new wt,f=new zt,h=new Fb({depthPacking:N1}),m=new Hb,p={},v=i.maxTextureSize,_={[$a]:Hn,[Hn]:$a,[ga]:ga},x=new es({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:zw,fragmentShader:Bw}),y=x.clone();y.defines.HORIZONTAL_PASS=1;const E=new yi;E.setAttribute("position",new xi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new mn(E,x),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qv;let g=this.type;this.render=function(I,H,q){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||I.length===0)return;const b=r.getRenderTarget(),A=r.getActiveCubeFace(),O=r.getActiveMipmapLevel(),X=r.state;X.setBlending(Qa),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);const $=g!==ma&&this.type===ma,ee=g===ma&&this.type!==ma;for(let oe=0,L=I.length;oe<L;oe++){const k=I[oe],Y=k.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;l.copy(Y.mapSize);const ve=Y.getFrameExtents();if(l.multiply(ve),c.copy(Y.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(c.x=Math.floor(v/ve.x),l.x=c.x*ve.x,Y.mapSize.x=c.x),l.y>v&&(c.y=Math.floor(v/ve.y),l.y=c.y*ve.y,Y.mapSize.y=c.y)),Y.map===null||$===!0||ee===!0){const B=this.type!==ma?{minFilter:si,magFilter:si}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Ps(l.x,l.y,B),Y.map.texture.name=k.name+".shadowMap",Y.camera.updateProjectionMatrix()}r.setRenderTarget(Y.map),r.clear();const Me=Y.getViewportCount();for(let B=0;B<Me;B++){const te=Y.getViewport(B);f.set(c.x*te.x,c.y*te.y,c.x*te.z,c.y*te.w),X.viewport(f),Y.updateMatrices(k,B),a=Y.getFrustum(),N(H,q,Y.camera,k,this.type)}Y.isPointLightShadow!==!0&&this.type===ma&&z(Y,q),Y.needsUpdate=!1}g=this.type,M.needsUpdate=!1,r.setRenderTarget(b,A,O)};function z(I,H){const q=e.update(T);x.defines.VSM_SAMPLES!==I.blurSamples&&(x.defines.VSM_SAMPLES=I.blurSamples,y.defines.VSM_SAMPLES=I.blurSamples,x.needsUpdate=!0,y.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Ps(l.x,l.y)),x.uniforms.shadow_pass.value=I.map.texture,x.uniforms.resolution.value=I.mapSize,x.uniforms.radius.value=I.radius,r.setRenderTarget(I.mapPass),r.clear(),r.renderBufferDirect(H,null,q,x,T,null),y.uniforms.shadow_pass.value=I.mapPass.texture,y.uniforms.resolution.value=I.mapSize,y.uniforms.radius.value=I.radius,r.setRenderTarget(I.map),r.clear(),r.renderBufferDirect(H,null,q,y,T,null)}function U(I,H,q,b){let A=null;const O=q.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(O!==void 0)A=O;else if(A=q.isPointLight===!0?m:h,r.localClippingEnabled&&H.clipShadows===!0&&Array.isArray(H.clippingPlanes)&&H.clippingPlanes.length!==0||H.displacementMap&&H.displacementScale!==0||H.alphaMap&&H.alphaTest>0||H.map&&H.alphaTest>0||H.alphaToCoverage===!0){const X=A.uuid,$=H.uuid;let ee=p[X];ee===void 0&&(ee={},p[X]=ee);let oe=ee[$];oe===void 0&&(oe=A.clone(),ee[$]=oe,H.addEventListener("dispose",F)),A=oe}if(A.visible=H.visible,A.wireframe=H.wireframe,b===ma?A.side=H.shadowSide!==null?H.shadowSide:H.side:A.side=H.shadowSide!==null?H.shadowSide:_[H.side],A.alphaMap=H.alphaMap,A.alphaTest=H.alphaToCoverage===!0?.5:H.alphaTest,A.map=H.map,A.clipShadows=H.clipShadows,A.clippingPlanes=H.clippingPlanes,A.clipIntersection=H.clipIntersection,A.displacementMap=H.displacementMap,A.displacementScale=H.displacementScale,A.displacementBias=H.displacementBias,A.wireframeLinewidth=H.wireframeLinewidth,A.linewidth=H.linewidth,q.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const X=r.properties.get(A);X.light=q}return A}function N(I,H,q,b,A){if(I.visible===!1)return;if(I.layers.test(H.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&A===ma)&&(!I.frustumCulled||a.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,I.matrixWorld);const $=e.update(I),ee=I.material;if(Array.isArray(ee)){const oe=$.groups;for(let L=0,k=oe.length;L<k;L++){const Y=oe[L],ve=ee[Y.materialIndex];if(ve&&ve.visible){const Me=U(I,ve,b,A);I.onBeforeShadow(r,I,H,q,$,Me,Y),r.renderBufferDirect(q,null,$,Me,I,Y),I.onAfterShadow(r,I,H,q,$,Me,Y)}}}else if(ee.visible){const oe=U(I,ee,b,A);I.onBeforeShadow(r,I,H,q,$,oe,null),r.renderBufferDirect(q,null,$,oe,I,null),I.onAfterShadow(r,I,H,q,$,oe,null)}}const X=I.children;for(let $=0,ee=X.length;$<ee;$++)N(X[$],H,q,b,A)}function F(I){I.target.removeEventListener("dispose",F);for(const q in p){const b=p[q],A=I.target.uuid;A in b&&(b[A].dispose(),delete b[A])}}}const Fw={[md]:gd,[_d]:yd,[vd]:Sd,[Fr]:xd,[gd]:md,[yd]:_d,[Sd]:vd,[xd]:Fr};function Hw(r,e){function i(){let W=!1;const Ae=new zt;let Ce=null;const He=new zt(0,0,0,0);return{setMask:function(be){Ce!==be&&!W&&(r.colorMask(be,be,be,be),Ce=be)},setLocked:function(be){W=be},setClear:function(be,_e,Ge,rt,Ht){Ht===!0&&(be*=rt,_e*=rt,Ge*=rt),Ae.set(be,_e,Ge,rt),He.equals(Ae)===!1&&(r.clearColor(be,_e,Ge,rt),He.copy(Ae))},reset:function(){W=!1,Ce=null,He.set(-1,0,0,0)}}}function a(){let W=!1,Ae=!1,Ce=null,He=null,be=null;return{setReversed:function(_e){if(Ae!==_e){const Ge=e.get("EXT_clip_control");_e?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),Ae=_e;const rt=be;be=null,this.setClear(rt)}},getReversed:function(){return Ae},setTest:function(_e){_e?fe(r.DEPTH_TEST):De(r.DEPTH_TEST)},setMask:function(_e){Ce!==_e&&!W&&(r.depthMask(_e),Ce=_e)},setFunc:function(_e){if(Ae&&(_e=Fw[_e]),He!==_e){switch(_e){case md:r.depthFunc(r.NEVER);break;case gd:r.depthFunc(r.ALWAYS);break;case _d:r.depthFunc(r.LESS);break;case Fr:r.depthFunc(r.LEQUAL);break;case vd:r.depthFunc(r.EQUAL);break;case xd:r.depthFunc(r.GEQUAL);break;case yd:r.depthFunc(r.GREATER);break;case Sd:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}He=_e}},setLocked:function(_e){W=_e},setClear:function(_e){be!==_e&&(Ae&&(_e=1-_e),r.clearDepth(_e),be=_e)},reset:function(){W=!1,Ce=null,He=null,be=null,Ae=!1}}}function l(){let W=!1,Ae=null,Ce=null,He=null,be=null,_e=null,Ge=null,rt=null,Ht=null;return{setTest:function(Rt){W||(Rt?fe(r.STENCIL_TEST):De(r.STENCIL_TEST))},setMask:function(Rt){Ae!==Rt&&!W&&(r.stencilMask(Rt),Ae=Rt)},setFunc:function(Rt,Pn,ri){(Ce!==Rt||He!==Pn||be!==ri)&&(r.stencilFunc(Rt,Pn,ri),Ce=Rt,He=Pn,be=ri)},setOp:function(Rt,Pn,ri){(_e!==Rt||Ge!==Pn||rt!==ri)&&(r.stencilOp(Rt,Pn,ri),_e=Rt,Ge=Pn,rt=ri)},setLocked:function(Rt){W=Rt},setClear:function(Rt){Ht!==Rt&&(r.clearStencil(Rt),Ht=Rt)},reset:function(){W=!1,Ae=null,Ce=null,He=null,be=null,_e=null,Ge=null,rt=null,Ht=null}}}const c=new i,f=new a,h=new l,m=new WeakMap,p=new WeakMap;let v={},_={},x=new WeakMap,y=[],E=null,T=!1,M=null,g=null,z=null,U=null,N=null,F=null,I=null,H=new mt(0,0,0),q=0,b=!1,A=null,O=null,X=null,$=null,ee=null;const oe=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let L=!1,k=0;const Y=r.getParameter(r.VERSION);Y.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(Y)[1]),L=k>=1):Y.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),L=k>=2);let ve=null,Me={};const B=r.getParameter(r.SCISSOR_BOX),te=r.getParameter(r.VIEWPORT),xe=new zt().fromArray(B),Ee=new zt().fromArray(te);function Ne(W,Ae,Ce,He){const be=new Uint8Array(4),_e=r.createTexture();r.bindTexture(W,_e),r.texParameteri(W,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(W,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Ge=0;Ge<Ce;Ge++)W===r.TEXTURE_3D||W===r.TEXTURE_2D_ARRAY?r.texImage3D(Ae,0,r.RGBA,1,1,He,0,r.RGBA,r.UNSIGNED_BYTE,be):r.texImage2D(Ae+Ge,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,be);return _e}const se={};se[r.TEXTURE_2D]=Ne(r.TEXTURE_2D,r.TEXTURE_2D,1),se[r.TEXTURE_CUBE_MAP]=Ne(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[r.TEXTURE_2D_ARRAY]=Ne(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),se[r.TEXTURE_3D]=Ne(r.TEXTURE_3D,r.TEXTURE_3D,1,1),c.setClear(0,0,0,1),f.setClear(1),h.setClear(0),fe(r.DEPTH_TEST),f.setFunc(Fr),nt(!1),je(E_),fe(r.CULL_FACE),yt(Qa);function fe(W){v[W]!==!0&&(r.enable(W),v[W]=!0)}function De(W){v[W]!==!1&&(r.disable(W),v[W]=!1)}function Be(W,Ae){return _[W]!==Ae?(r.bindFramebuffer(W,Ae),_[W]=Ae,W===r.DRAW_FRAMEBUFFER&&(_[r.FRAMEBUFFER]=Ae),W===r.FRAMEBUFFER&&(_[r.DRAW_FRAMEBUFFER]=Ae),!0):!1}function Fe(W,Ae){let Ce=y,He=!1;if(W){Ce=x.get(Ae),Ce===void 0&&(Ce=[],x.set(Ae,Ce));const be=W.textures;if(Ce.length!==be.length||Ce[0]!==r.COLOR_ATTACHMENT0){for(let _e=0,Ge=be.length;_e<Ge;_e++)Ce[_e]=r.COLOR_ATTACHMENT0+_e;Ce.length=be.length,He=!0}}else Ce[0]!==r.BACK&&(Ce[0]=r.BACK,He=!0);He&&r.drawBuffers(Ce)}function it(W){return E!==W?(r.useProgram(W),E=W,!0):!1}const Dt={[Ds]:r.FUNC_ADD,[n1]:r.FUNC_SUBTRACT,[i1]:r.FUNC_REVERSE_SUBTRACT};Dt[a1]=r.MIN,Dt[s1]=r.MAX;const G={[r1]:r.ZERO,[o1]:r.ONE,[l1]:r.SRC_COLOR,[dd]:r.SRC_ALPHA,[p1]:r.SRC_ALPHA_SATURATE,[h1]:r.DST_COLOR,[u1]:r.DST_ALPHA,[c1]:r.ONE_MINUS_SRC_COLOR,[pd]:r.ONE_MINUS_SRC_ALPHA,[d1]:r.ONE_MINUS_DST_COLOR,[f1]:r.ONE_MINUS_DST_ALPHA,[m1]:r.CONSTANT_COLOR,[g1]:r.ONE_MINUS_CONSTANT_COLOR,[_1]:r.CONSTANT_ALPHA,[v1]:r.ONE_MINUS_CONSTANT_ALPHA};function yt(W,Ae,Ce,He,be,_e,Ge,rt,Ht,Rt){if(W===Qa){T===!0&&(De(r.BLEND),T=!1);return}if(T===!1&&(fe(r.BLEND),T=!0),W!==t1){if(W!==M||Rt!==b){if((g!==Ds||N!==Ds)&&(r.blendEquation(r.FUNC_ADD),g=Ds,N=Ds),Rt)switch(W){case Br:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case T_:r.blendFunc(r.ONE,r.ONE);break;case A_:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case w_:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case Br:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case T_:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case A_:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case w_:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}z=null,U=null,F=null,I=null,H.set(0,0,0),q=0,M=W,b=Rt}return}be=be||Ae,_e=_e||Ce,Ge=Ge||He,(Ae!==g||be!==N)&&(r.blendEquationSeparate(Dt[Ae],Dt[be]),g=Ae,N=be),(Ce!==z||He!==U||_e!==F||Ge!==I)&&(r.blendFuncSeparate(G[Ce],G[He],G[_e],G[Ge]),z=Ce,U=He,F=_e,I=Ge),(rt.equals(H)===!1||Ht!==q)&&(r.blendColor(rt.r,rt.g,rt.b,Ht),H.copy(rt),q=Ht),M=W,b=!1}function tt(W,Ae){W.side===ga?De(r.CULL_FACE):fe(r.CULL_FACE);let Ce=W.side===Hn;Ae&&(Ce=!Ce),nt(Ce),W.blending===Br&&W.transparent===!1?yt(Qa):yt(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),f.setFunc(W.depthFunc),f.setTest(W.depthTest),f.setMask(W.depthWrite),c.setMask(W.colorWrite);const He=W.stencilWrite;h.setTest(He),He&&(h.setMask(W.stencilWriteMask),h.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),h.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Ve(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?fe(r.SAMPLE_ALPHA_TO_COVERAGE):De(r.SAMPLE_ALPHA_TO_COVERAGE)}function nt(W){A!==W&&(W?r.frontFace(r.CW):r.frontFace(r.CCW),A=W)}function je(W){W!==JM?(fe(r.CULL_FACE),W!==O&&(W===E_?r.cullFace(r.BACK):W===$M?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):De(r.CULL_FACE),O=W}function Bt(W){W!==X&&(L&&r.lineWidth(W),X=W)}function Ve(W,Ae,Ce){W?(fe(r.POLYGON_OFFSET_FILL),($!==Ae||ee!==Ce)&&(r.polygonOffset(Ae,Ce),$=Ae,ee=Ce)):De(r.POLYGON_OFFSET_FILL)}function Ue(W){W?fe(r.SCISSOR_TEST):De(r.SCISSOR_TEST)}function St(W){W===void 0&&(W=r.TEXTURE0+oe-1),ve!==W&&(r.activeTexture(W),ve=W)}function Ot(W,Ae,Ce){Ce===void 0&&(ve===null?Ce=r.TEXTURE0+oe-1:Ce=ve);let He=Me[Ce];He===void 0&&(He={type:void 0,texture:void 0},Me[Ce]=He),(He.type!==W||He.texture!==Ae)&&(ve!==Ce&&(r.activeTexture(Ce),ve=Ce),r.bindTexture(W,Ae||se[W]),He.type=W,He.texture=Ae)}function P(){const W=Me[ve];W!==void 0&&W.type!==void 0&&(r.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function w(){try{r.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ne(){try{r.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function pe(){try{r.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Se(){try{r.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function he(){try{r.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ke(){try{r.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function we(){try{r.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ye(){try{r.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ze(){try{r.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Te(){try{r.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Re(W){xe.equals(W)===!1&&(r.scissor(W.x,W.y,W.z,W.w),xe.copy(W))}function Qe(W){Ee.equals(W)===!1&&(r.viewport(W.x,W.y,W.z,W.w),Ee.copy(W))}function Ie(W,Ae){let Ce=p.get(Ae);Ce===void 0&&(Ce=new WeakMap,p.set(Ae,Ce));let He=Ce.get(W);He===void 0&&(He=r.getUniformBlockIndex(Ae,W.name),Ce.set(W,He))}function Le(W,Ae){const He=p.get(Ae).get(W);m.get(Ae)!==He&&(r.uniformBlockBinding(Ae,He,W.__bindingPointIndex),m.set(Ae,He))}function lt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),f.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),v={},ve=null,Me={},_={},x=new WeakMap,y=[],E=null,T=!1,M=null,g=null,z=null,U=null,N=null,F=null,I=null,H=new mt(0,0,0),q=0,b=!1,A=null,O=null,X=null,$=null,ee=null,xe.set(0,0,r.canvas.width,r.canvas.height),Ee.set(0,0,r.canvas.width,r.canvas.height),c.reset(),f.reset(),h.reset()}return{buffers:{color:c,depth:f,stencil:h},enable:fe,disable:De,bindFramebuffer:Be,drawBuffers:Fe,useProgram:it,setBlending:yt,setMaterial:tt,setFlipSided:nt,setCullFace:je,setLineWidth:Bt,setPolygonOffset:Ve,setScissorTest:Ue,activeTexture:St,bindTexture:Ot,unbindTexture:P,compressedTexImage2D:w,compressedTexImage3D:ne,texImage2D:Ze,texImage3D:Te,updateUBOMapping:Ie,uniformBlockBinding:Le,texStorage2D:we,texStorage3D:Ye,texSubImage2D:pe,texSubImage3D:Se,compressedTexSubImage2D:he,compressedTexSubImage3D:Ke,scissor:Re,viewport:Qe,reset:lt}}function Vw(r,e,i,a,l,c,f){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new wt,v=new WeakMap;let _;const x=new WeakMap;let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(P,w){return y?new OffscreenCanvas(P,w):ol("canvas")}function T(P,w,ne){let pe=1;const Se=Ot(P);if((Se.width>ne||Se.height>ne)&&(pe=ne/Math.max(Se.width,Se.height)),pe<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const he=Math.floor(pe*Se.width),Ke=Math.floor(pe*Se.height);_===void 0&&(_=E(he,Ke));const we=w?E(he,Ke):_;return we.width=he,we.height=Ke,we.getContext("2d").drawImage(P,0,0,he,Ke),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Se.width+"x"+Se.height+") to ("+he+"x"+Ke+")."),we}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Se.width+"x"+Se.height+")."),P;return P}function M(P){return P.generateMipmaps}function g(P){r.generateMipmap(P)}function z(P){return P.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?r.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function U(P,w,ne,pe,Se=!1){if(P!==null){if(r[P]!==void 0)return r[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let he=w;if(w===r.RED&&(ne===r.FLOAT&&(he=r.R32F),ne===r.HALF_FLOAT&&(he=r.R16F),ne===r.UNSIGNED_BYTE&&(he=r.R8)),w===r.RED_INTEGER&&(ne===r.UNSIGNED_BYTE&&(he=r.R8UI),ne===r.UNSIGNED_SHORT&&(he=r.R16UI),ne===r.UNSIGNED_INT&&(he=r.R32UI),ne===r.BYTE&&(he=r.R8I),ne===r.SHORT&&(he=r.R16I),ne===r.INT&&(he=r.R32I)),w===r.RG&&(ne===r.FLOAT&&(he=r.RG32F),ne===r.HALF_FLOAT&&(he=r.RG16F),ne===r.UNSIGNED_BYTE&&(he=r.RG8)),w===r.RG_INTEGER&&(ne===r.UNSIGNED_BYTE&&(he=r.RG8UI),ne===r.UNSIGNED_SHORT&&(he=r.RG16UI),ne===r.UNSIGNED_INT&&(he=r.RG32UI),ne===r.BYTE&&(he=r.RG8I),ne===r.SHORT&&(he=r.RG16I),ne===r.INT&&(he=r.RG32I)),w===r.RGB_INTEGER&&(ne===r.UNSIGNED_BYTE&&(he=r.RGB8UI),ne===r.UNSIGNED_SHORT&&(he=r.RGB16UI),ne===r.UNSIGNED_INT&&(he=r.RGB32UI),ne===r.BYTE&&(he=r.RGB8I),ne===r.SHORT&&(he=r.RGB16I),ne===r.INT&&(he=r.RGB32I)),w===r.RGBA_INTEGER&&(ne===r.UNSIGNED_BYTE&&(he=r.RGBA8UI),ne===r.UNSIGNED_SHORT&&(he=r.RGBA16UI),ne===r.UNSIGNED_INT&&(he=r.RGBA32UI),ne===r.BYTE&&(he=r.RGBA8I),ne===r.SHORT&&(he=r.RGBA16I),ne===r.INT&&(he=r.RGBA32I)),w===r.RGB&&(ne===r.UNSIGNED_INT_5_9_9_9_REV&&(he=r.RGB9_E5),ne===r.UNSIGNED_INT_10F_11F_11F_REV&&(he=r.R11F_G11F_B10F)),w===r.RGBA){const Ke=Se?tu:Lt.getTransfer(pe);ne===r.FLOAT&&(he=r.RGBA32F),ne===r.HALF_FLOAT&&(he=r.RGBA16F),ne===r.UNSIGNED_BYTE&&(he=Ke===qt?r.SRGB8_ALPHA8:r.RGBA8),ne===r.UNSIGNED_SHORT_4_4_4_4&&(he=r.RGBA4),ne===r.UNSIGNED_SHORT_5_5_5_1&&(he=r.RGB5_A1)}return(he===r.R16F||he===r.R32F||he===r.RG16F||he===r.RG32F||he===r.RGBA16F||he===r.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function N(P,w){let ne;return P?w===null||w===Os||w===al?ne=r.DEPTH24_STENCIL8:w===Ci?ne=r.DEPTH32F_STENCIL8:w===il&&(ne=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Os||w===al?ne=r.DEPTH_COMPONENT24:w===Ci?ne=r.DEPTH_COMPONENT32F:w===il&&(ne=r.DEPTH_COMPONENT16),ne}function F(P,w){return M(P)===!0||P.isFramebufferTexture&&P.minFilter!==si&&P.minFilter!==Vi?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function I(P){const w=P.target;w.removeEventListener("dispose",I),q(w),w.isVideoTexture&&v.delete(w)}function H(P){const w=P.target;w.removeEventListener("dispose",H),A(w)}function q(P){const w=a.get(P);if(w.__webglInit===void 0)return;const ne=P.source,pe=x.get(ne);if(pe){const Se=pe[w.__cacheKey];Se.usedTimes--,Se.usedTimes===0&&b(P),Object.keys(pe).length===0&&x.delete(ne)}a.remove(P)}function b(P){const w=a.get(P);r.deleteTexture(w.__webglTexture);const ne=P.source,pe=x.get(ne);delete pe[w.__cacheKey],f.memory.textures--}function A(P){const w=a.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),a.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(w.__webglFramebuffer[pe]))for(let Se=0;Se<w.__webglFramebuffer[pe].length;Se++)r.deleteFramebuffer(w.__webglFramebuffer[pe][Se]);else r.deleteFramebuffer(w.__webglFramebuffer[pe]);w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer[pe])}else{if(Array.isArray(w.__webglFramebuffer))for(let pe=0;pe<w.__webglFramebuffer.length;pe++)r.deleteFramebuffer(w.__webglFramebuffer[pe]);else r.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&r.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let pe=0;pe<w.__webglColorRenderbuffer.length;pe++)w.__webglColorRenderbuffer[pe]&&r.deleteRenderbuffer(w.__webglColorRenderbuffer[pe]);w.__webglDepthRenderbuffer&&r.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const ne=P.textures;for(let pe=0,Se=ne.length;pe<Se;pe++){const he=a.get(ne[pe]);he.__webglTexture&&(r.deleteTexture(he.__webglTexture),f.memory.textures--),a.remove(ne[pe])}a.remove(P)}let O=0;function X(){O=0}function $(){const P=O;return P>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+l.maxTextures),O+=1,P}function ee(P){const w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function oe(P,w){const ne=a.get(P);if(P.isVideoTexture&&Ue(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&ne.__version!==P.version){const pe=P.image;if(pe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{se(ne,P,w);return}}else P.isExternalTexture&&(ne.__webglTexture=P.sourceTexture?P.sourceTexture:null);i.bindTexture(r.TEXTURE_2D,ne.__webglTexture,r.TEXTURE0+w)}function L(P,w){const ne=a.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&ne.__version!==P.version){se(ne,P,w);return}i.bindTexture(r.TEXTURE_2D_ARRAY,ne.__webglTexture,r.TEXTURE0+w)}function k(P,w){const ne=a.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&ne.__version!==P.version){se(ne,P,w);return}i.bindTexture(r.TEXTURE_3D,ne.__webglTexture,r.TEXTURE0+w)}function Y(P,w){const ne=a.get(P);if(P.version>0&&ne.__version!==P.version){fe(ne,P,w);return}i.bindTexture(r.TEXTURE_CUBE_MAP,ne.__webglTexture,r.TEXTURE0+w)}const ve={[Ed]:r.REPEAT,[Us]:r.CLAMP_TO_EDGE,[Td]:r.MIRRORED_REPEAT},Me={[si]:r.NEAREST,[R1]:r.NEAREST_MIPMAP_NEAREST,[Sc]:r.NEAREST_MIPMAP_LINEAR,[Vi]:r.LINEAR,[Ch]:r.LINEAR_MIPMAP_NEAREST,[Ls]:r.LINEAR_MIPMAP_LINEAR},B={[L1]:r.NEVER,[F1]:r.ALWAYS,[O1]:r.LESS,[ix]:r.LEQUAL,[P1]:r.EQUAL,[I1]:r.GEQUAL,[z1]:r.GREATER,[B1]:r.NOTEQUAL};function te(P,w){if(w.type===Ci&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Vi||w.magFilter===Ch||w.magFilter===Sc||w.magFilter===Ls||w.minFilter===Vi||w.minFilter===Ch||w.minFilter===Sc||w.minFilter===Ls)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(P,r.TEXTURE_WRAP_S,ve[w.wrapS]),r.texParameteri(P,r.TEXTURE_WRAP_T,ve[w.wrapT]),(P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY)&&r.texParameteri(P,r.TEXTURE_WRAP_R,ve[w.wrapR]),r.texParameteri(P,r.TEXTURE_MAG_FILTER,Me[w.magFilter]),r.texParameteri(P,r.TEXTURE_MIN_FILTER,Me[w.minFilter]),w.compareFunction&&(r.texParameteri(P,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(P,r.TEXTURE_COMPARE_FUNC,B[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===si||w.minFilter!==Sc&&w.minFilter!==Ls||w.type===Ci&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||a.get(w).__currentAnisotropy){const ne=e.get("EXT_texture_filter_anisotropic");r.texParameterf(P,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,l.getMaxAnisotropy())),a.get(w).__currentAnisotropy=w.anisotropy}}}function xe(P,w){let ne=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",I));const pe=w.source;let Se=x.get(pe);Se===void 0&&(Se={},x.set(pe,Se));const he=ee(w);if(he!==P.__cacheKey){Se[he]===void 0&&(Se[he]={texture:r.createTexture(),usedTimes:0},f.memory.textures++,ne=!0),Se[he].usedTimes++;const Ke=Se[P.__cacheKey];Ke!==void 0&&(Se[P.__cacheKey].usedTimes--,Ke.usedTimes===0&&b(w)),P.__cacheKey=he,P.__webglTexture=Se[he].texture}return ne}function Ee(P,w,ne){return Math.floor(Math.floor(P/ne)/w)}function Ne(P,w,ne,pe){const he=P.updateRanges;if(he.length===0)i.texSubImage2D(r.TEXTURE_2D,0,0,0,w.width,w.height,ne,pe,w.data);else{he.sort((Te,Re)=>Te.start-Re.start);let Ke=0;for(let Te=1;Te<he.length;Te++){const Re=he[Ke],Qe=he[Te],Ie=Re.start+Re.count,Le=Ee(Qe.start,w.width,4),lt=Ee(Re.start,w.width,4);Qe.start<=Ie+1&&Le===lt&&Ee(Qe.start+Qe.count-1,w.width,4)===Le?Re.count=Math.max(Re.count,Qe.start+Qe.count-Re.start):(++Ke,he[Ke]=Qe)}he.length=Ke+1;const we=r.getParameter(r.UNPACK_ROW_LENGTH),Ye=r.getParameter(r.UNPACK_SKIP_PIXELS),Ze=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,w.width);for(let Te=0,Re=he.length;Te<Re;Te++){const Qe=he[Te],Ie=Math.floor(Qe.start/4),Le=Math.ceil(Qe.count/4),lt=Ie%w.width,W=Math.floor(Ie/w.width),Ae=Le,Ce=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,lt),r.pixelStorei(r.UNPACK_SKIP_ROWS,W),i.texSubImage2D(r.TEXTURE_2D,0,lt,W,Ae,Ce,ne,pe,w.data)}P.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,we),r.pixelStorei(r.UNPACK_SKIP_PIXELS,Ye),r.pixelStorei(r.UNPACK_SKIP_ROWS,Ze)}}function se(P,w,ne){let pe=r.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(pe=r.TEXTURE_2D_ARRAY),w.isData3DTexture&&(pe=r.TEXTURE_3D);const Se=xe(P,w),he=w.source;i.bindTexture(pe,P.__webglTexture,r.TEXTURE0+ne);const Ke=a.get(he);if(he.version!==Ke.__version||Se===!0){i.activeTexture(r.TEXTURE0+ne);const we=Lt.getPrimaries(Lt.workingColorSpace),Ye=w.colorSpace===Ka?null:Lt.getPrimaries(w.colorSpace),Ze=w.colorSpace===Ka||we===Ye?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze);let Te=T(w.image,!1,l.maxTextureSize);Te=St(w,Te);const Re=c.convert(w.format,w.colorSpace),Qe=c.convert(w.type);let Ie=U(w.internalFormat,Re,Qe,w.colorSpace,w.isVideoTexture);te(pe,w);let Le;const lt=w.mipmaps,W=w.isVideoTexture!==!0,Ae=Ke.__version===void 0||Se===!0,Ce=he.dataReady,He=F(w,Te);if(w.isDepthTexture)Ie=N(w.format===rl,w.type),Ae&&(W?i.texStorage2D(r.TEXTURE_2D,1,Ie,Te.width,Te.height):i.texImage2D(r.TEXTURE_2D,0,Ie,Te.width,Te.height,0,Re,Qe,null));else if(w.isDataTexture)if(lt.length>0){W&&Ae&&i.texStorage2D(r.TEXTURE_2D,He,Ie,lt[0].width,lt[0].height);for(let be=0,_e=lt.length;be<_e;be++)Le=lt[be],W?Ce&&i.texSubImage2D(r.TEXTURE_2D,be,0,0,Le.width,Le.height,Re,Qe,Le.data):i.texImage2D(r.TEXTURE_2D,be,Ie,Le.width,Le.height,0,Re,Qe,Le.data);w.generateMipmaps=!1}else W?(Ae&&i.texStorage2D(r.TEXTURE_2D,He,Ie,Te.width,Te.height),Ce&&Ne(w,Te,Re,Qe)):i.texImage2D(r.TEXTURE_2D,0,Ie,Te.width,Te.height,0,Re,Qe,Te.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){W&&Ae&&i.texStorage3D(r.TEXTURE_2D_ARRAY,He,Ie,lt[0].width,lt[0].height,Te.depth);for(let be=0,_e=lt.length;be<_e;be++)if(Le=lt[be],w.format!==vi)if(Re!==null)if(W){if(Ce)if(w.layerUpdates.size>0){const Ge=xv(Le.width,Le.height,w.format,w.type);for(const rt of w.layerUpdates){const Ht=Le.data.subarray(rt*Ge/Le.data.BYTES_PER_ELEMENT,(rt+1)*Ge/Le.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,be,0,0,rt,Le.width,Le.height,1,Re,Ht)}w.clearLayerUpdates()}else i.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,be,0,0,0,Le.width,Le.height,Te.depth,Re,Le.data)}else i.compressedTexImage3D(r.TEXTURE_2D_ARRAY,be,Ie,Le.width,Le.height,Te.depth,0,Le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else W?Ce&&i.texSubImage3D(r.TEXTURE_2D_ARRAY,be,0,0,0,Le.width,Le.height,Te.depth,Re,Qe,Le.data):i.texImage3D(r.TEXTURE_2D_ARRAY,be,Ie,Le.width,Le.height,Te.depth,0,Re,Qe,Le.data)}else{W&&Ae&&i.texStorage2D(r.TEXTURE_2D,He,Ie,lt[0].width,lt[0].height);for(let be=0,_e=lt.length;be<_e;be++)Le=lt[be],w.format!==vi?Re!==null?W?Ce&&i.compressedTexSubImage2D(r.TEXTURE_2D,be,0,0,Le.width,Le.height,Re,Le.data):i.compressedTexImage2D(r.TEXTURE_2D,be,Ie,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):W?Ce&&i.texSubImage2D(r.TEXTURE_2D,be,0,0,Le.width,Le.height,Re,Qe,Le.data):i.texImage2D(r.TEXTURE_2D,be,Ie,Le.width,Le.height,0,Re,Qe,Le.data)}else if(w.isDataArrayTexture)if(W){if(Ae&&i.texStorage3D(r.TEXTURE_2D_ARRAY,He,Ie,Te.width,Te.height,Te.depth),Ce)if(w.layerUpdates.size>0){const be=xv(Te.width,Te.height,w.format,w.type);for(const _e of w.layerUpdates){const Ge=Te.data.subarray(_e*be/Te.data.BYTES_PER_ELEMENT,(_e+1)*be/Te.data.BYTES_PER_ELEMENT);i.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,_e,Te.width,Te.height,1,Re,Qe,Ge)}w.clearLayerUpdates()}else i.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Te.width,Te.height,Te.depth,Re,Qe,Te.data)}else i.texImage3D(r.TEXTURE_2D_ARRAY,0,Ie,Te.width,Te.height,Te.depth,0,Re,Qe,Te.data);else if(w.isData3DTexture)W?(Ae&&i.texStorage3D(r.TEXTURE_3D,He,Ie,Te.width,Te.height,Te.depth),Ce&&i.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Te.width,Te.height,Te.depth,Re,Qe,Te.data)):i.texImage3D(r.TEXTURE_3D,0,Ie,Te.width,Te.height,Te.depth,0,Re,Qe,Te.data);else if(w.isFramebufferTexture){if(Ae)if(W)i.texStorage2D(r.TEXTURE_2D,He,Ie,Te.width,Te.height);else{let be=Te.width,_e=Te.height;for(let Ge=0;Ge<He;Ge++)i.texImage2D(r.TEXTURE_2D,Ge,Ie,be,_e,0,Re,Qe,null),be>>=1,_e>>=1}}else if(lt.length>0){if(W&&Ae){const be=Ot(lt[0]);i.texStorage2D(r.TEXTURE_2D,He,Ie,be.width,be.height)}for(let be=0,_e=lt.length;be<_e;be++)Le=lt[be],W?Ce&&i.texSubImage2D(r.TEXTURE_2D,be,0,0,Re,Qe,Le):i.texImage2D(r.TEXTURE_2D,be,Ie,Re,Qe,Le);w.generateMipmaps=!1}else if(W){if(Ae){const be=Ot(Te);i.texStorage2D(r.TEXTURE_2D,He,Ie,be.width,be.height)}Ce&&i.texSubImage2D(r.TEXTURE_2D,0,0,0,Re,Qe,Te)}else i.texImage2D(r.TEXTURE_2D,0,Ie,Re,Qe,Te);M(w)&&g(pe),Ke.__version=he.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function fe(P,w,ne){if(w.image.length!==6)return;const pe=xe(P,w),Se=w.source;i.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture,r.TEXTURE0+ne);const he=a.get(Se);if(Se.version!==he.__version||pe===!0){i.activeTexture(r.TEXTURE0+ne);const Ke=Lt.getPrimaries(Lt.workingColorSpace),we=w.colorSpace===Ka?null:Lt.getPrimaries(w.colorSpace),Ye=w.colorSpace===Ka||Ke===we?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye);const Ze=w.isCompressedTexture||w.image[0].isCompressedTexture,Te=w.image[0]&&w.image[0].isDataTexture,Re=[];for(let _e=0;_e<6;_e++)!Ze&&!Te?Re[_e]=T(w.image[_e],!0,l.maxCubemapSize):Re[_e]=Te?w.image[_e].image:w.image[_e],Re[_e]=St(w,Re[_e]);const Qe=Re[0],Ie=c.convert(w.format,w.colorSpace),Le=c.convert(w.type),lt=U(w.internalFormat,Ie,Le,w.colorSpace),W=w.isVideoTexture!==!0,Ae=he.__version===void 0||pe===!0,Ce=Se.dataReady;let He=F(w,Qe);te(r.TEXTURE_CUBE_MAP,w);let be;if(Ze){W&&Ae&&i.texStorage2D(r.TEXTURE_CUBE_MAP,He,lt,Qe.width,Qe.height);for(let _e=0;_e<6;_e++){be=Re[_e].mipmaps;for(let Ge=0;Ge<be.length;Ge++){const rt=be[Ge];w.format!==vi?Ie!==null?W?Ce&&i.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ge,0,0,rt.width,rt.height,Ie,rt.data):i.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ge,lt,rt.width,rt.height,0,rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?Ce&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ge,0,0,rt.width,rt.height,Ie,Le,rt.data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ge,lt,rt.width,rt.height,0,Ie,Le,rt.data)}}}else{if(be=w.mipmaps,W&&Ae){be.length>0&&He++;const _e=Ot(Re[0]);i.texStorage2D(r.TEXTURE_CUBE_MAP,He,lt,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(Te){W?Ce&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Re[_e].width,Re[_e].height,Ie,Le,Re[_e].data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,lt,Re[_e].width,Re[_e].height,0,Ie,Le,Re[_e].data);for(let Ge=0;Ge<be.length;Ge++){const Ht=be[Ge].image[_e].image;W?Ce&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ge+1,0,0,Ht.width,Ht.height,Ie,Le,Ht.data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ge+1,lt,Ht.width,Ht.height,0,Ie,Le,Ht.data)}}else{W?Ce&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Ie,Le,Re[_e]):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,lt,Ie,Le,Re[_e]);for(let Ge=0;Ge<be.length;Ge++){const rt=be[Ge];W?Ce&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ge+1,0,0,Ie,Le,rt.image[_e]):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ge+1,lt,Ie,Le,rt.image[_e])}}}M(w)&&g(r.TEXTURE_CUBE_MAP),he.__version=Se.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function De(P,w,ne,pe,Se,he){const Ke=c.convert(ne.format,ne.colorSpace),we=c.convert(ne.type),Ye=U(ne.internalFormat,Ke,we,ne.colorSpace),Ze=a.get(w),Te=a.get(ne);if(Te.__renderTarget=w,!Ze.__hasExternalTextures){const Re=Math.max(1,w.width>>he),Qe=Math.max(1,w.height>>he);Se===r.TEXTURE_3D||Se===r.TEXTURE_2D_ARRAY?i.texImage3D(Se,he,Ye,Re,Qe,w.depth,0,Ke,we,null):i.texImage2D(Se,he,Ye,Re,Qe,0,Ke,we,null)}i.bindFramebuffer(r.FRAMEBUFFER,P),Ve(w)?h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,pe,Se,Te.__webglTexture,0,Bt(w)):(Se===r.TEXTURE_2D||Se>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Se<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,pe,Se,Te.__webglTexture,he),i.bindFramebuffer(r.FRAMEBUFFER,null)}function Be(P,w,ne){if(r.bindRenderbuffer(r.RENDERBUFFER,P),w.depthBuffer){const pe=w.depthTexture,Se=pe&&pe.isDepthTexture?pe.type:null,he=N(w.stencilBuffer,Se),Ke=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,we=Bt(w);Ve(w)?h.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,we,he,w.width,w.height):ne?r.renderbufferStorageMultisample(r.RENDERBUFFER,we,he,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,he,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Ke,r.RENDERBUFFER,P)}else{const pe=w.textures;for(let Se=0;Se<pe.length;Se++){const he=pe[Se],Ke=c.convert(he.format,he.colorSpace),we=c.convert(he.type),Ye=U(he.internalFormat,Ke,we,he.colorSpace),Ze=Bt(w);ne&&Ve(w)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ze,Ye,w.width,w.height):Ve(w)?h.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ze,Ye,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,Ye,w.width,w.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Fe(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(r.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const pe=a.get(w.depthTexture);pe.__renderTarget=w,(!pe.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),oe(w.depthTexture,0);const Se=pe.__webglTexture,he=Bt(w);if(w.depthTexture.format===sl)Ve(w)?h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Se,0,he):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Se,0);else if(w.depthTexture.format===rl)Ve(w)?h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Se,0,he):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Se,0);else throw new Error("Unknown depthTexture format")}function it(P){const w=a.get(P),ne=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){const pe=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),pe){const Se=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,pe.removeEventListener("dispose",Se)};pe.addEventListener("dispose",Se),w.__depthDisposeCallback=Se}w.__boundDepthTexture=pe}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(ne)throw new Error("target.depthTexture not supported in Cube render targets");const pe=P.texture.mipmaps;pe&&pe.length>0?Fe(w.__webglFramebuffer[0],P):Fe(w.__webglFramebuffer,P)}else if(ne){w.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(i.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[pe]),w.__webglDepthbuffer[pe]===void 0)w.__webglDepthbuffer[pe]=r.createRenderbuffer(),Be(w.__webglDepthbuffer[pe],P,!1);else{const Se=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,he=w.__webglDepthbuffer[pe];r.bindRenderbuffer(r.RENDERBUFFER,he),r.framebufferRenderbuffer(r.FRAMEBUFFER,Se,r.RENDERBUFFER,he)}}else{const pe=P.texture.mipmaps;if(pe&&pe.length>0?i.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[0]):i.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=r.createRenderbuffer(),Be(w.__webglDepthbuffer,P,!1);else{const Se=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,he=w.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,he),r.framebufferRenderbuffer(r.FRAMEBUFFER,Se,r.RENDERBUFFER,he)}}i.bindFramebuffer(r.FRAMEBUFFER,null)}function Dt(P,w,ne){const pe=a.get(P);w!==void 0&&De(pe.__webglFramebuffer,P,P.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),ne!==void 0&&it(P)}function G(P){const w=P.texture,ne=a.get(P),pe=a.get(w);P.addEventListener("dispose",H);const Se=P.textures,he=P.isWebGLCubeRenderTarget===!0,Ke=Se.length>1;if(Ke||(pe.__webglTexture===void 0&&(pe.__webglTexture=r.createTexture()),pe.__version=w.version,f.memory.textures++),he){ne.__webglFramebuffer=[];for(let we=0;we<6;we++)if(w.mipmaps&&w.mipmaps.length>0){ne.__webglFramebuffer[we]=[];for(let Ye=0;Ye<w.mipmaps.length;Ye++)ne.__webglFramebuffer[we][Ye]=r.createFramebuffer()}else ne.__webglFramebuffer[we]=r.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){ne.__webglFramebuffer=[];for(let we=0;we<w.mipmaps.length;we++)ne.__webglFramebuffer[we]=r.createFramebuffer()}else ne.__webglFramebuffer=r.createFramebuffer();if(Ke)for(let we=0,Ye=Se.length;we<Ye;we++){const Ze=a.get(Se[we]);Ze.__webglTexture===void 0&&(Ze.__webglTexture=r.createTexture(),f.memory.textures++)}if(P.samples>0&&Ve(P)===!1){ne.__webglMultisampledFramebuffer=r.createFramebuffer(),ne.__webglColorRenderbuffer=[],i.bindFramebuffer(r.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let we=0;we<Se.length;we++){const Ye=Se[we];ne.__webglColorRenderbuffer[we]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,ne.__webglColorRenderbuffer[we]);const Ze=c.convert(Ye.format,Ye.colorSpace),Te=c.convert(Ye.type),Re=U(Ye.internalFormat,Ze,Te,Ye.colorSpace,P.isXRRenderTarget===!0),Qe=Bt(P);r.renderbufferStorageMultisample(r.RENDERBUFFER,Qe,Re,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+we,r.RENDERBUFFER,ne.__webglColorRenderbuffer[we])}r.bindRenderbuffer(r.RENDERBUFFER,null),P.depthBuffer&&(ne.__webglDepthRenderbuffer=r.createRenderbuffer(),Be(ne.__webglDepthRenderbuffer,P,!0)),i.bindFramebuffer(r.FRAMEBUFFER,null)}}if(he){i.bindTexture(r.TEXTURE_CUBE_MAP,pe.__webglTexture),te(r.TEXTURE_CUBE_MAP,w);for(let we=0;we<6;we++)if(w.mipmaps&&w.mipmaps.length>0)for(let Ye=0;Ye<w.mipmaps.length;Ye++)De(ne.__webglFramebuffer[we][Ye],P,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ye);else De(ne.__webglFramebuffer[we],P,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+we,0);M(w)&&g(r.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Ke){for(let we=0,Ye=Se.length;we<Ye;we++){const Ze=Se[we],Te=a.get(Ze);let Re=r.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Re=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),i.bindTexture(Re,Te.__webglTexture),te(Re,Ze),De(ne.__webglFramebuffer,P,Ze,r.COLOR_ATTACHMENT0+we,Re,0),M(Ze)&&g(Re)}i.unbindTexture()}else{let we=r.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(we=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),i.bindTexture(we,pe.__webglTexture),te(we,w),w.mipmaps&&w.mipmaps.length>0)for(let Ye=0;Ye<w.mipmaps.length;Ye++)De(ne.__webglFramebuffer[Ye],P,w,r.COLOR_ATTACHMENT0,we,Ye);else De(ne.__webglFramebuffer,P,w,r.COLOR_ATTACHMENT0,we,0);M(w)&&g(we),i.unbindTexture()}P.depthBuffer&&it(P)}function yt(P){const w=P.textures;for(let ne=0,pe=w.length;ne<pe;ne++){const Se=w[ne];if(M(Se)){const he=z(P),Ke=a.get(Se).__webglTexture;i.bindTexture(he,Ke),g(he),i.unbindTexture()}}}const tt=[],nt=[];function je(P){if(P.samples>0){if(Ve(P)===!1){const w=P.textures,ne=P.width,pe=P.height;let Se=r.COLOR_BUFFER_BIT;const he=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ke=a.get(P),we=w.length>1;if(we)for(let Ze=0;Ze<w.length;Ze++)i.bindFramebuffer(r.FRAMEBUFFER,Ke.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ze,r.RENDERBUFFER,null),i.bindFramebuffer(r.FRAMEBUFFER,Ke.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ze,r.TEXTURE_2D,null,0);i.bindFramebuffer(r.READ_FRAMEBUFFER,Ke.__webglMultisampledFramebuffer);const Ye=P.texture.mipmaps;Ye&&Ye.length>0?i.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ke.__webglFramebuffer[0]):i.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ke.__webglFramebuffer);for(let Ze=0;Ze<w.length;Ze++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Se|=r.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Se|=r.STENCIL_BUFFER_BIT)),we){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Ke.__webglColorRenderbuffer[Ze]);const Te=a.get(w[Ze]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Te,0)}r.blitFramebuffer(0,0,ne,pe,0,0,ne,pe,Se,r.NEAREST),m===!0&&(tt.length=0,nt.length=0,tt.push(r.COLOR_ATTACHMENT0+Ze),P.depthBuffer&&P.resolveDepthBuffer===!1&&(tt.push(he),nt.push(he),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,nt)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,tt))}if(i.bindFramebuffer(r.READ_FRAMEBUFFER,null),i.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),we)for(let Ze=0;Ze<w.length;Ze++){i.bindFramebuffer(r.FRAMEBUFFER,Ke.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ze,r.RENDERBUFFER,Ke.__webglColorRenderbuffer[Ze]);const Te=a.get(w[Ze]).__webglTexture;i.bindFramebuffer(r.FRAMEBUFFER,Ke.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ze,r.TEXTURE_2D,Te,0)}i.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ke.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&m){const w=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[w])}}}function Bt(P){return Math.min(l.maxSamples,P.samples)}function Ve(P){const w=a.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ue(P){const w=f.render.frame;v.get(P)!==w&&(v.set(P,w),P.update())}function St(P,w){const ne=P.colorSpace,pe=P.format,Se=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||ne!==Gr&&ne!==Ka&&(Lt.getTransfer(ne)===qt?(pe!==vi||Se!==ki)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ne)),w}function Ot(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(p.width=P.naturalWidth||P.width,p.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(p.width=P.displayWidth,p.height=P.displayHeight):(p.width=P.width,p.height=P.height),p}this.allocateTextureUnit=$,this.resetTextureUnits=X,this.setTexture2D=oe,this.setTexture2DArray=L,this.setTexture3D=k,this.setTextureCube=Y,this.rebindTextures=Dt,this.setupRenderTarget=G,this.updateRenderTargetMipmap=yt,this.updateMultisampleRenderTarget=je,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=De,this.useMultisampledRTT=Ve}function Gw(r,e){function i(a,l=Ka){let c;const f=Lt.getTransfer(l);if(a===ki)return r.UNSIGNED_BYTE;if(a===fp)return r.UNSIGNED_SHORT_4_4_4_4;if(a===hp)return r.UNSIGNED_SHORT_5_5_5_1;if(a===Jv)return r.UNSIGNED_INT_5_9_9_9_REV;if(a===$v)return r.UNSIGNED_INT_10F_11F_11F_REV;if(a===Kv)return r.BYTE;if(a===Qv)return r.SHORT;if(a===il)return r.UNSIGNED_SHORT;if(a===up)return r.INT;if(a===Os)return r.UNSIGNED_INT;if(a===Ci)return r.FLOAT;if(a===cl)return r.HALF_FLOAT;if(a===ex)return r.ALPHA;if(a===tx)return r.RGB;if(a===vi)return r.RGBA;if(a===sl)return r.DEPTH_COMPONENT;if(a===rl)return r.DEPTH_STENCIL;if(a===dp)return r.RED;if(a===pp)return r.RED_INTEGER;if(a===nx)return r.RG;if(a===mp)return r.RG_INTEGER;if(a===gp)return r.RGBA_INTEGER;if(a===Zc||a===Kc||a===Qc||a===Jc)if(f===qt)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(a===Zc)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(a===Kc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(a===Qc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(a===Jc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(a===Zc)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(a===Kc)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(a===Qc)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(a===Jc)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(a===Ad||a===wd||a===Rd||a===Cd)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(a===Ad)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(a===wd)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(a===Rd)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(a===Cd)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(a===Dd||a===Nd||a===Ud)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(a===Dd||a===Nd)return f===qt?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(a===Ud)return f===qt?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(a===Ld||a===Od||a===Pd||a===zd||a===Bd||a===Id||a===Fd||a===Hd||a===Vd||a===Gd||a===kd||a===jd||a===Xd||a===Wd)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(a===Ld)return f===qt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(a===Od)return f===qt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(a===Pd)return f===qt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(a===zd)return f===qt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(a===Bd)return f===qt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(a===Id)return f===qt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(a===Fd)return f===qt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(a===Hd)return f===qt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(a===Vd)return f===qt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(a===Gd)return f===qt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(a===kd)return f===qt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(a===jd)return f===qt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(a===Xd)return f===qt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(a===Wd)return f===qt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(a===qd||a===Yd||a===Zd)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(a===qd)return f===qt?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(a===Yd)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(a===Zd)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(a===Kd||a===Qd||a===Jd||a===$d)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(a===Kd)return c.COMPRESSED_RED_RGTC1_EXT;if(a===Qd)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(a===Jd)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(a===$d)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return a===al?r.UNSIGNED_INT_24_8:r[a]!==void 0?r[a]:null}return{convert:i}}const kw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jw=`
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

}`;class Xw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const a=new xx(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=a}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,a=new es({vertexShader:kw,fragmentShader:jw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new mn(new uu(20,20),a)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ww extends Xr{constructor(e,i){super();const a=this;let l=null,c=1,f=null,h="local-floor",m=1,p=null,v=null,_=null,x=null,y=null,E=null;const T=typeof XRWebGLBinding<"u",M=new Xw,g={},z=i.getContextAttributes();let U=null,N=null;const F=[],I=[],H=new wt;let q=null;const b=new ai;b.viewport=new zt;const A=new ai;A.viewport=new zt;const O=[b,A],X=new aE;let $=null,ee=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let fe=F[se];return fe===void 0&&(fe=new Qh,F[se]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(se){let fe=F[se];return fe===void 0&&(fe=new Qh,F[se]=fe),fe.getGripSpace()},this.getHand=function(se){let fe=F[se];return fe===void 0&&(fe=new Qh,F[se]=fe),fe.getHandSpace()};function oe(se){const fe=I.indexOf(se.inputSource);if(fe===-1)return;const De=F[fe];De!==void 0&&(De.update(se.inputSource,se.frame,p||f),De.dispatchEvent({type:se.type,data:se.inputSource}))}function L(){l.removeEventListener("select",oe),l.removeEventListener("selectstart",oe),l.removeEventListener("selectend",oe),l.removeEventListener("squeeze",oe),l.removeEventListener("squeezestart",oe),l.removeEventListener("squeezeend",oe),l.removeEventListener("end",L),l.removeEventListener("inputsourceschange",k);for(let se=0;se<F.length;se++){const fe=I[se];fe!==null&&(I[se]=null,F[se].disconnect(fe))}$=null,ee=null,M.reset();for(const se in g)delete g[se];e.setRenderTarget(U),y=null,x=null,_=null,l=null,N=null,Ne.stop(),a.isPresenting=!1,e.setPixelRatio(q),e.setSize(H.width,H.height,!1),a.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(se){c=se,a.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){h=se,a.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||f},this.setReferenceSpace=function(se){p=se},this.getBaseLayer=function(){return x!==null?x:y},this.getBinding=function(){return _===null&&T&&(_=new XRWebGLBinding(l,i)),_},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function(se){if(l=se,l!==null){if(U=e.getRenderTarget(),l.addEventListener("select",oe),l.addEventListener("selectstart",oe),l.addEventListener("selectend",oe),l.addEventListener("squeeze",oe),l.addEventListener("squeezestart",oe),l.addEventListener("squeezeend",oe),l.addEventListener("end",L),l.addEventListener("inputsourceschange",k),z.xrCompatible!==!0&&await i.makeXRCompatible(),q=e.getPixelRatio(),e.getSize(H),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let De=null,Be=null,Fe=null;z.depth&&(Fe=z.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,De=z.stencil?rl:sl,Be=z.stencil?al:Os);const it={colorFormat:i.RGBA8,depthFormat:Fe,scaleFactor:c};_=this.getBinding(),x=_.createProjectionLayer(it),l.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),N=new Ps(x.textureWidth,x.textureHeight,{format:vi,type:ki,depthTexture:new vx(x.textureWidth,x.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,De),stencilBuffer:z.stencil,colorSpace:e.outputColorSpace,samples:z.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}else{const De={antialias:z.antialias,alpha:!0,depth:z.depth,stencil:z.stencil,framebufferScaleFactor:c};y=new XRWebGLLayer(l,i,De),l.updateRenderState({baseLayer:y}),e.setPixelRatio(1),e.setSize(y.framebufferWidth,y.framebufferHeight,!1),N=new Ps(y.framebufferWidth,y.framebufferHeight,{format:vi,type:ki,colorSpace:e.outputColorSpace,stencilBuffer:z.stencil,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}N.isXRRenderTarget=!0,this.setFoveation(m),p=null,f=await l.requestReferenceSpace(h),Ne.setContext(l),Ne.start(),a.isPresenting=!0,a.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function k(se){for(let fe=0;fe<se.removed.length;fe++){const De=se.removed[fe],Be=I.indexOf(De);Be>=0&&(I[Be]=null,F[Be].disconnect(De))}for(let fe=0;fe<se.added.length;fe++){const De=se.added[fe];let Be=I.indexOf(De);if(Be===-1){for(let it=0;it<F.length;it++)if(it>=I.length){I.push(De),Be=it;break}else if(I[it]===null){I[it]=De,Be=it;break}if(Be===-1)break}const Fe=F[Be];Fe&&Fe.connect(De)}}const Y=new Z,ve=new Z;function Me(se,fe,De){Y.setFromMatrixPosition(fe.matrixWorld),ve.setFromMatrixPosition(De.matrixWorld);const Be=Y.distanceTo(ve),Fe=fe.projectionMatrix.elements,it=De.projectionMatrix.elements,Dt=Fe[14]/(Fe[10]-1),G=Fe[14]/(Fe[10]+1),yt=(Fe[9]+1)/Fe[5],tt=(Fe[9]-1)/Fe[5],nt=(Fe[8]-1)/Fe[0],je=(it[8]+1)/it[0],Bt=Dt*nt,Ve=Dt*je,Ue=Be/(-nt+je),St=Ue*-nt;if(fe.matrixWorld.decompose(se.position,se.quaternion,se.scale),se.translateX(St),se.translateZ(Ue),se.matrixWorld.compose(se.position,se.quaternion,se.scale),se.matrixWorldInverse.copy(se.matrixWorld).invert(),Fe[10]===-1)se.projectionMatrix.copy(fe.projectionMatrix),se.projectionMatrixInverse.copy(fe.projectionMatrixInverse);else{const Ot=Dt+Ue,P=G+Ue,w=Bt-St,ne=Ve+(Be-St),pe=yt*G/P*Ot,Se=tt*G/P*Ot;se.projectionMatrix.makePerspective(w,ne,pe,Se,Ot,P),se.projectionMatrixInverse.copy(se.projectionMatrix).invert()}}function B(se,fe){fe===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(fe.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(l===null)return;let fe=se.near,De=se.far;M.texture!==null&&(M.depthNear>0&&(fe=M.depthNear),M.depthFar>0&&(De=M.depthFar)),X.near=A.near=b.near=fe,X.far=A.far=b.far=De,($!==X.near||ee!==X.far)&&(l.updateRenderState({depthNear:X.near,depthFar:X.far}),$=X.near,ee=X.far),X.layers.mask=se.layers.mask|6,b.layers.mask=X.layers.mask&3,A.layers.mask=X.layers.mask&5;const Be=se.parent,Fe=X.cameras;B(X,Be);for(let it=0;it<Fe.length;it++)B(Fe[it],Be);Fe.length===2?Me(X,b,A):X.projectionMatrix.copy(b.projectionMatrix),te(se,X,Be)};function te(se,fe,De){De===null?se.matrix.copy(fe.matrixWorld):(se.matrix.copy(De.matrixWorld),se.matrix.invert(),se.matrix.multiply(fe.matrixWorld)),se.matrix.decompose(se.position,se.quaternion,se.scale),se.updateMatrixWorld(!0),se.projectionMatrix.copy(fe.projectionMatrix),se.projectionMatrixInverse.copy(fe.projectionMatrixInverse),se.isPerspectiveCamera&&(se.fov=kr*2*Math.atan(1/se.projectionMatrix.elements[5]),se.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(x===null&&y===null))return m},this.setFoveation=function(se){m=se,x!==null&&(x.fixedFoveation=se),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=se)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(X)},this.getCameraTexture=function(se){return g[se]};let xe=null;function Ee(se,fe){if(v=fe.getViewerPose(p||f),E=fe,v!==null){const De=v.views;y!==null&&(e.setRenderTargetFramebuffer(N,y.framebuffer),e.setRenderTarget(N));let Be=!1;De.length!==X.cameras.length&&(X.cameras.length=0,Be=!0);for(let G=0;G<De.length;G++){const yt=De[G];let tt=null;if(y!==null)tt=y.getViewport(yt);else{const je=_.getViewSubImage(x,yt);tt=je.viewport,G===0&&(e.setRenderTargetTextures(N,je.colorTexture,je.depthStencilTexture),e.setRenderTarget(N))}let nt=O[G];nt===void 0&&(nt=new ai,nt.layers.enable(G),nt.viewport=new zt,O[G]=nt),nt.matrix.fromArray(yt.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(yt.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(tt.x,tt.y,tt.width,tt.height),G===0&&(X.matrix.copy(nt.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),Be===!0&&X.cameras.push(nt)}const Fe=l.enabledFeatures;if(Fe&&Fe.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&T){_=a.getBinding();const G=_.getDepthInformation(De[0]);G&&G.isValid&&G.texture&&M.init(G,l.renderState)}if(Fe&&Fe.includes("camera-access")&&T){e.state.unbindTexture(),_=a.getBinding();for(let G=0;G<De.length;G++){const yt=De[G].camera;if(yt){let tt=g[yt];tt||(tt=new xx,g[yt]=tt);const nt=_.getCameraImage(yt);tt.sourceTexture=nt}}}}for(let De=0;De<F.length;De++){const Be=I[De],Fe=F[De];Be!==null&&Fe!==void 0&&Fe.update(Be,fe,p||f)}xe&&xe(se,fe),fe.detectedPlanes&&a.dispatchEvent({type:"planesdetected",data:fe}),E=null}const Ne=new Mx;Ne.setAnimationLoop(Ee),this.setAnimationLoop=function(se){xe=se},this.dispose=function(){}}}const ws=new Ni,qw=new Tt;function Yw(r,e){function i(M,g){M.matrixAutoUpdate===!0&&M.updateMatrix(),g.value.copy(M.matrix)}function a(M,g){g.color.getRGB(M.fogColor.value,ux(r)),g.isFog?(M.fogNear.value=g.near,M.fogFar.value=g.far):g.isFogExp2&&(M.fogDensity.value=g.density)}function l(M,g,z,U,N){g.isMeshBasicMaterial||g.isMeshLambertMaterial?c(M,g):g.isMeshToonMaterial?(c(M,g),_(M,g)):g.isMeshPhongMaterial?(c(M,g),v(M,g)):g.isMeshStandardMaterial?(c(M,g),x(M,g),g.isMeshPhysicalMaterial&&y(M,g,N)):g.isMeshMatcapMaterial?(c(M,g),E(M,g)):g.isMeshDepthMaterial?c(M,g):g.isMeshDistanceMaterial?(c(M,g),T(M,g)):g.isMeshNormalMaterial?c(M,g):g.isLineBasicMaterial?(f(M,g),g.isLineDashedMaterial&&h(M,g)):g.isPointsMaterial?m(M,g,z,U):g.isSpriteMaterial?p(M,g):g.isShadowMaterial?(M.color.value.copy(g.color),M.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function c(M,g){M.opacity.value=g.opacity,g.color&&M.diffuse.value.copy(g.color),g.emissive&&M.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(M.map.value=g.map,i(g.map,M.mapTransform)),g.alphaMap&&(M.alphaMap.value=g.alphaMap,i(g.alphaMap,M.alphaMapTransform)),g.bumpMap&&(M.bumpMap.value=g.bumpMap,i(g.bumpMap,M.bumpMapTransform),M.bumpScale.value=g.bumpScale,g.side===Hn&&(M.bumpScale.value*=-1)),g.normalMap&&(M.normalMap.value=g.normalMap,i(g.normalMap,M.normalMapTransform),M.normalScale.value.copy(g.normalScale),g.side===Hn&&M.normalScale.value.negate()),g.displacementMap&&(M.displacementMap.value=g.displacementMap,i(g.displacementMap,M.displacementMapTransform),M.displacementScale.value=g.displacementScale,M.displacementBias.value=g.displacementBias),g.emissiveMap&&(M.emissiveMap.value=g.emissiveMap,i(g.emissiveMap,M.emissiveMapTransform)),g.specularMap&&(M.specularMap.value=g.specularMap,i(g.specularMap,M.specularMapTransform)),g.alphaTest>0&&(M.alphaTest.value=g.alphaTest);const z=e.get(g),U=z.envMap,N=z.envMapRotation;U&&(M.envMap.value=U,ws.copy(N),ws.x*=-1,ws.y*=-1,ws.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(ws.y*=-1,ws.z*=-1),M.envMapRotation.value.setFromMatrix4(qw.makeRotationFromEuler(ws)),M.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=g.reflectivity,M.ior.value=g.ior,M.refractionRatio.value=g.refractionRatio),g.lightMap&&(M.lightMap.value=g.lightMap,M.lightMapIntensity.value=g.lightMapIntensity,i(g.lightMap,M.lightMapTransform)),g.aoMap&&(M.aoMap.value=g.aoMap,M.aoMapIntensity.value=g.aoMapIntensity,i(g.aoMap,M.aoMapTransform))}function f(M,g){M.diffuse.value.copy(g.color),M.opacity.value=g.opacity,g.map&&(M.map.value=g.map,i(g.map,M.mapTransform))}function h(M,g){M.dashSize.value=g.dashSize,M.totalSize.value=g.dashSize+g.gapSize,M.scale.value=g.scale}function m(M,g,z,U){M.diffuse.value.copy(g.color),M.opacity.value=g.opacity,M.size.value=g.size*z,M.scale.value=U*.5,g.map&&(M.map.value=g.map,i(g.map,M.uvTransform)),g.alphaMap&&(M.alphaMap.value=g.alphaMap,i(g.alphaMap,M.alphaMapTransform)),g.alphaTest>0&&(M.alphaTest.value=g.alphaTest)}function p(M,g){M.diffuse.value.copy(g.color),M.opacity.value=g.opacity,M.rotation.value=g.rotation,g.map&&(M.map.value=g.map,i(g.map,M.mapTransform)),g.alphaMap&&(M.alphaMap.value=g.alphaMap,i(g.alphaMap,M.alphaMapTransform)),g.alphaTest>0&&(M.alphaTest.value=g.alphaTest)}function v(M,g){M.specular.value.copy(g.specular),M.shininess.value=Math.max(g.shininess,1e-4)}function _(M,g){g.gradientMap&&(M.gradientMap.value=g.gradientMap)}function x(M,g){M.metalness.value=g.metalness,g.metalnessMap&&(M.metalnessMap.value=g.metalnessMap,i(g.metalnessMap,M.metalnessMapTransform)),M.roughness.value=g.roughness,g.roughnessMap&&(M.roughnessMap.value=g.roughnessMap,i(g.roughnessMap,M.roughnessMapTransform)),g.envMap&&(M.envMapIntensity.value=g.envMapIntensity)}function y(M,g,z){M.ior.value=g.ior,g.sheen>0&&(M.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),M.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(M.sheenColorMap.value=g.sheenColorMap,i(g.sheenColorMap,M.sheenColorMapTransform)),g.sheenRoughnessMap&&(M.sheenRoughnessMap.value=g.sheenRoughnessMap,i(g.sheenRoughnessMap,M.sheenRoughnessMapTransform))),g.clearcoat>0&&(M.clearcoat.value=g.clearcoat,M.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(M.clearcoatMap.value=g.clearcoatMap,i(g.clearcoatMap,M.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,i(g.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(M.clearcoatNormalMap.value=g.clearcoatNormalMap,i(g.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Hn&&M.clearcoatNormalScale.value.negate())),g.dispersion>0&&(M.dispersion.value=g.dispersion),g.iridescence>0&&(M.iridescence.value=g.iridescence,M.iridescenceIOR.value=g.iridescenceIOR,M.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(M.iridescenceMap.value=g.iridescenceMap,i(g.iridescenceMap,M.iridescenceMapTransform)),g.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=g.iridescenceThicknessMap,i(g.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),g.transmission>0&&(M.transmission.value=g.transmission,M.transmissionSamplerMap.value=z.texture,M.transmissionSamplerSize.value.set(z.width,z.height),g.transmissionMap&&(M.transmissionMap.value=g.transmissionMap,i(g.transmissionMap,M.transmissionMapTransform)),M.thickness.value=g.thickness,g.thicknessMap&&(M.thicknessMap.value=g.thicknessMap,i(g.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=g.attenuationDistance,M.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(M.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(M.anisotropyMap.value=g.anisotropyMap,i(g.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=g.specularIntensity,M.specularColor.value.copy(g.specularColor),g.specularColorMap&&(M.specularColorMap.value=g.specularColorMap,i(g.specularColorMap,M.specularColorMapTransform)),g.specularIntensityMap&&(M.specularIntensityMap.value=g.specularIntensityMap,i(g.specularIntensityMap,M.specularIntensityMapTransform))}function E(M,g){g.matcap&&(M.matcap.value=g.matcap)}function T(M,g){const z=e.get(g).light;M.referencePosition.value.setFromMatrixPosition(z.matrixWorld),M.nearDistance.value=z.shadow.camera.near,M.farDistance.value=z.shadow.camera.far}return{refreshFogUniforms:a,refreshMaterialUniforms:l}}function Zw(r,e,i,a){let l={},c={},f=[];const h=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function m(z,U){const N=U.program;a.uniformBlockBinding(z,N)}function p(z,U){let N=l[z.id];N===void 0&&(E(z),N=v(z),l[z.id]=N,z.addEventListener("dispose",M));const F=U.program;a.updateUBOMapping(z,F);const I=e.render.frame;c[z.id]!==I&&(x(z),c[z.id]=I)}function v(z){const U=_();z.__bindingPointIndex=U;const N=r.createBuffer(),F=z.__size,I=z.usage;return r.bindBuffer(r.UNIFORM_BUFFER,N),r.bufferData(r.UNIFORM_BUFFER,F,I),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,U,N),N}function _(){for(let z=0;z<h;z++)if(f.indexOf(z)===-1)return f.push(z),z;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(z){const U=l[z.id],N=z.uniforms,F=z.__cache;r.bindBuffer(r.UNIFORM_BUFFER,U);for(let I=0,H=N.length;I<H;I++){const q=Array.isArray(N[I])?N[I]:[N[I]];for(let b=0,A=q.length;b<A;b++){const O=q[b];if(y(O,I,b,F)===!0){const X=O.__offset,$=Array.isArray(O.value)?O.value:[O.value];let ee=0;for(let oe=0;oe<$.length;oe++){const L=$[oe],k=T(L);typeof L=="number"||typeof L=="boolean"?(O.__data[0]=L,r.bufferSubData(r.UNIFORM_BUFFER,X+ee,O.__data)):L.isMatrix3?(O.__data[0]=L.elements[0],O.__data[1]=L.elements[1],O.__data[2]=L.elements[2],O.__data[3]=0,O.__data[4]=L.elements[3],O.__data[5]=L.elements[4],O.__data[6]=L.elements[5],O.__data[7]=0,O.__data[8]=L.elements[6],O.__data[9]=L.elements[7],O.__data[10]=L.elements[8],O.__data[11]=0):(L.toArray(O.__data,ee),ee+=k.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,X,O.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function y(z,U,N,F){const I=z.value,H=U+"_"+N;if(F[H]===void 0)return typeof I=="number"||typeof I=="boolean"?F[H]=I:F[H]=I.clone(),!0;{const q=F[H];if(typeof I=="number"||typeof I=="boolean"){if(q!==I)return F[H]=I,!0}else if(q.equals(I)===!1)return q.copy(I),!0}return!1}function E(z){const U=z.uniforms;let N=0;const F=16;for(let H=0,q=U.length;H<q;H++){const b=Array.isArray(U[H])?U[H]:[U[H]];for(let A=0,O=b.length;A<O;A++){const X=b[A],$=Array.isArray(X.value)?X.value:[X.value];for(let ee=0,oe=$.length;ee<oe;ee++){const L=$[ee],k=T(L),Y=N%F,ve=Y%k.boundary,Me=Y+ve;N+=ve,Me!==0&&F-Me<k.storage&&(N+=F-Me),X.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=N,N+=k.storage}}}const I=N%F;return I>0&&(N+=F-I),z.__size=N,z.__cache={},this}function T(z){const U={boundary:0,storage:0};return typeof z=="number"||typeof z=="boolean"?(U.boundary=4,U.storage=4):z.isVector2?(U.boundary=8,U.storage=8):z.isVector3||z.isColor?(U.boundary=16,U.storage=12):z.isVector4?(U.boundary=16,U.storage=16):z.isMatrix3?(U.boundary=48,U.storage=48):z.isMatrix4?(U.boundary=64,U.storage=64):z.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",z),U}function M(z){const U=z.target;U.removeEventListener("dispose",M);const N=f.indexOf(U.__bindingPointIndex);f.splice(N,1),r.deleteBuffer(l[U.id]),delete l[U.id],delete c[U.id]}function g(){for(const z in l)r.deleteBuffer(l[z]);f=[],l={},c={}}return{bind:m,update:p,dispose:g}}class Kw{constructor(e={}){const{canvas:i=nb(),context:a=null,depth:l=!0,stencil:c=!1,alpha:f=!1,antialias:h=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:p=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:x=!1}=e;this.isWebGLRenderer=!0;let y;if(a!==null){if(typeof WebGLRenderingContext<"u"&&a instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=a.getContextAttributes().alpha}else y=f;const E=new Uint32Array(4),T=new Int32Array(4);let M=null,g=null;const z=[],U=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ja,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const N=this;let F=!1;this._outputColorSpace=_i;let I=0,H=0,q=null,b=-1,A=null;const O=new zt,X=new zt;let $=null;const ee=new mt(0);let oe=0,L=i.width,k=i.height,Y=1,ve=null,Me=null;const B=new zt(0,0,L,k),te=new zt(0,0,L,k);let xe=!1;const Ee=new Sp;let Ne=!1,se=!1;const fe=new Tt,De=new Z,Be=new zt,Fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let it=!1;function Dt(){return q===null?Y:1}let G=a;function yt(D,K){return i.getContext(D,K)}try{const D={alpha:!0,depth:l,stencil:c,antialias:h,premultipliedAlpha:m,preserveDrawingBuffer:p,powerPreference:v,failIfMajorPerformanceCaveat:_};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${lp}`),i.addEventListener("webglcontextlost",Ce,!1),i.addEventListener("webglcontextrestored",He,!1),i.addEventListener("webglcontextcreationerror",be,!1),G===null){const K="webgl2";if(G=yt(K,D),G===null)throw yt(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let tt,nt,je,Bt,Ve,Ue,St,Ot,P,w,ne,pe,Se,he,Ke,we,Ye,Ze,Te,Re,Qe,Ie,Le,lt;function W(){tt=new r2(G),tt.init(),Ie=new Gw(G,tt),nt=new $A(G,tt,e,Ie),je=new Hw(G,tt),nt.reversedDepthBuffer&&x&&je.buffers.depth.setReversed(!0),Bt=new c2(G),Ve=new ww,Ue=new Vw(G,tt,je,Ve,nt,Ie,Bt),St=new t2(N),Ot=new s2(N),P=new mE(G),Le=new QA(G,P),w=new o2(G,P,Bt,Le),ne=new f2(G,w,P,Bt),Te=new u2(G,nt,Ue),we=new e2(Ve),pe=new Aw(N,St,Ot,tt,nt,Le,we),Se=new Yw(N,Ve),he=new Cw,Ke=new Pw(tt),Ze=new KA(N,St,Ot,je,ne,y,m),Ye=new Iw(N,ne,nt),lt=new Zw(G,Bt,nt,je),Re=new JA(G,tt,Bt),Qe=new l2(G,tt,Bt),Bt.programs=pe.programs,N.capabilities=nt,N.extensions=tt,N.properties=Ve,N.renderLists=he,N.shadowMap=Ye,N.state=je,N.info=Bt}W();const Ae=new Ww(N,G);this.xr=Ae,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const D=tt.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=tt.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(D){D!==void 0&&(Y=D,this.setSize(L,k,!1))},this.getSize=function(D){return D.set(L,k)},this.setSize=function(D,K,le=!0){if(Ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=D,k=K,i.width=Math.floor(D*Y),i.height=Math.floor(K*Y),le===!0&&(i.style.width=D+"px",i.style.height=K+"px"),this.setViewport(0,0,D,K)},this.getDrawingBufferSize=function(D){return D.set(L*Y,k*Y).floor()},this.setDrawingBufferSize=function(D,K,le){L=D,k=K,Y=le,i.width=Math.floor(D*le),i.height=Math.floor(K*le),this.setViewport(0,0,D,K)},this.getCurrentViewport=function(D){return D.copy(O)},this.getViewport=function(D){return D.copy(B)},this.setViewport=function(D,K,le,ce){D.isVector4?B.set(D.x,D.y,D.z,D.w):B.set(D,K,le,ce),je.viewport(O.copy(B).multiplyScalar(Y).round())},this.getScissor=function(D){return D.copy(te)},this.setScissor=function(D,K,le,ce){D.isVector4?te.set(D.x,D.y,D.z,D.w):te.set(D,K,le,ce),je.scissor(X.copy(te).multiplyScalar(Y).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(D){je.setScissorTest(xe=D)},this.setOpaqueSort=function(D){ve=D},this.setTransparentSort=function(D){Me=D},this.getClearColor=function(D){return D.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor(...arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha(...arguments)},this.clear=function(D=!0,K=!0,le=!0){let ce=0;if(D){let J=!1;if(q!==null){const ye=q.texture.format;J=ye===gp||ye===mp||ye===pp}if(J){const ye=q.texture.type,Oe=ye===ki||ye===Os||ye===il||ye===al||ye===fp||ye===hp,Xe=Ze.getClearColor(),ze=Ze.getClearAlpha(),Je=Xe.r,st=Xe.g,$e=Xe.b;Oe?(E[0]=Je,E[1]=st,E[2]=$e,E[3]=ze,G.clearBufferuiv(G.COLOR,0,E)):(T[0]=Je,T[1]=st,T[2]=$e,T[3]=ze,G.clearBufferiv(G.COLOR,0,T))}else ce|=G.COLOR_BUFFER_BIT}K&&(ce|=G.DEPTH_BUFFER_BIT),le&&(ce|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(ce)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",Ce,!1),i.removeEventListener("webglcontextrestored",He,!1),i.removeEventListener("webglcontextcreationerror",be,!1),Ze.dispose(),he.dispose(),Ke.dispose(),Ve.dispose(),St.dispose(),Ot.dispose(),ne.dispose(),Le.dispose(),lt.dispose(),pe.dispose(),Ae.dispose(),Ae.removeEventListener("sessionstart",ri),Ae.removeEventListener("sessionend",Kr),Li.stop()};function Ce(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function He(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;const D=Bt.autoReset,K=Ye.enabled,le=Ye.autoUpdate,ce=Ye.needsUpdate,J=Ye.type;W(),Bt.autoReset=D,Ye.enabled=K,Ye.autoUpdate=le,Ye.needsUpdate=ce,Ye.type=J}function be(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function _e(D){const K=D.target;K.removeEventListener("dispose",_e),Ge(K)}function Ge(D){rt(D),Ve.remove(D)}function rt(D){const K=Ve.get(D).programs;K!==void 0&&(K.forEach(function(le){pe.releaseProgram(le)}),D.isShaderMaterial&&pe.releaseShaderCache(D))}this.renderBufferDirect=function(D,K,le,ce,J,ye){K===null&&(K=Fe);const Oe=J.isMesh&&J.matrixWorld.determinant()<0,Xe=ya(D,K,le,ce,J);je.setMaterial(ce,Oe);let ze=le.index,Je=1;if(ce.wireframe===!0){if(ze=w.getWireframeAttribute(le),ze===void 0)return;Je=2}const st=le.drawRange,$e=le.attributes.position;let dt=st.start*Je,It=(st.start+st.count)*Je;ye!==null&&(dt=Math.max(dt,ye.start*Je),It=Math.min(It,(ye.start+ye.count)*Je)),ze!==null?(dt=Math.max(dt,0),It=Math.min(It,ze.count)):$e!=null&&(dt=Math.max(dt,0),It=Math.min(It,$e.count));const Zt=It-dt;if(Zt<0||Zt===1/0)return;Le.setup(J,ce,Xe,le,ze);let Ft,gt=Re;if(ze!==null&&(Ft=P.get(ze),gt=Qe,gt.setIndex(Ft)),J.isMesh)ce.wireframe===!0?(je.setLineWidth(ce.wireframeLinewidth*Dt()),gt.setMode(G.LINES)):gt.setMode(G.TRIANGLES);else if(J.isLine){let We=ce.linewidth;We===void 0&&(We=1),je.setLineWidth(We*Dt()),J.isLineSegments?gt.setMode(G.LINES):J.isLineLoop?gt.setMode(G.LINE_LOOP):gt.setMode(G.LINE_STRIP)}else J.isPoints?gt.setMode(G.POINTS):J.isSprite&&gt.setMode(G.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)ll("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),gt.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(tt.get("WEBGL_multi_draw"))gt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const We=J._multiDrawStarts,Jt=J._multiDrawCounts,Ct=J._multiDrawCount,Tn=ze?P.get(ze).bytesPerElement:1,Xi=Ve.get(ce).currentProgram.getUniforms();for(let yn=0;yn<Ct;yn++)Xi.setValue(G,"_gl_DrawID",yn),gt.render(We[yn]/Tn,Jt[yn])}else if(J.isInstancedMesh)gt.renderInstances(dt,Zt,J.count);else if(le.isInstancedBufferGeometry){const We=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,Jt=Math.min(le.instanceCount,We);gt.renderInstances(dt,Zt,Jt)}else gt.render(dt,Zt)};function Ht(D,K,le){D.transparent===!0&&D.side===ga&&D.forceSinglePass===!1?(D.side=Hn,D.needsUpdate=!0,Yn(D,K,le),D.side=$a,D.needsUpdate=!0,Yn(D,K,le),D.side=ga):Yn(D,K,le)}this.compile=function(D,K,le=null){le===null&&(le=D),g=Ke.get(le),g.init(K),U.push(g),le.traverseVisible(function(J){J.isLight&&J.layers.test(K.layers)&&(g.pushLight(J),J.castShadow&&g.pushShadow(J))}),D!==le&&D.traverseVisible(function(J){J.isLight&&J.layers.test(K.layers)&&(g.pushLight(J),J.castShadow&&g.pushShadow(J))}),g.setupLights();const ce=new Set;return D.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const ye=J.material;if(ye)if(Array.isArray(ye))for(let Oe=0;Oe<ye.length;Oe++){const Xe=ye[Oe];Ht(Xe,le,J),ce.add(Xe)}else Ht(ye,le,J),ce.add(ye)}),g=U.pop(),ce},this.compileAsync=function(D,K,le=null){const ce=this.compile(D,K,le);return new Promise(J=>{function ye(){if(ce.forEach(function(Oe){Ve.get(Oe).currentProgram.isReady()&&ce.delete(Oe)}),ce.size===0){J(D);return}setTimeout(ye,10)}tt.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Rt=null;function Pn(D){Rt&&Rt(D)}function ri(){Li.stop()}function Kr(){Li.start()}const Li=new Mx;Li.setAnimationLoop(Pn),typeof self<"u"&&Li.setContext(self),this.setAnimationLoop=function(D){Rt=D,Ae.setAnimationLoop(D),D===null?Li.stop():Li.start()},Ae.addEventListener("sessionstart",ri),Ae.addEventListener("sessionend",Kr),this.render=function(D,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),Ae.enabled===!0&&Ae.isPresenting===!0&&(Ae.cameraAutoUpdate===!0&&Ae.updateCamera(K),K=Ae.getCamera()),D.isScene===!0&&D.onBeforeRender(N,D,K,q),g=Ke.get(D,U.length),g.init(K),U.push(g),fe.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),Ee.setFromProjectionMatrix(fe,Gi,K.reversedDepth),se=this.localClippingEnabled,Ne=we.init(this.clippingPlanes,se),M=he.get(D,z.length),M.init(),z.push(M),Ae.enabled===!0&&Ae.isPresenting===!0){const ye=N.xr.getDepthSensingMesh();ye!==null&&zs(ye,K,-1/0,N.sortObjects)}zs(D,K,0,N.sortObjects),M.finish(),N.sortObjects===!0&&M.sort(ve,Me),it=Ae.enabled===!1||Ae.isPresenting===!1||Ae.hasDepthSensing()===!1,it&&Ze.addToRenderList(M,D),this.info.render.frame++,Ne===!0&&we.beginShadows();const le=g.state.shadowsArray;Ye.render(le,D,K),Ne===!0&&we.endShadows(),this.info.autoReset===!0&&this.info.reset();const ce=M.opaque,J=M.transmissive;if(g.setupLights(),K.isArrayCamera){const ye=K.cameras;if(J.length>0)for(let Oe=0,Xe=ye.length;Oe<Xe;Oe++){const ze=ye[Oe];Is(ce,J,D,ze)}it&&Ze.render(D);for(let Oe=0,Xe=ye.length;Oe<Xe;Oe++){const ze=ye[Oe];Bs(M,D,ze,ze.viewport)}}else J.length>0&&Is(ce,J,D,K),it&&Ze.render(D),Bs(M,D,K);q!==null&&H===0&&(Ue.updateMultisampleRenderTarget(q),Ue.updateRenderTargetMipmap(q)),D.isScene===!0&&D.onAfterRender(N,D,K),Le.resetDefaultState(),b=-1,A=null,U.pop(),U.length>0?(g=U[U.length-1],Ne===!0&&we.setGlobalState(N.clippingPlanes,g.state.camera)):g=null,z.pop(),z.length>0?M=z[z.length-1]:M=null};function zs(D,K,le,ce){if(D.visible===!1)return;if(D.layers.test(K.layers)){if(D.isGroup)le=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(K);else if(D.isLight)g.pushLight(D),D.castShadow&&g.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||Ee.intersectsSprite(D)){ce&&Be.setFromMatrixPosition(D.matrixWorld).applyMatrix4(fe);const Oe=ne.update(D),Xe=D.material;Xe.visible&&M.push(D,Oe,Xe,le,Be.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||Ee.intersectsObject(D))){const Oe=ne.update(D),Xe=D.material;if(ce&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Be.copy(D.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),Be.copy(Oe.boundingSphere.center)),Be.applyMatrix4(D.matrixWorld).applyMatrix4(fe)),Array.isArray(Xe)){const ze=Oe.groups;for(let Je=0,st=ze.length;Je<st;Je++){const $e=ze[Je],dt=Xe[$e.materialIndex];dt&&dt.visible&&M.push(D,Oe,dt,le,Be.z,$e)}}else Xe.visible&&M.push(D,Oe,Xe,le,Be.z,null)}}const ye=D.children;for(let Oe=0,Xe=ye.length;Oe<Xe;Oe++)zs(ye[Oe],K,le,ce)}function Bs(D,K,le,ce){const J=D.opaque,ye=D.transmissive,Oe=D.transparent;g.setupLightsView(le),Ne===!0&&we.setGlobalState(N.clippingPlanes,le),ce&&je.viewport(O.copy(ce)),J.length>0&&is(J,K,le),ye.length>0&&is(ye,K,le),Oe.length>0&&is(Oe,K,le),je.buffers.depth.setTest(!0),je.buffers.depth.setMask(!0),je.buffers.color.setMask(!0),je.setPolygonOffset(!1)}function Is(D,K,le,ce){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[ce.id]===void 0&&(g.state.transmissionRenderTarget[ce.id]=new Ps(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float")?cl:ki,minFilter:Ls,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Lt.workingColorSpace}));const ye=g.state.transmissionRenderTarget[ce.id],Oe=ce.viewport||O;ye.setSize(Oe.z*N.transmissionResolutionScale,Oe.w*N.transmissionResolutionScale);const Xe=N.getRenderTarget(),ze=N.getActiveCubeFace(),Je=N.getActiveMipmapLevel();N.setRenderTarget(ye),N.getClearColor(ee),oe=N.getClearAlpha(),oe<1&&N.setClearColor(16777215,.5),N.clear(),it&&Ze.render(le);const st=N.toneMapping;N.toneMapping=Ja;const $e=ce.viewport;if(ce.viewport!==void 0&&(ce.viewport=void 0),g.setupLightsView(ce),Ne===!0&&we.setGlobalState(N.clippingPlanes,ce),is(D,le,ce),Ue.updateMultisampleRenderTarget(ye),Ue.updateRenderTargetMipmap(ye),tt.has("WEBGL_multisampled_render_to_texture")===!1){let dt=!1;for(let It=0,Zt=K.length;It<Zt;It++){const Ft=K[It],gt=Ft.object,We=Ft.geometry,Jt=Ft.material,Ct=Ft.group;if(Jt.side===ga&&gt.layers.test(ce.layers)){const Tn=Jt.side;Jt.side=Hn,Jt.needsUpdate=!0,Qr(gt,le,ce,We,Jt,Ct),Jt.side=Tn,Jt.needsUpdate=!0,dt=!0}}dt===!0&&(Ue.updateMultisampleRenderTarget(ye),Ue.updateRenderTargetMipmap(ye))}N.setRenderTarget(Xe,ze,Je),N.setClearColor(ee,oe),$e!==void 0&&(ce.viewport=$e),N.toneMapping=st}function is(D,K,le){const ce=K.isScene===!0?K.overrideMaterial:null;for(let J=0,ye=D.length;J<ye;J++){const Oe=D[J],Xe=Oe.object,ze=Oe.geometry,Je=Oe.group;let st=Oe.material;st.allowOverride===!0&&ce!==null&&(st=ce),Xe.layers.test(le.layers)&&Qr(Xe,K,le,ze,st,Je)}}function Qr(D,K,le,ce,J,ye){D.onBeforeRender(N,K,le,ce,J,ye),D.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),J.onBeforeRender(N,K,le,ce,D,ye),J.transparent===!0&&J.side===ga&&J.forceSinglePass===!1?(J.side=Hn,J.needsUpdate=!0,N.renderBufferDirect(le,K,ce,J,D,ye),J.side=$a,J.needsUpdate=!0,N.renderBufferDirect(le,K,ce,J,D,ye),J.side=ga):N.renderBufferDirect(le,K,ce,J,D,ye),D.onAfterRender(N,K,le,ce,J,ye)}function Yn(D,K,le){K.isScene!==!0&&(K=Fe);const ce=Ve.get(D),J=g.state.lights,ye=g.state.shadowsArray,Oe=J.state.version,Xe=pe.getParameters(D,J.state,ye,K,le),ze=pe.getProgramCacheKey(Xe);let Je=ce.programs;ce.environment=D.isMeshStandardMaterial?K.environment:null,ce.fog=K.fog,ce.envMap=(D.isMeshStandardMaterial?Ot:St).get(D.envMap||ce.environment),ce.envMapRotation=ce.environment!==null&&D.envMap===null?K.environmentRotation:D.envMapRotation,Je===void 0&&(D.addEventListener("dispose",_e),Je=new Map,ce.programs=Je);let st=Je.get(ze);if(st!==void 0){if(ce.currentProgram===st&&ce.lightsStateVersion===Oe)return En(D,Xe),st}else Xe.uniforms=pe.getUniforms(D),D.onBeforeCompile(Xe,N),st=pe.acquireProgram(Xe,ze),Je.set(ze,st),ce.uniforms=Xe.uniforms;const $e=ce.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&($e.clippingPlanes=we.uniform),En(D,Xe),ce.needsLights=mu(D),ce.lightsStateVersion=Oe,ce.needsLights&&($e.ambientLightColor.value=J.state.ambient,$e.lightProbe.value=J.state.probe,$e.directionalLights.value=J.state.directional,$e.directionalLightShadows.value=J.state.directionalShadow,$e.spotLights.value=J.state.spot,$e.spotLightShadows.value=J.state.spotShadow,$e.rectAreaLights.value=J.state.rectArea,$e.ltc_1.value=J.state.rectAreaLTC1,$e.ltc_2.value=J.state.rectAreaLTC2,$e.pointLights.value=J.state.point,$e.pointLightShadows.value=J.state.pointShadow,$e.hemisphereLights.value=J.state.hemi,$e.directionalShadowMap.value=J.state.directionalShadowMap,$e.directionalShadowMatrix.value=J.state.directionalShadowMatrix,$e.spotShadowMap.value=J.state.spotShadowMap,$e.spotLightMatrix.value=J.state.spotLightMatrix,$e.spotLightMap.value=J.state.spotLightMap,$e.pointShadowMap.value=J.state.pointShadowMap,$e.pointShadowMatrix.value=J.state.pointShadowMatrix),ce.currentProgram=st,ce.uniformsList=null,st}function cn(D){if(D.uniformsList===null){const K=D.currentProgram.getUniforms();D.uniformsList=$c.seqWithValue(K.seq,D.uniforms)}return D.uniformsList}function En(D,K){const le=Ve.get(D);le.outputColorSpace=K.outputColorSpace,le.batching=K.batching,le.batchingColor=K.batchingColor,le.instancing=K.instancing,le.instancingColor=K.instancingColor,le.instancingMorph=K.instancingMorph,le.skinning=K.skinning,le.morphTargets=K.morphTargets,le.morphNormals=K.morphNormals,le.morphColors=K.morphColors,le.morphTargetsCount=K.morphTargetsCount,le.numClippingPlanes=K.numClippingPlanes,le.numIntersection=K.numClipIntersection,le.vertexAlphas=K.vertexAlphas,le.vertexTangents=K.vertexTangents,le.toneMapping=K.toneMapping}function ya(D,K,le,ce,J){K.isScene!==!0&&(K=Fe),Ue.resetTextureUnits();const ye=K.fog,Oe=ce.isMeshStandardMaterial?K.environment:null,Xe=q===null?N.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Gr,ze=(ce.isMeshStandardMaterial?Ot:St).get(ce.envMap||Oe),Je=ce.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,st=!!le.attributes.tangent&&(!!ce.normalMap||ce.anisotropy>0),$e=!!le.morphAttributes.position,dt=!!le.morphAttributes.normal,It=!!le.morphAttributes.color;let Zt=Ja;ce.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Zt=N.toneMapping);const Ft=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,gt=Ft!==void 0?Ft.length:0,We=Ve.get(ce),Jt=g.state.lights;if(Ne===!0&&(se===!0||D!==A)){const gn=D===A&&ce.id===b;we.setState(ce,D,gn)}let Ct=!1;ce.version===We.__version?(We.needsLights&&We.lightsStateVersion!==Jt.state.version||We.outputColorSpace!==Xe||J.isBatchedMesh&&We.batching===!1||!J.isBatchedMesh&&We.batching===!0||J.isBatchedMesh&&We.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&We.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&We.instancing===!1||!J.isInstancedMesh&&We.instancing===!0||J.isSkinnedMesh&&We.skinning===!1||!J.isSkinnedMesh&&We.skinning===!0||J.isInstancedMesh&&We.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&We.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&We.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&We.instancingMorph===!1&&J.morphTexture!==null||We.envMap!==ze||ce.fog===!0&&We.fog!==ye||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==we.numPlanes||We.numIntersection!==we.numIntersection)||We.vertexAlphas!==Je||We.vertexTangents!==st||We.morphTargets!==$e||We.morphNormals!==dt||We.morphColors!==It||We.toneMapping!==Zt||We.morphTargetsCount!==gt)&&(Ct=!0):(Ct=!0,We.__version=ce.version);let Tn=We.currentProgram;Ct===!0&&(Tn=Yn(ce,K,J));let Xi=!1,yn=!1,ss=!1;const Mt=Tn.getUniforms(),Nn=We.uniforms;if(je.useProgram(Tn.program)&&(Xi=!0,yn=!0,ss=!0),ce.id!==b&&(b=ce.id,yn=!0),Xi||A!==D){je.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Mt.setValue(G,"projectionMatrix",D.projectionMatrix),Mt.setValue(G,"viewMatrix",D.matrixWorldInverse);const rn=Mt.map.cameraPosition;rn!==void 0&&rn.setValue(G,De.setFromMatrixPosition(D.matrixWorld)),nt.logarithmicDepthBuffer&&Mt.setValue(G,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ce.isMeshPhongMaterial||ce.isMeshToonMaterial||ce.isMeshLambertMaterial||ce.isMeshBasicMaterial||ce.isMeshStandardMaterial||ce.isShaderMaterial)&&Mt.setValue(G,"isOrthographic",D.isOrthographicCamera===!0),A!==D&&(A=D,yn=!0,ss=!0)}if(J.isSkinnedMesh){Mt.setOptional(G,J,"bindMatrix"),Mt.setOptional(G,J,"bindMatrixInverse");const gn=J.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),Mt.setValue(G,"boneTexture",gn.boneTexture,Ue))}J.isBatchedMesh&&(Mt.setOptional(G,J,"batchingTexture"),Mt.setValue(G,"batchingTexture",J._matricesTexture,Ue),Mt.setOptional(G,J,"batchingIdTexture"),Mt.setValue(G,"batchingIdTexture",J._indirectTexture,Ue),Mt.setOptional(G,J,"batchingColorTexture"),J._colorsTexture!==null&&Mt.setValue(G,"batchingColorTexture",J._colorsTexture,Ue));const zn=le.morphAttributes;if((zn.position!==void 0||zn.normal!==void 0||zn.color!==void 0)&&Te.update(J,le,Tn),(yn||We.receiveShadow!==J.receiveShadow)&&(We.receiveShadow=J.receiveShadow,Mt.setValue(G,"receiveShadow",J.receiveShadow)),ce.isMeshGouraudMaterial&&ce.envMap!==null&&(Nn.envMap.value=ze,Nn.flipEnvMap.value=ze.isCubeTexture&&ze.isRenderTargetTexture===!1?-1:1),ce.isMeshStandardMaterial&&ce.envMap===null&&K.environment!==null&&(Nn.envMapIntensity.value=K.environmentIntensity),yn&&(Mt.setValue(G,"toneMappingExposure",N.toneMappingExposure),We.needsLights&&Jr(Nn,ss),ye&&ce.fog===!0&&Se.refreshFogUniforms(Nn,ye),Se.refreshMaterialUniforms(Nn,ce,Y,k,g.state.transmissionRenderTarget[D.id]),$c.upload(G,cn(We),Nn,Ue)),ce.isShaderMaterial&&ce.uniformsNeedUpdate===!0&&($c.upload(G,cn(We),Nn,Ue),ce.uniformsNeedUpdate=!1),ce.isSpriteMaterial&&Mt.setValue(G,"center",J.center),Mt.setValue(G,"modelViewMatrix",J.modelViewMatrix),Mt.setValue(G,"normalMatrix",J.normalMatrix),Mt.setValue(G,"modelMatrix",J.matrixWorld),ce.isShaderMaterial||ce.isRawShaderMaterial){const gn=ce.uniformsGroups;for(let rn=0,Fs=gn.length;rn<Fs;rn++){const Oi=gn[rn];lt.update(Oi,Tn),lt.bind(Oi,Tn)}}return Tn}function Jr(D,K){D.ambientLightColor.needsUpdate=K,D.lightProbe.needsUpdate=K,D.directionalLights.needsUpdate=K,D.directionalLightShadows.needsUpdate=K,D.pointLights.needsUpdate=K,D.pointLightShadows.needsUpdate=K,D.spotLights.needsUpdate=K,D.spotLightShadows.needsUpdate=K,D.rectAreaLights.needsUpdate=K,D.hemisphereLights.needsUpdate=K}function mu(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(D,K,le){const ce=Ve.get(D);ce.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,ce.__autoAllocateDepthBuffer===!1&&(ce.__useRenderToTexture=!1),Ve.get(D.texture).__webglTexture=K,Ve.get(D.depthTexture).__webglTexture=ce.__autoAllocateDepthBuffer?void 0:le,ce.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,K){const le=Ve.get(D);le.__webglFramebuffer=K,le.__useDefaultFramebuffer=K===void 0};const gu=G.createFramebuffer();this.setRenderTarget=function(D,K=0,le=0){q=D,I=K,H=le;let ce=!0,J=null,ye=!1,Oe=!1;if(D){const ze=Ve.get(D);if(ze.__useDefaultFramebuffer!==void 0)je.bindFramebuffer(G.FRAMEBUFFER,null),ce=!1;else if(ze.__webglFramebuffer===void 0)Ue.setupRenderTarget(D);else if(ze.__hasExternalTextures)Ue.rebindTextures(D,Ve.get(D.texture).__webglTexture,Ve.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const $e=D.depthTexture;if(ze.__boundDepthTexture!==$e){if($e!==null&&Ve.has($e)&&(D.width!==$e.image.width||D.height!==$e.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ue.setupDepthRenderbuffer(D)}}const Je=D.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(Oe=!0);const st=Ve.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(st[K])?J=st[K][le]:J=st[K],ye=!0):D.samples>0&&Ue.useMultisampledRTT(D)===!1?J=Ve.get(D).__webglMultisampledFramebuffer:Array.isArray(st)?J=st[le]:J=st,O.copy(D.viewport),X.copy(D.scissor),$=D.scissorTest}else O.copy(B).multiplyScalar(Y).floor(),X.copy(te).multiplyScalar(Y).floor(),$=xe;if(le!==0&&(J=gu),je.bindFramebuffer(G.FRAMEBUFFER,J)&&ce&&je.drawBuffers(D,J),je.viewport(O),je.scissor(X),je.setScissorTest($),ye){const ze=Ve.get(D.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+K,ze.__webglTexture,le)}else if(Oe){const ze=K;for(let Je=0;Je<D.textures.length;Je++){const st=Ve.get(D.textures[Je]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Je,st.__webglTexture,le,ze)}}else if(D!==null&&le!==0){const ze=Ve.get(D.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ze.__webglTexture,le)}b=-1},this.readRenderTargetPixels=function(D,K,le,ce,J,ye,Oe,Xe=0){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=Ve.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Oe!==void 0&&(ze=ze[Oe]),ze){je.bindFramebuffer(G.FRAMEBUFFER,ze);try{const Je=D.textures[Xe],st=Je.format,$e=Je.type;if(!nt.textureFormatReadable(st)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!nt.textureTypeReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=D.width-ce&&le>=0&&le<=D.height-J&&(D.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Xe),G.readPixels(K,le,ce,J,Ie.convert(st),Ie.convert($e),ye))}finally{const Je=q!==null?Ve.get(q).__webglFramebuffer:null;je.bindFramebuffer(G.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(D,K,le,ce,J,ye,Oe,Xe=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=Ve.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Oe!==void 0&&(ze=ze[Oe]),ze)if(K>=0&&K<=D.width-ce&&le>=0&&le<=D.height-J){je.bindFramebuffer(G.FRAMEBUFFER,ze);const Je=D.textures[Xe],st=Je.format,$e=Je.type;if(!nt.textureFormatReadable(st))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!nt.textureTypeReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const dt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,dt),G.bufferData(G.PIXEL_PACK_BUFFER,ye.byteLength,G.STREAM_READ),D.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Xe),G.readPixels(K,le,ce,J,Ie.convert(st),Ie.convert($e),0);const It=q!==null?Ve.get(q).__webglFramebuffer:null;je.bindFramebuffer(G.FRAMEBUFFER,It);const Zt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await ib(G,Zt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,dt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,ye),G.deleteBuffer(dt),G.deleteSync(Zt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,K=null,le=0){const ce=Math.pow(2,-le),J=Math.floor(D.image.width*ce),ye=Math.floor(D.image.height*ce),Oe=K!==null?K.x:0,Xe=K!==null?K.y:0;Ue.setTexture2D(D,0),G.copyTexSubImage2D(G.TEXTURE_2D,le,0,0,Oe,Xe,J,ye),je.unbindTexture()};const fl=G.createFramebuffer(),as=G.createFramebuffer();this.copyTextureToTexture=function(D,K,le=null,ce=null,J=0,ye=null){ye===null&&(J!==0?(ll("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ye=J,J=0):ye=0);let Oe,Xe,ze,Je,st,$e,dt,It,Zt;const Ft=D.isCompressedTexture?D.mipmaps[ye]:D.image;if(le!==null)Oe=le.max.x-le.min.x,Xe=le.max.y-le.min.y,ze=le.isBox3?le.max.z-le.min.z:1,Je=le.min.x,st=le.min.y,$e=le.isBox3?le.min.z:0;else{const zn=Math.pow(2,-J);Oe=Math.floor(Ft.width*zn),Xe=Math.floor(Ft.height*zn),D.isDataArrayTexture?ze=Ft.depth:D.isData3DTexture?ze=Math.floor(Ft.depth*zn):ze=1,Je=0,st=0,$e=0}ce!==null?(dt=ce.x,It=ce.y,Zt=ce.z):(dt=0,It=0,Zt=0);const gt=Ie.convert(K.format),We=Ie.convert(K.type);let Jt;K.isData3DTexture?(Ue.setTexture3D(K,0),Jt=G.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(Ue.setTexture2DArray(K,0),Jt=G.TEXTURE_2D_ARRAY):(Ue.setTexture2D(K,0),Jt=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,K.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,K.unpackAlignment);const Ct=G.getParameter(G.UNPACK_ROW_LENGTH),Tn=G.getParameter(G.UNPACK_IMAGE_HEIGHT),Xi=G.getParameter(G.UNPACK_SKIP_PIXELS),yn=G.getParameter(G.UNPACK_SKIP_ROWS),ss=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,Ft.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ft.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Je),G.pixelStorei(G.UNPACK_SKIP_ROWS,st),G.pixelStorei(G.UNPACK_SKIP_IMAGES,$e);const Mt=D.isDataArrayTexture||D.isData3DTexture,Nn=K.isDataArrayTexture||K.isData3DTexture;if(D.isDepthTexture){const zn=Ve.get(D),gn=Ve.get(K),rn=Ve.get(zn.__renderTarget),Fs=Ve.get(gn.__renderTarget);je.bindFramebuffer(G.READ_FRAMEBUFFER,rn.__webglFramebuffer),je.bindFramebuffer(G.DRAW_FRAMEBUFFER,Fs.__webglFramebuffer);for(let Oi=0;Oi<ze;Oi++)Mt&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ve.get(D).__webglTexture,J,$e+Oi),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ve.get(K).__webglTexture,ye,Zt+Oi)),G.blitFramebuffer(Je,st,Oe,Xe,dt,It,Oe,Xe,G.DEPTH_BUFFER_BIT,G.NEAREST);je.bindFramebuffer(G.READ_FRAMEBUFFER,null),je.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(J!==0||D.isRenderTargetTexture||Ve.has(D)){const zn=Ve.get(D),gn=Ve.get(K);je.bindFramebuffer(G.READ_FRAMEBUFFER,fl),je.bindFramebuffer(G.DRAW_FRAMEBUFFER,as);for(let rn=0;rn<ze;rn++)Mt?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,zn.__webglTexture,J,$e+rn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,zn.__webglTexture,J),Nn?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,gn.__webglTexture,ye,Zt+rn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,gn.__webglTexture,ye),J!==0?G.blitFramebuffer(Je,st,Oe,Xe,dt,It,Oe,Xe,G.COLOR_BUFFER_BIT,G.NEAREST):Nn?G.copyTexSubImage3D(Jt,ye,dt,It,Zt+rn,Je,st,Oe,Xe):G.copyTexSubImage2D(Jt,ye,dt,It,Je,st,Oe,Xe);je.bindFramebuffer(G.READ_FRAMEBUFFER,null),je.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Nn?D.isDataTexture||D.isData3DTexture?G.texSubImage3D(Jt,ye,dt,It,Zt,Oe,Xe,ze,gt,We,Ft.data):K.isCompressedArrayTexture?G.compressedTexSubImage3D(Jt,ye,dt,It,Zt,Oe,Xe,ze,gt,Ft.data):G.texSubImage3D(Jt,ye,dt,It,Zt,Oe,Xe,ze,gt,We,Ft):D.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,ye,dt,It,Oe,Xe,gt,We,Ft.data):D.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,ye,dt,It,Ft.width,Ft.height,gt,Ft.data):G.texSubImage2D(G.TEXTURE_2D,ye,dt,It,Oe,Xe,gt,We,Ft);G.pixelStorei(G.UNPACK_ROW_LENGTH,Ct),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Tn),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Xi),G.pixelStorei(G.UNPACK_SKIP_ROWS,yn),G.pixelStorei(G.UNPACK_SKIP_IMAGES,ss),ye===0&&K.generateMipmaps&&G.generateMipmap(Jt),je.unbindTexture()},this.initRenderTarget=function(D){Ve.get(D).__webglFramebuffer===void 0&&Ue.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?Ue.setTextureCube(D,0):D.isData3DTexture?Ue.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?Ue.setTexture2DArray(D,0):Ue.setTexture2D(D,0),je.unbindTexture()},this.resetState=function(){I=0,H=0,q=null,je.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Lt._getDrawingBufferColorSpace(e),i.unpackColorSpace=Lt._getUnpackColorSpace()}}class Qw extends dx{constructor(){super();const e=new ns;e.deleteAttribute("uv");const i=new su({side:Hn}),a=new su,l=new nE(16777215,900,28,2);l.position.set(.418,16.199,.3),this.add(l);const c=new mn(e,i);c.position.set(-.757,13.219,.717),c.scale.set(31.713,28.305,28.591),this.add(c);const f=new Ub(e,a,6),h=new nn;h.position.set(-10.906,2.009,1.846),h.rotation.set(0,-.195,0),h.scale.set(2.328,7.905,4.651),h.updateMatrix(),f.setMatrixAt(0,h.matrix),h.position.set(-5.607,-.754,-.758),h.rotation.set(0,.994,0),h.scale.set(1.97,1.534,3.955),h.updateMatrix(),f.setMatrixAt(1,h.matrix),h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),h.updateMatrix(),f.setMatrixAt(2,h.matrix),h.position.set(-2.017,.018,6.124),h.rotation.set(0,.333,0),h.scale.set(2.002,4.566,2.064),h.updateMatrix(),f.setMatrixAt(3,h.matrix),h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),h.updateMatrix(),f.setMatrixAt(4,h.matrix),h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),h.updateMatrix(),f.setMatrixAt(5,h.matrix),this.add(f);const m=new mn(e,Or(50));m.position.set(-16.116,14.37,8.208),m.scale.set(.1,2.428,2.739),this.add(m);const p=new mn(e,Or(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);const v=new mn(e,Or(17));v.position.set(14.904,12.198,-1.832),v.scale.set(.15,4.265,6.331),this.add(v);const _=new mn(e,Or(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);const x=new mn(e,Or(20));x.position.set(3.235,11.486,-12.541),x.scale.set(2.5,2,.1),this.add(x);const y=new mn(e,Or(100));y.position.set(0,20,0),y.scale.set(1,.1,1),this.add(y)}dispose(){const e=new Set;this.traverse(i=>{i.isMesh&&(e.add(i.geometry),e.add(i.material))});for(const i of e)i.dispose()}}function Or(r){return new Ib({color:0,emissive:16777215,emissiveIntensity:r})}const Qo=new Z;function gi(r,e,i,a,l,c){const f=2*Math.PI*l/4,h=Math.max(c-2*l,0),m=Math.PI/4;Qo.copy(e),Qo[a]=0,Qo.normalize();const p=.5*f/(f+h),v=1-Qo.angleTo(r)/m;return Math.sign(Qo[i])===1?v*p:h/(f+h)+p+p*(1-v)}class Dp extends ns{constructor(e=1,i=1,a=1,l=2,c=.1){const f=l*2+1;if(c=Math.min(e/2,i/2,a/2,c),super(1,1,1,f,f,f),this.type="RoundedBoxGeometry",this.parameters={width:e,height:i,depth:a,segments:l,radius:c},f===1)return;const h=this.toNonIndexed();this.index=null,this.attributes.position=h.attributes.position,this.attributes.normal=h.attributes.normal,this.attributes.uv=h.attributes.uv;const m=new Z,p=new Z,v=new Z(e,i,a).divideScalar(2).subScalar(c),_=this.attributes.position.array,x=this.attributes.normal.array,y=this.attributes.uv.array,E=_.length/6,T=new Z,M=.5/f;for(let g=0,z=0;g<_.length;g+=3,z+=2)switch(m.fromArray(_,g),p.copy(m),p.x-=Math.sign(p.x)*M,p.y-=Math.sign(p.y)*M,p.z-=Math.sign(p.z)*M,p.normalize(),_[g+0]=v.x*Math.sign(m.x)+p.x*c,_[g+1]=v.y*Math.sign(m.y)+p.y*c,_[g+2]=v.z*Math.sign(m.z)+p.z*c,x[g+0]=p.x,x[g+1]=p.y,x[g+2]=p.z,Math.floor(g/E)){case 0:T.set(1,0,0),y[z+0]=gi(T,p,"z","y",c,a),y[z+1]=1-gi(T,p,"y","z",c,i);break;case 1:T.set(-1,0,0),y[z+0]=1-gi(T,p,"z","y",c,a),y[z+1]=1-gi(T,p,"y","z",c,i);break;case 2:T.set(0,1,0),y[z+0]=1-gi(T,p,"x","z",c,e),y[z+1]=gi(T,p,"z","x",c,a);break;case 3:T.set(0,-1,0),y[z+0]=1-gi(T,p,"x","z",c,e),y[z+1]=1-gi(T,p,"z","x",c,a);break;case 4:T.set(0,0,1),y[z+0]=1-gi(T,p,"x","y",c,e),y[z+1]=1-gi(T,p,"y","x",c,i);break;case 5:T.set(0,0,-1),y[z+0]=gi(T,p,"x","y",c,e),y[z+1]=1-gi(T,p,"y","x",c,i);break}}static fromJSON(e){return new Dp(e.width,e.height,e.depth,e.segments,e.radius)}}const Pr=Math.PI,qn=[-1,1];function Jw(r,e=2){const i=new Jo,a=e*8+12;function l(b,A=.5,O=.32){return new su({color:b,metalness:A,roughness:O})}const c=l(14280430),f=l(2239810,.68),h=l(659488,.23,.55),m=l(1063505,.68,.1),p=l(16738084,.4),v=l(7440280,.84),_=l(143159),x=new yp({color:15400959}),y={shell:c,carbon:f,black:h,glass:m,trim:p,steel:v,light:_,white:x},E=new Map;function T(b,A,O,X,$,ee=0,oe=0,L=0){const k=new mn(b,A);return k.position.set(O,X,$),k.rotation.set(ee,oe,L),i.add(k),k}function M(b,A){return E.has(b)||E.set(b,A()),E.get(b)}function g(b,A,O,X,$,ee,oe,L=.045,...k){return T(M([$,ee,oe,L].join(),()=>L?new Dp($,ee,oe,e-1,L):new ns($,ee,oe)),b,A,O,X,...k)}function z(b,A,O,X,$,ee,oe){const L=T(M("sphere",()=>new bp(1,a,a/2)),b,A,O,X);return L.scale.set($,ee,oe),L}function U(b,A,O,X,$,ee,oe="y",L=$){return T(M("c"+[$,ee,L].join(),()=>new Mp(L,$,ee,a)),b,A,O,X,oe==="z"?Pr/2:0,0,oe==="x"?Pr/2:0)}function N(b,A,O,X,$,ee,oe="z"){return T(M("t"+[$,ee].join(),()=>new Ep($,ee,8,a+12)),b,A,O,X,oe==="y"?Pr/2:0,oe==="x"?Pr/2:0)}function F(b,A,O,X){const $=new Z(...A),ee=new Z(...O),oe=$.clone().lerp(ee,.5);U(b,...oe.toArray(),X,$.distanceTo(ee)).quaternion.setFromUnitVectors(new Z(0,1,0),ee.sub($).normalize())}function I(b,A){const X=1.04*A;U(h,b,.53,X,.5,.43,"z");for(let $=0;$<22;$++){const ee=$*Pr/11;g(h,b+.498*Math.cos(ee),.53+.498*Math.sin(ee),X,.068,.114,.46,0,0,0,ee)}U(f,b,.53,1.27*A,.38,.06,"z"),N(v,b,.53,1.305*A,.338,.025),N(_,b,.53,1.31*A,.29,.014),U(v,b,.53,1.32*A,.16,.1,"z"),U(p,b,.53,1.38*A,.111,.035,"z");for(let $=0;$<6;$++){const ee=$*Pr/3;g(v,b+.22*Math.cos(ee),.53+.22*Math.sin(ee),A*1.312,.119,.052,.025,0,0,0,ee)}}function H(b){z(c,0,b,0,.92,1,.95),g(f,0,b-.34,.15,1.52,1.11,1.62,.42),g(h,0,b+.08,.52,1.67,.78,1.02,.33),g(m,0,b+.09,.58,1.62,.64,.98,.3),g(_,0,b+.14,1.075,1.11,.058,.035,.016),g(c,0,b-.69,.66,.98,.43,.65,.16);for(let A=-2;A<=2;A++)g(h,A*.12,b-.68,.985,.065,.18,.025,.009);for(const A of qn)U(f,A*.888,b,0,.413,.22,"x"),U(v,A*1.01,b,0,.305,.045,"x"),N(_,A*1.046,b,0,.225,.026,"x"),g(p,A*.62,b-.49,.81,.26,.65,.29,.065,0,0,-A*.47),g(f,A*.35,b+.89,-.04,.115,.16,.85,.05,-.04)}if(r==="rover"){g(f,0,.81,0,3.86,.55,1.83,.18),g(c,0,1.16,0,4.05,.48,1.94,.14),g(f,0,1.41,0,3.74,.105,1.78),g(c,.48,1.66,0,2.09,.64,1.66,.21),g(m,.65,1.68,0,1.98,.46,1.72,.16),g(c,.54,1.95,0,1.9,.15,1.74,.07),g(f,1.994,1.17,0,.11,.32,1.69),g(v,2.01,.85,0,.17,.135,2.05);for(const b of qn){for(const A of[-1.41,0,1.41])F(v,[A-.25,1.01,b*.71],[A,.5,1.04*b],.1),I(A,b),g(f,A,1.16,b*1.092,1.23,.126,.56),g(c,A,1.24,b*1.09,1.22,.105,.565),g(p,A+.31,1.245,b*1.376,.34,.055,.015,.004);g(x,2.06,1.19,b*.576,.04,.09,.42),g(_,1.645,1.67,b*.38,.04,.054,.65),g(v,.57,1.67,b*.865,.09,.46,.024),g(p,-.9,1.65,b*.67,.71,.42,.355);for(let A=0;A<5;A++)g(h,-1.77+A*.073,1.17,b*.984,.034,.24,.02,0);g(f,1.38,1.43,b*.94,.91,.09,.08),U(f,-1.68,1.78,b*.65,.035,.83),U(_,-1.68,2.19,b*.65,.05,.06)}g(v,-1.15,1.48,0,1.25,.22,1.17);for(let b=0;b<7;b++)g(f,-1.67+b*.17,1.61,0,.095,.052,1.09,.01);U(h,.16,2.08,0,.37,.14),U(v,.16,2.32,0,.1,.45),g(c,.16,2.58,0,.54,.37,1.06,.11);for(const b of qn)U(h,.43,2.58,b*.29,.151,.13,"x"),U(_,.51,2.58,b*.29,.098,.035,"x")}else if(r==="bike"){for(const b of qn){const A=b*1.49;N(h,A,.71,0,.54,.157);for(const O of qn)N(v,A,.71,O*.117,.487,.046),N(_,A,.71,O*.16,.441,.028),F(f,[b*.63,1.18,O*.22],[A,.71,O*.21],.079),F(p,[b*.76,1.26,O*.23],[b*1.22,.86,O*.23],.043);g(c,.17,.86,b*.24,1.84,.34,.26,.117,0,0,.23),g(_,.13,.85,b*.38,1.48,.051,.02,.01,0,0,.23),U(v,-.24,.71,b*.33,.277,.09,"z"),N(_,-.24,.71,b*.39,.18,.028),g(f,-1.14,1.26,b*.23,1.35,.105,.15,.04,0,0,-.25),F(v,[.7,1.44,0],[.57,1.76,.49*b],.033),U(h,.57,1.76,.5*b,.066,.25,"z")}g(f,.05,.71,0,1.67,.55,.57,.2),g(h,-.55,1.124,0,1.29,.19,.64,.09,0,0,-.175),z(c,.52,1.22,0,.683,.368,.373),g(c,1.22,1.378,0,1.24,.23,.61,.1,0,0,-.127),g(x,1.82,1.3,0,.07,.095,.45),g(m,1.14,1.6,0,.817,.18,.52,.075,0,0,-.39)}else if(r==="helmet"||r==="android"){if(H(0),r==="android"){U(v,0,-1,0,.47,.65);for(let b=0;b<5;b++)N(b===2?_:h,0,-.94-.086*b,0,.47,.038,"y");g(f,0,-1.59,0,2.44,.51,1.13,.23);for(const b of qn)g(c,b*.93,-1.62,0,1.47,.59,1.24,.23,0,0,-.28*b),g(_,b*.71,-1.57,.63,.87,.07,.035,.02,0,0,-.28*b);U(h,0,-1.99,0,.88,.24)}}else if(r==="mech"){for(let b=0;b<4;b++)g(v,0,1.09+b*.108,.389,.74,.065,.09,.015);for(const b of qn){for(let A=0;A<3;A++)g(h,.85*b,2.03+A*.067,.462,.286,.035,.025,0);g(_,.85*b,1.894,.46,.28,.061,.045),g(f,b*1.016,1.135,.471,.26,.477,.095);for(let A=0;A<3;A++)g(v,1.016*b+(A-1)*.133,.712,.464,.116,.22,.166);U(v,b*.41,.776,.481,.128,.079,"z"),g(p,b*.464,.17,.581,.387,.073,.048)}g(f,0,1.48,0,.97,1.29,.72,.16),g(c,0,1.85,.03,1.36,.61,.88,.165),g(h,0,2.37,.05,.69,.55,.68,.15),g(_,0,2.4,.399,.54,.09,.03),U(f,0,1.85,.469,.235,.14,"z"),N(_,0,1.85,.548,.159,.039);for(const b of qn)g(p,b*.85,1.99,0,.53,.55,.91,.125,0,0,-b*.22),g(v,b*.88,1.52,0,.37,.67,.41,.11),g(c,b*1.016,1.12,.16,.47,.68,.56,.089,-.33),g(h,b,.788,.29,.42,.32,.43,.06),g(v,b*.357,.91,0,.46,.67,.51,.07,0,0,b*.13),g(f,b*.428,.575,0,.52,.66,.624,.09),g(c,b*.426,.54,.255,.46,.56,.31,.1),g(_,b*.426,.616,.418,.28,.052,.022),g(h,b*.45,.163,.12,.65,.296,.94,.09)}else if(r==="chair"){U(f,0,.095,0,.95,.15,"y",.83),N(_,0,.086,0,.934,.03,"y"),U(v,0,.5,0,.185,.79),g(c,0,.934,0,2,.289,1.79,.14),g(f,0,1.146,.12,1.77,.317,1.611,.147),g(c,0,1.945,-.861,1.91,2.13,.32,.15,-.239);for(let b=0;b<5;b++)g(f,0,1.463+.322*b,-.47-.08*b,1.69,.303,.32,.13,-.239);for(const b of qn)g(c,b*.989,1.32,.032,.179,.81,1.55,.085),g(_,b*1.083,1.601,.032,.021,.043,1.31)}else if(r==="drone"){g(c,0,0,0,1.45,.541,1.8,.24),g(f,0,-.4,0,1.27,.43,1.32,.08);for(const b of qn){g(p,b*.397,-.41,0,.126,.47,1.346);for(const A of qn){F(v,[0,0,0],[b*1.33,.13,A*1.1],.105),N(f,b*1.33,.22,A*1.1,.694,.073,"y"),N(_,b*1.33,.26,A*1.1,.733,.017,"y"),U(h,b*1.33,.19,A*1.1,.153,.31);for(const O of[.7,2.27])g(v,1.33*b,.26,1.1*A,1.267,.048,.11,.02,0,O)}}g(_,0,0,.914,.78,.077,.05)}else if(r==="lounge"){g(f,0,0,0,4,.27,3,.07);for(let b=0;b<5;b++)g(v,0,.148,b*.578-1.16,3.92,.042,.559,0);g(m,0,1.24,-1.39,3.98,2.36,.101);for(let b=-3;b<=3;b++){const A=1.05+.54*Math.cos(b*2);g(f,b*.55,A/2+.14,-1.28,.513,A,.093);for(let O=0;O<5;O++)g(_,b*.55,A-.116*O,-1.217,.35,.035,.016,0)}for(const b of qn)g(c,b*1.933,1.3,-.05,.095,2.42,2.9);g(f,0,2.52,-.56,4.22,.18,2),g(_,0,2.47,.45,4.07,.04,.035),g(c,0,.67,-.77,3.3,.99,.31,.13),g(c,0,.413,-.513,3.31,.46,.922,.14);for(const b of qn){g(f,b*1.74,1.26,-.07,.19,2.47,2.75);for(let A=0;A<6;A++)g(_,b*1.63,1.28,A*.38-1.08,.047,2.18,.043);g(m,.805*b,.928,-.617,1.5,.48,.21,.092),g(c,1.47*b,.67,-.371,.26,.4,1.15,.119),g(_,b*1.927,1.229,1.414,.049,2.43,.058),U(f,1.32*b,2.18,-.12,.027,.67),z(_,1.32*b,1.86,-.12,.161,.161,.161)}g(f,0,.526,.086,2.65,.155,.18),g(_,0,.374,.039,2.65,.05,.127),U(h,0,.38,.652,.63,.427),N(_,0,.59,.652,.611,.03,"y")}else{g(f,0,0,0,1.85,.91,.643,.12),g(c,-.61,.16,0,1.7,.67,.777,.113),g(h,-.54,-.72,0,.504,1.26,.474,.08,0,0,-.304),U(v,1.348,.15,0,.374,1.53,"x");for(let b=0;b<6;b++)N(b%2?_:h,.935+.178*b,.15,0,.383,.061,"x");U(h,2.119,.15,0,.446,.338,"x"),U(_,2.3,.15,0,.3,.035,"x");for(const b of qn)g(_,-.61,.151,b*.39,1.315,.072,.03);g(p,-1.409,.15,0,.221,.739,.824)}const q=new ji().setFromObject(i);return i.position.sub(q.getCenter(new Z)),{group:i,palette:y,cache:E}}let Hi,wx;function $w(){if(Hi)return;Hi=new Kw({alpha:!0,antialias:!0}),Hi.toneMapping=Yv,Hi.toneMappingExposure=.96;const r=new ip(Hi),e=new Qw;wx=r.fromScene(e,.035).texture,e.dispose(),r.dispose()}const fd={emerald:65452,cyan:54783,purple:11955199},kv={rover:[.96,.37],bike:[.48,.24],helmet:[.48,.12],mech:[.48,.21],lounge:[.46,.38],drone:[.57,.61],chair:[.61,.26],android:[-.42,.19],blaster:[.56,.23]};function Np({kind:r,mini:e=!1,spin:i=!1,detail:a=2,wire:l=!1,finish:c="",metal:f=.65,rough:h=.29,hue:m="emerald",power:p=.6,onStats:v}){const _=pt.useRef(),x=pt.useRef({}),[y,E]=pt.useState(()=>i&&!matchMedia("(prefers-reduced-motion: reduce)").matches),[T,M]=pt.useState(""),g=r+"-"+a,z=T!==g,[U,N]=pt.useState(!1),[F,I]=pt.useState(!1),[H,q]=pt.useState("");pt.useEffect(()=>{const O=matchMedia("(prefers-reduced-motion: reduce)"),X=()=>{O.matches&&E(!1)};return O.addEventListener("change",X),()=>O.removeEventListener("change",X)},[]);async function b(){const O=x.current.model;if(!(!O||F)){I(!0),q("Preparing GLB…");try{const{checkedGLB:X}=await QM(async()=>{const{checkedGLB:oe}=await import("./checkExport-C7CWpMkC.js");return{checkedGLB:oe}},[],import.meta.url);q("Checking geometry and materials…");const $=await X(O),ee=document.createElement("a");ee.href=URL.createObjectURL(new Blob([$],{type:"model/gltf-binary"})),ee.download=r+".glb",ee.click(),q("GLB ready. Download requested."),setTimeout(()=>URL.revokeObjectURL(ee.href),6e4)}catch{q("GLB export failed. Please retry.")}finally{I(!1)}}}if(pt.useEffect(()=>{if(!_.current)return;try{$w()}catch{N(!0);return}const O=_.current,X=O.getContext("2d"),$=new dx,ee=new Ap(-1,1,1,-1,.1,100);$.environment=wx;const{group:oe,palette:L,cache:k}=Jw(r,a);$.add(oe);const Y=new vv(16773596,2.25);Y.position.set(3,6,4);const ve=new vv(6933247,4);ve.position.set(-4,3,-3),$.add(Y,ve,new $b(14808063,4738177,.92));const B=new ji().setFromObject(oe).getSize(new Z);let[te,xe]=kv[r],Ee=1,Ne=!1,se=!1,fe=0,De=0,Be=!0,Fe,it=0,Dt=0,G=!0;const yt=()=>{Ne&&!fe&&(fe=requestAnimationFrame(nt))},tt=()=>{Be=!0,yt()};function nt(Ue){if(fe=0,!Ne||!it||!Dt)return;if(se&&!Be&&Ue-De<32){yt();return}se&&!Fe&&(te+=Math.min(Ue-De,65)*28e-5),De=Ue,Be=!1;const St=Math.hypot(B.x,B.z),Ot=Math.abs(Math.cos(xe))*B.y+Math.abs(Math.sin(xe))*St,P=Math.max(Ot*.87,B.y,St*Dt/it)*.596/Ee;Object.assign(ee,{left:-P*it/Dt,right:P*it/Dt,top:P,bottom:-P}),ee.position.set(10*Math.sin(te)*Math.cos(xe),10*Math.sin(xe),10*Math.cos(te)*Math.cos(xe)),ee.lookAt(0,0,0),ee.updateProjectionMatrix(),(Hi.domElement.width!==it||Hi.domElement.height!==Dt)&&Hi.setSize(it,Dt,!1),Hi.render($,ee),O.width!==it&&(O.width=it),O.height!==Dt&&(O.height=Dt),X.clearRect(0,0,it,Dt),X.drawImage(Hi.domElement,0,0),G&&(G=!1,M(g)),se&&yt()}const je=new IntersectionObserver(Ue=>{Ne=Ue[0].isIntersecting,Ne&&tt()},{rootMargin:"180px 0px"});je.observe(O);const Bt=new ResizeObserver(()=>{const Ue=Math.min(devicePixelRatio,e?1.4:2),St=Math.round(O.clientWidth*Ue),Ot=Math.round(O.clientHeight*Ue);!St||!Ot||St===it&&Ot===Dt||(it=St,Dt=Ot,tt())});Bt.observe(O);function Ve(Ue,St){te+=Ue,xe=P_.clamp(xe+St,-1.35,1.35),tt()}return x.current={model:oe,play(Ue){se=Ue,tt()},reset(){[te,xe]=kv[r],Ee=1,tt()},zoom(Ue){Ee=P_.clamp(Ee*Ue,.65,2.5),tt()},start(Ue){Fe=[Ue.clientX,Ue.clientY],O.setPointerCapture(Ue.pointerId),E(!1)},move(Ue){Fe&&(Ve((Fe[0]-Ue.clientX)*.012,(Ue.clientY-Fe[1])*.009),Fe=[Ue.clientX,Ue.clientY])},end(){Fe=null},rotate:Ve,update({finish:Ue,metal:St,rough:Ot,power:P,hue:w,wire:ne}){const pe=Ue==="Holographic Neon";L.shell.color.set({"Carbon Fiber":3753562,"Organic Obsidian":3943253,"Holographic Neon":3189434}[Ue]??14477037),L.shell.metalness=St,L.shell.roughness=Math.max(.055,Ot),L.shell.emissive.set(pe?fd[w]:0),L.shell.emissiveIntensity=.24,L.light.emissive.set(fd[w]),L.light.emissiveIntensity=P*3.5,ve.color.set(fd[w]),Object.values(L).forEach(Se=>{Se.wireframe=ne}),tt()}},q(""),v&&v({parts:oe.children.length,triangles:oe.children.reduce((Ue,{geometry:St})=>Ue+(St.index??St.attributes.position).count/3,0)}),()=>{cancelAnimationFrame(fe),je.disconnect(),Bt.disconnect(),k.forEach(Ue=>Ue.dispose()),Object.values(L).forEach(Ue=>Ue.dispose())}},[r,a,v]),pt.useEffect(()=>{var O,X;return(X=(O=x.current).play)==null?void 0:X.call(O,y)},[y,r,a]),pt.useEffect(()=>{var O,X;return(X=(O=x.current).update)==null?void 0:X.call(O,{finish:c,metal:f,rough:h,power:p,hue:m,wire:l})},[c,f,h,p,m,l,r,a]),U)return R.jsxs("div",{className:"relative h-full w-full",children:[R.jsx("img",{src:"./models/"+r+".webp",alt:r+" preview",className:"object-contain w-full h-full"}),R.jsx("small",{className:"absolute bottom-1 left-2 text-slate-400",children:"Static preview · WebGL unavailable"})]});function A(O){if(["+","=","-","0"].includes(O.key)){O.preventDefault(),O.key==="0"?x.current.reset():x.current.zoom(O.key==="-"?1/1.2:1.2);return}const X={ArrowLeft:[.2,0],ArrowRight:[-.2,0],ArrowUp:[0,.14],ArrowDown:[0,-.14]}[O.key];X&&(O.preventDefault(),E(!1),x.current.rotate(...X))}return R.jsxs("div",{className:"model-window "+(e?"mini":""),children:[z&&R.jsxs("div",{className:"model-loading",role:"status",children:[R.jsx("img",{src:"./models/"+r+".webp",alt:"",loading:r==="rover"?"eager":"lazy"}),R.jsx("span",{children:"Loading 3D model…"})]}),R.jsx("canvas",{"aria-busy":z,ref:_,tabIndex:0,"aria-label":r+" 3D model. Drag or use arrow keys to rotate. Use plus and minus to zoom and zero to reset.",onPointerDown:O=>x.current.start(O),onPointerMove:O=>x.current.move(O),onLostPointerCapture:()=>x.current.end(),onKeyDown:A}),R.jsx("span",{className:"export-notice",role:"status","aria-live":"polite",children:H}),R.jsxs("div",{className:"model-tools",role:"group","aria-label":r+" view controls","aria-busy":F,children:[R.jsx("button",{title:y?"Pause rotation":"Start rotation","aria-label":y?"Pause rotation":"Start rotation",onClick:()=>E(!y),children:y?R.jsx(RM,{}):R.jsx(DM,{})}),!e&&R.jsxs(R.Fragment,{children:[R.jsx("button",{title:"Zoom out","aria-label":"Zoom out",onClick:()=>x.current.zoom(1/1.2),children:R.jsx(AM,{})}),R.jsx("button",{title:"Zoom in","aria-label":"Zoom in",onClick:()=>x.current.zoom(1.2),children:R.jsx(UM,{})})]}),R.jsx("button",{title:"Download GLB","aria-label":"Download "+r+" GLB",disabled:F,onClick:b,children:F?R.jsx("span",{"aria-hidden":"true",children:"…"}):R.jsx(nl,{})}),R.jsx("button",{title:"Reset view","aria-label":"Reset view",onClick:()=>x.current.reset(),children:R.jsx(zM,{})})]})]})}function eR(){return R.jsxs("section",{className:"relative overflow-hidden pt-12 pb-24 lg:pt-20 lg:pb-32",children:[R.jsx("div",{className:"absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[140px] pointer-events-none animate-pulse-emerald"}),R.jsx("div",{className:"absolute top-1/3 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none"}),R.jsx("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10",children:R.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-12 items-center",children:[R.jsxs("div",{className:"lg:col-span-7 text-center lg:text-left",children:[R.jsxs("div",{className:"inline-flex items-center space-x-2 px-4 py-2 rounded-full glass-cyber border border-emerald-500/30 text-emerald-400 text-xs font-semibold tracking-wide uppercase shadow-lg shadow-emerald-500/10 mb-6",children:[R.jsx("span",{className:"w-2 h-2 rounded-full bg-emerald-400 animate-ping"}),R.jsx("span",{children:"Interactive 3D demo"})]}),R.jsxs("h1",{className:"text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.1] font-heading",children:["Explore 3D models ",R.jsx("br",{}),R.jsx("span",{className:"bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent",children:"from every angle."})]}),R.jsx("p",{className:"mt-6 text-slate-300 text-base sm:text-xl max-w-2xl mx-auto lg:mx-0 font-light leading-relaxed",children:"Explore interactive 3D models, switch materials and fine-tune lighting in a real-time browser studio."}),R.jsxs("div",{className:"mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4",children:[R.jsxs("a",{href:"#playground",className:"w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 rounded-2xl shadow-xl shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all",children:[R.jsx(op,{className:"w-5 h-5 mr-2"}),R.jsx("span",{children:"Open demo studio"})]}),R.jsxs("a",{href:"#gallery",className:"w-full sm:w-auto inline-flex items-center justify-center px-7 py-4 text-base font-semibold text-slate-300 hover:text-white glass-cyber rounded-2xl hover:border-emerald-500/40 transition-all",children:[R.jsx(Wv,{className:"w-5 h-5 mr-2 text-emerald-400"}),R.jsx("span",{children:"Explore Asset Library"})]})]}),R.jsxs("div",{className:"mt-12 pt-8 border-t border-slate-800/80 grid grid-cols-3 gap-6 max-w-lg mx-auto lg:mx-0",children:[R.jsxs("div",{children:[R.jsx("div",{className:"text-2xl sm:text-3xl font-extrabold text-white font-heading",children:"09"}),R.jsx("div",{className:"text-xs text-slate-400 mt-1",children:"Original models"})]}),R.jsxs("div",{children:[R.jsx("div",{className:"text-2xl sm:text-3xl font-extrabold text-emerald-400 font-heading",children:"04"}),R.jsx("div",{className:"text-xs text-slate-400 mt-1",children:"Studio presets"})]}),R.jsxs("div",{children:[R.jsx("div",{className:"text-2xl sm:text-3xl font-extrabold text-cyan-400 font-heading",children:"GLB"}),R.jsx("div",{className:"text-xs text-slate-400 mt-1",children:"3D export"})]})]})]}),R.jsx("div",{className:"lg:col-span-5",children:R.jsxs("div",{className:"glass-cyber rounded-3xl p-6 border border-emerald-500/20 shadow-2xl relative group overflow-hidden",children:[R.jsxs("div",{className:"flex items-center justify-between pb-4 border-b border-slate-800 text-xs text-slate-400",children:[R.jsxs("div",{className:"flex items-center space-x-2",children:[R.jsx("span",{className:"w-3 h-3 rounded-full bg-emerald-500"}),R.jsx("span",{className:"w-3 h-3 rounded-full bg-teal-500"}),R.jsx("span",{className:"w-3 h-3 rounded-full bg-cyan-500"}),R.jsx("span",{className:"ml-2 font-mono text-slate-300",children:"Cyber Rover"})]}),R.jsx("span",{className:"px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-mono text-[10px]",children:"LIVE 3D"})]}),R.jsxs("div",{className:"mt-4 relative h-72 sm:h-80 rounded-2xl bg-gradient-to-b from-[#080d1a] to-[#04060d] border border-slate-800/80 flex items-center justify-center overflow-hidden",children:[R.jsx("div",{className:"absolute inset-0 bg-[linear-gradient(to_right,#10b98110_1px,transparent_1px),linear-gradient(to_bottom,#10b98110_1px,transparent_1px)] bg-[size:24px_24px]"}),R.jsx(Np,{kind:"rover",spin:!0})]}),R.jsxs("div",{className:"mt-5 grid grid-cols-2 gap-3 text-xs",children:[R.jsxs("div",{className:"p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-center space-x-2 text-slate-300",children:[R.jsx(hd,{className:"w-4 h-4 text-emerald-400 shrink-0"}),R.jsx("span",{children:"Drag / arrows to rotate"})]}),R.jsxs("div",{className:"p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-center space-x-2 text-slate-300",children:[R.jsx(hd,{className:"w-4 h-4 text-teal-400 shrink-0"}),R.jsx("span",{children:"Use + / − to zoom"})]})]})]})})]})})]})}function Rx(r,e,i){const a=i==="JSON",l=a?JSON.stringify(e,null,2):Object.entries(e).map(([f,h])=>f+" = "+h).join(`
`),c=document.createElement("a");c.download=r+"."+i.toLowerCase(),c.href=URL.createObjectURL(new Blob([l],{type:a?"application/json":"text/plain"})),c.click(),setTimeout(()=>URL.revokeObjectURL(c.href),6e4)}const tR=1e5,Cx=["Metallic Chrome","Carbon Fiber","Holographic Neon","Organic Obsidian"],Dx=["emerald","cyan","purple"],Nx=["metallic","roughness","emissive"],nR=["selectedPrompt","detail","shaderPreset","wireframeMode","glowColor",...Nx];function iR(r,e){if(!r||typeof r!="object"||Array.isArray(r)||!nR.every(i=>Object.prototype.hasOwnProperty.call(r,i)))return"This JSON does not contain the required HyperRender preset fields.";if(!e.includes(r.selectedPrompt))return"This preset uses an unsupported model.";if(!Cx.includes(r.shaderPreset))return"This preset uses an unsupported material.";if(!Dx.includes(r.glowColor))return"This preset uses an unsupported glow color.";if(!Number.isInteger(r.detail)||r.detail<1||r.detail>4)return"Geometry detail must be a whole number from 1 to 4.";if(typeof r.wireframeMode!="boolean")return"Wireframe mode must be true or false.";for(const i of Nx)if(!Number.isFinite(r[i])||r[i]<0||r[i]>1)return`The ${i} value must be a number from 0 to 1.`}function aR(){var oe,L;const[r,e]=pt.useState("generator"),[i,a]=pt.useState("Cyberpunk Hoverbike"),[l,c]=pt.useState(2),[f,h]=pt.useState({}),[m,p]=pt.useState("Metallic Chrome"),[v,_]=pt.useState(!1),[x,y]=pt.useState(null),E=pt.useRef(0),[T,M]=pt.useState(null),[g,z]=pt.useState(.85),[U,N]=pt.useState(.15),[F,I]=pt.useState(.6),[H,q]=pt.useState("emerald"),b=["Cyberpunk Hoverbike","Bio-Luminescent Mech","Luxury Futuristic Chair","Sci-Fi Quantum Helmet"],A=["bike","mech","chair","helmet"][b.indexOf(i)],O=R.jsx(Np,{kind:A,detail:l,finish:m,wire:v,metal:g,rough:U,hue:H,power:F,onStats:h}),X=k=>{const Y={selectedPrompt:i,detail:l,...f,shaderPreset:m,wireframeMode:v,metallic:g,roughness:U,emissive:F,glowColor:H};Rx("studio-preset",Y,k),y(k),setTimeout(()=>y(null),2500)},$=()=>{a("Cyberpunk Hoverbike"),c(2),p("Metallic Chrome"),_(!1),z(.85),N(.15),I(.6),q("emerald"),M({id:++E.current,text:"Settings reset."})},ee=async k=>{var Ee;const Y=(Ee=k.target.files)==null?void 0:Ee[0];if(k.target.value="",!Y)return;const ve=++E.current,Me=Ne=>{ve===E.current&&M({id:ve,error:!0,text:Ne+" To get a compatible preset, select JSON under “Download studio settings” in this studio."})};if(Y.size>tR)return Me("This file exceeds the 100 KB limit (100,000 bytes).");let B;try{B=await Y.text()}catch{return Me("This file could not be read. Check file access and try again.")}if(ve!==E.current)return;let te;try{te=JSON.parse(B)}catch{return Me("Invalid JSON syntax. Check for missing quotes, commas or brackets.")}const xe=iR(te,b);if(xe)return Me(xe);a(te.selectedPrompt),c(te.detail),p(te.shaderPreset),_(te.wireframeMode),z(te.metallic),N(te.roughness),I(te.emissive),q(te.glowColor),M({id:ve,text:"Preset loaded."})};return R.jsx("section",{id:"playground",className:"py-20 relative bg-[#050811]",children:R.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",children:[R.jsxs("div",{className:"text-center max-w-3xl mx-auto",children:[R.jsx("span",{className:"text-xs font-bold tracking-widest text-emerald-400 uppercase px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30",children:"Interactive studio demo"}),R.jsx("h2",{className:"mt-4 text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-heading",children:"Explore the 3D studio"}),R.jsx("p",{className:"mt-4 text-slate-400 text-base sm:text-lg",children:"Choose a sample scene, adjust the shader, then download and reload a JSON preset."})]}),R.jsxs("div",{className:"mt-12 glass-cyber rounded-3xl border border-emerald-500/20 shadow-2xl overflow-hidden",children:[R.jsxs("div",{className:"bg-slate-950/90 px-6 py-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4",children:[R.jsxs("div",{className:"studio-tabs flex flex-wrap gap-2 items-center bg-slate-900 p-1.5 rounded-2xl border border-slate-800",children:[R.jsxs("button",{"aria-pressed":r==="generator",onClick:()=>e("generator"),className:`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${r==="generator"?"bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-500/20":"text-slate-400 hover:text-white"}`,children:[R.jsx(rp,{className:"w-4 h-4"}),R.jsx("span",{children:"Model studio"})]}),R.jsxs("button",{"aria-pressed":r==="materials",onClick:()=>e("materials"),className:`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${r==="materials"?"bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-500/20":"text-slate-400 hover:text-white"}`,children:[R.jsx(HM,{className:"w-4 h-4"}),R.jsx("span",{children:"PBR Shader & Lighting"})]}),R.jsxs("button",{"aria-pressed":r==="telemetry",onClick:()=>e("telemetry"),className:`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${r==="telemetry"?"bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-500/20":"text-slate-400 hover:text-white"}`,children:[R.jsx(tM,{className:"w-4 h-4"}),R.jsx("span",{children:"Mesh details"})]})]}),R.jsxs("button",{"aria-pressed":v,onClick:()=>_(!v),className:`inline-flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all border ${v?"bg-cyan-500/20 text-cyan-300 border-cyan-500/40":"bg-slate-900 text-slate-400 border-slate-800 hover:text-white"}`,children:[R.jsx(Wv,{className:"w-4 h-4"}),R.jsxs("span",{children:["Wireframe: ",v?"ON":"OFF"]})]})]}),r==="generator"&&R.jsxs("div",{className:"p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8",children:[R.jsxs("div",{className:"lg:col-span-5 space-y-6",children:[R.jsxs("div",{children:[R.jsx("label",{className:"block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2",children:"Select a model"}),R.jsx("div",{className:"grid grid-cols-2 gap-2",children:b.map(k=>R.jsx("button",{"aria-pressed":i===k,onClick:()=>a(k),className:`px-3.5 py-2.5 rounded-xl text-xs font-semibold text-left transition-all border ${i===k?"bg-emerald-500/10 text-emerald-300 border-emerald-500/50 shadow-sm":"bg-slate-950/60 text-slate-400 border-slate-800 hover:text-white"}`,children:k},k))})]}),R.jsxs("div",{children:[R.jsxs("label",{className:"flex justify-between text-xs text-slate-300",htmlFor:"mesh-detail",children:["Geometry detail ",R.jsxs("span",{className:"text-emerald-300",children:[(oe=f.triangles)==null?void 0:oe.toLocaleString()," triangles"]})]}),R.jsx("input",{id:"mesh-detail",className:"w-full accent-emerald-400",type:"range",min:"1",max:"4",value:l,onChange:k=>c(+k.target.value)}),R.jsxs("div",{className:"flex justify-between text-xs text-slate-400",children:[R.jsx("span",{children:"Low poly"}),R.jsx("span",{children:"High detail"})]})]}),R.jsxs("div",{children:[R.jsx("label",{className:"block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2",children:"Surface Material Finish:"}),R.jsx("div",{className:"grid grid-cols-2 gap-2",children:Cx.map(k=>R.jsx("button",{"aria-pressed":m===k,onClick:()=>{p(k)},className:`py-2 px-3 rounded-xl text-xs font-semibold text-left border ${m===k?"bg-cyan-500/20 text-cyan-300 border-cyan-500/50":"bg-slate-950/60 text-slate-400 border-slate-800 hover:text-white"}`,children:k},k))})]})]}),R.jsx("div",{className:"lg:col-span-7 flex flex-col",children:R.jsxs("div",{className:"relative flex-1 min-h-[320px] rounded-2xl bg-gradient-to-b from-[#090e1f] to-[#04060d] border border-slate-800 p-6 flex flex-col justify-between overflow-hidden",children:[R.jsx("div",{className:"absolute inset-0 bg-[linear-gradient(to_right,#10b98115_1px,transparent_1px),linear-gradient(to_bottom,#10b98115_1px,transparent_1px)] bg-[size:32px_32px]"}),R.jsxs("div",{className:"relative z-10 flex items-center justify-between text-xs",children:[R.jsx("span",{className:"font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-md border border-emerald-500/20",children:i}),R.jsx("span",{className:"text-slate-400 font-mono",children:m})]}),R.jsx("div",{className:"relative h-80 my-3",children:O}),R.jsxs("div",{className:"relative z-10 pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3",children:[R.jsx("span",{className:"text-xs text-slate-400",children:"Download studio settings"}),R.jsx("div",{className:"flex items-center space-x-2",children:["JSON","TXT"].map(k=>R.jsxs("button",{onClick:()=>X(k),className:"min-h-11 px-4 py-2 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-mono font-bold transition-all",children:[R.jsx(nl,{className:"w-3.5 h-3.5 inline mr-1"}),R.jsx("span",{children:k})]},k))})]}),R.jsxs("div",{className:"relative z-10 mt-3 flex flex-wrap items-center gap-2",children:[R.jsxs("label",{className:"cursor-pointer inline-flex min-h-11 items-center rounded-lg border border-slate-600 px-4 py-2 text-xs font-bold text-slate-200 hover:border-emerald-400 focus-within:ring-2 focus-within:ring-emerald-400",children:["Load JSON",R.jsx("input",{type:"file",accept:".json,application/json","aria-label":"Load JSON studio preset","aria-describedby":"preset-hint",className:"sr-only",onChange:ee})]}),R.jsx("button",{type:"button",onClick:$,className:"min-h-11 rounded-lg border border-slate-600 px-4 py-2 text-xs font-bold text-slate-200 hover:border-emerald-400",children:"Reset settings"}),R.jsx("p",{id:"preset-hint",className:"basis-full text-xs text-slate-300",children:"Studio JSON preset · Up to 100 KB"}),R.jsx("div",{role:"status","aria-live":"polite","aria-atomic":"true",className:"basis-full min-w-0 text-sm leading-5",children:T&&R.jsx("p",{className:T.error?"text-amber-200":"text-emerald-300",children:T.text},T.id)})]}),x&&R.jsxs("div",{role:"status",className:"relative mt-3 w-fit bg-emerald-500 text-slate-950 font-bold px-4 py-2 rounded-xl text-xs shadow-xl flex items-center space-x-2",children:[R.jsx(nl,{className:"w-4 h-4"}),R.jsxs("span",{children:[x," download requested"]})]})]})})]}),r==="materials"&&R.jsxs("div",{className:"p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-3 gap-8",children:[R.jsx("div",{className:"lg:col-span-3 h-72",children:O}),R.jsxs("div",{className:"glass-cyber p-6 rounded-2xl border border-slate-800",children:[R.jsxs("div",{className:"flex justify-between items-center text-xs text-slate-400 mb-2",children:[R.jsx("span",{children:"METALLIC REFLECTIVITY"}),R.jsxs("span",{className:"text-emerald-400 font-mono font-bold",children:[(g*100).toFixed(0),"%"]})]}),R.jsx("input",{type:"range",min:"0",max:"1",step:"0.05","aria-label":"Metallic reflectivity",value:g,onChange:k=>z(Number(k.target.value)),className:"w-full h-2 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-emerald-500"}),R.jsx("p",{className:"text-xs text-slate-400 mt-4",children:"Controls specular reflectivity and metallic conductor response for specular highlights."})]}),R.jsxs("div",{className:"glass-cyber p-6 rounded-2xl border border-slate-800",children:[R.jsxs("div",{className:"flex justify-between items-center text-xs text-slate-400 mb-2",children:[R.jsx("span",{children:"SURFACE ROUGHNESS"}),R.jsxs("span",{className:"text-teal-400 font-mono font-bold",children:[(U*100).toFixed(0),"%"]})]}),R.jsx("input",{type:"range",min:"0",max:"1",step:"0.05","aria-label":"Surface roughness",value:U,onChange:k=>N(Number(k.target.value)),className:"w-full h-2 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-teal-500"}),R.jsx("p",{className:"text-xs text-slate-400 mt-4",children:"Micro-facet scatter density. Lower values yield mirror-smooth reflections."})]}),R.jsxs("div",{className:"glass-cyber p-6 rounded-2xl border border-slate-800",children:[R.jsxs("div",{className:"flex justify-between items-center text-xs text-slate-400 mb-2",children:[R.jsx("span",{children:"NEON EMISSIVE INTENSITY"}),R.jsxs("span",{className:"text-cyan-400 font-mono font-bold",children:[(F*100).toFixed(0),"%"]})]}),R.jsx("input",{type:"range",min:"0",max:"1",step:"0.05","aria-label":"Glow intensity",value:F,onChange:k=>I(Number(k.target.value)),className:"w-full h-2 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-cyan-500"}),R.jsxs("div",{className:"mt-4 flex items-center space-x-3",children:[R.jsx("span",{className:"text-xs text-slate-400",children:"Glow Hue:"}),Dx.map(k=>R.jsx("button",{"aria-label":k,"aria-pressed":H===k,onClick:()=>q(k),className:`w-6 h-6 rounded-full border-2 ${k==="emerald"?"bg-emerald-500":k==="cyan"?"bg-cyan-500":"bg-purple-500"} ${H===k?"border-white scale-110":"border-transparent"}`},k))]})]})]}),r==="telemetry"&&R.jsxs("div",{className:"p-6 grid gap-4 sm:grid-cols-2",children:[R.jsx("div",{className:"h-72",children:O}),R.jsx("dl",{className:"self-center",children:Object.entries({Model:i,Parts:f.parts,Triangles:(L=f.triangles)==null?void 0:L.toLocaleString(),Finish:m,Mode:v?"Wireframe":"Solid"}).map(([k,Y])=>R.jsxs("div",{className:"flex justify-between gap-3 py-3 border-b border-slate-800 text-sm",children:[R.jsx("dt",{children:k}),R.jsx("dd",{className:"text-emerald-300",children:Y})]},k))})]})]})]})})}function sR(){const r=[{icon:pM,title:"Neural Mesh Topology",desc:"Generates clean quad-dominant meshes with zero non-manifold edges. Optimized instantly for real-time physics and subdivision deformation.",badge:"AI Geometry"},{icon:MM,title:"Auto 8K PBR Shader Synthesis",desc:"Simultaneously bakes Normal, Metallic, Roughness, Ambient Occlusion, and Height maps using neural material diffusion models.",badge:"8K Materials"},{icon:vM,title:"WebXR & Apple Vision Pro USDZ",desc:"Export spatial computing objects in one click. Fully compatible with Safari QuickLook, WebXR, Meta Quest 3, and VisionOS.",badge:"Spatial Computing"},{icon:qM,title:"Unreal Engine 5 & Unity Bridge",desc:"Direct live-link plugin imports generated assets directly into your UE5 content browser with Nanite and Lumen configuration.",badge:"Game Engine Ready"},{icon:IM,title:"Enterprise IP & Commercial License",desc:"100% full commercial copyright ownership. Zero training data leaks with private enterprise tenant cloud encryption.",badge:"100% IP Secure"},{icon:yM,title:"Multi-User Collaborative Canvas",desc:"Invite team 3D artists, game directors, and clients to inspect, review, and tweak 3D spatial prompts in real time.",badge:"Real-time Cloud"}];return R.jsx("section",{id:"features",className:"py-20 relative",children:R.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",children:[R.jsxs("div",{className:"text-center max-w-3xl mx-auto",children:[R.jsx("span",{className:"text-xs font-bold tracking-widest text-emerald-400 uppercase px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30",children:"Product concept"}),R.jsx("h2",{className:"mt-4 text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-heading",children:"Proposed studio features"}),R.jsx("p",{className:"mt-4 text-slate-400 text-base sm:text-lg",children:"These features illustrate a possible future product. The working demo includes model viewing, material controls and GLB export."})]}),R.jsx("div",{className:"mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8",children:r.map((e,i)=>{const a=e.icon;return R.jsxs("div",{className:"glass-cyber glass-cyber-hover rounded-3xl p-8 border border-emerald-500/15 relative flex flex-col justify-between group",children:[R.jsxs("div",{children:[R.jsxs("div",{className:"flex items-center justify-between mb-6",children:[R.jsx("div",{className:"w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-500/20 to-cyan-500/20 border border-emerald-500/30 flex items-center justify-center group-hover:scale-110 transition-transform",children:R.jsx(a,{className:"w-6 h-6 text-emerald-400"})}),R.jsx("span",{className:"text-[11px] font-mono font-bold text-emerald-400 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20",children:e.badge})]}),R.jsx("h3",{className:"text-xl font-bold text-white font-heading group-hover:text-emerald-300 transition-colors",children:e.title}),R.jsx("p",{className:"mt-3 text-slate-400 text-sm leading-relaxed font-light",children:e.desc})]}),R.jsxs("div",{className:"mt-6 pt-4 border-t border-slate-800/80 flex items-center space-x-2 text-xs font-semibold text-emerald-400",children:[R.jsx(hd,{className:"w-4 h-4"}),R.jsx("span",{children:"Production Ready Spec"})]})]},i)})})]})})}function rR(){const[r,e]=pt.useState("all"),[i,a]=pt.useState(null),l=[{id:1,kind:"bike",title:"Cyberpunk Hover-Bike X1",category:"vehicles",glow:"emerald"},{id:2,kind:"mech",title:"Quantum Exo-Suit Mech",category:"characters",glow:"cyan"},{id:3,kind:"lounge",title:"Neo-Tokyo Skylight Lounge",category:"architecture",glow:"purple"},{id:4,kind:"blaster",title:"Plasma Particle Blaster",category:"sci-fi",glow:"emerald"},{id:5,kind:"drone",title:"Autonomous Cargo Drone",category:"vehicles",glow:"cyan"},{id:6,kind:"android",title:"Cybernetic Android Sculpt",category:"characters",glow:"purple"}],c=r==="all"?l:l.filter(h=>h.category===r),f=h=>{Rx("asset-"+h,l.find(m=>m.id===h),"JSON"),a(h),setTimeout(()=>a(null),2e3)};return R.jsx("section",{id:"gallery",className:"py-20 relative bg-[#050811]/60",children:R.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",children:[R.jsxs("div",{className:"flex flex-col md:flex-row md:items-end justify-between gap-6",children:[R.jsxs("div",{children:[R.jsx("span",{className:"text-xs font-bold tracking-widest text-cyan-400 uppercase px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30",children:"Community & Studio Library"}),R.jsx("h2",{className:"mt-4 text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-heading",children:"Explore the model library"})]}),R.jsx("div",{className:"flex flex-wrap items-center gap-2 bg-slate-950 p-1.5 rounded-2xl border border-slate-800",children:["all","vehicles","characters","architecture","sci-fi"].map(h=>R.jsx("button",{"aria-pressed":r===h,onClick:()=>e(h),className:`px-4 py-2 rounded-xl text-xs font-bold capitalize transition-all ${r===h?"bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-md":"text-slate-400 hover:text-white"}`,children:h},h))})]}),R.jsx("div",{className:"mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8",children:c.map(h=>R.jsxs("div",{className:"glass-cyber rounded-3xl overflow-hidden border border-slate-800 hover:border-emerald-500/40 transition-all duration-300 group",children:[R.jsxs("div",{className:"relative h-56 bg-gradient-to-b from-[#0a1122] to-[#050811] flex items-center justify-center border-b border-slate-800",children:[R.jsx("div",{className:"absolute inset-0 bg-[linear-gradient(to_right,#10b98110_1px,transparent_1px),linear-gradient(to_bottom,#10b98110_1px,transparent_1px)] bg-[size:20px_20px]"}),R.jsx(Np,{kind:h.kind,mini:!0,hue:h.glow}),R.jsx("span",{className:"pointer-events-none absolute top-4 left-4 text-[10px] font-mono font-bold uppercase px-2.5 py-1 rounded-full bg-slate-900/90 text-slate-300 border border-slate-800",children:h.category}),R.jsx("span",{className:"pointer-events-none absolute top-4 right-4 text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded border border-emerald-500/20",children:"3D"})]}),R.jsxs("div",{className:"p-6",children:[R.jsx("h3",{className:"font-bold text-lg text-white font-heading group-hover:text-emerald-300 transition-colors",children:h.title}),R.jsx("p",{className:"mt-2 text-xs text-slate-400",children:"Drag to rotate · Play for a turntable view"}),R.jsx("div",{className:"mt-6 flex items-center space-x-3",children:R.jsx("button",{"aria-live":"polite",onClick:()=>f(h.id),className:"flex-1 inline-flex items-center justify-center space-x-2 py-2.5 px-4 rounded-xl text-xs font-bold text-white bg-slate-900 border border-slate-800 hover:bg-emerald-500 hover:border-emerald-500 hover:text-slate-950 transition-all",children:i===h.id?R.jsxs(R.Fragment,{children:[R.jsx(nl,{className:"w-4 h-4 text-emerald-950"}),R.jsx("span",{children:"Download requested"})]}):R.jsxs(R.Fragment,{children:[R.jsx(nl,{className:"w-4 h-4"}),R.jsx("span",{children:"Download JSON"})]})})})]})]},h.id))})]})})}function oR(){const[r,e]=pt.useState(!0),[i,a]=pt.useState(null),l=[{name:"Creator Starter",desc:"Ideal for indie game developers & hobbyists exploring generative 3D.",monthlyPrice:0,annualPrice:0,badge:"Free Forever",popular:!1,features:["50 Generative 3D Meshes / Month","2K PBR Material Shader Export","Standard OBJ & GLTF Formats","WebXR & Browser Viewport Preview","Community Discord Support"]},{name:"Pro Studio",desc:"For professional 3D artists, game studios & AR spatial creators.",monthlyPrice:39,annualPrice:29,badge:"Most Popular",popular:!0,features:["Unlimited Generative 3D Meshes","8K Ultra PBR Texture Maps (All Layers)","Apple Vision Pro USDZ & Unreal Engine 5 Nanite","Quad Topology Optimization Engine","Direct Live-Link Unity & UE5 Plugins","Priority GPU Inference Pipeline (18ms)"]},{name:"Enterprise Studio",desc:"Dedicated cloud clusters & private custom model training.",monthlyPrice:129,annualPrice:99,badge:"Custom Cloud",popular:!1,features:["Everything in Pro Studio","Private Tenant Dedicated GPU Nodes","Custom Fine-Tuned 3D Diffusion Weights","Zero Training Data Leaks & SSO SAML","SLA 99.99% Uptime Guarantee","24/7 Dedicated Technical Account Manager"]}];return R.jsxs("section",{id:"pricing",className:"py-20 relative",children:[R.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",children:[R.jsxs("div",{className:"text-center max-w-3xl mx-auto",children:[R.jsx("span",{className:"text-xs font-bold tracking-widest text-emerald-400 uppercase px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30",children:"Demo pricing"}),R.jsx("h2",{className:"mt-4 text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-heading",children:"Compare sample plans"}),R.jsx("p",{className:"mt-4 text-slate-400 text-base sm:text-lg",children:"Prices and features are illustrative. Each plan opens the same browser demo without creating an account or starting a subscription."}),R.jsxs("div",{className:"mt-10 inline-flex items-center space-x-4 bg-slate-950 p-1.5 rounded-2xl border border-slate-800",children:[R.jsx("button",{"aria-pressed":!r,onClick:()=>e(!1),className:`px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${r?"text-slate-400 hover:text-white":"bg-emerald-500 text-slate-950 shadow-md"}`,children:"Monthly Billing"}),R.jsxs("button",{"aria-pressed":r,onClick:()=>e(!0),className:`flex items-center space-x-2 px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${r?"bg-emerald-500 text-slate-950 shadow-md":"text-slate-400 hover:text-white"}`,children:[R.jsx("span",{children:"Annual Billing"}),R.jsx("span",{className:"text-[10px] uppercase tracking-wider font-extrabold bg-slate-950 text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-500/30",children:"Save"})]})]})]}),R.jsx("div",{className:"mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch",children:l.map((c,f)=>{const h=r?c.annualPrice:c.monthlyPrice;return R.jsxs("div",{className:`glass-cyber rounded-3xl p-8 border relative flex flex-col justify-between transition-all duration-300 ${c.popular?"border-emerald-500 ring-2 ring-emerald-500/30 bg-emerald-950/20 shadow-[0_0_50px_rgba(16,185,129,0.25)]":"border-slate-800 hover:border-slate-700"}`,children:[R.jsxs("div",{children:[R.jsxs("div",{className:"flex justify-between items-center mb-6",children:[R.jsx("span",{className:`text-xs font-mono font-bold px-3 py-1 rounded-full border ${c.popular?"bg-emerald-500 text-slate-950 border-emerald-400 font-extrabold":"bg-slate-900 text-slate-300 border-slate-800"}`,children:c.badge}),r&&h>0&&R.jsx("span",{className:"text-[11px] text-emerald-400 font-mono",children:"Billed annually"})]}),R.jsx("h3",{className:"text-2xl font-extrabold text-white font-heading",children:c.name}),R.jsx("p",{className:"mt-2 text-xs text-slate-400 leading-relaxed font-light",children:c.desc}),R.jsxs("div",{className:"mt-6 flex items-baseline",children:[R.jsxs("span",{className:"text-5xl font-extrabold text-white font-heading",children:["$",h]}),R.jsx("span",{className:"text-slate-400 text-sm font-medium ml-2",children:"/ month"})]}),R.jsx("p",{className:"mt-2 min-h-4 text-xs text-emerald-400",children:r&&c.monthlyPrice>0?R.jsxs(R.Fragment,{children:["Save $",12*(c.monthlyPrice-c.annualPrice)," per year vs monthly"]}):null}),R.jsx("ul",{className:"mt-8 space-y-3.5 border-t border-slate-800/80 pt-6",children:c.features.map((m,p)=>R.jsxs("li",{className:"flex items-start text-xs text-slate-300",children:[R.jsx(sM,{className:"w-4 h-4 text-emerald-400 mr-2.5 shrink-0 mt-0.5"}),R.jsx("span",{children:m})]},p))})]}),R.jsx("div",{className:"mt-10",children:R.jsxs("button",{onClick:()=>a(c.name),className:`w-full py-4 px-6 rounded-2xl font-bold text-sm transition-all ${c.popular?"bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/30 hover:scale-[1.02] active:scale-[0.98]":"bg-slate-900 text-slate-200 border border-slate-800 hover:bg-emerald-500 hover:text-slate-950 hover:border-emerald-500"}`,children:["Preview ",c.name]})})]},f)})})]}),i&&R.jsx("dialog",{"aria-label":"Demo plan preview",ref:c=>{c&&!c.open&&c.showModal()},onClose:()=>a(null),onClick:c=>{c.target===c.currentTarget&&c.currentTarget.close()},className:"plan-confirmation fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md",children:R.jsxs("div",{className:"glass-cyber rounded-3xl p-8 max-w-md w-full border border-emerald-500/40 text-center shadow-2xl animate-in fade-in zoom-in duration-200",children:[R.jsx("div",{className:"w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center border border-emerald-500/30 mb-4",children:R.jsx(op,{className:"w-8 h-8"})}),R.jsx("h3",{className:"text-2xl font-bold text-white font-heading",children:"Demo plan preview"}),R.jsxs("p",{className:"mt-2 text-sm text-slate-300",children:["Previewing the ",R.jsx("strong",{className:"text-emerald-400",children:i})," plan with ",r?"annual":"monthly"," billing."]}),R.jsx("p",{className:"mt-3 text-xs text-slate-400",children:"The demo uses preset models. No trial, payment or AI generation is started."}),R.jsx("button",{onClick:c=>{var f;c.currentTarget.closest("dialog").close(),(f=document.getElementById("playground"))==null||f.scrollIntoView()},className:"mt-6 w-full py-3 rounded-xl bg-emerald-500 text-slate-950 font-bold text-sm hover:bg-emerald-400 transition-colors",children:"Open demo studio"}),R.jsx("button",{className:"mt-3 px-4 py-3 text-slate-200",onClick:c=>c.currentTarget.closest("dialog").close(),children:"Close preview"})]})})]})}function lR(){const r=[{quote:"HyperRender 3D completely transformed our indie game pipeline. What used to take our 3D modeling team 3 days now takes 15 seconds. The quad topology output in Unreal Engine 5 is spotless.",name:"Marcus Vance",role:"Lead 3D Tech Artist at CyberForge Games",rating:5},{quote:"The 8K PBR shader diffusion quality is unbelievable. Having normal maps and roughness pre-baked for Apple Vision Pro USDZ format saved us hundreds of production hours.",name:"Elena Rostova",role:"Spatial AR Architect at Lumina VR",rating:5},{quote:"Private tenant cloud deployment was essential for our enterprise studio. Zero IP leakage, lightning fast 18ms GPU inference, and native Unity Nanite integration.",name:"David K. Chen",role:"VP of Interactive Media at Nexon Spatial Labs",rating:5}];return R.jsx("section",{className:"py-20 relative bg-[#050811]",children:R.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",children:[R.jsxs("div",{className:"text-center max-w-3xl mx-auto",children:[R.jsx("span",{className:"text-xs font-bold tracking-widest text-teal-400 uppercase px-3.5 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/30",children:"Portfolio concept"}),R.jsx("h2",{className:"mt-4 text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-heading",children:"Sample studio testimonials"})]}),R.jsx("div",{className:"mt-16 grid grid-cols-1 md:grid-cols-3 gap-8",children:r.map((e,i)=>R.jsxs("div",{className:"glass-cyber rounded-3xl p-8 border border-slate-800 relative flex flex-col justify-between",children:[R.jsxs("div",{children:[R.jsx("div",{className:"flex items-center space-x-1 text-amber-400 mb-6",children:[...Array(e.rating)].map((a,l)=>R.jsx(kM,{className:"w-4 h-4 fill-amber-400"},l))}),R.jsx(OM,{className:"w-8 h-8 text-emerald-500/20 mb-4"}),R.jsxs("p",{className:"text-slate-300 text-sm leading-relaxed font-light italic",children:['"',e.quote,'"']})]}),R.jsxs("div",{className:"mt-8 pt-6 border-t border-slate-800 flex items-center space-x-3",children:[R.jsx("div",{className:"w-10 h-10 rounded-full bg-gradient-to-tr from-emerald-500 to-cyan-500 flex items-center justify-center text-slate-950 font-bold font-mono text-sm",children:e.name.charAt(0)}),R.jsxs("div",{children:[R.jsx("h4",{className:"text-sm font-bold text-white",children:e.name}),R.jsx("p",{className:"text-xs text-slate-400",children:e.role})]})]})]},i))})]})})}function cR(){const[r,e]=pt.useState(0),i=[{q:"What can I do in the studio demo?",a:"Choose a preset model, adjust the finish and lighting, switch to wireframe and export a GLB. The demo runs locally in your browser."},{q:"How do I open a downloaded model?",a:"Import the GLB into a glTF 2.0 viewer or Blender. The JSON and TXT downloads contain settings or model information only."},{q:"How do I control a model?",a:"Drag horizontally to rotate or focus the model and use the arrow keys. The main viewers also support zoom with the plus and minus buttons or keys."},{q:"Why do I see a still image?",a:"Interactive previews require WebGL. If it is unavailable, the demo displays a static image."},{q:"Does choosing a plan start a trial?",a:"The pricing cards are examples. All previews open the same demo. There is no account, billing or cloud generation."}];return R.jsx("section",{id:"faq",className:"py-20 relative bg-[#050811]",children:R.jsxs("div",{className:"max-w-4xl mx-auto px-4 sm:px-6 lg:px-8",children:[R.jsxs("div",{className:"text-center",children:[R.jsx("span",{className:"text-xs font-bold tracking-widest text-emerald-400 uppercase px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30",children:"Frequently Asked Questions"}),R.jsx("h2",{className:"mt-4 text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-heading",children:"Got Questions? We Have Answers."})]}),R.jsx("div",{className:"mt-12 space-y-4",children:i.map((a,l)=>{const c=r===l;return R.jsxs("div",{"data-question":!0,className:"glass-cyber rounded-2xl border border-slate-800 overflow-hidden transition-all duration-200",children:[R.jsxs("button",{"aria-expanded":c,"aria-controls":`answer-${l}`,onClick:()=>e(c?null:l),className:"w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none",children:[R.jsxs("span",{className:"font-bold text-base text-white font-heading flex items-center space-x-3",children:[R.jsx(hM,{className:"w-5 h-5 text-emerald-400 shrink-0"}),R.jsx("span",{children:a.q})]}),R.jsx(oM,{className:`w-5 h-5 text-slate-400 transition-transform duration-300 ${c?"rotate-180 text-emerald-400":""}`})]}),R.jsx("div",{hidden:!c,id:`answer-${l}`,className:"px-6 pb-6 pt-1 text-sm text-slate-300 leading-relaxed border-t border-slate-800/80 font-light",children:a.a})]},l)})})]})})}function uR(){return R.jsx("footer",{className:"bg-[#03050b] border-t border-slate-800/80 pt-16 pb-12 relative",children:R.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",children:[R.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-slate-800/80",children:[R.jsxs("div",{className:"md:col-span-5 space-y-4",children:[R.jsxs("div",{className:"flex items-center space-x-3",children:[R.jsx("div",{className:"w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-cyan-500 p-0.5",children:R.jsx("div",{className:"w-full h-full bg-[#050811] rounded-[10px] flex items-center justify-center",children:R.jsx(rp,{className:"w-4 h-4 text-emerald-400"})})}),R.jsxs("span",{className:"font-bold text-xl text-white font-heading",children:["Hyper",R.jsx("span",{className:"text-emerald-400",children:"Render"})," 3D"]})]}),R.jsx("p",{className:"text-xs text-slate-400 max-w-sm leading-relaxed",children:"A portfolio demo for exploring 3D models, materials and lighting in the browser."}),R.jsxs("div",{className:"inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono",children:[R.jsx("span",{className:"w-2 h-2 rounded-full bg-emerald-400 animate-pulse"}),R.jsx("span",{children:"All Systems Operational (99.99%)"})]})]}),R.jsxs("div",{className:"md:col-span-3 space-y-3 text-xs",children:[R.jsx("h4",{className:"font-bold text-white uppercase tracking-wider font-heading mb-4",children:"Platform"}),R.jsx("a",{href:"#playground",className:"block text-slate-400 hover:text-emerald-400 transition-colors",children:"3D Mesh Studio"}),R.jsx("a",{href:"#features",className:"block text-slate-400 hover:text-emerald-400 transition-colors",children:"Concept features"}),R.jsx("a",{href:"#gallery",className:"block text-slate-400 hover:text-emerald-400 transition-colors",children:"Asset Library"}),R.jsx("a",{href:"#pricing",className:"block text-slate-400 hover:text-emerald-400 transition-colors",children:"Pricing & Plans"})]}),R.jsxs("div",{className:"md:col-span-4 space-y-4",children:[R.jsx("h4",{className:"font-bold text-white uppercase tracking-wider font-heading",children:"Developer Portfolio"}),R.jsx("p",{className:"text-xs text-slate-400",children:"Built as a flagship showcase for modern React 19 + Tailwind CSS v4 spatial web applications."}),R.jsxs("a",{href:"../index.html",className:"inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/20 text-xs font-bold transition-all",children:[R.jsx(Xv,{className:"w-4 h-4"}),R.jsx("span",{children:"Return to Portfolio Hub"})]})]})]}),R.jsxs("div",{className:"mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500",children:[R.jsx("div",{children:"© 2026 HyperRender 3D AI. Built with React 19 & Tailwind CSS v4."}),R.jsxs("div",{className:"flex items-center space-x-4",children:[R.jsx("a",{href:"#faq",children:"FAQ"}),R.jsx("span",{children:"•"}),R.jsx("a",{href:"#root",children:"Back to top ↑"})]})]})]})})}function fR(){return qS(),R.jsxs("div",{className:"min-h-screen bg-[#050811] text-slate-100 font-sans selection:bg-emerald-500/30 selection:text-emerald-200",children:[R.jsx(YM,{}),R.jsxs("main",{children:[R.jsx(eR,{}),R.jsx(aR,{}),R.jsx(sR,{}),R.jsx(rR,{}),R.jsx(oR,{}),R.jsx(lR,{}),R.jsx(cR,{})]}),R.jsx(uR,{})]})}WS.createRoot(document.getElementById("root")).render(R.jsx(pt.StrictMode,{children:R.jsx(fR,{})}));export{Cb as $,gR as A,xi as B,mt as C,vv as D,mn as E,bR as F,_R as G,_x as H,Ub as I,vR as J,xR as K,ul as L,SR as M,Sc as N,nn as O,nE as P,Wr as Q,Ed as R,_i as S,hR as T,Jo as U,wt as V,ai as W,P_ as X,Ap as Y,gx as Z,MR as _,pR as a,eu as a0,ep as a1,px as a2,Dn as a3,ou as a4,ru as a5,hu as a6,Lt as a7,$a as a8,fu as a9,ji as aa,xa as ab,QM as ac,lp as ad,yR as ae,xp as af,Ka as ag,vi as ah,sb as ai,dx as aj,dR as b,AR as c,Gr as d,TR as e,Tt as f,Z as g,sv as h,ER as i,wR as j,mR as k,Ls as l,Ch as m,R1 as n,Vi as o,si as p,Td as q,Us as r,Bb as s,ts as t,zb as u,su as v,ga as w,yp as x,Yt as y,yi as z};
