(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const d of c.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function s(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();var Kf={exports:{}},No={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Pg;function zy(){if(Pg)return No;Pg=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,c){var d=null;if(c!==void 0&&(d=""+c),l.key!==void 0&&(d=""+l.key),"key"in l){c={};for(var h in l)h!=="key"&&(c[h]=l[h])}else c=l;return l=c.ref,{$$typeof:o,type:s,key:d,ref:l!==void 0?l:null,props:c}}return No.Fragment=e,No.jsx=i,No.jsxs=i,No}var zg;function By(){return zg||(zg=1,Kf.exports=zy()),Kf.exports}var R=By(),Qf={exports:{}},ot={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Bg;function Iy(){if(Bg)return ot;Bg=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),_=Symbol.for("react.activity"),y=Symbol.iterator;function M(z){return z===null||typeof z!="object"?null:(z=y&&z[y]||z["@@iterator"],typeof z=="function"?z:null)}var A={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},C=Object.assign,b={};function g(z,se,ye){this.props=z,this.context=se,this.refs=b,this.updater=ye||A}g.prototype.isReactComponent={},g.prototype.setState=function(z,se){if(typeof z!="object"&&typeof z!="function"&&z!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,z,se,"setState")},g.prototype.forceUpdate=function(z){this.updater.enqueueForceUpdate(this,z,"forceUpdate")};function I(){}I.prototype=g.prototype;function U(z,se,ye){this.props=z,this.context=se,this.refs=b,this.updater=ye||A}var N=U.prototype=new I;N.constructor=U,C(N,g.prototype),N.isPureReactComponent=!0;var k=Array.isArray;function H(){}var B={H:null,A:null,T:null,S:null},X=Object.prototype.hasOwnProperty;function S(z,se,ye){var Ae=ye.ref;return{$$typeof:o,type:z,key:se,ref:Ae!==void 0?Ae:null,props:ye}}function E(z,se){return S(z.type,se,z.props)}function F(z){return typeof z=="object"&&z!==null&&z.$$typeof===o}function V(z){var se={"=":"=0",":":"=2"};return"$"+z.replace(/[=:]/g,function(ye){return se[ye]})}var J=/\/+/g;function ee(z,se){return typeof z=="object"&&z!==null&&z.key!=null?V(""+z.key):se.toString(36)}function ce(z){switch(z.status){case"fulfilled":return z.value;case"rejected":throw z.reason;default:switch(typeof z.status=="string"?z.then(H,H):(z.status="pending",z.then(function(se){z.status==="pending"&&(z.status="fulfilled",z.value=se)},function(se){z.status==="pending"&&(z.status="rejected",z.reason=se)})),z.status){case"fulfilled":return z.value;case"rejected":throw z.reason}}throw z}function O(z,se,ye,Ae,Ne){var ie=typeof z;(ie==="undefined"||ie==="boolean")&&(z=null);var fe=!1;if(z===null)fe=!0;else switch(ie){case"bigint":case"string":case"number":fe=!0;break;case"object":switch(z.$$typeof){case o:case e:fe=!0;break;case v:return fe=z._init,O(fe(z._payload),se,ye,Ae,Ne)}}if(fe)return Ne=Ne(z),fe=Ae===""?"."+ee(z,0):Ae,k(Ne)?(ye="",fe!=null&&(ye=fe.replace(J,"$&/")+"/"),O(Ne,se,ye,"",function(ke){return ke})):Ne!=null&&(F(Ne)&&(Ne=E(Ne,ye+(Ne.key==null||z&&z.key===Ne.key?"":(""+Ne.key).replace(J,"$&/")+"/")+fe)),se.push(Ne)),1;fe=0;var Re=Ae===""?".":Ae+":";if(k(z))for(var Be=0;Be<z.length;Be++)Ae=z[Be],ie=Re+ee(Ae,Be),fe+=O(Ae,se,ye,ie,Ne);else if(Be=M(z),typeof Be=="function")for(z=Be.call(z),Be=0;!(Ae=z.next()).done;)Ae=Ae.value,ie=Re+ee(Ae,Be++),fe+=O(Ae,se,ye,ie,Ne);else if(ie==="object"){if(typeof z.then=="function")return O(ce(z),se,ye,Ae,Ne);throw se=String(z),Error("Objects are not valid as a React child (found: "+(se==="[object Object]"?"object with keys {"+Object.keys(z).join(", ")+"}":se)+"). If you meant to render a collection of children, use an array instead.")}return fe}function $(z,se,ye){if(z==null)return z;var Ae=[],Ne=0;return O(z,Ae,"","",function(ie){return se.call(ye,ie,Ne++)}),Ae}function q(z){if(z._status===-1){var se=z._result;se=se(),se.then(function(ye){(z._status===0||z._status===-1)&&(z._status=1,z._result=ye)},function(ye){(z._status===0||z._status===-1)&&(z._status=2,z._result=ye)}),z._status===-1&&(z._status=0,z._result=se)}if(z._status===1)return z._result.default;throw z._result}var ve=typeof reportError=="function"?reportError:function(z){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var se=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof z=="object"&&z!==null&&typeof z.message=="string"?String(z.message):String(z),error:z});if(!window.dispatchEvent(se))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",z);return}console.error(z)},Me={map:$,forEach:function(z,se,ye){$(z,function(){se.apply(this,arguments)},ye)},count:function(z){var se=0;return $(z,function(){se++}),se},toArray:function(z){return $(z,function(se){return se})||[]},only:function(z){if(!F(z))throw Error("React.Children.only expected to receive a single React element child.");return z}};return ot.Activity=_,ot.Children=Me,ot.Component=g,ot.Fragment=i,ot.Profiler=l,ot.PureComponent=U,ot.StrictMode=s,ot.Suspense=m,ot.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=B,ot.__COMPILER_RUNTIME={__proto__:null,c:function(z){return B.H.useMemoCache(z)}},ot.cache=function(z){return function(){return z.apply(null,arguments)}},ot.cacheSignal=function(){return null},ot.cloneElement=function(z,se,ye){if(z==null)throw Error("The argument must be a React element, but you passed "+z+".");var Ae=C({},z.props),Ne=z.key;if(se!=null)for(ie in se.key!==void 0&&(Ne=""+se.key),se)!X.call(se,ie)||ie==="key"||ie==="__self"||ie==="__source"||ie==="ref"&&se.ref===void 0||(Ae[ie]=se[ie]);var ie=arguments.length-2;if(ie===1)Ae.children=ye;else if(1<ie){for(var fe=Array(ie),Re=0;Re<ie;Re++)fe[Re]=arguments[Re+2];Ae.children=fe}return S(z.type,Ne,Ae)},ot.createContext=function(z){return z={$$typeof:d,_currentValue:z,_currentValue2:z,_threadCount:0,Provider:null,Consumer:null},z.Provider=z,z.Consumer={$$typeof:c,_context:z},z},ot.createElement=function(z,se,ye){var Ae,Ne={},ie=null;if(se!=null)for(Ae in se.key!==void 0&&(ie=""+se.key),se)X.call(se,Ae)&&Ae!=="key"&&Ae!=="__self"&&Ae!=="__source"&&(Ne[Ae]=se[Ae]);var fe=arguments.length-2;if(fe===1)Ne.children=ye;else if(1<fe){for(var Re=Array(fe),Be=0;Be<fe;Be++)Re[Be]=arguments[Be+2];Ne.children=Re}if(z&&z.defaultProps)for(Ae in fe=z.defaultProps,fe)Ne[Ae]===void 0&&(Ne[Ae]=fe[Ae]);return S(z,ie,Ne)},ot.createRef=function(){return{current:null}},ot.forwardRef=function(z){return{$$typeof:h,render:z}},ot.isValidElement=F,ot.lazy=function(z){return{$$typeof:v,_payload:{_status:-1,_result:z},_init:q}},ot.memo=function(z,se){return{$$typeof:p,type:z,compare:se===void 0?null:se}},ot.startTransition=function(z){var se=B.T,ye={};B.T=ye;try{var Ae=z(),Ne=B.S;Ne!==null&&Ne(ye,Ae),typeof Ae=="object"&&Ae!==null&&typeof Ae.then=="function"&&Ae.then(H,ve)}catch(ie){ve(ie)}finally{se!==null&&ye.types!==null&&(se.types=ye.types),B.T=se}},ot.unstable_useCacheRefresh=function(){return B.H.useCacheRefresh()},ot.use=function(z){return B.H.use(z)},ot.useActionState=function(z,se,ye){return B.H.useActionState(z,se,ye)},ot.useCallback=function(z,se){return B.H.useCallback(z,se)},ot.useContext=function(z){return B.H.useContext(z)},ot.useDebugValue=function(){},ot.useDeferredValue=function(z,se){return B.H.useDeferredValue(z,se)},ot.useEffect=function(z,se){return B.H.useEffect(z,se)},ot.useEffectEvent=function(z){return B.H.useEffectEvent(z)},ot.useId=function(){return B.H.useId()},ot.useImperativeHandle=function(z,se,ye){return B.H.useImperativeHandle(z,se,ye)},ot.useInsertionEffect=function(z,se){return B.H.useInsertionEffect(z,se)},ot.useLayoutEffect=function(z,se){return B.H.useLayoutEffect(z,se)},ot.useMemo=function(z,se){return B.H.useMemo(z,se)},ot.useOptimistic=function(z,se){return B.H.useOptimistic(z,se)},ot.useReducer=function(z,se,ye){return B.H.useReducer(z,se,ye)},ot.useRef=function(z){return B.H.useRef(z)},ot.useState=function(z){return B.H.useState(z)},ot.useSyncExternalStore=function(z,se,ye){return B.H.useSyncExternalStore(z,se,ye)},ot.useTransition=function(){return B.H.useTransition()},ot.version="19.2.8",ot}var Ig;function Ah(){return Ig||(Ig=1,Qf.exports=Iy()),Qf.exports}var At=Ah(),Jf={exports:{}},Uo={},$f={exports:{}},ed={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Fg;function Fy(){return Fg||(Fg=1,(function(o){function e(O,$){var q=O.length;O.push($);e:for(;0<q;){var ve=q-1>>>1,Me=O[ve];if(0<l(Me,$))O[ve]=$,O[q]=Me,q=ve;else break e}}function i(O){return O.length===0?null:O[0]}function s(O){if(O.length===0)return null;var $=O[0],q=O.pop();if(q!==$){O[0]=q;e:for(var ve=0,Me=O.length,z=Me>>>1;ve<z;){var se=2*(ve+1)-1,ye=O[se],Ae=se+1,Ne=O[Ae];if(0>l(ye,q))Ae<Me&&0>l(Ne,ye)?(O[ve]=Ne,O[Ae]=q,ve=Ae):(O[ve]=ye,O[se]=q,ve=se);else if(Ae<Me&&0>l(Ne,q))O[ve]=Ne,O[Ae]=q,ve=Ae;else break e}}return $}function l(O,$){var q=O.sortIndex-$.sortIndex;return q!==0?q:O.id-$.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;o.unstable_now=function(){return c.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var m=[],p=[],v=1,_=null,y=3,M=!1,A=!1,C=!1,b=!1,g=typeof setTimeout=="function"?setTimeout:null,I=typeof clearTimeout=="function"?clearTimeout:null,U=typeof setImmediate<"u"?setImmediate:null;function N(O){for(var $=i(p);$!==null;){if($.callback===null)s(p);else if($.startTime<=O)s(p),$.sortIndex=$.expirationTime,e(m,$);else break;$=i(p)}}function k(O){if(C=!1,N(O),!A)if(i(m)!==null)A=!0,H||(H=!0,V());else{var $=i(p);$!==null&&ce(k,$.startTime-O)}}var H=!1,B=-1,X=5,S=-1;function E(){return b?!0:!(o.unstable_now()-S<X)}function F(){if(b=!1,H){var O=o.unstable_now();S=O;var $=!0;try{e:{A=!1,C&&(C=!1,I(B),B=-1),M=!0;var q=y;try{t:{for(N(O),_=i(m);_!==null&&!(_.expirationTime>O&&E());){var ve=_.callback;if(typeof ve=="function"){_.callback=null,y=_.priorityLevel;var Me=ve(_.expirationTime<=O);if(O=o.unstable_now(),typeof Me=="function"){_.callback=Me,N(O),$=!0;break t}_===i(m)&&s(m),N(O)}else s(m);_=i(m)}if(_!==null)$=!0;else{var z=i(p);z!==null&&ce(k,z.startTime-O),$=!1}}break e}finally{_=null,y=q,M=!1}$=void 0}}finally{$?V():H=!1}}}var V;if(typeof U=="function")V=function(){U(F)};else if(typeof MessageChannel<"u"){var J=new MessageChannel,ee=J.port2;J.port1.onmessage=F,V=function(){ee.postMessage(null)}}else V=function(){g(F,0)};function ce(O,$){B=g(function(){O(o.unstable_now())},$)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(O){O.callback=null},o.unstable_forceFrameRate=function(O){0>O||125<O?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):X=0<O?Math.floor(1e3/O):5},o.unstable_getCurrentPriorityLevel=function(){return y},o.unstable_next=function(O){switch(y){case 1:case 2:case 3:var $=3;break;default:$=y}var q=y;y=$;try{return O()}finally{y=q}},o.unstable_requestPaint=function(){b=!0},o.unstable_runWithPriority=function(O,$){switch(O){case 1:case 2:case 3:case 4:case 5:break;default:O=3}var q=y;y=O;try{return $()}finally{y=q}},o.unstable_scheduleCallback=function(O,$,q){var ve=o.unstable_now();switch(typeof q=="object"&&q!==null?(q=q.delay,q=typeof q=="number"&&0<q?ve+q:ve):q=ve,O){case 1:var Me=-1;break;case 2:Me=250;break;case 5:Me=1073741823;break;case 4:Me=1e4;break;default:Me=5e3}return Me=q+Me,O={id:v++,callback:$,priorityLevel:O,startTime:q,expirationTime:Me,sortIndex:-1},q>ve?(O.sortIndex=q,e(p,O),i(m)===null&&O===i(p)&&(C?(I(B),B=-1):C=!0,ce(k,q-ve))):(O.sortIndex=Me,e(m,O),A||M||(A=!0,H||(H=!0,V()))),O},o.unstable_shouldYield=E,o.unstable_wrapCallback=function(O){var $=y;return function(){var q=y;y=$;try{return O.apply(this,arguments)}finally{y=q}}}})(ed)),ed}var Hg;function Hy(){return Hg||(Hg=1,$f.exports=Fy()),$f.exports}var td={exports:{}},Cn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Gg;function Gy(){if(Gg)return Cn;Gg=1;var o=Ah();function e(m){var p="https://react.dev/errors/"+m;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)p+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+m+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal");function c(m,p,v){var _=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:_==null?null:""+_,children:m,containerInfo:p,implementation:v}}var d=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function h(m,p){if(m==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return Cn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Cn.createPortal=function(m,p){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(e(299));return c(m,p,null,v)},Cn.flushSync=function(m){var p=d.T,v=s.p;try{if(d.T=null,s.p=2,m)return m()}finally{d.T=p,s.p=v,s.d.f()}},Cn.preconnect=function(m,p){typeof m=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,s.d.C(m,p))},Cn.prefetchDNS=function(m){typeof m=="string"&&s.d.D(m)},Cn.preinit=function(m,p){if(typeof m=="string"&&p&&typeof p.as=="string"){var v=p.as,_=h(v,p.crossOrigin),y=typeof p.integrity=="string"?p.integrity:void 0,M=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;v==="style"?s.d.S(m,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:_,integrity:y,fetchPriority:M}):v==="script"&&s.d.X(m,{crossOrigin:_,integrity:y,fetchPriority:M,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},Cn.preinitModule=function(m,p){if(typeof m=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var v=h(p.as,p.crossOrigin);s.d.M(m,{crossOrigin:v,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0})}}else p==null&&s.d.M(m)},Cn.preload=function(m,p){if(typeof m=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var v=p.as,_=h(v,p.crossOrigin);s.d.L(m,v,{crossOrigin:_,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},Cn.preloadModule=function(m,p){if(typeof m=="string")if(p){var v=h(p.as,p.crossOrigin);s.d.m(m,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:v,integrity:typeof p.integrity=="string"?p.integrity:void 0})}else s.d.m(m)},Cn.requestFormReset=function(m){s.d.r(m)},Cn.unstable_batchedUpdates=function(m,p){return m(p)},Cn.useFormState=function(m,p,v){return d.H.useFormState(m,p,v)},Cn.useFormStatus=function(){return d.H.useHostTransitionStatus()},Cn.version="19.2.8",Cn}var Vg;function Vy(){if(Vg)return td.exports;Vg=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),td.exports=Gy(),td.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var kg;function ky(){if(kg)return Uo;kg=1;var o=Hy(),e=Ah(),i=Vy();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function c(t){var n=t,a=t;if(t.alternate)for(;n.return;)n=n.return;else{t=n;do n=t,(n.flags&4098)!==0&&(a=n.return),t=n.return;while(t)}return n.tag===3?a:null}function d(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function h(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function m(t){if(c(t)!==t)throw Error(s(188))}function p(t){var n=t.alternate;if(!n){if(n=c(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var u=a.return;if(u===null)break;var f=u.alternate;if(f===null){if(r=u.return,r!==null){a=r;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===a)return m(u),t;if(f===r)return m(u),n;f=f.sibling}throw Error(s(188))}if(a.return!==r.return)a=u,r=f;else{for(var x=!1,w=u.child;w;){if(w===a){x=!0,a=u,r=f;break}if(w===r){x=!0,r=u,a=f;break}w=w.sibling}if(!x){for(w=f.child;w;){if(w===a){x=!0,a=f,r=u;break}if(w===r){x=!0,r=f,a=u;break}w=w.sibling}if(!x)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}var _=Object.assign,y=Symbol.for("react.element"),M=Symbol.for("react.transitional.element"),A=Symbol.for("react.portal"),C=Symbol.for("react.fragment"),b=Symbol.for("react.strict_mode"),g=Symbol.for("react.profiler"),I=Symbol.for("react.consumer"),U=Symbol.for("react.context"),N=Symbol.for("react.forward_ref"),k=Symbol.for("react.suspense"),H=Symbol.for("react.suspense_list"),B=Symbol.for("react.memo"),X=Symbol.for("react.lazy"),S=Symbol.for("react.activity"),E=Symbol.for("react.memo_cache_sentinel"),F=Symbol.iterator;function V(t){return t===null||typeof t!="object"?null:(t=F&&t[F]||t["@@iterator"],typeof t=="function"?t:null)}var J=Symbol.for("react.client.reference");function ee(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===J?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case C:return"Fragment";case g:return"Profiler";case b:return"StrictMode";case k:return"Suspense";case H:return"SuspenseList";case S:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case A:return"Portal";case U:return t.displayName||"Context";case I:return(t._context.displayName||"Context")+".Consumer";case N:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case B:return n=t.displayName||null,n!==null?n:ee(t.type)||"Memo";case X:n=t._payload,t=t._init;try{return ee(t(n))}catch{}}return null}var ce=Array.isArray,O=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,$=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,q={pending:!1,data:null,method:null,action:null},ve=[],Me=-1;function z(t){return{current:t}}function se(t){0>Me||(t.current=ve[Me],ve[Me]=null,Me--)}function ye(t,n){Me++,ve[Me]=t.current,t.current=n}var Ae=z(null),Ne=z(null),ie=z(null),fe=z(null);function Re(t,n){switch(ye(ie,n),ye(Ne,t),ye(Ae,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?ag(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=ag(n),t=sg(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}se(Ae),ye(Ae,t)}function Be(){se(Ae),se(Ne),se(ie)}function ke(t){t.memoizedState!==null&&ye(fe,t);var n=Ae.current,a=sg(n,t.type);n!==a&&(ye(Ne,t),ye(Ae,a))}function ct(t){Ne.current===t&&(se(Ae),se(Ne)),fe.current===t&&(se(fe),Ro._currentValue=q)}var Jt,P;function at(t){if(Jt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Jt=n&&n[1]||"",P=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Jt+t+P}var et=!1;function Qe(t,n){if(!t||et)return"";et=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var ge=function(){throw Error()};if(Object.defineProperty(ge.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(ge,[])}catch(ue){var re=ue}Reflect.construct(t,[],ge)}else{try{ge.call()}catch(ue){re=ue}t.call(ge.prototype)}}else{try{throw Error()}catch(ue){re=ue}(ge=t())&&typeof ge.catch=="function"&&ge.catch(function(){})}}catch(ue){if(ue&&re&&typeof ue.stack=="string")return[ue.stack,re.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=r.DetermineComponentFrameRoot(),x=f[0],w=f[1];if(x&&w){var G=x.split(`
`),ne=w.split(`
`);for(u=r=0;r<G.length&&!G[r].includes("DetermineComponentFrameRoot");)r++;for(;u<ne.length&&!ne[u].includes("DetermineComponentFrameRoot");)u++;if(r===G.length||u===ne.length)for(r=G.length-1,u=ne.length-1;1<=r&&0<=u&&G[r]!==ne[u];)u--;for(;1<=r&&0<=u;r--,u--)if(G[r]!==ne[u]){if(r!==1||u!==1)do if(r--,u--,0>u||G[r]!==ne[u]){var he=`
`+G[r].replace(" at new "," at ");return t.displayName&&he.includes("<anonymous>")&&(he=he.replace("<anonymous>",t.displayName)),he}while(1<=r&&0<=u);break}}}finally{et=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?at(a):""}function Fe(t,n){switch(t.tag){case 26:case 27:case 5:return at(t.type);case 16:return at("Lazy");case 13:return t.child!==n&&n!==null?at("Suspense Fallback"):at("Suspense");case 19:return at("SuspenseList");case 0:case 15:return Qe(t.type,!1);case 11:return Qe(t.type.render,!1);case 1:return Qe(t.type,!0);case 31:return at("Activity");default:return""}}function bt(t){try{var n="",a=null;do n+=Fe(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var Ge=Object.prototype.hasOwnProperty,st=o.unstable_scheduleCallback,en=o.unstable_cancelCallback,$t=o.unstable_shouldYield,L=o.unstable_requestPaint,T=o.unstable_now,ae=o.unstable_getCurrentPriorityLevel,pe=o.unstable_ImmediatePriority,Se=o.unstable_UserBlockingPriority,de=o.unstable_NormalPriority,Ze=o.unstable_LowPriority,we=o.unstable_IdlePriority,qe=o.log,Ye=o.unstable_setDisableYieldValue,Ee=null,Ce=null;function Ke(t){if(typeof qe=="function"&&Ye(t),Ce&&typeof Ce.setStrictMode=="function")try{Ce.setStrictMode(Ee,t)}catch{}}var ze=Math.clz32?Math.clz32:W,Ue=Math.log,lt=Math.LN2;function W(t){return t>>>=0,t===0?32:31-(Ue(t)/lt|0)|0}var Te=256,De=262144,Ie=4194304;function be(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function _e(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var u=0,f=t.suspendedLanes,x=t.pingedLanes;t=t.warmLanes;var w=r&134217727;return w!==0?(r=w&~f,r!==0?u=be(r):(x&=w,x!==0?u=be(x):a||(a=w&~t,a!==0&&(u=be(a))))):(w=r&~f,w!==0?u=be(w):x!==0?u=be(x):a||(a=r&~t,a!==0&&(u=be(a)))),u===0?0:n!==0&&n!==u&&(n&f)===0&&(f=u&-u,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:u}function He(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function rt(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Pt(){var t=Ie;return Ie<<=1,(Ie&62914560)===0&&(Ie=4194304),t}function Et(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function On(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function ai(t,n,a,r,u,f){var x=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var w=t.entanglements,G=t.expirationTimes,ne=t.hiddenUpdates;for(a=x&~a;0<a;){var he=31-ze(a),ge=1<<he;w[he]=0,G[he]=-1;var re=ne[he];if(re!==null)for(ne[he]=null,he=0;he<re.length;he++){var ue=re[he];ue!==null&&(ue.lane&=-536870913)}a&=~ge}r!==0&&Hr(t,r,0),f!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=f&~(x&~n))}function Hr(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-ze(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function Ri(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-ze(a),u=1<<r;u&n|t[r]&n&&(t[r]|=n),a&=~u}}function ws(t,n){var a=n&-n;return a=(a&42)!==0?1:Cs(a),(a&(t.suspendedLanes|n))!==0?0:a}function Cs(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Ds(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Za(){var t=$.p;return t!==0?t:(t=window.event,t===void 0?32:wg(t.type))}function Gr(t,n){var a=$.p;try{return $.p=t,n()}finally{$.p=a}}var qn=Math.random().toString(36).slice(2),on="__reactFiber$"+qn,Mn="__reactProps$"+qn,ha="__reactContainer$"+qn,Vr="__reactEvents$"+qn,kc="__reactListeners$"+qn,jc="__reactHandles$"+qn,el="__reactResources$"+qn,Ka="__reactMarker$"+qn;function D(t){delete t[on],delete t[Mn],delete t[Vr],delete t[kc],delete t[jc]}function Y(t){var n=t[on];if(n)return n;for(var a=t.parentNode;a;){if(n=a[ha]||a[on]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=dg(t);t!==null;){if(a=t[on])return a;t=dg(t)}return n}t=a,a=t.parentNode}return null}function oe(t){if(t=t[on]||t[ha]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function le(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function K(t){var n=t[el];return n||(n=t[el]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function xe(t){t[Ka]=!0}var Le=new Set,je={};function Pe(t,n){Je(t,n),Je(t+"Capture",n)}function Je(t,n){for(je[t]=n,t=0;t<n.length;t++)Le.add(n[t])}var it=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),$e={},pt={};function Lt(t){return Ge.call(pt,t)?!0:Ge.call($e,t)?!1:it.test(t)?pt[t]=!0:($e[t]=!0,!1)}function jt(t,n,a){if(Lt(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,""+a)}}function Ot(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,""+a)}}function mt(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,""+r)}}function Xe(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function qt(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Tt(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var u=r.get,f=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(x){a=""+x,f.call(this,x)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(x){a=""+x},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function bn(t){if(!t._valueTracker){var n=qt(t)?"checked":"value";t._valueTracker=Tt(t,n,""+t[n])}}function Hi(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=qt(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}function vn(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}var Qa=/[\n"\\]/g;function vt(t){return t.replace(Qa,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function wn(t,n,a,r,u,f,x,w){t.name="",x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"?t.type=x:t.removeAttribute("type"),n!=null?x==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+Xe(n)):t.value!==""+Xe(n)&&(t.value=""+Xe(n)):x!=="submit"&&x!=="reset"||t.removeAttribute("value"),n!=null?hn(t,x,Xe(n)):a!=null?hn(t,x,Xe(a)):r!=null&&t.removeAttribute("value"),u==null&&f!=null&&(t.defaultChecked=!!f),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),w!=null&&typeof w!="function"&&typeof w!="symbol"&&typeof w!="boolean"?t.name=""+Xe(w):t.removeAttribute("name")}function Pn(t,n,a,r,u,f,x,w){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){bn(t);return}a=a!=null?""+Xe(a):"",n=n!=null?""+Xe(n):a,w||n===t.value||(t.value=n),t.defaultValue=n}r=r??u,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=w?t.checked:!!r,t.defaultChecked=!!r,x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"&&(t.name=x),bn(t)}function hn(t,n,a){n==="number"&&vn(t.ownerDocument)===t||t.defaultValue===""+a||(t.defaultValue=""+a)}function an(t,n,a,r){if(t=t.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<t.length;a++)u=n.hasOwnProperty("$"+t[a].value),t[a].selected!==u&&(t[a].selected=u),u&&r&&(t[a].defaultSelected=!0)}else{for(a=""+Xe(a),n=null,u=0;u<t.length;u++){if(t[u].value===a){t[u].selected=!0,r&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function Ns(t,n,a){if(n!=null&&(n=""+Xe(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+Xe(a):""}function wi(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(ce(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=Xe(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),bn(t)}function Us(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var Nv=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function tp(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||Nv.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function np(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="");for(var u in n)r=n[u],n.hasOwnProperty(u)&&a[u]!==r&&tp(t,u,r)}else for(var f in n)n.hasOwnProperty(f)&&tp(t,f,n[f])}function Xc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Uv=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Lv=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function tl(t){return Lv.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Gi(){}var Wc=null;function qc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Ls=null,Os=null;function ip(t){var n=oe(t);if(n&&(t=n.stateNode)){var a=t[Mn]||null;e:switch(t=n.stateNode,n.type){case"input":if(wn(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+vt(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var u=r[Mn]||null;if(!u)throw Error(s(90));wn(r,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&Hi(r)}break e;case"textarea":Ns(t,a.value,a.defaultValue);break e;case"select":n=a.value,n!=null&&an(t,!!a.multiple,n,!1)}}}var Yc=!1;function ap(t,n,a){if(Yc)return t(n,a);Yc=!0;try{var r=t(n);return r}finally{if(Yc=!1,(Ls!==null||Os!==null)&&(Vl(),Ls&&(n=Ls,t=Os,Os=Ls=null,ip(n),t)))for(n=0;n<t.length;n++)ip(t[n])}}function kr(t,n){var a=t.stateNode;if(a===null)return null;var r=a[Mn]||null;if(r===null)return null;a=r[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break e;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var Vi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Zc=!1;if(Vi)try{var jr={};Object.defineProperty(jr,"passive",{get:function(){Zc=!0}}),window.addEventListener("test",jr,jr),window.removeEventListener("test",jr,jr)}catch{Zc=!1}var pa=null,Kc=null,nl=null;function sp(){if(nl)return nl;var t,n=Kc,a=n.length,r,u="value"in pa?pa.value:pa.textContent,f=u.length;for(t=0;t<a&&n[t]===u[t];t++);var x=a-t;for(r=1;r<=x&&n[a-r]===u[f-r];r++);return nl=u.slice(t,1<r?1-r:void 0)}function il(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function al(){return!0}function rp(){return!1}function Hn(t){function n(a,r,u,f,x){this._reactName=a,this._targetInst=u,this.type=r,this.nativeEvent=f,this.target=x,this.currentTarget=null;for(var w in t)t.hasOwnProperty(w)&&(a=t[w],this[w]=a?a(f):f[w]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?al:rp,this.isPropagationStopped=rp,this}return _(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=al)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=al)},persist:function(){},isPersistent:al}),n}var Ja={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},sl=Hn(Ja),Xr=_({},Ja,{view:0,detail:0}),Ov=Hn(Xr),Qc,Jc,Wr,rl=_({},Xr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:eu,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Wr&&(Wr&&t.type==="mousemove"?(Qc=t.screenX-Wr.screenX,Jc=t.screenY-Wr.screenY):Jc=Qc=0,Wr=t),Qc)},movementY:function(t){return"movementY"in t?t.movementY:Jc}}),op=Hn(rl),Pv=_({},rl,{dataTransfer:0}),zv=Hn(Pv),Bv=_({},Xr,{relatedTarget:0}),$c=Hn(Bv),Iv=_({},Ja,{animationName:0,elapsedTime:0,pseudoElement:0}),Fv=Hn(Iv),Hv=_({},Ja,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Gv=Hn(Hv),Vv=_({},Ja,{data:0}),lp=Hn(Vv),kv={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},jv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Xv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Wv(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=Xv[t])?!!n[t]:!1}function eu(){return Wv}var qv=_({},Xr,{key:function(t){if(t.key){var n=kv[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=il(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?jv[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:eu,charCode:function(t){return t.type==="keypress"?il(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?il(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Yv=Hn(qv),Zv=_({},rl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),cp=Hn(Zv),Kv=_({},Xr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:eu}),Qv=Hn(Kv),Jv=_({},Ja,{propertyName:0,elapsedTime:0,pseudoElement:0}),$v=Hn(Jv),ex=_({},rl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),tx=Hn(ex),nx=_({},Ja,{newState:0,oldState:0}),ix=Hn(nx),ax=[9,13,27,32],tu=Vi&&"CompositionEvent"in window,qr=null;Vi&&"documentMode"in document&&(qr=document.documentMode);var sx=Vi&&"TextEvent"in window&&!qr,up=Vi&&(!tu||qr&&8<qr&&11>=qr),fp=" ",dp=!1;function hp(t,n){switch(t){case"keyup":return ax.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function pp(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Ps=!1;function rx(t,n){switch(t){case"compositionend":return pp(n);case"keypress":return n.which!==32?null:(dp=!0,fp);case"textInput":return t=n.data,t===fp&&dp?null:t;default:return null}}function ox(t,n){if(Ps)return t==="compositionend"||!tu&&hp(t,n)?(t=sp(),nl=Kc=pa=null,Ps=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return up&&n.locale!=="ko"?null:n.data;default:return null}}var lx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function mp(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!lx[t.type]:n==="textarea"}function gp(t,n,a,r){Ls?Os?Os.push(r):Os=[r]:Ls=r,n=Zl(n,"onChange"),0<n.length&&(a=new sl("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var Yr=null,Zr=null;function cx(t){J0(t,0)}function ol(t){var n=le(t);if(Hi(n))return t}function _p(t,n){if(t==="change")return n}var vp=!1;if(Vi){var nu;if(Vi){var iu="oninput"in document;if(!iu){var xp=document.createElement("div");xp.setAttribute("oninput","return;"),iu=typeof xp.oninput=="function"}nu=iu}else nu=!1;vp=nu&&(!document.documentMode||9<document.documentMode)}function yp(){Yr&&(Yr.detachEvent("onpropertychange",Sp),Zr=Yr=null)}function Sp(t){if(t.propertyName==="value"&&ol(Zr)){var n=[];gp(n,Zr,t,qc(t)),ap(cx,n)}}function ux(t,n,a){t==="focusin"?(yp(),Yr=n,Zr=a,Yr.attachEvent("onpropertychange",Sp)):t==="focusout"&&yp()}function fx(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return ol(Zr)}function dx(t,n){if(t==="click")return ol(n)}function hx(t,n){if(t==="input"||t==="change")return ol(n)}function px(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var Yn=typeof Object.is=="function"?Object.is:px;function Kr(t,n){if(Yn(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var u=a[r];if(!Ge.call(n,u)||!Yn(t[u],n[u]))return!1}return!0}function Mp(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function bp(t,n){var a=Mp(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Mp(a)}}function Ep(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Ep(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Tp(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=vn(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=vn(t.document)}return n}function au(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var mx=Vi&&"documentMode"in document&&11>=document.documentMode,zs=null,su=null,Qr=null,ru=!1;function Ap(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;ru||zs==null||zs!==vn(r)||(r=zs,"selectionStart"in r&&au(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Qr&&Kr(Qr,r)||(Qr=r,r=Zl(su,"onSelect"),0<r.length&&(n=new sl("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=zs)))}function $a(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var Bs={animationend:$a("Animation","AnimationEnd"),animationiteration:$a("Animation","AnimationIteration"),animationstart:$a("Animation","AnimationStart"),transitionrun:$a("Transition","TransitionRun"),transitionstart:$a("Transition","TransitionStart"),transitioncancel:$a("Transition","TransitionCancel"),transitionend:$a("Transition","TransitionEnd")},ou={},Rp={};Vi&&(Rp=document.createElement("div").style,"AnimationEvent"in window||(delete Bs.animationend.animation,delete Bs.animationiteration.animation,delete Bs.animationstart.animation),"TransitionEvent"in window||delete Bs.transitionend.transition);function es(t){if(ou[t])return ou[t];if(!Bs[t])return t;var n=Bs[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Rp)return ou[t]=n[a];return t}var wp=es("animationend"),Cp=es("animationiteration"),Dp=es("animationstart"),gx=es("transitionrun"),_x=es("transitionstart"),vx=es("transitioncancel"),Np=es("transitionend"),Up=new Map,lu="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");lu.push("scrollEnd");function _i(t,n){Up.set(t,n),Pe(n,[t])}var ll=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},si=[],Is=0,cu=0;function cl(){for(var t=Is,n=cu=Is=0;n<t;){var a=si[n];si[n++]=null;var r=si[n];si[n++]=null;var u=si[n];si[n++]=null;var f=si[n];if(si[n++]=null,r!==null&&u!==null){var x=r.pending;x===null?u.next=u:(u.next=x.next,x.next=u),r.pending=u}f!==0&&Lp(a,u,f)}}function ul(t,n,a,r){si[Is++]=t,si[Is++]=n,si[Is++]=a,si[Is++]=r,cu|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function uu(t,n,a,r){return ul(t,n,a,r),fl(t)}function ts(t,n){return ul(t,null,null,n),fl(t)}function Lp(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var u=!1,f=t.return;f!==null;)f.childLanes|=a,r=f.alternate,r!==null&&(r.childLanes|=a),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(u=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,u&&n!==null&&(u=31-ze(a),t=f.hiddenUpdates,r=t[u],r===null?t[u]=[n]:r.push(n),n.lane=a|536870912),f):null}function fl(t){if(50<yo)throw yo=0,yf=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var Fs={};function xx(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Zn(t,n,a,r){return new xx(t,n,a,r)}function fu(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ki(t,n){var a=t.alternate;return a===null?(a=Zn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&65011712,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Op(t,n){t.flags&=65011714;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function dl(t,n,a,r,u,f){var x=0;if(r=t,typeof t=="function")fu(t)&&(x=1);else if(typeof t=="string")x=Ey(t,a,Ae.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(t){case S:return t=Zn(31,a,n,u),t.elementType=S,t.lanes=f,t;case C:return ns(a.children,u,f,n);case b:x=8,u|=24;break;case g:return t=Zn(12,a,n,u|2),t.elementType=g,t.lanes=f,t;case k:return t=Zn(13,a,n,u),t.elementType=k,t.lanes=f,t;case H:return t=Zn(19,a,n,u),t.elementType=H,t.lanes=f,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case U:x=10;break e;case I:x=9;break e;case N:x=11;break e;case B:x=14;break e;case X:x=16,r=null;break e}x=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=Zn(x,a,n,u),n.elementType=t,n.type=r,n.lanes=f,n}function ns(t,n,a,r){return t=Zn(7,t,r,n),t.lanes=a,t}function du(t,n,a){return t=Zn(6,t,null,n),t.lanes=a,t}function Pp(t){var n=Zn(18,null,null,0);return n.stateNode=t,n}function hu(t,n,a){return n=Zn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var zp=new WeakMap;function ri(t,n){if(typeof t=="object"&&t!==null){var a=zp.get(t);return a!==void 0?a:(n={value:t,source:n,stack:bt(n)},zp.set(t,n),n)}return{value:t,source:n,stack:bt(n)}}var Hs=[],Gs=0,hl=null,Jr=0,oi=[],li=0,ma=null,Ci=1,Di="";function ji(t,n){Hs[Gs++]=Jr,Hs[Gs++]=hl,hl=t,Jr=n}function Bp(t,n,a){oi[li++]=Ci,oi[li++]=Di,oi[li++]=ma,ma=t;var r=Ci;t=Di;var u=32-ze(r)-1;r&=~(1<<u),a+=1;var f=32-ze(n)+u;if(30<f){var x=u-u%5;f=(r&(1<<x)-1).toString(32),r>>=x,u-=x,Ci=1<<32-ze(n)+u|a<<u|r,Di=f+t}else Ci=1<<f|a<<u|r,Di=t}function pu(t){t.return!==null&&(ji(t,1),Bp(t,1,0))}function mu(t){for(;t===hl;)hl=Hs[--Gs],Hs[Gs]=null,Jr=Hs[--Gs],Hs[Gs]=null;for(;t===ma;)ma=oi[--li],oi[li]=null,Di=oi[--li],oi[li]=null,Ci=oi[--li],oi[li]=null}function Ip(t,n){oi[li++]=Ci,oi[li++]=Di,oi[li++]=ma,Ci=n.id,Di=n.overflow,ma=t}var En=null,Yt=null,Mt=!1,ga=null,ci=!1,gu=Error(s(519));function _a(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw $r(ri(n,t)),gu}function Fp(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[on]=t,n[Mn]=r,a){case"dialog":_t("cancel",n),_t("close",n);break;case"iframe":case"object":case"embed":_t("load",n);break;case"video":case"audio":for(a=0;a<Mo.length;a++)_t(Mo[a],n);break;case"source":_t("error",n);break;case"img":case"image":case"link":_t("error",n),_t("load",n);break;case"details":_t("toggle",n);break;case"input":_t("invalid",n),Pn(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":_t("invalid",n);break;case"textarea":_t("invalid",n),wi(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||ng(n.textContent,a)?(r.popover!=null&&(_t("beforetoggle",n),_t("toggle",n)),r.onScroll!=null&&_t("scroll",n),r.onScrollEnd!=null&&_t("scrollend",n),r.onClick!=null&&(n.onclick=Gi),n=!0):n=!1,n||_a(t,!0)}function Hp(t){for(En=t.return;En;)switch(En.tag){case 5:case 31:case 13:ci=!1;return;case 27:case 3:ci=!0;return;default:En=En.return}}function Vs(t){if(t!==En)return!1;if(!Mt)return Hp(t),Mt=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Pf(t.type,t.memoizedProps)),a=!a),a&&Yt&&_a(t),Hp(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Yt=fg(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Yt=fg(t)}else n===27?(n=Yt,Na(t.type)?(t=Hf,Hf=null,Yt=t):Yt=n):Yt=En?fi(t.stateNode.nextSibling):null;return!0}function is(){Yt=En=null,Mt=!1}function _u(){var t=ga;return t!==null&&(jn===null?jn=t:jn.push.apply(jn,t),ga=null),t}function $r(t){ga===null?ga=[t]:ga.push(t)}var vu=z(null),as=null,Xi=null;function va(t,n,a){ye(vu,n._currentValue),n._currentValue=a}function Wi(t){t._currentValue=vu.current,se(vu)}function xu(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function yu(t,n,a,r){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var f=u.dependencies;if(f!==null){var x=u.child;f=f.firstContext;e:for(;f!==null;){var w=f;f=u;for(var G=0;G<n.length;G++)if(w.context===n[G]){f.lanes|=a,w=f.alternate,w!==null&&(w.lanes|=a),xu(f.return,a,t),r||(x=null);break e}f=w.next}}else if(u.tag===18){if(x=u.return,x===null)throw Error(s(341));x.lanes|=a,f=x.alternate,f!==null&&(f.lanes|=a),xu(x,a,t),x=null}else x=u.child;if(x!==null)x.return=u;else for(x=u;x!==null;){if(x===t){x=null;break}if(u=x.sibling,u!==null){u.return=x.return,x=u;break}x=x.return}u=x}}function ks(t,n,a,r){t=null;for(var u=n,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var x=u.alternate;if(x===null)throw Error(s(387));if(x=x.memoizedProps,x!==null){var w=u.type;Yn(u.pendingProps.value,x.value)||(t!==null?t.push(w):t=[w])}}else if(u===fe.current){if(x=u.alternate,x===null)throw Error(s(387));x.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(Ro):t=[Ro])}u=u.return}t!==null&&yu(n,t,a,r),n.flags|=262144}function pl(t){for(t=t.firstContext;t!==null;){if(!Yn(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function ss(t){as=t,Xi=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Tn(t){return Gp(as,t)}function ml(t,n){return as===null&&ss(t),Gp(t,n)}function Gp(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Xi===null){if(t===null)throw Error(s(308));Xi=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else Xi=Xi.next=n;return a}var yx=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},Sx=o.unstable_scheduleCallback,Mx=o.unstable_NormalPriority,ln={$$typeof:U,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Su(){return{controller:new yx,data:new Map,refCount:0}}function eo(t){t.refCount--,t.refCount===0&&Sx(Mx,function(){t.controller.abort()})}var to=null,Mu=0,js=0,Xs=null;function bx(t,n){if(to===null){var a=to=[];Mu=0,js=Af(),Xs={status:"pending",value:void 0,then:function(r){a.push(r)}}}return Mu++,n.then(Vp,Vp),n}function Vp(){if(--Mu===0&&to!==null){Xs!==null&&(Xs.status="fulfilled");var t=to;to=null,js=0,Xs=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function Ex(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(r.status="rejected",r.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),r}var kp=O.S;O.S=function(t,n){A0=T(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&bx(t,n),kp!==null&&kp(t,n)};var rs=z(null);function bu(){var t=rs.current;return t!==null?t:Xt.pooledCache}function gl(t,n){n===null?ye(rs,rs.current):ye(rs,n.pool)}function jp(){var t=bu();return t===null?null:{parent:ln._currentValue,pool:t}}var Ws=Error(s(460)),Eu=Error(s(474)),_l=Error(s(542)),vl={then:function(){}};function Xp(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Wp(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Gi,Gi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Yp(t),t;default:if(typeof n.status=="string")n.then(Gi,Gi);else{if(t=Xt,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=r}},function(r){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Yp(t),t}throw ls=n,Ws}}function os(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(ls=a,Ws):a}}var ls=null;function qp(){if(ls===null)throw Error(s(459));var t=ls;return ls=null,t}function Yp(t){if(t===Ws||t===_l)throw Error(s(483))}var qs=null,no=0;function xl(t){var n=no;return no+=1,qs===null&&(qs=[]),Wp(qs,t,n)}function io(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function yl(t,n){throw n.$$typeof===y?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function Zp(t){function n(Z,j){if(t){var te=Z.deletions;te===null?(Z.deletions=[j],Z.flags|=16):te.push(j)}}function a(Z,j){if(!t)return null;for(;j!==null;)n(Z,j),j=j.sibling;return null}function r(Z){for(var j=new Map;Z!==null;)Z.key!==null?j.set(Z.key,Z):j.set(Z.index,Z),Z=Z.sibling;return j}function u(Z,j){return Z=ki(Z,j),Z.index=0,Z.sibling=null,Z}function f(Z,j,te){return Z.index=te,t?(te=Z.alternate,te!==null?(te=te.index,te<j?(Z.flags|=67108866,j):te):(Z.flags|=67108866,j)):(Z.flags|=1048576,j)}function x(Z){return t&&Z.alternate===null&&(Z.flags|=67108866),Z}function w(Z,j,te,me){return j===null||j.tag!==6?(j=du(te,Z.mode,me),j.return=Z,j):(j=u(j,te),j.return=Z,j)}function G(Z,j,te,me){var tt=te.type;return tt===C?he(Z,j,te.props.children,me,te.key):j!==null&&(j.elementType===tt||typeof tt=="object"&&tt!==null&&tt.$$typeof===X&&os(tt)===j.type)?(j=u(j,te.props),io(j,te),j.return=Z,j):(j=dl(te.type,te.key,te.props,null,Z.mode,me),io(j,te),j.return=Z,j)}function ne(Z,j,te,me){return j===null||j.tag!==4||j.stateNode.containerInfo!==te.containerInfo||j.stateNode.implementation!==te.implementation?(j=hu(te,Z.mode,me),j.return=Z,j):(j=u(j,te.children||[]),j.return=Z,j)}function he(Z,j,te,me,tt){return j===null||j.tag!==7?(j=ns(te,Z.mode,me,tt),j.return=Z,j):(j=u(j,te),j.return=Z,j)}function ge(Z,j,te){if(typeof j=="string"&&j!==""||typeof j=="number"||typeof j=="bigint")return j=du(""+j,Z.mode,te),j.return=Z,j;if(typeof j=="object"&&j!==null){switch(j.$$typeof){case M:return te=dl(j.type,j.key,j.props,null,Z.mode,te),io(te,j),te.return=Z,te;case A:return j=hu(j,Z.mode,te),j.return=Z,j;case X:return j=os(j),ge(Z,j,te)}if(ce(j)||V(j))return j=ns(j,Z.mode,te,null),j.return=Z,j;if(typeof j.then=="function")return ge(Z,xl(j),te);if(j.$$typeof===U)return ge(Z,ml(Z,j),te);yl(Z,j)}return null}function re(Z,j,te,me){var tt=j!==null?j.key:null;if(typeof te=="string"&&te!==""||typeof te=="number"||typeof te=="bigint")return tt!==null?null:w(Z,j,""+te,me);if(typeof te=="object"&&te!==null){switch(te.$$typeof){case M:return te.key===tt?G(Z,j,te,me):null;case A:return te.key===tt?ne(Z,j,te,me):null;case X:return te=os(te),re(Z,j,te,me)}if(ce(te)||V(te))return tt!==null?null:he(Z,j,te,me,null);if(typeof te.then=="function")return re(Z,j,xl(te),me);if(te.$$typeof===U)return re(Z,j,ml(Z,te),me);yl(Z,te)}return null}function ue(Z,j,te,me,tt){if(typeof me=="string"&&me!==""||typeof me=="number"||typeof me=="bigint")return Z=Z.get(te)||null,w(j,Z,""+me,tt);if(typeof me=="object"&&me!==null){switch(me.$$typeof){case M:return Z=Z.get(me.key===null?te:me.key)||null,G(j,Z,me,tt);case A:return Z=Z.get(me.key===null?te:me.key)||null,ne(j,Z,me,tt);case X:return me=os(me),ue(Z,j,te,me,tt)}if(ce(me)||V(me))return Z=Z.get(te)||null,he(j,Z,me,tt,null);if(typeof me.then=="function")return ue(Z,j,te,xl(me),tt);if(me.$$typeof===U)return ue(Z,j,te,ml(j,me),tt);yl(j,me)}return null}function Ve(Z,j,te,me){for(var tt=null,Ct=null,We=j,ft=j=0,yt=null;We!==null&&ft<te.length;ft++){We.index>ft?(yt=We,We=null):yt=We.sibling;var Dt=re(Z,We,te[ft],me);if(Dt===null){We===null&&(We=yt);break}t&&We&&Dt.alternate===null&&n(Z,We),j=f(Dt,j,ft),Ct===null?tt=Dt:Ct.sibling=Dt,Ct=Dt,We=yt}if(ft===te.length)return a(Z,We),Mt&&ji(Z,ft),tt;if(We===null){for(;ft<te.length;ft++)We=ge(Z,te[ft],me),We!==null&&(j=f(We,j,ft),Ct===null?tt=We:Ct.sibling=We,Ct=We);return Mt&&ji(Z,ft),tt}for(We=r(We);ft<te.length;ft++)yt=ue(We,Z,ft,te[ft],me),yt!==null&&(t&&yt.alternate!==null&&We.delete(yt.key===null?ft:yt.key),j=f(yt,j,ft),Ct===null?tt=yt:Ct.sibling=yt,Ct=yt);return t&&We.forEach(function(za){return n(Z,za)}),Mt&&ji(Z,ft),tt}function nt(Z,j,te,me){if(te==null)throw Error(s(151));for(var tt=null,Ct=null,We=j,ft=j=0,yt=null,Dt=te.next();We!==null&&!Dt.done;ft++,Dt=te.next()){We.index>ft?(yt=We,We=null):yt=We.sibling;var za=re(Z,We,Dt.value,me);if(za===null){We===null&&(We=yt);break}t&&We&&za.alternate===null&&n(Z,We),j=f(za,j,ft),Ct===null?tt=za:Ct.sibling=za,Ct=za,We=yt}if(Dt.done)return a(Z,We),Mt&&ji(Z,ft),tt;if(We===null){for(;!Dt.done;ft++,Dt=te.next())Dt=ge(Z,Dt.value,me),Dt!==null&&(j=f(Dt,j,ft),Ct===null?tt=Dt:Ct.sibling=Dt,Ct=Dt);return Mt&&ji(Z,ft),tt}for(We=r(We);!Dt.done;ft++,Dt=te.next())Dt=ue(We,Z,ft,Dt.value,me),Dt!==null&&(t&&Dt.alternate!==null&&We.delete(Dt.key===null?ft:Dt.key),j=f(Dt,j,ft),Ct===null?tt=Dt:Ct.sibling=Dt,Ct=Dt);return t&&We.forEach(function(Py){return n(Z,Py)}),Mt&&ji(Z,ft),tt}function Ht(Z,j,te,me){if(typeof te=="object"&&te!==null&&te.type===C&&te.key===null&&(te=te.props.children),typeof te=="object"&&te!==null){switch(te.$$typeof){case M:e:{for(var tt=te.key;j!==null;){if(j.key===tt){if(tt=te.type,tt===C){if(j.tag===7){a(Z,j.sibling),me=u(j,te.props.children),me.return=Z,Z=me;break e}}else if(j.elementType===tt||typeof tt=="object"&&tt!==null&&tt.$$typeof===X&&os(tt)===j.type){a(Z,j.sibling),me=u(j,te.props),io(me,te),me.return=Z,Z=me;break e}a(Z,j);break}else n(Z,j);j=j.sibling}te.type===C?(me=ns(te.props.children,Z.mode,me,te.key),me.return=Z,Z=me):(me=dl(te.type,te.key,te.props,null,Z.mode,me),io(me,te),me.return=Z,Z=me)}return x(Z);case A:e:{for(tt=te.key;j!==null;){if(j.key===tt)if(j.tag===4&&j.stateNode.containerInfo===te.containerInfo&&j.stateNode.implementation===te.implementation){a(Z,j.sibling),me=u(j,te.children||[]),me.return=Z,Z=me;break e}else{a(Z,j);break}else n(Z,j);j=j.sibling}me=hu(te,Z.mode,me),me.return=Z,Z=me}return x(Z);case X:return te=os(te),Ht(Z,j,te,me)}if(ce(te))return Ve(Z,j,te,me);if(V(te)){if(tt=V(te),typeof tt!="function")throw Error(s(150));return te=tt.call(te),nt(Z,j,te,me)}if(typeof te.then=="function")return Ht(Z,j,xl(te),me);if(te.$$typeof===U)return Ht(Z,j,ml(Z,te),me);yl(Z,te)}return typeof te=="string"&&te!==""||typeof te=="number"||typeof te=="bigint"?(te=""+te,j!==null&&j.tag===6?(a(Z,j.sibling),me=u(j,te),me.return=Z,Z=me):(a(Z,j),me=du(te,Z.mode,me),me.return=Z,Z=me),x(Z)):a(Z,j)}return function(Z,j,te,me){try{no=0;var tt=Ht(Z,j,te,me);return qs=null,tt}catch(We){if(We===Ws||We===_l)throw We;var Ct=Zn(29,We,null,Z.mode);return Ct.lanes=me,Ct.return=Z,Ct}finally{}}}var cs=Zp(!0),Kp=Zp(!1),xa=!1;function Tu(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Au(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function ya(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Sa(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Ut&2)!==0){var u=r.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),r.pending=n,n=fl(t),Lp(t,null,a),n}return ul(t,r,n,a),fl(t)}function ao(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,Ri(t,a)}}function Ru(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var u=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var x={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?u=f=x:f=f.next=x,a=a.next}while(a!==null);f===null?u=f=n:f=f.next=n}else u=f=n;a={baseState:r.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var wu=!1;function so(){if(wu){var t=Xs;if(t!==null)throw t}}function ro(t,n,a,r){wu=!1;var u=t.updateQueue;xa=!1;var f=u.firstBaseUpdate,x=u.lastBaseUpdate,w=u.shared.pending;if(w!==null){u.shared.pending=null;var G=w,ne=G.next;G.next=null,x===null?f=ne:x.next=ne,x=G;var he=t.alternate;he!==null&&(he=he.updateQueue,w=he.lastBaseUpdate,w!==x&&(w===null?he.firstBaseUpdate=ne:w.next=ne,he.lastBaseUpdate=G))}if(f!==null){var ge=u.baseState;x=0,he=ne=G=null,w=f;do{var re=w.lane&-536870913,ue=re!==w.lane;if(ue?(xt&re)===re:(r&re)===re){re!==0&&re===js&&(wu=!0),he!==null&&(he=he.next={lane:0,tag:w.tag,payload:w.payload,callback:null,next:null});e:{var Ve=t,nt=w;re=n;var Ht=a;switch(nt.tag){case 1:if(Ve=nt.payload,typeof Ve=="function"){ge=Ve.call(Ht,ge,re);break e}ge=Ve;break e;case 3:Ve.flags=Ve.flags&-65537|128;case 0:if(Ve=nt.payload,re=typeof Ve=="function"?Ve.call(Ht,ge,re):Ve,re==null)break e;ge=_({},ge,re);break e;case 2:xa=!0}}re=w.callback,re!==null&&(t.flags|=64,ue&&(t.flags|=8192),ue=u.callbacks,ue===null?u.callbacks=[re]:ue.push(re))}else ue={lane:re,tag:w.tag,payload:w.payload,callback:w.callback,next:null},he===null?(ne=he=ue,G=ge):he=he.next=ue,x|=re;if(w=w.next,w===null){if(w=u.shared.pending,w===null)break;ue=w,w=ue.next,ue.next=null,u.lastBaseUpdate=ue,u.shared.pending=null}}while(!0);he===null&&(G=ge),u.baseState=G,u.firstBaseUpdate=ne,u.lastBaseUpdate=he,f===null&&(u.shared.lanes=0),Aa|=x,t.lanes=x,t.memoizedState=ge}}function Qp(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function Jp(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)Qp(a[t],n)}var Ys=z(null),Sl=z(0);function $p(t,n){t=ta,ye(Sl,t),ye(Ys,n),ta=t|n.baseLanes}function Cu(){ye(Sl,ta),ye(Ys,Ys.current)}function Du(){ta=Sl.current,se(Ys),se(Sl)}var Kn=z(null),ui=null;function Ma(t){var n=t.alternate;ye(sn,sn.current&1),ye(Kn,t),ui===null&&(n===null||Ys.current!==null||n.memoizedState!==null)&&(ui=t)}function Nu(t){ye(sn,sn.current),ye(Kn,t),ui===null&&(ui=t)}function em(t){t.tag===22?(ye(sn,sn.current),ye(Kn,t),ui===null&&(ui=t)):ba()}function ba(){ye(sn,sn.current),ye(Kn,Kn.current)}function Qn(t){se(Kn),ui===t&&(ui=null),se(sn)}var sn=z(0);function Ml(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||If(a)||Ff(a)))return n}else if(n.tag===19&&(n.memoizedProps.revealOrder==="forwards"||n.memoizedProps.revealOrder==="backwards"||n.memoizedProps.revealOrder==="unstable_legacy-backwards"||n.memoizedProps.revealOrder==="together")){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var qi=0,ut=null,It=null,cn=null,bl=!1,Zs=!1,us=!1,El=0,oo=0,Ks=null,Tx=0;function tn(){throw Error(s(321))}function Uu(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!Yn(t[a],n[a]))return!1;return!0}function Lu(t,n,a,r,u,f){return qi=f,ut=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,O.H=t===null||t.memoizedState===null?Bm:Yu,us=!1,f=a(r,u),us=!1,Zs&&(f=nm(n,a,r,u)),tm(t),f}function tm(t){O.H=uo;var n=It!==null&&It.next!==null;if(qi=0,cn=It=ut=null,bl=!1,oo=0,Ks=null,n)throw Error(s(300));t===null||un||(t=t.dependencies,t!==null&&pl(t)&&(un=!0))}function nm(t,n,a,r){ut=t;var u=0;do{if(Zs&&(Ks=null),oo=0,Zs=!1,25<=u)throw Error(s(301));if(u+=1,cn=It=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}O.H=Im,f=n(a,r)}while(Zs);return f}function Ax(){var t=O.H,n=t.useState()[0];return n=typeof n.then=="function"?lo(n):n,t=t.useState()[0],(It!==null?It.memoizedState:null)!==t&&(ut.flags|=1024),n}function Ou(){var t=El!==0;return El=0,t}function Pu(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function zu(t){if(bl){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}bl=!1}qi=0,cn=It=ut=null,Zs=!1,oo=El=0,Ks=null}function zn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return cn===null?ut.memoizedState=cn=t:cn=cn.next=t,cn}function rn(){if(It===null){var t=ut.alternate;t=t!==null?t.memoizedState:null}else t=It.next;var n=cn===null?ut.memoizedState:cn.next;if(n!==null)cn=n,It=t;else{if(t===null)throw ut.alternate===null?Error(s(467)):Error(s(310));It=t,t={memoizedState:It.memoizedState,baseState:It.baseState,baseQueue:It.baseQueue,queue:It.queue,next:null},cn===null?ut.memoizedState=cn=t:cn=cn.next=t}return cn}function Tl(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function lo(t){var n=oo;return oo+=1,Ks===null&&(Ks=[]),t=Wp(Ks,t,n),n=ut,(cn===null?n.memoizedState:cn.next)===null&&(n=n.alternate,O.H=n===null||n.memoizedState===null?Bm:Yu),t}function Al(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return lo(t);if(t.$$typeof===U)return Tn(t)}throw Error(s(438,String(t)))}function Bu(t){var n=null,a=ut.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=ut.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=Tl(),ut.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=E;return n.index++,a}function Yi(t,n){return typeof n=="function"?n(t):n}function Rl(t){var n=rn();return Iu(n,It,t)}function Iu(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var u=t.baseQueue,f=r.pending;if(f!==null){if(u!==null){var x=u.next;u.next=f.next,f.next=x}n.baseQueue=u=f,r.pending=null}if(f=t.baseState,u===null)t.memoizedState=f;else{n=u.next;var w=x=null,G=null,ne=n,he=!1;do{var ge=ne.lane&-536870913;if(ge!==ne.lane?(xt&ge)===ge:(qi&ge)===ge){var re=ne.revertLane;if(re===0)G!==null&&(G=G.next={lane:0,revertLane:0,gesture:null,action:ne.action,hasEagerState:ne.hasEagerState,eagerState:ne.eagerState,next:null}),ge===js&&(he=!0);else if((qi&re)===re){ne=ne.next,re===js&&(he=!0);continue}else ge={lane:0,revertLane:ne.revertLane,gesture:null,action:ne.action,hasEagerState:ne.hasEagerState,eagerState:ne.eagerState,next:null},G===null?(w=G=ge,x=f):G=G.next=ge,ut.lanes|=re,Aa|=re;ge=ne.action,us&&a(f,ge),f=ne.hasEagerState?ne.eagerState:a(f,ge)}else re={lane:ge,revertLane:ne.revertLane,gesture:ne.gesture,action:ne.action,hasEagerState:ne.hasEagerState,eagerState:ne.eagerState,next:null},G===null?(w=G=re,x=f):G=G.next=re,ut.lanes|=ge,Aa|=ge;ne=ne.next}while(ne!==null&&ne!==n);if(G===null?x=f:G.next=w,!Yn(f,t.memoizedState)&&(un=!0,he&&(a=Xs,a!==null)))throw a;t.memoizedState=f,t.baseState=x,t.baseQueue=G,r.lastRenderedState=f}return u===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function Fu(t){var n=rn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,u=a.pending,f=n.memoizedState;if(u!==null){a.pending=null;var x=u=u.next;do f=t(f,x.action),x=x.next;while(x!==u);Yn(f,n.memoizedState)||(un=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,r]}function im(t,n,a){var r=ut,u=rn(),f=Mt;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var x=!Yn((It||u).memoizedState,a);if(x&&(u.memoizedState=a,un=!0),u=u.queue,Vu(rm.bind(null,r,u,t),[t]),u.getSnapshot!==n||x||cn!==null&&cn.memoizedState.tag&1){if(r.flags|=2048,Qs(9,{destroy:void 0},sm.bind(null,r,u,a,n),null),Xt===null)throw Error(s(349));f||(qi&127)!==0||am(r,n,a)}return a}function am(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=ut.updateQueue,n===null?(n=Tl(),ut.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function sm(t,n,a,r){n.value=a,n.getSnapshot=r,om(n)&&lm(t)}function rm(t,n,a){return a(function(){om(n)&&lm(t)})}function om(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!Yn(t,a)}catch{return!0}}function lm(t){var n=ts(t,2);n!==null&&Xn(n,t,2)}function Hu(t){var n=zn();if(typeof t=="function"){var a=t;if(t=a(),us){Ke(!0);try{a()}finally{Ke(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Yi,lastRenderedState:t},n}function cm(t,n,a,r){return t.baseState=a,Iu(t,It,typeof r=="function"?r:Yi)}function Rx(t,n,a,r,u){if(Dl(t))throw Error(s(485));if(t=n.action,t!==null){var f={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(x){f.listeners.push(x)}};O.T!==null?a(!0):f.isTransition=!1,r(f),a=n.pending,a===null?(f.next=n.pending=f,um(n,f)):(f.next=a.next,n.pending=a.next=f)}}function um(t,n){var a=n.action,r=n.payload,u=t.state;if(n.isTransition){var f=O.T,x={};O.T=x;try{var w=a(u,r),G=O.S;G!==null&&G(x,w),fm(t,n,w)}catch(ne){Gu(t,n,ne)}finally{f!==null&&x.types!==null&&(f.types=x.types),O.T=f}}else try{f=a(u,r),fm(t,n,f)}catch(ne){Gu(t,n,ne)}}function fm(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){dm(t,n,r)},function(r){return Gu(t,n,r)}):dm(t,n,a)}function dm(t,n,a){n.status="fulfilled",n.value=a,hm(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,um(t,a)))}function Gu(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,hm(n),n=n.next;while(n!==r)}t.action=null}function hm(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function pm(t,n){return n}function mm(t,n){if(Mt){var a=Xt.formState;if(a!==null){e:{var r=ut;if(Mt){if(Yt){t:{for(var u=Yt,f=ci;u.nodeType!==8;){if(!f){u=null;break t}if(u=fi(u.nextSibling),u===null){u=null;break t}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){Yt=fi(u.nextSibling),r=u.data==="F!";break e}}_a(r)}r=!1}r&&(n=a[0])}}return a=zn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:pm,lastRenderedState:n},a.queue=r,a=Om.bind(null,ut,r),r.dispatch=a,r=Hu(!1),f=qu.bind(null,ut,!1,r.queue),r=zn(),u={state:n,dispatch:null,action:t,pending:null},r.queue=u,a=Rx.bind(null,ut,u,f,a),u.dispatch=a,r.memoizedState=t,[n,a,!1]}function gm(t){var n=rn();return _m(n,It,t)}function _m(t,n,a){if(n=Iu(t,n,pm)[0],t=Rl(Yi)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=lo(n)}catch(x){throw x===Ws?_l:x}else r=n;n=rn();var u=n.queue,f=u.dispatch;return a!==n.memoizedState&&(ut.flags|=2048,Qs(9,{destroy:void 0},wx.bind(null,u,a),null)),[r,f,t]}function wx(t,n){t.action=n}function vm(t){var n=rn(),a=It;if(a!==null)return _m(n,a,t);rn(),n=n.memoizedState,a=rn();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function Qs(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=ut.updateQueue,n===null&&(n=Tl(),ut.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function xm(){return rn().memoizedState}function wl(t,n,a,r){var u=zn();ut.flags|=t,u.memoizedState=Qs(1|n,{destroy:void 0},a,r===void 0?null:r)}function Cl(t,n,a,r){var u=rn();r=r===void 0?null:r;var f=u.memoizedState.inst;It!==null&&r!==null&&Uu(r,It.memoizedState.deps)?u.memoizedState=Qs(n,f,a,r):(ut.flags|=t,u.memoizedState=Qs(1|n,f,a,r))}function ym(t,n){wl(8390656,8,t,n)}function Vu(t,n){Cl(2048,8,t,n)}function Cx(t){ut.flags|=4;var n=ut.updateQueue;if(n===null)n=Tl(),ut.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function Sm(t){var n=rn().memoizedState;return Cx({ref:n,nextImpl:t}),function(){if((Ut&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function Mm(t,n){return Cl(4,2,t,n)}function bm(t,n){return Cl(4,4,t,n)}function Em(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Tm(t,n,a){a=a!=null?a.concat([t]):null,Cl(4,4,Em.bind(null,n,t),a)}function ku(){}function Am(t,n){var a=rn();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&Uu(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function Rm(t,n){var a=rn();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&Uu(n,r[1]))return r[0];if(r=t(),us){Ke(!0);try{t()}finally{Ke(!1)}}return a.memoizedState=[r,n],r}function ju(t,n,a){return a===void 0||(qi&1073741824)!==0&&(xt&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=w0(),ut.lanes|=t,Aa|=t,a)}function wm(t,n,a,r){return Yn(a,n)?a:Ys.current!==null?(t=ju(t,a,r),Yn(t,n)||(un=!0),t):(qi&42)===0||(qi&1073741824)!==0&&(xt&261930)===0?(un=!0,t.memoizedState=a):(t=w0(),ut.lanes|=t,Aa|=t,n)}function Cm(t,n,a,r,u){var f=$.p;$.p=f!==0&&8>f?f:8;var x=O.T,w={};O.T=w,qu(t,!1,n,a);try{var G=u(),ne=O.S;if(ne!==null&&ne(w,G),G!==null&&typeof G=="object"&&typeof G.then=="function"){var he=Ex(G,r);co(t,n,he,ei(t))}else co(t,n,r,ei(t))}catch(ge){co(t,n,{then:function(){},status:"rejected",reason:ge},ei())}finally{$.p=f,x!==null&&w.types!==null&&(x.types=w.types),O.T=x}}function Dx(){}function Xu(t,n,a,r){if(t.tag!==5)throw Error(s(476));var u=Dm(t).queue;Cm(t,u,n,q,a===null?Dx:function(){return Nm(t),a(r)})}function Dm(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:q,baseState:q,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Yi,lastRenderedState:q},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Yi,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function Nm(t){var n=Dm(t);n.next===null&&(n=t.alternate.memoizedState),co(t,n.next.queue,{},ei())}function Wu(){return Tn(Ro)}function Um(){return rn().memoizedState}function Lm(){return rn().memoizedState}function Nx(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=ei();t=ya(a);var r=Sa(n,t,a);r!==null&&(Xn(r,n,a),ao(r,n,a)),n={cache:Su()},t.payload=n;return}n=n.return}}function Ux(t,n,a){var r=ei();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Dl(t)?Pm(n,a):(a=uu(t,n,a,r),a!==null&&(Xn(a,t,r),zm(a,n,r)))}function Om(t,n,a){var r=ei();co(t,n,a,r)}function co(t,n,a,r){var u={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Dl(t))Pm(n,u);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var x=n.lastRenderedState,w=f(x,a);if(u.hasEagerState=!0,u.eagerState=w,Yn(w,x))return ul(t,n,u,0),Xt===null&&cl(),!1}catch{}finally{}if(a=uu(t,n,u,r),a!==null)return Xn(a,t,r),zm(a,n,r),!0}return!1}function qu(t,n,a,r){if(r={lane:2,revertLane:Af(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Dl(t)){if(n)throw Error(s(479))}else n=uu(t,a,r,2),n!==null&&Xn(n,t,2)}function Dl(t){var n=t.alternate;return t===ut||n!==null&&n===ut}function Pm(t,n){Zs=bl=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function zm(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,Ri(t,a)}}var uo={readContext:Tn,use:Al,useCallback:tn,useContext:tn,useEffect:tn,useImperativeHandle:tn,useLayoutEffect:tn,useInsertionEffect:tn,useMemo:tn,useReducer:tn,useRef:tn,useState:tn,useDebugValue:tn,useDeferredValue:tn,useTransition:tn,useSyncExternalStore:tn,useId:tn,useHostTransitionStatus:tn,useFormState:tn,useActionState:tn,useOptimistic:tn,useMemoCache:tn,useCacheRefresh:tn};uo.useEffectEvent=tn;var Bm={readContext:Tn,use:Al,useCallback:function(t,n){return zn().memoizedState=[t,n===void 0?null:n],t},useContext:Tn,useEffect:ym,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,wl(4194308,4,Em.bind(null,n,t),a)},useLayoutEffect:function(t,n){return wl(4194308,4,t,n)},useInsertionEffect:function(t,n){wl(4,2,t,n)},useMemo:function(t,n){var a=zn();n=n===void 0?null:n;var r=t();if(us){Ke(!0);try{t()}finally{Ke(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=zn();if(a!==void 0){var u=a(n);if(us){Ke(!0);try{a(n)}finally{Ke(!1)}}}else u=n;return r.memoizedState=r.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},r.queue=t,t=t.dispatch=Ux.bind(null,ut,t),[r.memoizedState,t]},useRef:function(t){var n=zn();return t={current:t},n.memoizedState=t},useState:function(t){t=Hu(t);var n=t.queue,a=Om.bind(null,ut,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:ku,useDeferredValue:function(t,n){var a=zn();return ju(a,t,n)},useTransition:function(){var t=Hu(!1);return t=Cm.bind(null,ut,t.queue,!0,!1),zn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=ut,u=zn();if(Mt){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),Xt===null)throw Error(s(349));(xt&127)!==0||am(r,n,a)}u.memoizedState=a;var f={value:a,getSnapshot:n};return u.queue=f,ym(rm.bind(null,r,f,t),[t]),r.flags|=2048,Qs(9,{destroy:void 0},sm.bind(null,r,f,a,n),null),a},useId:function(){var t=zn(),n=Xt.identifierPrefix;if(Mt){var a=Di,r=Ci;a=(r&~(1<<32-ze(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=El++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=Tx++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Wu,useFormState:mm,useActionState:mm,useOptimistic:function(t){var n=zn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=qu.bind(null,ut,!0,a),a.dispatch=n,[t,n]},useMemoCache:Bu,useCacheRefresh:function(){return zn().memoizedState=Nx.bind(null,ut)},useEffectEvent:function(t){var n=zn(),a={impl:t};return n.memoizedState=a,function(){if((Ut&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},Yu={readContext:Tn,use:Al,useCallback:Am,useContext:Tn,useEffect:Vu,useImperativeHandle:Tm,useInsertionEffect:Mm,useLayoutEffect:bm,useMemo:Rm,useReducer:Rl,useRef:xm,useState:function(){return Rl(Yi)},useDebugValue:ku,useDeferredValue:function(t,n){var a=rn();return wm(a,It.memoizedState,t,n)},useTransition:function(){var t=Rl(Yi)[0],n=rn().memoizedState;return[typeof t=="boolean"?t:lo(t),n]},useSyncExternalStore:im,useId:Um,useHostTransitionStatus:Wu,useFormState:gm,useActionState:gm,useOptimistic:function(t,n){var a=rn();return cm(a,It,t,n)},useMemoCache:Bu,useCacheRefresh:Lm};Yu.useEffectEvent=Sm;var Im={readContext:Tn,use:Al,useCallback:Am,useContext:Tn,useEffect:Vu,useImperativeHandle:Tm,useInsertionEffect:Mm,useLayoutEffect:bm,useMemo:Rm,useReducer:Fu,useRef:xm,useState:function(){return Fu(Yi)},useDebugValue:ku,useDeferredValue:function(t,n){var a=rn();return It===null?ju(a,t,n):wm(a,It.memoizedState,t,n)},useTransition:function(){var t=Fu(Yi)[0],n=rn().memoizedState;return[typeof t=="boolean"?t:lo(t),n]},useSyncExternalStore:im,useId:Um,useHostTransitionStatus:Wu,useFormState:vm,useActionState:vm,useOptimistic:function(t,n){var a=rn();return It!==null?cm(a,It,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Bu,useCacheRefresh:Lm};Im.useEffectEvent=Sm;function Zu(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:_({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Ku={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=ei(),u=ya(r);u.payload=n,a!=null&&(u.callback=a),n=Sa(t,u,r),n!==null&&(Xn(n,t,r),ao(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=ei(),u=ya(r);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=Sa(t,u,r),n!==null&&(Xn(n,t,r),ao(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=ei(),r=ya(a);r.tag=2,n!=null&&(r.callback=n),n=Sa(t,r,a),n!==null&&(Xn(n,t,a),ao(n,t,a))}};function Fm(t,n,a,r,u,f,x){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,f,x):n.prototype&&n.prototype.isPureReactComponent?!Kr(a,r)||!Kr(u,f):!0}function Hm(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&Ku.enqueueReplaceState(n,n.state,null)}function fs(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=_({},a));for(var u in t)a[u]===void 0&&(a[u]=t[u])}return a}function Gm(t){ll(t)}function Vm(t){console.error(t)}function km(t){ll(t)}function Nl(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function jm(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function Qu(t,n,a){return a=ya(a),a.tag=3,a.payload={element:null},a.callback=function(){Nl(t,n)},a}function Xm(t){return t=ya(t),t.tag=3,t}function Wm(t,n,a,r){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var f=r.value;t.payload=function(){return u(f)},t.callback=function(){jm(n,a,r)}}var x=a.stateNode;x!==null&&typeof x.componentDidCatch=="function"&&(t.callback=function(){jm(n,a,r),typeof u!="function"&&(Ra===null?Ra=new Set([this]):Ra.add(this));var w=r.stack;this.componentDidCatch(r.value,{componentStack:w!==null?w:""})})}function Lx(t,n,a,r,u){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&ks(n,a,u,!0),a=Kn.current,a!==null){switch(a.tag){case 31:case 13:return ui===null?kl():a.alternate===null&&nn===0&&(nn=3),a.flags&=-257,a.flags|=65536,a.lanes=u,r===vl?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),bf(t,r,u)),!1;case 22:return a.flags|=65536,r===vl?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),bf(t,r,u)),!1}throw Error(s(435,a.tag))}return bf(t,r,u),kl(),!1}if(Mt)return n=Kn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,r!==gu&&(t=Error(s(422),{cause:r}),$r(ri(t,a)))):(r!==gu&&(n=Error(s(423),{cause:r}),$r(ri(n,a))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,r=ri(r,a),u=Qu(t.stateNode,r,u),Ru(t,u),nn!==4&&(nn=2)),!1;var f=Error(s(520),{cause:r});if(f=ri(f,a),xo===null?xo=[f]:xo.push(f),nn!==4&&(nn=2),n===null)return!0;r=ri(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=u&-u,a.lanes|=t,t=Qu(a.stateNode,r,t),Ru(a,t),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(Ra===null||!Ra.has(f))))return a.flags|=65536,u&=-u,a.lanes|=u,u=Xm(u),Wm(u,t,a,r),Ru(a,u),!1}a=a.return}while(a!==null);return!1}var Ju=Error(s(461)),un=!1;function An(t,n,a,r){n.child=t===null?Kp(n,null,a,r):cs(n,t.child,a,r)}function qm(t,n,a,r,u){a=a.render;var f=n.ref;if("ref"in r){var x={};for(var w in r)w!=="ref"&&(x[w]=r[w])}else x=r;return ss(n),r=Lu(t,n,a,x,f,u),w=Ou(),t!==null&&!un?(Pu(t,n,u),Zi(t,n,u)):(Mt&&w&&pu(n),n.flags|=1,An(t,n,r,u),n.child)}function Ym(t,n,a,r,u){if(t===null){var f=a.type;return typeof f=="function"&&!fu(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,Zm(t,n,f,r,u)):(t=dl(a.type,null,r,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!of(t,u)){var x=f.memoizedProps;if(a=a.compare,a=a!==null?a:Kr,a(x,r)&&t.ref===n.ref)return Zi(t,n,u)}return n.flags|=1,t=ki(f,r),t.ref=n.ref,t.return=n,n.child=t}function Zm(t,n,a,r,u){if(t!==null){var f=t.memoizedProps;if(Kr(f,r)&&t.ref===n.ref)if(un=!1,n.pendingProps=r=f,of(t,u))(t.flags&131072)!==0&&(un=!0);else return n.lanes=t.lanes,Zi(t,n,u)}return $u(t,n,a,r,u)}function Km(t,n,a,r){var u=r.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,t!==null){for(r=n.child=t.child,u=0;r!==null;)u=u|r.lanes|r.childLanes,r=r.sibling;r=u&~f}else r=0,n.child=null;return Qm(t,n,f,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&gl(n,f!==null?f.cachePool:null),f!==null?$p(n,f):Cu(),em(n);else return r=n.lanes=536870912,Qm(t,n,f!==null?f.baseLanes|a:a,a,r)}else f!==null?(gl(n,f.cachePool),$p(n,f),ba(),n.memoizedState=null):(t!==null&&gl(n,null),Cu(),ba());return An(t,n,u,a),n.child}function fo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Qm(t,n,a,r,u){var f=bu();return f=f===null?null:{parent:ln._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},t!==null&&gl(n,null),Cu(),em(n),t!==null&&ks(t,n,r,!0),n.childLanes=u,null}function Ul(t,n){return n=Ol({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function Jm(t,n,a){return cs(n,t.child,null,a),t=Ul(n,n.pendingProps),t.flags|=2,Qn(n),n.memoizedState=null,t}function Ox(t,n,a){var r=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(Mt){if(r.mode==="hidden")return t=Ul(n,r),n.lanes=536870912,fo(null,t);if(Nu(n),(t=Yt)?(t=ug(t,ci),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:ma!==null?{id:Ci,overflow:Di}:null,retryLane:536870912,hydrationErrors:null},a=Pp(t),a.return=n,n.child=a,En=n,Yt=null)):t=null,t===null)throw _a(n);return n.lanes=536870912,null}return Ul(n,r)}var f=t.memoizedState;if(f!==null){var x=f.dehydrated;if(Nu(n),u)if(n.flags&256)n.flags&=-257,n=Jm(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(un||ks(t,n,a,!1),u=(a&t.childLanes)!==0,un||u){if(r=Xt,r!==null&&(x=ws(r,a),x!==0&&x!==f.retryLane))throw f.retryLane=x,ts(t,x),Xn(r,t,x),Ju;kl(),n=Jm(t,n,a)}else t=f.treeContext,Yt=fi(x.nextSibling),En=n,Mt=!0,ga=null,ci=!1,t!==null&&Ip(n,t),n=Ul(n,r),n.flags|=4096;return n}return t=ki(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Ll(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function $u(t,n,a,r,u){return ss(n),a=Lu(t,n,a,r,void 0,u),r=Ou(),t!==null&&!un?(Pu(t,n,u),Zi(t,n,u)):(Mt&&r&&pu(n),n.flags|=1,An(t,n,a,u),n.child)}function $m(t,n,a,r,u,f){return ss(n),n.updateQueue=null,a=nm(n,r,a,u),tm(t),r=Ou(),t!==null&&!un?(Pu(t,n,f),Zi(t,n,f)):(Mt&&r&&pu(n),n.flags|=1,An(t,n,a,f),n.child)}function e0(t,n,a,r,u){if(ss(n),n.stateNode===null){var f=Fs,x=a.contextType;typeof x=="object"&&x!==null&&(f=Tn(x)),f=new a(r,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=Ku,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=r,f.state=n.memoizedState,f.refs={},Tu(n),x=a.contextType,f.context=typeof x=="object"&&x!==null?Tn(x):Fs,f.state=n.memoizedState,x=a.getDerivedStateFromProps,typeof x=="function"&&(Zu(n,a,x,r),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(x=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),x!==f.state&&Ku.enqueueReplaceState(f,f.state,null),ro(n,r,f,u),so(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){f=n.stateNode;var w=n.memoizedProps,G=fs(a,w);f.props=G;var ne=f.context,he=a.contextType;x=Fs,typeof he=="object"&&he!==null&&(x=Tn(he));var ge=a.getDerivedStateFromProps;he=typeof ge=="function"||typeof f.getSnapshotBeforeUpdate=="function",w=n.pendingProps!==w,he||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(w||ne!==x)&&Hm(n,f,r,x),xa=!1;var re=n.memoizedState;f.state=re,ro(n,r,f,u),so(),ne=n.memoizedState,w||re!==ne||xa?(typeof ge=="function"&&(Zu(n,a,ge,r),ne=n.memoizedState),(G=xa||Fm(n,a,G,r,re,ne,x))?(he||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=ne),f.props=r,f.state=ne,f.context=x,r=G):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{f=n.stateNode,Au(t,n),x=n.memoizedProps,he=fs(a,x),f.props=he,ge=n.pendingProps,re=f.context,ne=a.contextType,G=Fs,typeof ne=="object"&&ne!==null&&(G=Tn(ne)),w=a.getDerivedStateFromProps,(ne=typeof w=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(x!==ge||re!==G)&&Hm(n,f,r,G),xa=!1,re=n.memoizedState,f.state=re,ro(n,r,f,u),so();var ue=n.memoizedState;x!==ge||re!==ue||xa||t!==null&&t.dependencies!==null&&pl(t.dependencies)?(typeof w=="function"&&(Zu(n,a,w,r),ue=n.memoizedState),(he=xa||Fm(n,a,he,r,re,ue,G)||t!==null&&t.dependencies!==null&&pl(t.dependencies))?(ne||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(r,ue,G),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(r,ue,G)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||x===t.memoizedProps&&re===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||x===t.memoizedProps&&re===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=ue),f.props=r,f.state=ue,f.context=G,r=he):(typeof f.componentDidUpdate!="function"||x===t.memoizedProps&&re===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||x===t.memoizedProps&&re===t.memoizedState||(n.flags|=1024),r=!1)}return f=r,Ll(t,n),r=(n.flags&128)!==0,f||r?(f=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&r?(n.child=cs(n,t.child,null,u),n.child=cs(n,null,a,u)):An(t,n,a,u),n.memoizedState=f.state,t=n.child):t=Zi(t,n,u),t}function t0(t,n,a,r){return is(),n.flags|=256,An(t,n,a,r),n.child}var ef={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function tf(t){return{baseLanes:t,cachePool:jp()}}function nf(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=$n),t}function n0(t,n,a){var r=n.pendingProps,u=!1,f=(n.flags&128)!==0,x;if((x=f)||(x=t!==null&&t.memoizedState===null?!1:(sn.current&2)!==0),x&&(u=!0,n.flags&=-129),x=(n.flags&32)!==0,n.flags&=-33,t===null){if(Mt){if(u?Ma(n):ba(),(t=Yt)?(t=ug(t,ci),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:ma!==null?{id:Ci,overflow:Di}:null,retryLane:536870912,hydrationErrors:null},a=Pp(t),a.return=n,n.child=a,En=n,Yt=null)):t=null,t===null)throw _a(n);return Ff(t)?n.lanes=32:n.lanes=536870912,null}var w=r.children;return r=r.fallback,u?(ba(),u=n.mode,w=Ol({mode:"hidden",children:w},u),r=ns(r,u,a,null),w.return=n,r.return=n,w.sibling=r,n.child=w,r=n.child,r.memoizedState=tf(a),r.childLanes=nf(t,x,a),n.memoizedState=ef,fo(null,r)):(Ma(n),af(n,w))}var G=t.memoizedState;if(G!==null&&(w=G.dehydrated,w!==null)){if(f)n.flags&256?(Ma(n),n.flags&=-257,n=sf(t,n,a)):n.memoizedState!==null?(ba(),n.child=t.child,n.flags|=128,n=null):(ba(),w=r.fallback,u=n.mode,r=Ol({mode:"visible",children:r.children},u),w=ns(w,u,a,null),w.flags|=2,r.return=n,w.return=n,r.sibling=w,n.child=r,cs(n,t.child,null,a),r=n.child,r.memoizedState=tf(a),r.childLanes=nf(t,x,a),n.memoizedState=ef,n=fo(null,r));else if(Ma(n),Ff(w)){if(x=w.nextSibling&&w.nextSibling.dataset,x)var ne=x.dgst;x=ne,r=Error(s(419)),r.stack="",r.digest=x,$r({value:r,source:null,stack:null}),n=sf(t,n,a)}else if(un||ks(t,n,a,!1),x=(a&t.childLanes)!==0,un||x){if(x=Xt,x!==null&&(r=ws(x,a),r!==0&&r!==G.retryLane))throw G.retryLane=r,ts(t,r),Xn(x,t,r),Ju;If(w)||kl(),n=sf(t,n,a)}else If(w)?(n.flags|=192,n.child=t.child,n=null):(t=G.treeContext,Yt=fi(w.nextSibling),En=n,Mt=!0,ga=null,ci=!1,t!==null&&Ip(n,t),n=af(n,r.children),n.flags|=4096);return n}return u?(ba(),w=r.fallback,u=n.mode,G=t.child,ne=G.sibling,r=ki(G,{mode:"hidden",children:r.children}),r.subtreeFlags=G.subtreeFlags&65011712,ne!==null?w=ki(ne,w):(w=ns(w,u,a,null),w.flags|=2),w.return=n,r.return=n,r.sibling=w,n.child=r,fo(null,r),r=n.child,w=t.child.memoizedState,w===null?w=tf(a):(u=w.cachePool,u!==null?(G=ln._currentValue,u=u.parent!==G?{parent:G,pool:G}:u):u=jp(),w={baseLanes:w.baseLanes|a,cachePool:u}),r.memoizedState=w,r.childLanes=nf(t,x,a),n.memoizedState=ef,fo(t.child,r)):(Ma(n),a=t.child,t=a.sibling,a=ki(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(x=n.deletions,x===null?(n.deletions=[t],n.flags|=16):x.push(t)),n.child=a,n.memoizedState=null,a)}function af(t,n){return n=Ol({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function Ol(t,n){return t=Zn(22,t,null,n),t.lanes=0,t}function sf(t,n,a){return cs(n,t.child,null,a),t=af(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function i0(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),xu(t.return,n,a)}function rf(t,n,a,r,u,f){var x=t.memoizedState;x===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:u,treeForkCount:f}:(x.isBackwards=n,x.rendering=null,x.renderingStartTime=0,x.last=r,x.tail=a,x.tailMode=u,x.treeForkCount=f)}function a0(t,n,a){var r=n.pendingProps,u=r.revealOrder,f=r.tail;r=r.children;var x=sn.current,w=(x&2)!==0;if(w?(x=x&1|2,n.flags|=128):x&=1,ye(sn,x),An(t,n,r,a),r=Mt?Jr:0,!w&&t!==null&&(t.flags&128)!==0)e:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&i0(t,a,n);else if(t.tag===19)i0(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break e;for(;t.sibling===null;){if(t.return===null||t.return===n)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"forwards":for(a=n.child,u=null;a!==null;)t=a.alternate,t!==null&&Ml(t)===null&&(u=a),a=a.sibling;a=u,a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),rf(n,!1,u,a,f,r);break;case"backwards":case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&Ml(t)===null){n.child=u;break}t=u.sibling,u.sibling=a,a=u,u=t}rf(n,!0,a,null,f,r);break;case"together":rf(n,!1,null,null,void 0,r);break;default:n.memoizedState=null}return n.child}function Zi(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),Aa|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(ks(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=ki(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=ki(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function of(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&pl(t)))}function Px(t,n,a){switch(n.tag){case 3:Re(n,n.stateNode.containerInfo),va(n,ln,t.memoizedState.cache),is();break;case 27:case 5:ke(n);break;case 4:Re(n,n.stateNode.containerInfo);break;case 10:va(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Nu(n),null;break;case 13:var r=n.memoizedState;if(r!==null)return r.dehydrated!==null?(Ma(n),n.flags|=128,null):(a&n.child.childLanes)!==0?n0(t,n,a):(Ma(n),t=Zi(t,n,a),t!==null?t.sibling:null);Ma(n);break;case 19:var u=(t.flags&128)!==0;if(r=(a&n.childLanes)!==0,r||(ks(t,n,a,!1),r=(a&n.childLanes)!==0),u){if(r)return a0(t,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),ye(sn,sn.current),r)break;return null;case 22:return n.lanes=0,Km(t,n,a,n.pendingProps);case 24:va(n,ln,t.memoizedState.cache)}return Zi(t,n,a)}function s0(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)un=!0;else{if(!of(t,a)&&(n.flags&128)===0)return un=!1,Px(t,n,a);un=(t.flags&131072)!==0}else un=!1,Mt&&(n.flags&1048576)!==0&&Bp(n,Jr,n.index);switch(n.lanes=0,n.tag){case 16:e:{var r=n.pendingProps;if(t=os(n.elementType),n.type=t,typeof t=="function")fu(t)?(r=fs(t,r),n.tag=1,n=e0(null,n,t,r,a)):(n.tag=0,n=$u(null,n,t,r,a));else{if(t!=null){var u=t.$$typeof;if(u===N){n.tag=11,n=qm(null,n,t,r,a);break e}else if(u===B){n.tag=14,n=Ym(null,n,t,r,a);break e}}throw n=ee(t)||t,Error(s(306,n,""))}}return n;case 0:return $u(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,u=fs(r,n.pendingProps),e0(t,n,r,u,a);case 3:e:{if(Re(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var f=n.memoizedState;u=f.element,Au(t,n),ro(n,r,null,a);var x=n.memoizedState;if(r=x.cache,va(n,ln,r),r!==f.cache&&yu(n,[ln],a,!0),so(),r=x.element,f.isDehydrated)if(f={element:r,isDehydrated:!1,cache:x.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=t0(t,n,r,a);break e}else if(r!==u){u=ri(Error(s(424)),n),$r(u),n=t0(t,n,r,a);break e}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Yt=fi(t.firstChild),En=n,Mt=!0,ga=null,ci=!0,a=Kp(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if(is(),r===u){n=Zi(t,n,a);break e}An(t,n,r,a)}n=n.child}return n;case 26:return Ll(t,n),t===null?(a=gg(n.type,null,n.pendingProps,null))?n.memoizedState=a:Mt||(a=n.type,t=n.pendingProps,r=Kl(ie.current).createElement(a),r[on]=n,r[Mn]=t,Rn(r,a,t),xe(r),n.stateNode=r):n.memoizedState=gg(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return ke(n),t===null&&Mt&&(r=n.stateNode=hg(n.type,n.pendingProps,ie.current),En=n,ci=!0,u=Yt,Na(n.type)?(Hf=u,Yt=fi(r.firstChild)):Yt=u),An(t,n,n.pendingProps.children,a),Ll(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&Mt&&((u=r=Yt)&&(r=fy(r,n.type,n.pendingProps,ci),r!==null?(n.stateNode=r,En=n,Yt=fi(r.firstChild),ci=!1,u=!0):u=!1),u||_a(n)),ke(n),u=n.type,f=n.pendingProps,x=t!==null?t.memoizedProps:null,r=f.children,Pf(u,f)?r=null:x!==null&&Pf(u,x)&&(n.flags|=32),n.memoizedState!==null&&(u=Lu(t,n,Ax,null,null,a),Ro._currentValue=u),Ll(t,n),An(t,n,r,a),n.child;case 6:return t===null&&Mt&&((t=a=Yt)&&(a=dy(a,n.pendingProps,ci),a!==null?(n.stateNode=a,En=n,Yt=null,t=!0):t=!1),t||_a(n)),null;case 13:return n0(t,n,a);case 4:return Re(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=cs(n,null,r,a):An(t,n,r,a),n.child;case 11:return qm(t,n,n.type,n.pendingProps,a);case 7:return An(t,n,n.pendingProps,a),n.child;case 8:return An(t,n,n.pendingProps.children,a),n.child;case 12:return An(t,n,n.pendingProps.children,a),n.child;case 10:return r=n.pendingProps,va(n,n.type,r.value),An(t,n,r.children,a),n.child;case 9:return u=n.type._context,r=n.pendingProps.children,ss(n),u=Tn(u),r=r(u),n.flags|=1,An(t,n,r,a),n.child;case 14:return Ym(t,n,n.type,n.pendingProps,a);case 15:return Zm(t,n,n.type,n.pendingProps,a);case 19:return a0(t,n,a);case 31:return Ox(t,n,a);case 22:return Km(t,n,a,n.pendingProps);case 24:return ss(n),r=Tn(ln),t===null?(u=bu(),u===null&&(u=Xt,f=Su(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=a),u=f),n.memoizedState={parent:r,cache:u},Tu(n),va(n,ln,u)):((t.lanes&a)!==0&&(Au(t,n),ro(n,null,null,a),so()),u=t.memoizedState,f=n.memoizedState,u.parent!==r?(u={parent:r,cache:r},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),va(n,ln,r)):(r=f.cache,va(n,ln,r),r!==u.cache&&yu(n,[ln],a,!0))),An(t,n,n.pendingProps.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function Ki(t){t.flags|=4}function lf(t,n,a,r,u){if((n=(t.mode&32)!==0)&&(n=!1),n){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(U0())t.flags|=8192;else throw ls=vl,Eu}else t.flags&=-16777217}function r0(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Sg(n))if(U0())t.flags|=8192;else throw ls=vl,Eu}function Pl(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Pt():536870912,t.lanes|=n,tr|=n)}function ho(t,n){if(!Mt)switch(t.tailMode){case"hidden":n=t.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null;break;case"collapsed":a=t.tail;for(var r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null}}function Zt(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var u=t.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags&65011712,r|=u.flags&65011712,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags,r|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function zx(t,n,a){var r=n.pendingProps;switch(mu(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Zt(n),null;case 1:return Zt(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),Wi(ln),Be(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Vs(n)?Ki(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,_u())),Zt(n),null;case 26:var u=n.type,f=n.memoizedState;return t===null?(Ki(n),f!==null?(Zt(n),r0(n,f)):(Zt(n),lf(n,u,null,r,a))):f?f!==t.memoizedState?(Ki(n),Zt(n),r0(n,f)):(Zt(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&Ki(n),Zt(n),lf(n,u,t,r,a)),null;case 27:if(ct(n),a=ie.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&Ki(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Zt(n),null}t=Ae.current,Vs(n)?Fp(n):(t=hg(u,r,a),n.stateNode=t,Ki(n))}return Zt(n),null;case 5:if(ct(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&Ki(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Zt(n),null}if(f=Ae.current,Vs(n))Fp(n);else{var x=Kl(ie.current);switch(f){case 1:f=x.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=x.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=x.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=x.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=x.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof r.is=="string"?x.createElement("select",{is:r.is}):x.createElement("select"),r.multiple?f.multiple=!0:r.size&&(f.size=r.size);break;default:f=typeof r.is=="string"?x.createElement(u,{is:r.is}):x.createElement(u)}}f[on]=n,f[Mn]=r;e:for(x=n.child;x!==null;){if(x.tag===5||x.tag===6)f.appendChild(x.stateNode);else if(x.tag!==4&&x.tag!==27&&x.child!==null){x.child.return=x,x=x.child;continue}if(x===n)break e;for(;x.sibling===null;){if(x.return===null||x.return===n)break e;x=x.return}x.sibling.return=x.return,x=x.sibling}n.stateNode=f;e:switch(Rn(f,u,r),u){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}r&&Ki(n)}}return Zt(n),lf(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&Ki(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=ie.current,Vs(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,u=En,u!==null)switch(u.tag){case 27:case 5:r=u.memoizedProps}t[on]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||ng(t.nodeValue,a)),t||_a(n,!0)}else t=Kl(t).createTextNode(r),t[on]=n,n.stateNode=t}return Zt(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=Vs(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[on]=n}else is(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Zt(n),t=!1}else a=_u(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(Qn(n),n):(Qn(n),null);if((n.flags&128)!==0)throw Error(s(558))}return Zt(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=Vs(n),r!==null&&r.dehydrated!==null){if(t===null){if(!u)throw Error(s(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[on]=n}else is(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Zt(n),u=!1}else u=_u(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(Qn(n),n):(Qn(n),null)}return Qn(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,u=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(u=r.alternate.memoizedState.cachePool.pool),f=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(f=r.memoizedState.cachePool.pool),f!==u&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Pl(n,n.updateQueue),Zt(n),null);case 4:return Be(),t===null&&Df(n.stateNode.containerInfo),Zt(n),null;case 10:return Wi(n.type),Zt(n),null;case 19:if(se(sn),r=n.memoizedState,r===null)return Zt(n),null;if(u=(n.flags&128)!==0,f=r.rendering,f===null)if(u)ho(r,!1);else{if(nn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=Ml(t),f!==null){for(n.flags|=128,ho(r,!1),t=f.updateQueue,n.updateQueue=t,Pl(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Op(a,t),a=a.sibling;return ye(sn,sn.current&1|2),Mt&&ji(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&T()>Hl&&(n.flags|=128,u=!0,ho(r,!1),n.lanes=4194304)}else{if(!u)if(t=Ml(f),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,Pl(n,t),ho(r,!0),r.tail===null&&r.tailMode==="hidden"&&!f.alternate&&!Mt)return Zt(n),null}else 2*T()-r.renderingStartTime>Hl&&a!==536870912&&(n.flags|=128,u=!0,ho(r,!1),n.lanes=4194304);r.isBackwards?(f.sibling=n.child,n.child=f):(t=r.last,t!==null?t.sibling=f:n.child=f,r.last=f)}return r.tail!==null?(t=r.tail,r.rendering=t,r.tail=t.sibling,r.renderingStartTime=T(),t.sibling=null,a=sn.current,ye(sn,u?a&1|2:a&1),Mt&&ji(n,r.treeForkCount),t):(Zt(n),null);case 22:case 23:return Qn(n),Du(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(Zt(n),n.subtreeFlags&6&&(n.flags|=8192)):Zt(n),a=n.updateQueue,a!==null&&Pl(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&se(rs),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Wi(ln),Zt(n),null;case 25:return null;case 30:return null}throw Error(s(156,n.tag))}function Bx(t,n){switch(mu(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return Wi(ln),Be(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return ct(n),null;case 31:if(n.memoizedState!==null){if(Qn(n),n.alternate===null)throw Error(s(340));is()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(Qn(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));is()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return se(sn),null;case 4:return Be(),null;case 10:return Wi(n.type),null;case 22:case 23:return Qn(n),Du(),t!==null&&se(rs),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return Wi(ln),null;case 25:return null;default:return null}}function o0(t,n){switch(mu(n),n.tag){case 3:Wi(ln),Be();break;case 26:case 27:case 5:ct(n);break;case 4:Be();break;case 31:n.memoizedState!==null&&Qn(n);break;case 13:Qn(n);break;case 19:se(sn);break;case 10:Wi(n.type);break;case 22:case 23:Qn(n),Du(),t!==null&&se(rs);break;case 24:Wi(ln)}}function po(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var u=r.next;a=u;do{if((a.tag&t)===t){r=void 0;var f=a.create,x=a.inst;r=f(),x.destroy=r}a=a.next}while(a!==u)}}catch(w){Bt(n,n.return,w)}}function Ea(t,n,a){try{var r=n.updateQueue,u=r!==null?r.lastEffect:null;if(u!==null){var f=u.next;r=f;do{if((r.tag&t)===t){var x=r.inst,w=x.destroy;if(w!==void 0){x.destroy=void 0,u=n;var G=a,ne=w;try{ne()}catch(he){Bt(u,G,he)}}}r=r.next}while(r!==f)}}catch(he){Bt(n,n.return,he)}}function l0(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{Jp(n,a)}catch(r){Bt(t,t.return,r)}}}function c0(t,n,a){a.props=fs(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){Bt(t,n,r)}}function mo(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(u){Bt(t,n,u)}}function Ni(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(u){Bt(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){Bt(t,n,u)}else a.current=null}function u0(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break e;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(u){Bt(t,t.return,u)}}function cf(t,n,a){try{var r=t.stateNode;sy(r,t.type,a,n),r[Mn]=n}catch(u){Bt(t,t.return,u)}}function f0(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Na(t.type)||t.tag===4}function uf(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||f0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Na(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function ff(t,n,a){var r=t.tag;if(r===5||r===6)t=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(t,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(t),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Gi));else if(r!==4&&(r===27&&Na(t.type)&&(a=t.stateNode,n=null),t=t.child,t!==null))for(ff(t,n,a),t=t.sibling;t!==null;)ff(t,n,a),t=t.sibling}function zl(t,n,a){var r=t.tag;if(r===5||r===6)t=t.stateNode,n?a.insertBefore(t,n):a.appendChild(t);else if(r!==4&&(r===27&&Na(t.type)&&(a=t.stateNode),t=t.child,t!==null))for(zl(t,n,a),t=t.sibling;t!==null;)zl(t,n,a),t=t.sibling}function d0(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Rn(n,r,a),n[on]=t,n[Mn]=a}catch(f){Bt(t,t.return,f)}}var Qi=!1,fn=!1,df=!1,h0=typeof WeakSet=="function"?WeakSet:Set,xn=null;function Ix(t,n){if(t=t.containerInfo,Lf=ic,t=Tp(t),au(t)){if("selectionStart"in t)var a={start:t.selectionStart,end:t.selectionEnd};else e:{a=(a=t.ownerDocument)&&a.defaultView||window;var r=a.getSelection&&a.getSelection();if(r&&r.rangeCount!==0){a=r.anchorNode;var u=r.anchorOffset,f=r.focusNode;r=r.focusOffset;try{a.nodeType,f.nodeType}catch{a=null;break e}var x=0,w=-1,G=-1,ne=0,he=0,ge=t,re=null;t:for(;;){for(var ue;ge!==a||u!==0&&ge.nodeType!==3||(w=x+u),ge!==f||r!==0&&ge.nodeType!==3||(G=x+r),ge.nodeType===3&&(x+=ge.nodeValue.length),(ue=ge.firstChild)!==null;)re=ge,ge=ue;for(;;){if(ge===t)break t;if(re===a&&++ne===u&&(w=x),re===f&&++he===r&&(G=x),(ue=ge.nextSibling)!==null)break;ge=re,re=ge.parentNode}ge=ue}a=w===-1||G===-1?null:{start:w,end:G}}else a=null}a=a||{start:0,end:0}}else a=null;for(Of={focusedElem:t,selectionRange:a},ic=!1,xn=n;xn!==null;)if(n=xn,t=n.child,(n.subtreeFlags&1028)!==0&&t!==null)t.return=n,xn=t;else for(;xn!==null;){switch(n=xn,f=n.alternate,t=n.flags,n.tag){case 0:if((t&4)!==0&&(t=n.updateQueue,t=t!==null?t.events:null,t!==null))for(a=0;a<t.length;a++)u=t[a],u.ref.impl=u.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&f!==null){t=void 0,a=n,u=f.memoizedProps,f=f.memoizedState,r=a.stateNode;try{var Ve=fs(a.type,u);t=r.getSnapshotBeforeUpdate(Ve,f),r.__reactInternalSnapshotBeforeUpdate=t}catch(nt){Bt(a,a.return,nt)}}break;case 3:if((t&1024)!==0){if(t=n.stateNode.containerInfo,a=t.nodeType,a===9)Bf(t);else if(a===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":Bf(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(s(163))}if(t=n.sibling,t!==null){t.return=n.return,xn=t;break}xn=n.return}}function p0(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:$i(t,a),r&4&&po(5,a);break;case 1:if($i(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(x){Bt(a,a.return,x)}else{var u=fs(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(x){Bt(a,a.return,x)}}r&64&&l0(a),r&512&&mo(a,a.return);break;case 3:if($i(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{Jp(t,n)}catch(x){Bt(a,a.return,x)}}break;case 27:n===null&&r&4&&d0(a);case 26:case 5:$i(t,a),n===null&&r&4&&u0(a),r&512&&mo(a,a.return);break;case 12:$i(t,a);break;case 31:$i(t,a),r&4&&_0(t,a);break;case 13:$i(t,a),r&4&&v0(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=qx.bind(null,a),hy(t,a))));break;case 22:if(r=a.memoizedState!==null||Qi,!r){n=n!==null&&n.memoizedState!==null||fn,u=Qi;var f=fn;Qi=r,(fn=n)&&!f?ea(t,a,(a.subtreeFlags&8772)!==0):$i(t,a),Qi=u,fn=f}break;case 30:break;default:$i(t,a)}}function m0(t){var n=t.alternate;n!==null&&(t.alternate=null,m0(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&D(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Qt=null,Gn=!1;function Ji(t,n,a){for(a=a.child;a!==null;)g0(t,n,a),a=a.sibling}function g0(t,n,a){if(Ce&&typeof Ce.onCommitFiberUnmount=="function")try{Ce.onCommitFiberUnmount(Ee,a)}catch{}switch(a.tag){case 26:fn||Ni(a,n),Ji(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:fn||Ni(a,n);var r=Qt,u=Gn;Na(a.type)&&(Qt=a.stateNode,Gn=!1),Ji(t,n,a),Eo(a.stateNode),Qt=r,Gn=u;break;case 5:fn||Ni(a,n);case 6:if(r=Qt,u=Gn,Qt=null,Ji(t,n,a),Qt=r,Gn=u,Qt!==null)if(Gn)try{(Qt.nodeType===9?Qt.body:Qt.nodeName==="HTML"?Qt.ownerDocument.body:Qt).removeChild(a.stateNode)}catch(f){Bt(a,n,f)}else try{Qt.removeChild(a.stateNode)}catch(f){Bt(a,n,f)}break;case 18:Qt!==null&&(Gn?(t=Qt,lg(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),cr(t)):lg(Qt,a.stateNode));break;case 4:r=Qt,u=Gn,Qt=a.stateNode.containerInfo,Gn=!0,Ji(t,n,a),Qt=r,Gn=u;break;case 0:case 11:case 14:case 15:Ea(2,a,n),fn||Ea(4,a,n),Ji(t,n,a);break;case 1:fn||(Ni(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&c0(a,n,r)),Ji(t,n,a);break;case 21:Ji(t,n,a);break;case 22:fn=(r=fn)||a.memoizedState!==null,Ji(t,n,a),fn=r;break;default:Ji(t,n,a)}}function _0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{cr(t)}catch(a){Bt(n,n.return,a)}}}function v0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{cr(t)}catch(a){Bt(n,n.return,a)}}function Fx(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new h0),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new h0),n;default:throw Error(s(435,t.tag))}}function Bl(t,n){var a=Fx(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var u=Yx.bind(null,t,r);r.then(u,u)}})}function Vn(t,n){var a=n.deletions;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r],f=t,x=n,w=x;e:for(;w!==null;){switch(w.tag){case 27:if(Na(w.type)){Qt=w.stateNode,Gn=!1;break e}break;case 5:Qt=w.stateNode,Gn=!1;break e;case 3:case 4:Qt=w.stateNode.containerInfo,Gn=!0;break e}w=w.return}if(Qt===null)throw Error(s(160));g0(f,x,u),Qt=null,Gn=!1,f=u.alternate,f!==null&&(f.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)x0(n,t),n=n.sibling}var vi=null;function x0(t,n){var a=t.alternate,r=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:Vn(n,t),kn(t),r&4&&(Ea(3,t,t.return),po(3,t),Ea(5,t,t.return));break;case 1:Vn(n,t),kn(t),r&512&&(fn||a===null||Ni(a,a.return)),r&64&&Qi&&(t=t.updateQueue,t!==null&&(r=t.callbacks,r!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?r:a.concat(r))));break;case 26:var u=vi;if(Vn(n,t),kn(t),r&512&&(fn||a===null||Ni(a,a.return)),r&4){var f=a!==null?a.memoizedState:null;if(r=t.memoizedState,a===null)if(r===null)if(t.stateNode===null){e:{r=t.type,a=t.memoizedProps,u=u.ownerDocument||u;t:switch(r){case"title":f=u.getElementsByTagName("title")[0],(!f||f[Ka]||f[on]||f.namespaceURI==="http://www.w3.org/2000/svg"||f.hasAttribute("itemprop"))&&(f=u.createElement(r),u.head.insertBefore(f,u.querySelector("head > title"))),Rn(f,r,a),f[on]=t,xe(f),r=f;break e;case"link":var x=xg("link","href",u).get(r+(a.href||""));if(x){for(var w=0;w<x.length;w++)if(f=x[w],f.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&f.getAttribute("rel")===(a.rel==null?null:a.rel)&&f.getAttribute("title")===(a.title==null?null:a.title)&&f.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){x.splice(w,1);break t}}f=u.createElement(r),Rn(f,r,a),u.head.appendChild(f);break;case"meta":if(x=xg("meta","content",u).get(r+(a.content||""))){for(w=0;w<x.length;w++)if(f=x[w],f.getAttribute("content")===(a.content==null?null:""+a.content)&&f.getAttribute("name")===(a.name==null?null:a.name)&&f.getAttribute("property")===(a.property==null?null:a.property)&&f.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&f.getAttribute("charset")===(a.charSet==null?null:a.charSet)){x.splice(w,1);break t}}f=u.createElement(r),Rn(f,r,a),u.head.appendChild(f);break;default:throw Error(s(468,r))}f[on]=t,xe(f),r=f}t.stateNode=r}else yg(u,t.type,t.stateNode);else t.stateNode=vg(u,r,t.memoizedProps);else f!==r?(f===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):f.count--,r===null?yg(u,t.type,t.stateNode):vg(u,r,t.memoizedProps)):r===null&&t.stateNode!==null&&cf(t,t.memoizedProps,a.memoizedProps)}break;case 27:Vn(n,t),kn(t),r&512&&(fn||a===null||Ni(a,a.return)),a!==null&&r&4&&cf(t,t.memoizedProps,a.memoizedProps);break;case 5:if(Vn(n,t),kn(t),r&512&&(fn||a===null||Ni(a,a.return)),t.flags&32){u=t.stateNode;try{Us(u,"")}catch(Ve){Bt(t,t.return,Ve)}}r&4&&t.stateNode!=null&&(u=t.memoizedProps,cf(t,u,a!==null?a.memoizedProps:u)),r&1024&&(df=!0);break;case 6:if(Vn(n,t),kn(t),r&4){if(t.stateNode===null)throw Error(s(162));r=t.memoizedProps,a=t.stateNode;try{a.nodeValue=r}catch(Ve){Bt(t,t.return,Ve)}}break;case 3:if($l=null,u=vi,vi=Ql(n.containerInfo),Vn(n,t),vi=u,kn(t),r&4&&a!==null&&a.memoizedState.isDehydrated)try{cr(n.containerInfo)}catch(Ve){Bt(t,t.return,Ve)}df&&(df=!1,y0(t));break;case 4:r=vi,vi=Ql(t.stateNode.containerInfo),Vn(n,t),kn(t),vi=r;break;case 12:Vn(n,t),kn(t);break;case 31:Vn(n,t),kn(t),r&4&&(r=t.updateQueue,r!==null&&(t.updateQueue=null,Bl(t,r)));break;case 13:Vn(n,t),kn(t),t.child.flags&8192&&t.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Fl=T()),r&4&&(r=t.updateQueue,r!==null&&(t.updateQueue=null,Bl(t,r)));break;case 22:u=t.memoizedState!==null;var G=a!==null&&a.memoizedState!==null,ne=Qi,he=fn;if(Qi=ne||u,fn=he||G,Vn(n,t),fn=he,Qi=ne,kn(t),r&8192)e:for(n=t.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,u&&(a===null||G||Qi||fn||ds(t)),a=null,n=t;;){if(n.tag===5||n.tag===26){if(a===null){G=a=n;try{if(f=G.stateNode,u)x=f.style,typeof x.setProperty=="function"?x.setProperty("display","none","important"):x.display="none";else{w=G.stateNode;var ge=G.memoizedProps.style,re=ge!=null&&ge.hasOwnProperty("display")?ge.display:null;w.style.display=re==null||typeof re=="boolean"?"":(""+re).trim()}}catch(Ve){Bt(G,G.return,Ve)}}}else if(n.tag===6){if(a===null){G=n;try{G.stateNode.nodeValue=u?"":G.memoizedProps}catch(Ve){Bt(G,G.return,Ve)}}}else if(n.tag===18){if(a===null){G=n;try{var ue=G.stateNode;u?cg(ue,!0):cg(G.stateNode,!1)}catch(Ve){Bt(G,G.return,Ve)}}}else if((n.tag!==22&&n.tag!==23||n.memoizedState===null||n===t)&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break e;for(;n.sibling===null;){if(n.return===null||n.return===t)break e;a===n&&(a=null),n=n.return}a===n&&(a=null),n.sibling.return=n.return,n=n.sibling}r&4&&(r=t.updateQueue,r!==null&&(a=r.retryQueue,a!==null&&(r.retryQueue=null,Bl(t,a))));break;case 19:Vn(n,t),kn(t),r&4&&(r=t.updateQueue,r!==null&&(t.updateQueue=null,Bl(t,r)));break;case 30:break;case 21:break;default:Vn(n,t),kn(t)}}function kn(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(f0(r)){a=r;break}r=r.return}if(a==null)throw Error(s(160));switch(a.tag){case 27:var u=a.stateNode,f=uf(t);zl(t,f,u);break;case 5:var x=a.stateNode;a.flags&32&&(Us(x,""),a.flags&=-33);var w=uf(t);zl(t,w,x);break;case 3:case 4:var G=a.stateNode.containerInfo,ne=uf(t);ff(t,ne,G);break;default:throw Error(s(161))}}catch(he){Bt(t,t.return,he)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function y0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;y0(n),n.tag===5&&n.flags&1024&&n.stateNode.reset(),t=t.sibling}}function $i(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)p0(t,n.alternate,n),n=n.sibling}function ds(t){for(t=t.child;t!==null;){var n=t;switch(n.tag){case 0:case 11:case 14:case 15:Ea(4,n,n.return),ds(n);break;case 1:Ni(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&c0(n,n.return,a),ds(n);break;case 27:Eo(n.stateNode);case 26:case 5:Ni(n,n.return),ds(n);break;case 22:n.memoizedState===null&&ds(n);break;case 30:ds(n);break;default:ds(n)}t=t.sibling}}function ea(t,n,a){for(a=a&&(n.subtreeFlags&8772)!==0,n=n.child;n!==null;){var r=n.alternate,u=t,f=n,x=f.flags;switch(f.tag){case 0:case 11:case 15:ea(u,f,a),po(4,f);break;case 1:if(ea(u,f,a),r=f,u=r.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(ne){Bt(r,r.return,ne)}if(r=f,u=r.updateQueue,u!==null){var w=r.stateNode;try{var G=u.shared.hiddenCallbacks;if(G!==null)for(u.shared.hiddenCallbacks=null,u=0;u<G.length;u++)Qp(G[u],w)}catch(ne){Bt(r,r.return,ne)}}a&&x&64&&l0(f),mo(f,f.return);break;case 27:d0(f);case 26:case 5:ea(u,f,a),a&&r===null&&x&4&&u0(f),mo(f,f.return);break;case 12:ea(u,f,a);break;case 31:ea(u,f,a),a&&x&4&&_0(u,f);break;case 13:ea(u,f,a),a&&x&4&&v0(u,f);break;case 22:f.memoizedState===null&&ea(u,f,a),mo(f,f.return);break;case 30:break;default:ea(u,f,a)}n=n.sibling}}function hf(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&eo(a))}function pf(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&eo(t))}function xi(t,n,a,r){if(n.subtreeFlags&10256)for(n=n.child;n!==null;)S0(t,n,a,r),n=n.sibling}function S0(t,n,a,r){var u=n.flags;switch(n.tag){case 0:case 11:case 15:xi(t,n,a,r),u&2048&&po(9,n);break;case 1:xi(t,n,a,r);break;case 3:xi(t,n,a,r),u&2048&&(t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&eo(t)));break;case 12:if(u&2048){xi(t,n,a,r),t=n.stateNode;try{var f=n.memoizedProps,x=f.id,w=f.onPostCommit;typeof w=="function"&&w(x,n.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(G){Bt(n,n.return,G)}}else xi(t,n,a,r);break;case 31:xi(t,n,a,r);break;case 13:xi(t,n,a,r);break;case 23:break;case 22:f=n.stateNode,x=n.alternate,n.memoizedState!==null?f._visibility&2?xi(t,n,a,r):go(t,n):f._visibility&2?xi(t,n,a,r):(f._visibility|=2,Js(t,n,a,r,(n.subtreeFlags&10256)!==0||!1)),u&2048&&hf(x,n);break;case 24:xi(t,n,a,r),u&2048&&pf(n.alternate,n);break;default:xi(t,n,a,r)}}function Js(t,n,a,r,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,x=n,w=a,G=r,ne=x.flags;switch(x.tag){case 0:case 11:case 15:Js(f,x,w,G,u),po(8,x);break;case 23:break;case 22:var he=x.stateNode;x.memoizedState!==null?he._visibility&2?Js(f,x,w,G,u):go(f,x):(he._visibility|=2,Js(f,x,w,G,u)),u&&ne&2048&&hf(x.alternate,x);break;case 24:Js(f,x,w,G,u),u&&ne&2048&&pf(x.alternate,x);break;default:Js(f,x,w,G,u)}n=n.sibling}}function go(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,u=r.flags;switch(r.tag){case 22:go(a,r),u&2048&&hf(r.alternate,r);break;case 24:go(a,r),u&2048&&pf(r.alternate,r);break;default:go(a,r)}n=n.sibling}}var _o=8192;function $s(t,n,a){if(t.subtreeFlags&_o)for(t=t.child;t!==null;)M0(t,n,a),t=t.sibling}function M0(t,n,a){switch(t.tag){case 26:$s(t,n,a),t.flags&_o&&t.memoizedState!==null&&Ty(a,vi,t.memoizedState,t.memoizedProps);break;case 5:$s(t,n,a);break;case 3:case 4:var r=vi;vi=Ql(t.stateNode.containerInfo),$s(t,n,a),vi=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=_o,_o=16777216,$s(t,n,a),_o=r):$s(t,n,a));break;default:$s(t,n,a)}}function b0(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function vo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];xn=r,T0(r,t)}b0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)E0(t),t=t.sibling}function E0(t){switch(t.tag){case 0:case 11:case 15:vo(t),t.flags&2048&&Ea(9,t,t.return);break;case 3:vo(t);break;case 12:vo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Il(t)):vo(t);break;default:vo(t)}}function Il(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];xn=r,T0(r,t)}b0(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Ea(8,n,n.return),Il(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Il(n));break;default:Il(n)}t=t.sibling}}function T0(t,n){for(;xn!==null;){var a=xn;switch(a.tag){case 0:case 11:case 15:Ea(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:eo(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,xn=r;else e:for(a=t;xn!==null;){r=xn;var u=r.sibling,f=r.return;if(m0(r),r===a){xn=null;break e}if(u!==null){u.return=f,xn=u;break e}xn=f}}}var Hx={getCacheForType:function(t){var n=Tn(ln),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Tn(ln).controller.signal}},Gx=typeof WeakMap=="function"?WeakMap:Map,Ut=0,Xt=null,gt=null,xt=0,zt=0,Jn=null,Ta=!1,er=!1,mf=!1,ta=0,nn=0,Aa=0,hs=0,gf=0,$n=0,tr=0,xo=null,jn=null,_f=!1,Fl=0,A0=0,Hl=1/0,Gl=null,Ra=null,pn=0,wa=null,nr=null,na=0,vf=0,xf=null,R0=null,yo=0,yf=null;function ei(){return(Ut&2)!==0&&xt!==0?xt&-xt:O.T!==null?Af():Za()}function w0(){if($n===0)if((xt&536870912)===0||Mt){var t=De;De<<=1,(De&3932160)===0&&(De=262144),$n=t}else $n=536870912;return t=Kn.current,t!==null&&(t.flags|=32),$n}function Xn(t,n,a){(t===Xt&&(zt===2||zt===9)||t.cancelPendingCommit!==null)&&(ir(t,0),Ca(t,xt,$n,!1)),On(t,a),((Ut&2)===0||t!==Xt)&&(t===Xt&&((Ut&2)===0&&(hs|=a),nn===4&&Ca(t,xt,$n,!1)),Ui(t))}function C0(t,n,a){if((Ut&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||He(t,n),u=r?jx(t,n):Mf(t,n,!0),f=r;do{if(u===0){er&&!r&&Ca(t,n,0,!1);break}else{if(a=t.current.alternate,f&&!Vx(a)){u=Mf(t,n,!1),f=!1;continue}if(u===2){if(f=n,t.errorRecoveryDisabledLanes&f)var x=0;else x=t.pendingLanes&-536870913,x=x!==0?x:x&536870912?536870912:0;if(x!==0){n=x;e:{var w=t;u=xo;var G=w.current.memoizedState.isDehydrated;if(G&&(ir(w,x).flags|=256),x=Mf(w,x,!1),x!==2){if(mf&&!G){w.errorRecoveryDisabledLanes|=f,hs|=f,u=4;break e}f=jn,jn=u,f!==null&&(jn===null?jn=f:jn.push.apply(jn,f))}u=x}if(f=!1,u!==2)continue}}if(u===1){ir(t,0),Ca(t,n,0,!0);break}e:{switch(r=t,f=u,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n)break;case 6:Ca(r,n,$n,!Ta);break e;case 2:jn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(u=Fl+300-T(),10<u)){if(Ca(r,n,$n,!Ta),_e(r,0,!0)!==0)break e;na=n,r.timeoutHandle=rg(D0.bind(null,r,a,jn,Gl,_f,n,$n,hs,tr,Ta,f,"Throttled",-0,0),u);break e}D0(r,a,jn,Gl,_f,n,$n,hs,tr,Ta,f,null,-0,0)}}break}while(!0);Ui(t)}function D0(t,n,a,r,u,f,x,w,G,ne,he,ge,re,ue){if(t.timeoutHandle=-1,ge=n.subtreeFlags,ge&8192||(ge&16785408)===16785408){ge={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Gi},M0(n,f,ge);var Ve=(f&62914560)===f?Fl-T():(f&4194048)===f?A0-T():0;if(Ve=Ay(ge,Ve),Ve!==null){na=f,t.cancelPendingCommit=Ve(I0.bind(null,t,n,f,a,r,u,x,w,G,he,ge,null,re,ue)),Ca(t,f,x,!ne);return}}I0(t,n,f,a,r,u,x,w,G)}function Vx(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var u=a[r],f=u.getSnapshot;u=u.value;try{if(!Yn(f(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Ca(t,n,a,r){n&=~gf,n&=~hs,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var u=n;0<u;){var f=31-ze(u),x=1<<f;r[f]=-1,u&=~x}a!==0&&Hr(t,a,n)}function Vl(){return(Ut&6)===0?(So(0),!1):!0}function Sf(){if(gt!==null){if(zt===0)var t=gt.return;else t=gt,Xi=as=null,zu(t),qs=null,no=0,t=gt;for(;t!==null;)o0(t.alternate,t),t=t.return;gt=null}}function ir(t,n){var a=t.timeoutHandle;a!==-1&&(t.timeoutHandle=-1,ly(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),na=0,Sf(),Xt=t,gt=a=ki(t.current,null),xt=n,zt=0,Jn=null,Ta=!1,er=He(t,n),mf=!1,tr=$n=gf=hs=Aa=nn=0,jn=xo=null,_f=!1,(n&8)!==0&&(n|=n&32);var r=t.entangledLanes;if(r!==0)for(t=t.entanglements,r&=n;0<r;){var u=31-ze(r),f=1<<u;n|=t[u],r&=~f}return ta=n,cl(),a}function N0(t,n){ut=null,O.H=uo,n===Ws||n===_l?(n=qp(),zt=3):n===Eu?(n=qp(),zt=4):zt=n===Ju?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,Jn=n,gt===null&&(nn=1,Nl(t,ri(n,t.current)))}function U0(){var t=Kn.current;return t===null?!0:(xt&4194048)===xt?ui===null:(xt&62914560)===xt||(xt&536870912)!==0?t===ui:!1}function L0(){var t=O.H;return O.H=uo,t===null?uo:t}function O0(){var t=O.A;return O.A=Hx,t}function kl(){nn=4,Ta||(xt&4194048)!==xt&&Kn.current!==null||(er=!0),(Aa&134217727)===0&&(hs&134217727)===0||Xt===null||Ca(Xt,xt,$n,!1)}function Mf(t,n,a){var r=Ut;Ut|=2;var u=L0(),f=O0();(Xt!==t||xt!==n)&&(Gl=null,ir(t,n)),n=!1;var x=nn;e:do try{if(zt!==0&&gt!==null){var w=gt,G=Jn;switch(zt){case 8:Sf(),x=6;break e;case 3:case 2:case 9:case 6:Kn.current===null&&(n=!0);var ne=zt;if(zt=0,Jn=null,ar(t,w,G,ne),a&&er){x=0;break e}break;default:ne=zt,zt=0,Jn=null,ar(t,w,G,ne)}}kx(),x=nn;break}catch(he){N0(t,he)}while(!0);return n&&t.shellSuspendCounter++,Xi=as=null,Ut=r,O.H=u,O.A=f,gt===null&&(Xt=null,xt=0,cl()),x}function kx(){for(;gt!==null;)P0(gt)}function jx(t,n){var a=Ut;Ut|=2;var r=L0(),u=O0();Xt!==t||xt!==n?(Gl=null,Hl=T()+500,ir(t,n)):er=He(t,n);e:do try{if(zt!==0&&gt!==null){n=gt;var f=Jn;t:switch(zt){case 1:zt=0,Jn=null,ar(t,n,f,1);break;case 2:case 9:if(Xp(f)){zt=0,Jn=null,z0(n);break}n=function(){zt!==2&&zt!==9||Xt!==t||(zt=7),Ui(t)},f.then(n,n);break e;case 3:zt=7;break e;case 4:zt=5;break e;case 7:Xp(f)?(zt=0,Jn=null,z0(n)):(zt=0,Jn=null,ar(t,n,f,7));break;case 5:var x=null;switch(gt.tag){case 26:x=gt.memoizedState;case 5:case 27:var w=gt;if(x?Sg(x):w.stateNode.complete){zt=0,Jn=null;var G=w.sibling;if(G!==null)gt=G;else{var ne=w.return;ne!==null?(gt=ne,jl(ne)):gt=null}break t}}zt=0,Jn=null,ar(t,n,f,5);break;case 6:zt=0,Jn=null,ar(t,n,f,6);break;case 8:Sf(),nn=6;break e;default:throw Error(s(462))}}Xx();break}catch(he){N0(t,he)}while(!0);return Xi=as=null,O.H=r,O.A=u,Ut=a,gt!==null?0:(Xt=null,xt=0,cl(),nn)}function Xx(){for(;gt!==null&&!$t();)P0(gt)}function P0(t){var n=s0(t.alternate,t,ta);t.memoizedProps=t.pendingProps,n===null?jl(t):gt=n}function z0(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=$m(a,n,n.pendingProps,n.type,void 0,xt);break;case 11:n=$m(a,n,n.pendingProps,n.type.render,n.ref,xt);break;case 5:zu(n);default:o0(a,n),n=gt=Op(n,ta),n=s0(a,n,ta)}t.memoizedProps=t.pendingProps,n===null?jl(t):gt=n}function ar(t,n,a,r){Xi=as=null,zu(n),qs=null,no=0;var u=n.return;try{if(Lx(t,u,n,a,xt)){nn=1,Nl(t,ri(a,t.current)),gt=null;return}}catch(f){if(u!==null)throw gt=u,f;nn=1,Nl(t,ri(a,t.current)),gt=null;return}n.flags&32768?(Mt||r===1?t=!0:er||(xt&536870912)!==0?t=!1:(Ta=t=!0,(r===2||r===9||r===3||r===6)&&(r=Kn.current,r!==null&&r.tag===13&&(r.flags|=16384))),B0(n,t)):jl(n)}function jl(t){var n=t;do{if((n.flags&32768)!==0){B0(n,Ta);return}t=n.return;var a=zx(n.alternate,n,ta);if(a!==null){gt=a;return}if(n=n.sibling,n!==null){gt=n;return}gt=n=t}while(n!==null);nn===0&&(nn=5)}function B0(t,n){do{var a=Bx(t.alternate,t);if(a!==null){a.flags&=32767,gt=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){gt=t;return}gt=t=a}while(t!==null);nn=6,gt=null}function I0(t,n,a,r,u,f,x,w,G){t.cancelPendingCommit=null;do Xl();while(pn!==0);if((Ut&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));if(f=n.lanes|n.childLanes,f|=cu,ai(t,a,f,x,w,G),t===Xt&&(gt=Xt=null,xt=0),nr=n,wa=t,na=a,vf=f,xf=u,R0=r,(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,Zx(de,function(){return k0(),null})):(t.callbackNode=null,t.callbackPriority=0),r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=O.T,O.T=null,u=$.p,$.p=2,x=Ut,Ut|=4;try{Ix(t,n,a)}finally{Ut=x,$.p=u,O.T=r}}pn=1,F0(),H0(),G0()}}function F0(){if(pn===1){pn=0;var t=wa,n=nr,a=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||a){a=O.T,O.T=null;var r=$.p;$.p=2;var u=Ut;Ut|=4;try{x0(n,t);var f=Of,x=Tp(t.containerInfo),w=f.focusedElem,G=f.selectionRange;if(x!==w&&w&&w.ownerDocument&&Ep(w.ownerDocument.documentElement,w)){if(G!==null&&au(w)){var ne=G.start,he=G.end;if(he===void 0&&(he=ne),"selectionStart"in w)w.selectionStart=ne,w.selectionEnd=Math.min(he,w.value.length);else{var ge=w.ownerDocument||document,re=ge&&ge.defaultView||window;if(re.getSelection){var ue=re.getSelection(),Ve=w.textContent.length,nt=Math.min(G.start,Ve),Ht=G.end===void 0?nt:Math.min(G.end,Ve);!ue.extend&&nt>Ht&&(x=Ht,Ht=nt,nt=x);var Z=bp(w,nt),j=bp(w,Ht);if(Z&&j&&(ue.rangeCount!==1||ue.anchorNode!==Z.node||ue.anchorOffset!==Z.offset||ue.focusNode!==j.node||ue.focusOffset!==j.offset)){var te=ge.createRange();te.setStart(Z.node,Z.offset),ue.removeAllRanges(),nt>Ht?(ue.addRange(te),ue.extend(j.node,j.offset)):(te.setEnd(j.node,j.offset),ue.addRange(te))}}}}for(ge=[],ue=w;ue=ue.parentNode;)ue.nodeType===1&&ge.push({element:ue,left:ue.scrollLeft,top:ue.scrollTop});for(typeof w.focus=="function"&&w.focus(),w=0;w<ge.length;w++){var me=ge[w];me.element.scrollLeft=me.left,me.element.scrollTop=me.top}}ic=!!Lf,Of=Lf=null}finally{Ut=u,$.p=r,O.T=a}}t.current=n,pn=2}}function H0(){if(pn===2){pn=0;var t=wa,n=nr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=O.T,O.T=null;var r=$.p;$.p=2;var u=Ut;Ut|=4;try{p0(t,n.alternate,n)}finally{Ut=u,$.p=r,O.T=a}}pn=3}}function G0(){if(pn===4||pn===3){pn=0,L();var t=wa,n=nr,a=na,r=R0;(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?pn=5:(pn=0,nr=wa=null,V0(t,t.pendingLanes));var u=t.pendingLanes;if(u===0&&(Ra=null),Ds(a),n=n.stateNode,Ce&&typeof Ce.onCommitFiberRoot=="function")try{Ce.onCommitFiberRoot(Ee,n,void 0,(n.current.flags&128)===128)}catch{}if(r!==null){n=O.T,u=$.p,$.p=2,O.T=null;try{for(var f=t.onRecoverableError,x=0;x<r.length;x++){var w=r[x];f(w.value,{componentStack:w.stack})}}finally{O.T=n,$.p=u}}(na&3)!==0&&Xl(),Ui(t),u=t.pendingLanes,(a&261930)!==0&&(u&42)!==0?t===yf?yo++:(yo=0,yf=t):yo=0,So(0)}}function V0(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,eo(n)))}function Xl(){return F0(),H0(),G0(),k0()}function k0(){if(pn!==5)return!1;var t=wa,n=vf;vf=0;var a=Ds(na),r=O.T,u=$.p;try{$.p=32>a?32:a,O.T=null,a=xf,xf=null;var f=wa,x=na;if(pn=0,nr=wa=null,na=0,(Ut&6)!==0)throw Error(s(331));var w=Ut;if(Ut|=4,E0(f.current),S0(f,f.current,x,a),Ut=w,So(0,!1),Ce&&typeof Ce.onPostCommitFiberRoot=="function")try{Ce.onPostCommitFiberRoot(Ee,f)}catch{}return!0}finally{$.p=u,O.T=r,V0(t,n)}}function j0(t,n,a){n=ri(a,n),n=Qu(t.stateNode,n,2),t=Sa(t,n,2),t!==null&&(On(t,2),Ui(t))}function Bt(t,n,a){if(t.tag===3)j0(t,t,a);else for(;n!==null;){if(n.tag===3){j0(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Ra===null||!Ra.has(r))){t=ri(a,t),a=Xm(2),r=Sa(n,a,2),r!==null&&(Wm(a,r,n,t),On(r,2),Ui(r));break}}n=n.return}}function bf(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new Gx;var u=new Set;r.set(n,u)}else u=r.get(n),u===void 0&&(u=new Set,r.set(n,u));u.has(a)||(mf=!0,u.add(a),t=Wx.bind(null,t,n,a),n.then(t,t))}function Wx(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Xt===t&&(xt&a)===a&&(nn===4||nn===3&&(xt&62914560)===xt&&300>T()-Fl?(Ut&2)===0&&ir(t,0):gf|=a,tr===xt&&(tr=0)),Ui(t)}function X0(t,n){n===0&&(n=Pt()),t=ts(t,n),t!==null&&(On(t,n),Ui(t))}function qx(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),X0(t,a)}function Yx(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,u=t.memoizedState;u!==null&&(a=u.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),X0(t,a)}function Zx(t,n){return st(t,n)}var Wl=null,sr=null,Ef=!1,ql=!1,Tf=!1,Da=0;function Ui(t){t!==sr&&t.next===null&&(sr===null?Wl=sr=t:sr=sr.next=t),ql=!0,Ef||(Ef=!0,Qx())}function So(t,n){if(!Tf&&ql){Tf=!0;do for(var a=!1,r=Wl;r!==null;){if(t!==0){var u=r.pendingLanes;if(u===0)var f=0;else{var x=r.suspendedLanes,w=r.pingedLanes;f=(1<<31-ze(42|t)+1)-1,f&=u&~(x&~w),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,Z0(r,f))}else f=xt,f=_e(r,r===Xt?f:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(f&3)===0||He(r,f)||(a=!0,Z0(r,f));r=r.next}while(a);Tf=!1}}function Kx(){W0()}function W0(){ql=Ef=!1;var t=0;Da!==0&&oy()&&(t=Da);for(var n=T(),a=null,r=Wl;r!==null;){var u=r.next,f=q0(r,n);f===0?(r.next=null,a===null?Wl=u:a.next=u,u===null&&(sr=a)):(a=r,(t!==0||(f&3)!==0)&&(ql=!0)),r=u}pn!==0&&pn!==5||So(t),Da!==0&&(Da=0)}function q0(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,u=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var x=31-ze(f),w=1<<x,G=u[x];G===-1?((w&a)===0||(w&r)!==0)&&(u[x]=rt(w,n)):G<=n&&(t.expiredLanes|=w),f&=~w}if(n=Xt,a=xt,a=_e(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(zt===2||zt===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&en(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||He(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&en(r),Ds(a)){case 2:case 8:a=Se;break;case 32:a=de;break;case 268435456:a=we;break;default:a=de}return r=Y0.bind(null,t),a=st(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&en(r),t.callbackPriority=2,t.callbackNode=null,2}function Y0(t,n){if(pn!==0&&pn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Xl()&&t.callbackNode!==a)return null;var r=xt;return r=_e(t,t===Xt?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(C0(t,r,n),q0(t,T()),t.callbackNode!=null&&t.callbackNode===a?Y0.bind(null,t):null)}function Z0(t,n){if(Xl())return null;C0(t,n,!0)}function Qx(){cy(function(){(Ut&6)!==0?st(pe,Kx):W0()})}function Af(){if(Da===0){var t=js;t===0&&(t=Te,Te<<=1,(Te&261888)===0&&(Te=256)),Da=t}return Da}function K0(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:tl(""+t)}function Q0(t,n){var a=n.ownerDocument.createElement("input");return a.name=n.name,a.value=n.value,t.id&&a.setAttribute("form",t.id),n.parentNode.insertBefore(a,n),t=new FormData(t),a.parentNode.removeChild(a),t}function Jx(t,n,a,r,u){if(n==="submit"&&a&&a.stateNode===u){var f=K0((u[Mn]||null).action),x=r.submitter;x&&(n=(n=x[Mn]||null)?K0(n.formAction):x.getAttribute("formAction"),n!==null&&(f=n,x=null));var w=new sl("action","action",null,r,u);t.push({event:w,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Da!==0){var G=x?Q0(u,x):new FormData(u);Xu(a,{pending:!0,data:G,method:u.method,action:f},null,G)}}else typeof f=="function"&&(w.preventDefault(),G=x?Q0(u,x):new FormData(u),Xu(a,{pending:!0,data:G,method:u.method,action:f},f,G))},currentTarget:u}]})}}for(var Rf=0;Rf<lu.length;Rf++){var wf=lu[Rf],$x=wf.toLowerCase(),ey=wf[0].toUpperCase()+wf.slice(1);_i($x,"on"+ey)}_i(wp,"onAnimationEnd"),_i(Cp,"onAnimationIteration"),_i(Dp,"onAnimationStart"),_i("dblclick","onDoubleClick"),_i("focusin","onFocus"),_i("focusout","onBlur"),_i(gx,"onTransitionRun"),_i(_x,"onTransitionStart"),_i(vx,"onTransitionCancel"),_i(Np,"onTransitionEnd"),Je("onMouseEnter",["mouseout","mouseover"]),Je("onMouseLeave",["mouseout","mouseover"]),Je("onPointerEnter",["pointerout","pointerover"]),Je("onPointerLeave",["pointerout","pointerover"]),Pe("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Pe("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Pe("onBeforeInput",["compositionend","keypress","textInput","paste"]),Pe("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Pe("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Pe("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Mo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),ty=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Mo));function J0(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],u=r.event;r=r.listeners;e:{var f=void 0;if(n)for(var x=r.length-1;0<=x;x--){var w=r[x],G=w.instance,ne=w.currentTarget;if(w=w.listener,G!==f&&u.isPropagationStopped())break e;f=w,u.currentTarget=ne;try{f(u)}catch(he){ll(he)}u.currentTarget=null,f=G}else for(x=0;x<r.length;x++){if(w=r[x],G=w.instance,ne=w.currentTarget,w=w.listener,G!==f&&u.isPropagationStopped())break e;f=w,u.currentTarget=ne;try{f(u)}catch(he){ll(he)}u.currentTarget=null,f=G}}}}function _t(t,n){var a=n[Vr];a===void 0&&(a=n[Vr]=new Set);var r=t+"__bubble";a.has(r)||($0(n,t,2,!1),a.add(r))}function Cf(t,n,a){var r=0;n&&(r|=4),$0(a,t,r,n)}var Yl="_reactListening"+Math.random().toString(36).slice(2);function Df(t){if(!t[Yl]){t[Yl]=!0,Le.forEach(function(a){a!=="selectionchange"&&(ty.has(a)||Cf(a,!1,t),Cf(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Yl]||(n[Yl]=!0,Cf("selectionchange",!1,n))}}function $0(t,n,a,r){switch(wg(n)){case 2:var u=Cy;break;case 8:u=Dy;break;default:u=Xf}a=u.bind(null,n,a,t),u=void 0,!Zc||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),r?u!==void 0?t.addEventListener(n,a,{capture:!0,passive:u}):t.addEventListener(n,a,!0):u!==void 0?t.addEventListener(n,a,{passive:u}):t.addEventListener(n,a,!1)}function Nf(t,n,a,r,u){var f=r;if((n&1)===0&&(n&2)===0&&r!==null)e:for(;;){if(r===null)return;var x=r.tag;if(x===3||x===4){var w=r.stateNode.containerInfo;if(w===u)break;if(x===4)for(x=r.return;x!==null;){var G=x.tag;if((G===3||G===4)&&x.stateNode.containerInfo===u)return;x=x.return}for(;w!==null;){if(x=Y(w),x===null)return;if(G=x.tag,G===5||G===6||G===26||G===27){r=f=x;continue e}w=w.parentNode}}r=r.return}ap(function(){var ne=f,he=qc(a),ge=[];e:{var re=Up.get(t);if(re!==void 0){var ue=sl,Ve=t;switch(t){case"keypress":if(il(a)===0)break e;case"keydown":case"keyup":ue=Yv;break;case"focusin":Ve="focus",ue=$c;break;case"focusout":Ve="blur",ue=$c;break;case"beforeblur":case"afterblur":ue=$c;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ue=op;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ue=zv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ue=Qv;break;case wp:case Cp:case Dp:ue=Fv;break;case Np:ue=$v;break;case"scroll":case"scrollend":ue=Ov;break;case"wheel":ue=tx;break;case"copy":case"cut":case"paste":ue=Gv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ue=cp;break;case"toggle":case"beforetoggle":ue=ix}var nt=(n&4)!==0,Ht=!nt&&(t==="scroll"||t==="scrollend"),Z=nt?re!==null?re+"Capture":null:re;nt=[];for(var j=ne,te;j!==null;){var me=j;if(te=me.stateNode,me=me.tag,me!==5&&me!==26&&me!==27||te===null||Z===null||(me=kr(j,Z),me!=null&&nt.push(bo(j,me,te))),Ht)break;j=j.return}0<nt.length&&(re=new ue(re,Ve,null,a,he),ge.push({event:re,listeners:nt}))}}if((n&7)===0){e:{if(re=t==="mouseover"||t==="pointerover",ue=t==="mouseout"||t==="pointerout",re&&a!==Wc&&(Ve=a.relatedTarget||a.fromElement)&&(Y(Ve)||Ve[ha]))break e;if((ue||re)&&(re=he.window===he?he:(re=he.ownerDocument)?re.defaultView||re.parentWindow:window,ue?(Ve=a.relatedTarget||a.toElement,ue=ne,Ve=Ve?Y(Ve):null,Ve!==null&&(Ht=c(Ve),nt=Ve.tag,Ve!==Ht||nt!==5&&nt!==27&&nt!==6)&&(Ve=null)):(ue=null,Ve=ne),ue!==Ve)){if(nt=op,me="onMouseLeave",Z="onMouseEnter",j="mouse",(t==="pointerout"||t==="pointerover")&&(nt=cp,me="onPointerLeave",Z="onPointerEnter",j="pointer"),Ht=ue==null?re:le(ue),te=Ve==null?re:le(Ve),re=new nt(me,j+"leave",ue,a,he),re.target=Ht,re.relatedTarget=te,me=null,Y(he)===ne&&(nt=new nt(Z,j+"enter",Ve,a,he),nt.target=te,nt.relatedTarget=Ht,me=nt),Ht=me,ue&&Ve)t:{for(nt=ny,Z=ue,j=Ve,te=0,me=Z;me;me=nt(me))te++;me=0;for(var tt=j;tt;tt=nt(tt))me++;for(;0<te-me;)Z=nt(Z),te--;for(;0<me-te;)j=nt(j),me--;for(;te--;){if(Z===j||j!==null&&Z===j.alternate){nt=Z;break t}Z=nt(Z),j=nt(j)}nt=null}else nt=null;ue!==null&&eg(ge,re,ue,nt,!1),Ve!==null&&Ht!==null&&eg(ge,Ht,Ve,nt,!0)}}e:{if(re=ne?le(ne):window,ue=re.nodeName&&re.nodeName.toLowerCase(),ue==="select"||ue==="input"&&re.type==="file")var Ct=_p;else if(mp(re))if(vp)Ct=hx;else{Ct=fx;var We=ux}else ue=re.nodeName,!ue||ue.toLowerCase()!=="input"||re.type!=="checkbox"&&re.type!=="radio"?ne&&Xc(ne.elementType)&&(Ct=_p):Ct=dx;if(Ct&&(Ct=Ct(t,ne))){gp(ge,Ct,a,he);break e}We&&We(t,re,ne),t==="focusout"&&ne&&re.type==="number"&&ne.memoizedProps.value!=null&&hn(re,"number",re.value)}switch(We=ne?le(ne):window,t){case"focusin":(mp(We)||We.contentEditable==="true")&&(zs=We,su=ne,Qr=null);break;case"focusout":Qr=su=zs=null;break;case"mousedown":ru=!0;break;case"contextmenu":case"mouseup":case"dragend":ru=!1,Ap(ge,a,he);break;case"selectionchange":if(mx)break;case"keydown":case"keyup":Ap(ge,a,he)}var ft;if(tu)e:{switch(t){case"compositionstart":var yt="onCompositionStart";break e;case"compositionend":yt="onCompositionEnd";break e;case"compositionupdate":yt="onCompositionUpdate";break e}yt=void 0}else Ps?hp(t,a)&&(yt="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(yt="onCompositionStart");yt&&(up&&a.locale!=="ko"&&(Ps||yt!=="onCompositionStart"?yt==="onCompositionEnd"&&Ps&&(ft=sp()):(pa=he,Kc="value"in pa?pa.value:pa.textContent,Ps=!0)),We=Zl(ne,yt),0<We.length&&(yt=new lp(yt,t,null,a,he),ge.push({event:yt,listeners:We}),ft?yt.data=ft:(ft=pp(a),ft!==null&&(yt.data=ft)))),(ft=sx?rx(t,a):ox(t,a))&&(yt=Zl(ne,"onBeforeInput"),0<yt.length&&(We=new lp("onBeforeInput","beforeinput",null,a,he),ge.push({event:We,listeners:yt}),We.data=ft)),Jx(ge,t,ne,a,he)}J0(ge,n)})}function bo(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Zl(t,n){for(var a=n+"Capture",r=[];t!==null;){var u=t,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=kr(t,a),u!=null&&r.unshift(bo(t,u,f)),u=kr(t,n),u!=null&&r.push(bo(t,u,f))),t.tag===3)return r;t=t.return}return[]}function ny(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function eg(t,n,a,r,u){for(var f=n._reactName,x=[];a!==null&&a!==r;){var w=a,G=w.alternate,ne=w.stateNode;if(w=w.tag,G!==null&&G===r)break;w!==5&&w!==26&&w!==27||ne===null||(G=ne,u?(ne=kr(a,f),ne!=null&&x.unshift(bo(a,ne,G))):u||(ne=kr(a,f),ne!=null&&x.push(bo(a,ne,G)))),a=a.return}x.length!==0&&t.push({event:n,listeners:x})}var iy=/\r\n?/g,ay=/\u0000|\uFFFD/g;function tg(t){return(typeof t=="string"?t:""+t).replace(iy,`
`).replace(ay,"")}function ng(t,n){return n=tg(n),tg(t)===n}function Ft(t,n,a,r,u,f){switch(a){case"children":typeof r=="string"?n==="body"||n==="textarea"&&r===""||Us(t,r):(typeof r=="number"||typeof r=="bigint")&&n!=="body"&&Us(t,""+r);break;case"className":Ot(t,"class",r);break;case"tabIndex":Ot(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Ot(t,a,r);break;case"style":np(t,r,f);break;case"data":if(n!=="object"){Ot(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=tl(""+r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Ft(t,n,"name",u.name,u,null),Ft(t,n,"formEncType",u.formEncType,u,null),Ft(t,n,"formMethod",u.formMethod,u,null),Ft(t,n,"formTarget",u.formTarget,u,null)):(Ft(t,n,"encType",u.encType,u,null),Ft(t,n,"method",u.method,u,null),Ft(t,n,"target",u.target,u,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=tl(""+r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=Gi);break;case"onScroll":r!=null&&_t("scroll",t);break;case"onScrollEnd":r!=null&&_t("scrollend",t);break;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));t.innerHTML=a}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=tl(""+r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""+r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":_t("beforetoggle",t),_t("toggle",t),jt(t,"popover",r);break;case"xlinkActuate":mt(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":mt(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":mt(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":mt(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":mt(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":mt(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":mt(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":mt(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":mt(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":jt(t,"is",r);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=Uv.get(a)||a,jt(t,a,r))}}function Uf(t,n,a,r,u,f){switch(a){case"style":np(t,r,f);break;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));t.innerHTML=a}}break;case"children":typeof r=="string"?Us(t,r):(typeof r=="number"||typeof r=="bigint")&&Us(t,""+r);break;case"onScroll":r!=null&&_t("scroll",t);break;case"onScrollEnd":r!=null&&_t("scrollend",t);break;case"onClick":r!=null&&(t.onclick=Gi);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!je.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),n=a.slice(2,u?a.length-7:void 0),f=t[Mn]||null,f=f!=null?f[a]:null,typeof f=="function"&&t.removeEventListener(n,f,u),typeof r=="function")){typeof f!="function"&&f!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(n,r,u);break e}a in t?t[a]=r:r===!0?t.setAttribute(a,""):jt(t,a,r)}}}function Rn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":_t("error",t),_t("load",t);var r=!1,u=!1,f;for(f in a)if(a.hasOwnProperty(f)){var x=a[f];if(x!=null)switch(f){case"src":r=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ft(t,n,f,x,a,null)}}u&&Ft(t,n,"srcSet",a.srcSet,a,null),r&&Ft(t,n,"src",a.src,a,null);return;case"input":_t("invalid",t);var w=f=x=u=null,G=null,ne=null;for(r in a)if(a.hasOwnProperty(r)){var he=a[r];if(he!=null)switch(r){case"name":u=he;break;case"type":x=he;break;case"checked":G=he;break;case"defaultChecked":ne=he;break;case"value":f=he;break;case"defaultValue":w=he;break;case"children":case"dangerouslySetInnerHTML":if(he!=null)throw Error(s(137,n));break;default:Ft(t,n,r,he,a,null)}}Pn(t,f,w,G,ne,x,u,!1);return;case"select":_t("invalid",t),r=x=f=null;for(u in a)if(a.hasOwnProperty(u)&&(w=a[u],w!=null))switch(u){case"value":f=w;break;case"defaultValue":x=w;break;case"multiple":r=w;default:Ft(t,n,u,w,a,null)}n=f,a=x,t.multiple=!!r,n!=null?an(t,!!r,n,!1):a!=null&&an(t,!!r,a,!0);return;case"textarea":_t("invalid",t),f=u=r=null;for(x in a)if(a.hasOwnProperty(x)&&(w=a[x],w!=null))switch(x){case"value":r=w;break;case"defaultValue":u=w;break;case"children":f=w;break;case"dangerouslySetInnerHTML":if(w!=null)throw Error(s(91));break;default:Ft(t,n,x,w,a,null)}wi(t,r,u,f);return;case"option":for(G in a)if(a.hasOwnProperty(G)&&(r=a[G],r!=null))switch(G){case"selected":t.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Ft(t,n,G,r,a,null)}return;case"dialog":_t("beforetoggle",t),_t("toggle",t),_t("cancel",t),_t("close",t);break;case"iframe":case"object":_t("load",t);break;case"video":case"audio":for(r=0;r<Mo.length;r++)_t(Mo[r],t);break;case"image":_t("error",t),_t("load",t);break;case"details":_t("toggle",t);break;case"embed":case"source":case"link":_t("error",t),_t("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(ne in a)if(a.hasOwnProperty(ne)&&(r=a[ne],r!=null))switch(ne){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ft(t,n,ne,r,a,null)}return;default:if(Xc(n)){for(he in a)a.hasOwnProperty(he)&&(r=a[he],r!==void 0&&Uf(t,n,he,r,a,void 0));return}}for(w in a)a.hasOwnProperty(w)&&(r=a[w],r!=null&&Ft(t,n,w,r,a,null))}function sy(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,x=null,w=null,G=null,ne=null,he=null;for(ue in a){var ge=a[ue];if(a.hasOwnProperty(ue)&&ge!=null)switch(ue){case"checked":break;case"value":break;case"defaultValue":G=ge;default:r.hasOwnProperty(ue)||Ft(t,n,ue,null,r,ge)}}for(var re in r){var ue=r[re];if(ge=a[re],r.hasOwnProperty(re)&&(ue!=null||ge!=null))switch(re){case"type":f=ue;break;case"name":u=ue;break;case"checked":ne=ue;break;case"defaultChecked":he=ue;break;case"value":x=ue;break;case"defaultValue":w=ue;break;case"children":case"dangerouslySetInnerHTML":if(ue!=null)throw Error(s(137,n));break;default:ue!==ge&&Ft(t,n,re,ue,r,ge)}}wn(t,x,w,G,ne,he,f,u);return;case"select":ue=x=w=re=null;for(f in a)if(G=a[f],a.hasOwnProperty(f)&&G!=null)switch(f){case"value":break;case"multiple":ue=G;default:r.hasOwnProperty(f)||Ft(t,n,f,null,r,G)}for(u in r)if(f=r[u],G=a[u],r.hasOwnProperty(u)&&(f!=null||G!=null))switch(u){case"value":re=f;break;case"defaultValue":w=f;break;case"multiple":x=f;default:f!==G&&Ft(t,n,u,f,r,G)}n=w,a=x,r=ue,re!=null?an(t,!!a,re,!1):!!r!=!!a&&(n!=null?an(t,!!a,n,!0):an(t,!!a,a?[]:"",!1));return;case"textarea":ue=re=null;for(w in a)if(u=a[w],a.hasOwnProperty(w)&&u!=null&&!r.hasOwnProperty(w))switch(w){case"value":break;case"children":break;default:Ft(t,n,w,null,r,u)}for(x in r)if(u=r[x],f=a[x],r.hasOwnProperty(x)&&(u!=null||f!=null))switch(x){case"value":re=u;break;case"defaultValue":ue=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==f&&Ft(t,n,x,u,r,f)}Ns(t,re,ue);return;case"option":for(var Ve in a)if(re=a[Ve],a.hasOwnProperty(Ve)&&re!=null&&!r.hasOwnProperty(Ve))switch(Ve){case"selected":t.selected=!1;break;default:Ft(t,n,Ve,null,r,re)}for(G in r)if(re=r[G],ue=a[G],r.hasOwnProperty(G)&&re!==ue&&(re!=null||ue!=null))switch(G){case"selected":t.selected=re&&typeof re!="function"&&typeof re!="symbol";break;default:Ft(t,n,G,re,r,ue)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var nt in a)re=a[nt],a.hasOwnProperty(nt)&&re!=null&&!r.hasOwnProperty(nt)&&Ft(t,n,nt,null,r,re);for(ne in r)if(re=r[ne],ue=a[ne],r.hasOwnProperty(ne)&&re!==ue&&(re!=null||ue!=null))switch(ne){case"children":case"dangerouslySetInnerHTML":if(re!=null)throw Error(s(137,n));break;default:Ft(t,n,ne,re,r,ue)}return;default:if(Xc(n)){for(var Ht in a)re=a[Ht],a.hasOwnProperty(Ht)&&re!==void 0&&!r.hasOwnProperty(Ht)&&Uf(t,n,Ht,void 0,r,re);for(he in r)re=r[he],ue=a[he],!r.hasOwnProperty(he)||re===ue||re===void 0&&ue===void 0||Uf(t,n,he,re,r,ue);return}}for(var Z in a)re=a[Z],a.hasOwnProperty(Z)&&re!=null&&!r.hasOwnProperty(Z)&&Ft(t,n,Z,null,r,re);for(ge in r)re=r[ge],ue=a[ge],!r.hasOwnProperty(ge)||re===ue||re==null&&ue==null||Ft(t,n,ge,re,r,ue)}function ig(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function ry(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var u=a[r],f=u.transferSize,x=u.initiatorType,w=u.duration;if(f&&w&&ig(x)){for(x=0,w=u.responseEnd,r+=1;r<a.length;r++){var G=a[r],ne=G.startTime;if(ne>w)break;var he=G.transferSize,ge=G.initiatorType;he&&ig(ge)&&(G=G.responseEnd,x+=he*(G<w?1:(w-ne)/(G-ne)))}if(--r,n+=8*(f+x)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Lf=null,Of=null;function Kl(t){return t.nodeType===9?t:t.ownerDocument}function ag(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function sg(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function Pf(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var zf=null;function oy(){var t=window.event;return t&&t.type==="popstate"?t===zf?!1:(zf=t,!0):(zf=null,!1)}var rg=typeof setTimeout=="function"?setTimeout:void 0,ly=typeof clearTimeout=="function"?clearTimeout:void 0,og=typeof Promise=="function"?Promise:void 0,cy=typeof queueMicrotask=="function"?queueMicrotask:typeof og<"u"?function(t){return og.resolve(null).then(t).catch(uy)}:rg;function uy(t){setTimeout(function(){throw t})}function Na(t){return t==="head"}function lg(t,n){var a=n,r=0;do{var u=a.nextSibling;if(t.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(u),cr(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")Eo(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,Eo(a);for(var f=a.firstChild;f;){var x=f.nextSibling,w=f.nodeName;f[Ka]||w==="SCRIPT"||w==="STYLE"||w==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=x}}else a==="body"&&Eo(t.ownerDocument.body);a=u}while(a);cr(n)}function cg(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function Bf(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Bf(a),D(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function fy(t,n,a,r){for(;t.nodeType===1;){var u=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[Ka])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=fi(t.nextSibling),t===null)break}return null}function dy(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=fi(t.nextSibling),t===null))return null;return t}function ug(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=fi(t.nextSibling),t===null))return null;return t}function If(t){return t.data==="$?"||t.data==="$~"}function Ff(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function hy(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function fi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var Hf=null;function fg(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return fi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function dg(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function hg(t,n,a){switch(n=Kl(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function Eo(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);D(t)}var di=new Map,pg=new Set;function Ql(t){return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var ia=$.d;$.d={f:py,r:my,D:gy,C:_y,L:vy,m:xy,X:Sy,S:yy,M:My};function py(){var t=ia.f(),n=Vl();return t||n}function my(t){var n=oe(t);n!==null&&n.tag===5&&n.type==="form"?Nm(n):ia.r(t)}var rr=typeof document>"u"?null:document;function mg(t,n,a){var r=rr;if(r&&typeof n=="string"&&n){var u=vt(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),pg.has(u)||(pg.add(u),t={rel:t,crossOrigin:a,href:n},r.querySelector(u)===null&&(n=r.createElement("link"),Rn(n,"link",t),xe(n),r.head.appendChild(n)))}}function gy(t){ia.D(t),mg("dns-prefetch",t,null)}function _y(t,n){ia.C(t,n),mg("preconnect",t,n)}function vy(t,n,a){ia.L(t,n,a);var r=rr;if(r&&t&&n){var u='link[rel="preload"][as="'+vt(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+vt(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+vt(a.imageSizes)+'"]')):u+='[href="'+vt(t)+'"]';var f=u;switch(n){case"style":f=or(t);break;case"script":f=lr(t)}di.has(f)||(t=_({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),di.set(f,t),r.querySelector(u)!==null||n==="style"&&r.querySelector(To(f))||n==="script"&&r.querySelector(Ao(f))||(n=r.createElement("link"),Rn(n,"link",t),xe(n),r.head.appendChild(n)))}}function xy(t,n){ia.m(t,n);var a=rr;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+vt(r)+'"][href="'+vt(t)+'"]',f=u;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=lr(t)}if(!di.has(f)&&(t=_({rel:"modulepreload",href:t},n),di.set(f,t),a.querySelector(u)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Ao(f)))return}r=a.createElement("link"),Rn(r,"link",t),xe(r),a.head.appendChild(r)}}}function yy(t,n,a){ia.S(t,n,a);var r=rr;if(r&&t){var u=K(r).hoistableStyles,f=or(t);n=n||"default";var x=u.get(f);if(!x){var w={loading:0,preload:null};if(x=r.querySelector(To(f)))w.loading=5;else{t=_({rel:"stylesheet",href:t,"data-precedence":n},a),(a=di.get(f))&&Gf(t,a);var G=x=r.createElement("link");xe(G),Rn(G,"link",t),G._p=new Promise(function(ne,he){G.onload=ne,G.onerror=he}),G.addEventListener("load",function(){w.loading|=1}),G.addEventListener("error",function(){w.loading|=2}),w.loading|=4,Jl(x,n,r)}x={type:"stylesheet",instance:x,count:1,state:w},u.set(f,x)}}}function Sy(t,n){ia.X(t,n);var a=rr;if(a&&t){var r=K(a).hoistableScripts,u=lr(t),f=r.get(u);f||(f=a.querySelector(Ao(u)),f||(t=_({src:t,async:!0},n),(n=di.get(u))&&Vf(t,n),f=a.createElement("script"),xe(f),Rn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(u,f))}}function My(t,n){ia.M(t,n);var a=rr;if(a&&t){var r=K(a).hoistableScripts,u=lr(t),f=r.get(u);f||(f=a.querySelector(Ao(u)),f||(t=_({src:t,async:!0,type:"module"},n),(n=di.get(u))&&Vf(t,n),f=a.createElement("script"),xe(f),Rn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(u,f))}}function gg(t,n,a,r){var u=(u=ie.current)?Ql(u):null;if(!u)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(n=or(a.href),a=K(u).hoistableStyles,r=a.get(n),r||(r={type:"style",instance:null,count:0,state:null},a.set(n,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=or(a.href);var f=K(u).hoistableStyles,x=f.get(t);if(x||(u=u.ownerDocument||u,x={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,x),(f=u.querySelector(To(t)))&&!f._p&&(x.instance=f,x.state.loading=5),di.has(t)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},di.set(t,a),f||by(u,t,a,x.state))),n&&r===null)throw Error(s(528,""));return x}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(n=lr(a),a=K(u).hoistableScripts,r=a.get(n),r||(r={type:"script",instance:null,count:0,state:null},a.set(n,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function or(t){return'href="'+vt(t)+'"'}function To(t){return'link[rel="stylesheet"]['+t+"]"}function _g(t){return _({},t,{"data-precedence":t.precedence,precedence:null})}function by(t,n,a,r){t.querySelector('link[rel="preload"][as="style"]['+n+"]")?r.loading=1:(n=t.createElement("link"),r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2}),Rn(n,"link",a),xe(n),t.head.appendChild(n))}function lr(t){return'[src="'+vt(t)+'"]'}function Ao(t){return"script[async]"+t}function vg(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+vt(a.href)+'"]');if(r)return n.instance=r,xe(r),r;var u=_({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),xe(r),Rn(r,"style",u),Jl(r,a.precedence,t),n.instance=r;case"stylesheet":u=or(a.href);var f=t.querySelector(To(u));if(f)return n.state.loading|=4,n.instance=f,xe(f),f;r=_g(a),(u=di.get(u))&&Gf(r,u),f=(t.ownerDocument||t).createElement("link"),xe(f);var x=f;return x._p=new Promise(function(w,G){x.onload=w,x.onerror=G}),Rn(f,"link",r),n.state.loading|=4,Jl(f,a.precedence,t),n.instance=f;case"script":return f=lr(a.src),(u=t.querySelector(Ao(f)))?(n.instance=u,xe(u),u):(r=a,(u=di.get(f))&&(r=_({},a),Vf(r,u)),t=t.ownerDocument||t,u=t.createElement("script"),xe(u),Rn(u,"link",r),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Jl(r,a.precedence,t));return n.instance}function Jl(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=r.length?r[r.length-1]:null,f=u,x=0;x<r.length;x++){var w=r[x];if(w.dataset.precedence===n)f=w;else if(f!==u)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function Gf(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function Vf(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var $l=null;function xg(t,n,a){if($l===null){var r=new Map,u=$l=new Map;u.set(a,r)}else u=$l,r=u.get(a),r||(r=new Map,u.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),u=0;u<a.length;u++){var f=a[u];if(!(f[Ka]||f[on]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var x=f.getAttribute(n)||"";x=t+x;var w=r.get(x);w?w.push(f):r.set(x,[f])}}return r}function yg(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function Ey(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Sg(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function Ty(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=or(r.href),f=n.querySelector(To(u));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=ec.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=f,xe(f);return}f=n.ownerDocument||n,r=_g(r),(u=di.get(u))&&Gf(r,u),f=f.createElement("link"),xe(f);var x=f;x._p=new Promise(function(w,G){x.onload=w,x.onerror=G}),Rn(f,"link",r),a.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=ec.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var kf=0;function Ay(t,n){return t.stylesheets&&t.count===0&&nc(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&nc(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&kf===0&&(kf=62500*ry());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&nc(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>kf?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(u)}}:null}function ec(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)nc(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var tc=null;function nc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,tc=new Map,n.forEach(Ry,t),tc=null,ec.call(t))}function Ry(t,n){if(!(n.state.loading&4)){var a=tc.get(t);if(a)var r=a.get(null);else{a=new Map,tc.set(t,a);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var x=u[f];(x.nodeName==="LINK"||x.getAttribute("media")!=="not all")&&(a.set(x.dataset.precedence,x),r=x)}r&&a.set(null,r)}u=n.instance,x=u.getAttribute("data-precedence"),f=a.get(x)||r,f===r&&a.set(null,u),a.set(x,u),this.count++,r=ec.bind(this),u.addEventListener("load",r),u.addEventListener("error",r),f?f.parentNode.insertBefore(u,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var Ro={$$typeof:U,Provider:null,Consumer:null,_currentValue:q,_currentValue2:q,_threadCount:0};function wy(t,n,a,r,u,f,x,w,G){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Et(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Et(0),this.hiddenUpdates=Et(null),this.identifierPrefix=r,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=x,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=G,this.incompleteTransitions=new Map}function Mg(t,n,a,r,u,f,x,w,G,ne,he,ge){return t=new wy(t,n,a,x,G,ne,he,ge,w),n=1,f===!0&&(n|=24),f=Zn(3,null,null,n),t.current=f,f.stateNode=t,n=Su(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:r,isDehydrated:a,cache:n},Tu(f),t}function bg(t){return t?(t=Fs,t):Fs}function Eg(t,n,a,r,u,f){u=bg(u),r.context===null?r.context=u:r.pendingContext=u,r=ya(n),r.payload={element:a},f=f===void 0?null:f,f!==null&&(r.callback=f),a=Sa(t,r,n),a!==null&&(Xn(a,t,n),ao(a,t,n))}function Tg(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function jf(t,n){Tg(t,n),(t=t.alternate)&&Tg(t,n)}function Ag(t){if(t.tag===13||t.tag===31){var n=ts(t,67108864);n!==null&&Xn(n,t,67108864),jf(t,67108864)}}function Rg(t){if(t.tag===13||t.tag===31){var n=ei();n=Cs(n);var a=ts(t,n);a!==null&&Xn(a,t,n),jf(t,n)}}var ic=!0;function Cy(t,n,a,r){var u=O.T;O.T=null;var f=$.p;try{$.p=2,Xf(t,n,a,r)}finally{$.p=f,O.T=u}}function Dy(t,n,a,r){var u=O.T;O.T=null;var f=$.p;try{$.p=8,Xf(t,n,a,r)}finally{$.p=f,O.T=u}}function Xf(t,n,a,r){if(ic){var u=Wf(r);if(u===null)Nf(t,n,r,ac,a),Cg(t,r);else if(Uy(u,t,n,a,r))r.stopPropagation();else if(Cg(t,r),n&4&&-1<Ny.indexOf(t)){for(;u!==null;){var f=oe(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var x=be(f.pendingLanes);if(x!==0){var w=f;for(w.pendingLanes|=2,w.entangledLanes|=2;x;){var G=1<<31-ze(x);w.entanglements[1]|=G,x&=~G}Ui(f),(Ut&6)===0&&(Hl=T()+500,So(0))}}break;case 31:case 13:w=ts(f,2),w!==null&&Xn(w,f,2),Vl(),jf(f,2)}if(f=Wf(r),f===null&&Nf(t,n,r,ac,a),f===u)break;u=f}u!==null&&r.stopPropagation()}else Nf(t,n,r,null,a)}}function Wf(t){return t=qc(t),qf(t)}var ac=null;function qf(t){if(ac=null,t=Y(t),t!==null){var n=c(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=d(n),t!==null)return t;t=null}else if(a===31){if(t=h(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return ac=t,null}function wg(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(ae()){case pe:return 2;case Se:return 8;case de:case Ze:return 32;case we:return 268435456;default:return 32}default:return 32}}var Yf=!1,Ua=null,La=null,Oa=null,wo=new Map,Co=new Map,Pa=[],Ny="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Cg(t,n){switch(t){case"focusin":case"focusout":Ua=null;break;case"dragenter":case"dragleave":La=null;break;case"mouseover":case"mouseout":Oa=null;break;case"pointerover":case"pointerout":wo.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Co.delete(n.pointerId)}}function Do(t,n,a,r,u,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:f,targetContainers:[u]},n!==null&&(n=oe(n),n!==null&&Ag(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function Uy(t,n,a,r,u){switch(n){case"focusin":return Ua=Do(Ua,t,n,a,r,u),!0;case"dragenter":return La=Do(La,t,n,a,r,u),!0;case"mouseover":return Oa=Do(Oa,t,n,a,r,u),!0;case"pointerover":var f=u.pointerId;return wo.set(f,Do(wo.get(f)||null,t,n,a,r,u)),!0;case"gotpointercapture":return f=u.pointerId,Co.set(f,Do(Co.get(f)||null,t,n,a,r,u)),!0}return!1}function Dg(t){var n=Y(t.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){t.blockedOn=n,Gr(t.priority,function(){Rg(a)});return}}else if(n===31){if(n=h(a),n!==null){t.blockedOn=n,Gr(t.priority,function(){Rg(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function sc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=Wf(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);Wc=r,a.target.dispatchEvent(r),Wc=null}else return n=oe(a),n!==null&&Ag(n),t.blockedOn=a,!1;n.shift()}return!0}function Ng(t,n,a){sc(t)&&a.delete(n)}function Ly(){Yf=!1,Ua!==null&&sc(Ua)&&(Ua=null),La!==null&&sc(La)&&(La=null),Oa!==null&&sc(Oa)&&(Oa=null),wo.forEach(Ng),Co.forEach(Ng)}function rc(t,n){t.blockedOn===n&&(t.blockedOn=null,Yf||(Yf=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,Ly)))}var oc=null;function Ug(t){oc!==t&&(oc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){oc===t&&(oc=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],u=t[n+2];if(typeof r!="function"){if(qf(r||a)===null)continue;break}var f=oe(a);f!==null&&(t.splice(n,3),n-=3,Xu(f,{pending:!0,data:u,method:a.method,action:r},r,u))}}))}function cr(t){function n(G){return rc(G,t)}Ua!==null&&rc(Ua,t),La!==null&&rc(La,t),Oa!==null&&rc(Oa,t),wo.forEach(n),Co.forEach(n);for(var a=0;a<Pa.length;a++){var r=Pa[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<Pa.length&&(a=Pa[0],a.blockedOn===null);)Dg(a),a.blockedOn===null&&Pa.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var u=a[r],f=a[r+1],x=u[Mn]||null;if(typeof f=="function")x||Ug(a);else if(x){var w=null;if(f&&f.hasAttribute("formAction")){if(u=f,x=f[Mn]||null)w=x.formAction;else if(qf(u)!==null)continue}else w=x.action;typeof w=="function"?a[r+1]=w:(a.splice(r,3),r-=3),Ug(a)}}}function Lg(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(x){return u=x})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function Zf(t){this._internalRoot=t}lc.prototype.render=Zf.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=ei();Eg(a,r,t,n,null,null)},lc.prototype.unmount=Zf.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;Eg(t.current,2,null,t,null,null),Vl(),n[ha]=null}};function lc(t){this._internalRoot=t}lc.prototype.unstable_scheduleHydration=function(t){if(t){var n=Za();t={blockedOn:null,target:t,priority:n};for(var a=0;a<Pa.length&&n!==0&&n<Pa[a].priority;a++);Pa.splice(a,0,t),a===0&&Dg(t)}};var Og=e.version;if(Og!=="19.2.8")throw Error(s(527,Og,"19.2.8"));$.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=p(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var Oy={bundleType:0,version:"19.2.8",rendererPackageName:"react-dom",currentDispatcherRef:O,reconcilerVersion:"19.2.8"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var cc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!cc.isDisabled&&cc.supportsFiber)try{Ee=cc.inject(Oy),Ce=cc}catch{}}return Uo.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,r="",u=Gm,f=Vm,x=km;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(x=n.onRecoverableError)),n=Mg(t,1,!1,null,null,a,r,null,u,f,x,Lg),t[ha]=n.current,Df(t),new Zf(n)},Uo.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var r=!1,u="",f=Gm,x=Vm,w=km,G=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(x=a.onCaughtError),a.onRecoverableError!==void 0&&(w=a.onRecoverableError),a.formState!==void 0&&(G=a.formState)),n=Mg(t,1,!0,n,a??null,r,u,G,f,x,w,Lg),n.context=bg(null),a=n.current,r=ei(),r=Cs(r),u=ya(r),u.callback=null,Sa(a,u,r),a=r,n.current.lanes=a,On(n,a),Ui(n),t[ha]=n.current,Df(t),new lc(n)},Uo.version="19.2.8",Uo}var jg;function jy(){if(jg)return Jf.exports;jg=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Jf.exports=ky(),Jf.exports}var Xy=jy();/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q_=(...o)=>o.filter((e,i,s)=>!!e&&e.trim()!==""&&s.indexOf(e)===i).join(" ").trim();/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wy=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qy=o=>o.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,i,s)=>s?s.toUpperCase():i.toLowerCase());/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xg=o=>{const e=qy(o);return e.charAt(0).toUpperCase()+e.slice(1)};/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var nd={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yy=o=>{for(const e in o)if(e.startsWith("aria-")||e==="role"||e==="title")return!0;return!1},Zy=At.createContext({}),Ky=()=>At.useContext(Zy),Qy=At.forwardRef(({color:o,size:e,strokeWidth:i,absoluteStrokeWidth:s,className:l="",children:c,iconNode:d,...h},m)=>{const{size:p=24,strokeWidth:v=2,absoluteStrokeWidth:_=!1,color:y="currentColor",className:M=""}=Ky()??{},A=s??_?Number(i??v)*24/Number(e??p):i??v;return At.createElement("svg",{ref:m,...nd,width:e??p??nd.width,height:e??p??nd.height,stroke:o??y,strokeWidth:A,className:Q_("lucide",M,l),...!c&&!Yy(h)&&{"aria-hidden":"true"},...h},[...d.map(([C,b])=>At.createElement(C,b)),...Array.isArray(c)?c:[c]])});/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wt=(o,e)=>{const i=At.forwardRef(({className:s,...l},c)=>At.createElement(Qy,{ref:c,iconNode:e,className:Q_(`lucide-${Wy(Xg(o))}`,`lucide-${o}`,s),...l}));return i.displayName=Xg(o),i};/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jy=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]],$y=Wt("activity",Jy);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eS=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],J_=Wt("arrow-left",eS);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tS=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",key:"hh9hay"}],["path",{d:"m3.3 7 8.7 5 8.7-5",key:"g66t2b"}],["path",{d:"M12 22V12",key:"d0xqtd"}]],Rh=Wt("box",tS);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nS=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],wh=Wt("check",nS);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iS=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],aS=Wt("chevron-down",iS);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sS=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],rS=Wt("chevron-right",sS);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oS=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],Pd=Wt("circle-check",oS);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lS=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]],cS=Wt("circle-question-mark",lS);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uS=[["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M17 20v2",key:"1rnc9c"}],["path",{d:"M17 2v2",key:"11trls"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M2 17h2",key:"7oei6x"}],["path",{d:"M2 7h2",key:"asdhe0"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"M20 17h2",key:"1fpfkl"}],["path",{d:"M20 7h2",key:"1o8tra"}],["path",{d:"M7 20v2",key:"4gnj0m"}],["path",{d:"M7 2v2",key:"1i4yhu"}],["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2",key:"1vbyd7"}],["rect",{x:"8",y:"8",width:"8",height:"8",rx:"1",key:"z9xiuo"}]],fS=Wt("cpu",uS);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dS=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],Ch=Wt("download",dS);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hS=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],$_=Wt("eye",hS);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pS=[["circle",{cx:"6",cy:"15",r:"4",key:"vux9w4"}],["circle",{cx:"18",cy:"15",r:"4",key:"18o8ve"}],["path",{d:"M14 15a2 2 0 0 0-2-2 2 2 0 0 0-2 2",key:"1ag4bs"}],["path",{d:"M2.5 13 5 7c.7-1.3 1.4-2 3-2",key:"1hm1gs"}],["path",{d:"M21.5 13 19 7c-.7-1.3-1.5-2-3-2",key:"1r31ai"}]],mS=Wt("glasses",pS);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gS=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]],_S=Wt("globe",gS);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vS=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],xS=Wt("layers",vS);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yS=[["path",{d:"M4 5h16",key:"1tepv9"}],["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 19h16",key:"1djgab"}]],SS=Wt("menu",yS);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MS=[["path",{d:"M5 12h14",key:"1ays0h"}]],bS=Wt("minus",MS);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ES=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1",key:"kaeet6"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1",key:"1wsw3u"}]],TS=Wt("pause",ES);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AS=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],RS=Wt("play",AS);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wS=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],CS=Wt("plus",wS);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DS=[["path",{d:"M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z",key:"rib7q0"}],["path",{d:"M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z",key:"1ymkrd"}]],NS=Wt("quote",DS);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const US=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],LS=Wt("rotate-ccw",US);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OS=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],PS=Wt("shield-check",OS);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zS=[["path",{d:"M10 8h4",key:"1sr2af"}],["path",{d:"M12 21v-9",key:"17s77i"}],["path",{d:"M12 8V3",key:"13r4qs"}],["path",{d:"M17 16h4",key:"h1uq16"}],["path",{d:"M19 12V3",key:"o1uvq1"}],["path",{d:"M19 21v-5",key:"qua636"}],["path",{d:"M3 14h4",key:"bcjad9"}],["path",{d:"M5 10V3",key:"cb8scm"}],["path",{d:"M5 21v-7",key:"1w1uti"}]],BS=Wt("sliders-vertical",zS);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IS=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],Dh=Wt("sparkles",IS);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FS=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]],HS=Wt("star",FS);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GS=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],VS=Wt("x",GS);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kS=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]],jS=Wt("zap",kS);function XS(){const[o,e]=At.useState(!1);return R.jsxs("header",{className:"sticky top-0 z-50 glass-cyber border-b border-emerald-500/10 bg-[#050811]/85 backdrop-blur-xl",children:[R.jsx("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",children:R.jsxs("div",{className:"flex items-center justify-between h-20",children:[R.jsxs("div",{className:"flex items-center space-x-3",children:[R.jsx("div",{className:"w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 via-teal-400 to-cyan-500 p-0.5 shadow-lg shadow-emerald-500/20",children:R.jsx("div",{className:"w-full h-full bg-[#050811] rounded-[10px] flex items-center justify-center",children:R.jsx(Rh,{className:"w-5 h-5 text-emerald-400 animate-pulse"})})}),R.jsxs("div",{children:[R.jsxs("div",{className:"flex items-center space-x-2",children:[R.jsxs("span",{className:"font-bold text-xl tracking-tight text-white font-heading",children:["Hyper",R.jsx("span",{className:"text-emerald-400",children:"Render"})]}),R.jsx("span",{className:"hidden sm:inline text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/30",children:"3D AI v4.2"})]}),R.jsx("p",{className:"text-xs text-slate-400 hidden sm:block",children:"Generative Spatial Asset & Mesh Engine"})]})]}),R.jsxs("nav",{className:"hidden xl:flex items-center space-x-7 text-sm font-medium text-slate-300",children:[R.jsx("a",{href:"#playground",className:"hover:text-emerald-400 transition-colors",children:"3D Studio"}),R.jsx("a",{href:"#features",className:"hover:text-emerald-400 transition-colors",children:"Features"}),R.jsx("a",{href:"#gallery",className:"hover:text-emerald-400 transition-colors",children:"Asset Library"}),R.jsx("a",{href:"#pricing",className:"hover:text-emerald-400 transition-colors",children:"Pricing"}),R.jsx("a",{href:"#faq",className:"hover:text-emerald-400 transition-colors",children:"FAQ"}),R.jsxs("a",{href:"../index.html",className:"inline-flex items-center space-x-1.5 text-amber-400 hover:text-amber-300 font-semibold px-3 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/20 transition-all hover:bg-amber-500/20",children:[R.jsx(J_,{className:"w-4 h-4"}),R.jsx("span",{children:"Portfolio"})]})]}),R.jsx("div",{className:"hidden xl:flex items-center space-x-4",children:R.jsxs("a",{href:"#playground",className:"relative inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white transition-all bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 rounded-xl shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:scale-[1.02] active:scale-[0.98]",children:[R.jsx(Dh,{className:"w-4 h-4 mr-2"}),R.jsx("span",{children:"Launch Studio Free"}),R.jsx(rS,{className:"w-4 h-4 ml-1"})]})}),R.jsxs("div",{className:"xl:hidden flex items-center space-x-3",children:[R.jsx("a",{href:"../index.html",className:"text-xs font-semibold px-2.5 py-1.5 rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/20",children:"← Portfolio"}),R.jsx("button",{"aria-label":"Navigation menu","aria-expanded":o,onClick:()=>e(!o),className:"p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900 focus:outline-none",children:o?R.jsx(VS,{className:"w-6 h-6"}):R.jsx(SS,{className:"w-6 h-6"})})]})]})}),o&&R.jsxs("div",{className:"xl:hidden glass-cyber border-t border-emerald-500/10 px-4 pt-3 pb-6 space-y-3",children:[R.jsx("a",{href:"#playground",onClick:()=>e(!1),className:"block py-2 text-slate-300 hover:text-emerald-400",children:"3D Studio"}),R.jsx("a",{href:"#features",onClick:()=>e(!1),className:"block py-2 text-slate-300 hover:text-emerald-400",children:"Features"}),R.jsx("a",{href:"#gallery",onClick:()=>e(!1),className:"block py-2 text-slate-300 hover:text-emerald-400",children:"Asset Library"}),R.jsx("a",{href:"#pricing",onClick:()=>e(!1),className:"block py-2 text-slate-300 hover:text-emerald-400",children:"Pricing"}),R.jsx("a",{href:"#faq",onClick:()=>e(!1),className:"block py-2 text-slate-300 hover:text-emerald-400",children:"FAQ"}),R.jsx("div",{className:"pt-2",children:R.jsx("a",{href:"#playground",onClick:()=>e(!1),className:"w-full inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-xl",children:"Launch Studio Free"})})]})]})}const WS="modulepreload",qS=function(o,e){return new URL(o,e).href},Wg={},YS=function(e,i,s){let l=Promise.resolve();if(i&&i.length>0){let d=function(v){return Promise.all(v.map(_=>Promise.resolve(_).then(y=>({status:"fulfilled",value:y}),y=>({status:"rejected",reason:y}))))};const h=document.getElementsByTagName("link"),m=document.querySelector("meta[property=csp-nonce]"),p=(m==null?void 0:m.nonce)||(m==null?void 0:m.getAttribute("nonce"));l=d(i.map(v=>{if(v=qS(v,s),v in Wg)return;Wg[v]=!0;const _=v.endsWith(".css"),y=_?'[rel="stylesheet"]':"";if(!!s)for(let C=h.length-1;C>=0;C--){const b=h[C];if(b.href===v&&(!_||b.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${v}"]${y}`))return;const A=document.createElement("link");if(A.rel=_?"stylesheet":WS,_||(A.as="script"),A.crossOrigin="",A.href=v,p&&A.setAttribute("nonce",p),document.head.appendChild(A),_)return new Promise((C,b)=>{A.addEventListener("load",C),A.addEventListener("error",()=>b(new Error(`Unable to preload CSS for ${v}`)))})}))}function c(d){const h=new Event("vite:preloadError",{cancelable:!0});if(h.payload=d,window.dispatchEvent(h),!h.defaultPrevented)throw d}return l.then(d=>{for(const h of d||[])h.status==="rejected"&&c(h.reason);return e().catch(c)})};/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Nh="180",ZS=0,qg=1,KS=2,ev=1,QS=2,ca=3,Wa=0,Fn=1,ua=2,ja=0,Cr=1,Yg=2,Zg=3,Kg=4,JS=5,Ms=100,$S=101,e1=102,t1=103,n1=104,i1=200,a1=201,s1=202,r1=203,zd=204,Bd=205,o1=206,l1=207,c1=208,u1=209,f1=210,d1=211,h1=212,p1=213,m1=214,Id=0,Fd=1,Hd=2,Nr=3,Gd=4,Vd=5,kd=6,jd=7,Uh=0,g1=1,_1=2,Xa=0,v1=1,x1=2,y1=3,tv=4,S1=5,M1=6,b1=7,nv=300,Ur=301,Lr=302,Xd=303,Wd=304,Hc=306,qd=1e3,Es=1001,Yd=1002,ii=1003,E1=1004,uc=1005,Pi=1006,id=1007,Ts=1008,Ii=1009,iv=1010,av=1011,Xo=1012,Lh=1013,As=1014,zi=1015,Qo=1016,Oh=1017,Ph=1018,Wo=1020,sv=35902,rv=35899,ov=1021,lv=1022,Ei=1023,qo=1026,Yo=1027,zh=1028,Bh=1029,cv=1030,Ih=1031,Fh=1033,Uc=33776,Lc=33777,Oc=33778,Pc=33779,Zd=35840,Kd=35841,Qd=35842,Jd=35843,$d=36196,eh=37492,th=37496,nh=37808,ih=37809,ah=37810,sh=37811,rh=37812,oh=37813,lh=37814,ch=37815,uh=37816,fh=37817,dh=37818,hh=37819,ph=37820,mh=37821,gh=36492,_h=36494,vh=36495,xh=36283,yh=36284,Sh=36285,Mh=36286,V2=2300,k2=2301,T1=3200,A1=3201,Hh=0,R1=1,ka="",mi="srgb",Or="srgb-linear",Bc="linear",Gt="srgb",ur=7680,Qg=519,w1=512,C1=513,D1=514,uv=515,N1=516,U1=517,L1=518,O1=519,Jg=35044,$g="300 es",Bi=2e3,Ic=2001;class zr{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){const s=this._listeners;if(s===void 0)return;const l=s[e];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const s=i[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let c=0,d=l.length;c<d;c++)l[c].call(this,e);e.target=null}}}const Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let e_=1234567;const ko=Math.PI/180,Zo=180/Math.PI;function Br(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Dn[o&255]+Dn[o>>8&255]+Dn[o>>16&255]+Dn[o>>24&255]+"-"+Dn[e&255]+Dn[e>>8&255]+"-"+Dn[e>>16&15|64]+Dn[e>>24&255]+"-"+Dn[i&63|128]+Dn[i>>8&255]+"-"+Dn[i>>16&255]+Dn[i>>24&255]+Dn[s&255]+Dn[s>>8&255]+Dn[s>>16&255]+Dn[s>>24&255]).toLowerCase()}function St(o,e,i){return Math.max(e,Math.min(i,o))}function Gh(o,e){return(o%e+e)%e}function P1(o,e,i,s,l){return s+(o-e)*(l-s)/(i-e)}function z1(o,e,i){return o!==e?(i-o)/(e-o):0}function jo(o,e,i){return(1-i)*o+i*e}function B1(o,e,i,s){return jo(o,e,1-Math.exp(-i*s))}function I1(o,e=1){return e-Math.abs(Gh(o,e*2)-e)}function F1(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*(3-2*o))}function H1(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*o*(o*(o*6-15)+10))}function G1(o,e){return o+Math.floor(Math.random()*(e-o+1))}function V1(o,e){return o+Math.random()*(e-o)}function k1(o){return o*(.5-Math.random())}function j1(o){o!==void 0&&(e_=o);let e=e_+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function X1(o){return o*ko}function W1(o){return o*Zo}function q1(o){return(o&o-1)===0&&o!==0}function Y1(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function Z1(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function K1(o,e,i,s,l){const c=Math.cos,d=Math.sin,h=c(i/2),m=d(i/2),p=c((e+s)/2),v=d((e+s)/2),_=c((e-s)/2),y=d((e-s)/2),M=c((s-e)/2),A=d((s-e)/2);switch(l){case"XYX":o.set(h*v,m*_,m*y,h*p);break;case"YZY":o.set(m*y,h*v,m*_,h*p);break;case"ZXZ":o.set(m*_,m*y,h*v,h*p);break;case"XZX":o.set(h*v,m*A,m*M,h*p);break;case"YXY":o.set(m*M,h*v,m*A,h*p);break;case"ZYZ":o.set(m*A,m*M,h*v,h*p);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function Rr(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Bn(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const t_={DEG2RAD:ko,RAD2DEG:Zo,generateUUID:Br,clamp:St,euclideanModulo:Gh,mapLinear:P1,inverseLerp:z1,lerp:jo,damp:B1,pingpong:I1,smoothstep:F1,smootherstep:H1,randInt:G1,randFloat:V1,randFloatSpread:k1,seededRandom:j1,degToRad:X1,radToDeg:W1,isPowerOfTwo:q1,ceilPowerOfTwo:Y1,floorPowerOfTwo:Z1,setQuaternionFromProperEuler:K1,normalize:Bn,denormalize:Rr};class wt{constructor(e=0,i=0){wt.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=St(this.x,e.x,i.x),this.y=St(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=St(this.x,e,i),this.y=St(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(St(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(St(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),c=this.x-e.x,d=this.y-e.y;return this.x=c*s-d*l+e.x,this.y=c*l+d*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Jo{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,c,d,h){let m=s[l+0],p=s[l+1],v=s[l+2],_=s[l+3];const y=c[d+0],M=c[d+1],A=c[d+2],C=c[d+3];if(h===0){e[i+0]=m,e[i+1]=p,e[i+2]=v,e[i+3]=_;return}if(h===1){e[i+0]=y,e[i+1]=M,e[i+2]=A,e[i+3]=C;return}if(_!==C||m!==y||p!==M||v!==A){let b=1-h;const g=m*y+p*M+v*A+_*C,I=g>=0?1:-1,U=1-g*g;if(U>Number.EPSILON){const k=Math.sqrt(U),H=Math.atan2(k,g*I);b=Math.sin(b*H)/k,h=Math.sin(h*H)/k}const N=h*I;if(m=m*b+y*N,p=p*b+M*N,v=v*b+A*N,_=_*b+C*N,b===1-h){const k=1/Math.sqrt(m*m+p*p+v*v+_*_);m*=k,p*=k,v*=k,_*=k}}e[i]=m,e[i+1]=p,e[i+2]=v,e[i+3]=_}static multiplyQuaternionsFlat(e,i,s,l,c,d){const h=s[l],m=s[l+1],p=s[l+2],v=s[l+3],_=c[d],y=c[d+1],M=c[d+2],A=c[d+3];return e[i]=h*A+v*_+m*M-p*y,e[i+1]=m*A+v*y+p*_-h*M,e[i+2]=p*A+v*M+h*y-m*_,e[i+3]=v*A-h*_-m*y-p*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,c=e._z,d=e._order,h=Math.cos,m=Math.sin,p=h(s/2),v=h(l/2),_=h(c/2),y=m(s/2),M=m(l/2),A=m(c/2);switch(d){case"XYZ":this._x=y*v*_+p*M*A,this._y=p*M*_-y*v*A,this._z=p*v*A+y*M*_,this._w=p*v*_-y*M*A;break;case"YXZ":this._x=y*v*_+p*M*A,this._y=p*M*_-y*v*A,this._z=p*v*A-y*M*_,this._w=p*v*_+y*M*A;break;case"ZXY":this._x=y*v*_-p*M*A,this._y=p*M*_+y*v*A,this._z=p*v*A+y*M*_,this._w=p*v*_-y*M*A;break;case"ZYX":this._x=y*v*_-p*M*A,this._y=p*M*_+y*v*A,this._z=p*v*A-y*M*_,this._w=p*v*_+y*M*A;break;case"YZX":this._x=y*v*_+p*M*A,this._y=p*M*_+y*v*A,this._z=p*v*A-y*M*_,this._w=p*v*_-y*M*A;break;case"XZY":this._x=y*v*_-p*M*A,this._y=p*M*_-y*v*A,this._z=p*v*A+y*M*_,this._w=p*v*_+y*M*A;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],c=i[8],d=i[1],h=i[5],m=i[9],p=i[2],v=i[6],_=i[10],y=s+h+_;if(y>0){const M=.5/Math.sqrt(y+1);this._w=.25/M,this._x=(v-m)*M,this._y=(c-p)*M,this._z=(d-l)*M}else if(s>h&&s>_){const M=2*Math.sqrt(1+s-h-_);this._w=(v-m)/M,this._x=.25*M,this._y=(l+d)/M,this._z=(c+p)/M}else if(h>_){const M=2*Math.sqrt(1+h-s-_);this._w=(c-p)/M,this._x=(l+d)/M,this._y=.25*M,this._z=(m+v)/M}else{const M=2*Math.sqrt(1+_-s-h);this._w=(d-l)/M,this._x=(c+p)/M,this._y=(m+v)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(St(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,c=e._z,d=e._w,h=i._x,m=i._y,p=i._z,v=i._w;return this._x=s*v+d*h+l*p-c*m,this._y=l*v+d*m+c*h-s*p,this._z=c*v+d*p+s*m-l*h,this._w=d*v-s*h-l*m-c*p,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const s=this._x,l=this._y,c=this._z,d=this._w;let h=d*e._w+s*e._x+l*e._y+c*e._z;if(h<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,h=-h):this.copy(e),h>=1)return this._w=d,this._x=s,this._y=l,this._z=c,this;const m=1-h*h;if(m<=Number.EPSILON){const M=1-i;return this._w=M*d+i*this._w,this._x=M*s+i*this._x,this._y=M*l+i*this._y,this._z=M*c+i*this._z,this.normalize(),this}const p=Math.sqrt(m),v=Math.atan2(p,h),_=Math.sin((1-i)*v)/p,y=Math.sin(i*v)/p;return this._w=d*_+this._w*y,this._x=s*_+this._x*y,this._y=l*_+this._y*y,this._z=c*_+this._z*y,this._onChangeCallback(),this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),c=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),c*Math.sin(i),c*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Q{constructor(e=0,i=0,s=0){Q.prototype.isVector3=!0,this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(n_.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(n_.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[3]*s+c[6]*l,this.y=c[1]*i+c[4]*s+c[7]*l,this.z=c[2]*i+c[5]*s+c[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,c=e.elements,d=1/(c[3]*i+c[7]*s+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*s+c[8]*l+c[12])*d,this.y=(c[1]*i+c[5]*s+c[9]*l+c[13])*d,this.z=(c[2]*i+c[6]*s+c[10]*l+c[14])*d,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,c=e.x,d=e.y,h=e.z,m=e.w,p=2*(d*l-h*s),v=2*(h*i-c*l),_=2*(c*s-d*i);return this.x=i+m*p+d*_-h*v,this.y=s+m*v+h*p-c*_,this.z=l+m*_+c*v-d*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[4]*s+c[8]*l,this.y=c[1]*i+c[5]*s+c[9]*l,this.z=c[2]*i+c[6]*s+c[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=St(this.x,e.x,i.x),this.y=St(this.y,e.y,i.y),this.z=St(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=St(this.x,e,i),this.y=St(this.y,e,i),this.z=St(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(St(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,c=e.z,d=i.x,h=i.y,m=i.z;return this.x=l*m-c*h,this.y=c*d-s*m,this.z=s*h-l*d,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return ad.copy(this).projectOnVector(e),this.sub(ad)}reflect(e){return this.sub(ad.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(St(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ad=new Q,n_=new Jo;class dt{constructor(e,i,s,l,c,d,h,m,p){dt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,c,d,h,m,p)}set(e,i,s,l,c,d,h,m,p){const v=this.elements;return v[0]=e,v[1]=l,v[2]=h,v[3]=i,v[4]=c,v[5]=m,v[6]=s,v[7]=d,v[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,c=this.elements,d=s[0],h=s[3],m=s[6],p=s[1],v=s[4],_=s[7],y=s[2],M=s[5],A=s[8],C=l[0],b=l[3],g=l[6],I=l[1],U=l[4],N=l[7],k=l[2],H=l[5],B=l[8];return c[0]=d*C+h*I+m*k,c[3]=d*b+h*U+m*H,c[6]=d*g+h*N+m*B,c[1]=p*C+v*I+_*k,c[4]=p*b+v*U+_*H,c[7]=p*g+v*N+_*B,c[2]=y*C+M*I+A*k,c[5]=y*b+M*U+A*H,c[8]=y*g+M*N+A*B,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],d=e[4],h=e[5],m=e[6],p=e[7],v=e[8];return i*d*v-i*h*p-s*c*v+s*h*m+l*c*p-l*d*m}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],d=e[4],h=e[5],m=e[6],p=e[7],v=e[8],_=v*d-h*p,y=h*m-v*c,M=p*c-d*m,A=i*_+s*y+l*M;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);const C=1/A;return e[0]=_*C,e[1]=(l*p-v*s)*C,e[2]=(h*s-l*d)*C,e[3]=y*C,e[4]=(v*i-l*m)*C,e[5]=(l*c-h*i)*C,e[6]=M*C,e[7]=(s*m-p*i)*C,e[8]=(d*i-s*c)*C,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,c,d,h){const m=Math.cos(c),p=Math.sin(c);return this.set(s*m,s*p,-s*(m*d+p*h)+d+e,-l*p,l*m,-l*(-p*d+m*h)+h+i,0,0,1),this}scale(e,i){return this.premultiply(sd.makeScale(e,i)),this}rotate(e){return this.premultiply(sd.makeRotation(-e)),this}translate(e,i){return this.premultiply(sd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const sd=new dt;function fv(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Fc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function Q1(){const o=Fc("canvas");return o.style.display="block",o}const i_={};function Ko(o){o in i_||(i_[o]=!0,console.warn(o))}function J1(o,e,i){return new Promise(function(s,l){function c(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:s()}}setTimeout(c,i)})}const a_=new dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),s_=new dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $1(){const o={enabled:!0,workingColorSpace:Or,spaces:{},convert:function(l,c,d){return this.enabled===!1||c===d||!c||!d||(this.spaces[c].transfer===Gt&&(l.r=fa(l.r),l.g=fa(l.g),l.b=fa(l.b)),this.spaces[c].primaries!==this.spaces[d].primaries&&(l.applyMatrix3(this.spaces[c].toXYZ),l.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===Gt&&(l.r=Dr(l.r),l.g=Dr(l.g),l.b=Dr(l.b))),l},workingToColorSpace:function(l,c){return this.convert(l,this.workingColorSpace,c)},colorSpaceToWorking:function(l,c){return this.convert(l,c,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===ka?Bc:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,c=this.workingColorSpace){return l.fromArray(this.spaces[c].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,c,d){return l.copy(this.spaces[c].toXYZ).multiply(this.spaces[d].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(l,c){return Ko("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(l,c)},toWorkingColorSpace:function(l,c){return Ko("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(l,c)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[Or]:{primaries:e,whitePoint:s,transfer:Bc,toXYZ:a_,fromXYZ:s_,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:mi},outputColorSpaceConfig:{drawingBufferColorSpace:mi}},[mi]:{primaries:e,whitePoint:s,transfer:Gt,toXYZ:a_,fromXYZ:s_,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:mi}}}),o}const Nt=$1();function fa(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Dr(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let fr;class eM{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{fr===void 0&&(fr=Fc("canvas")),fr.width=e.width,fr.height=e.height;const l=fr.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),s=fr}return s.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Fc("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),c=l.data;for(let d=0;d<c.length;d++)c[d]=fa(c[d]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(fa(i[s]/255)*255):i[s]=fa(i[s]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let tM=0;class Vh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tM++}),this.uuid=Br(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):i instanceof VideoFrame?e.set(i.displayHeight,i.displayWidth,0):i!==null?e.set(i.width,i.height,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let d=0,h=l.length;d<h;d++)l[d].isDataTexture?c.push(rd(l[d].image)):c.push(rd(l[d]))}else c=rd(l);s.url=c}return i||(e.images[this.uuid]=s),s}}function rd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?eM.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let nM=0;const od=new Q;class Un extends zr{constructor(e=Un.DEFAULT_IMAGE,i=Un.DEFAULT_MAPPING,s=Es,l=Es,c=Pi,d=Ts,h=Ei,m=Ii,p=Un.DEFAULT_ANISOTROPY,v=ka){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nM++}),this.uuid=Br(),this.name="",this.source=new Vh(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=c,this.minFilter=d,this.anisotropy=p,this.format=h,this.internalFormat=null,this.type=m,this.offset=new wt(0,0),this.repeat=new wt(1,1),this.center=new wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(od).x}get height(){return this.source.getSize(od).y}get depth(){return this.source.getSize(od).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==nv)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qd:e.x=e.x-Math.floor(e.x);break;case Es:e.x=e.x<0?0:1;break;case Yd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qd:e.y=e.y-Math.floor(e.y);break;case Es:e.y=e.y<0?0:1;break;case Yd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=nv;Un.DEFAULT_ANISOTROPY=1;class kt{constructor(e=0,i=0,s=0,l=1){kt.prototype.isVector4=!0,this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,c=this.w,d=e.elements;return this.x=d[0]*i+d[4]*s+d[8]*l+d[12]*c,this.y=d[1]*i+d[5]*s+d[9]*l+d[13]*c,this.z=d[2]*i+d[6]*s+d[10]*l+d[14]*c,this.w=d[3]*i+d[7]*s+d[11]*l+d[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,c;const m=e.elements,p=m[0],v=m[4],_=m[8],y=m[1],M=m[5],A=m[9],C=m[2],b=m[6],g=m[10];if(Math.abs(v-y)<.01&&Math.abs(_-C)<.01&&Math.abs(A-b)<.01){if(Math.abs(v+y)<.1&&Math.abs(_+C)<.1&&Math.abs(A+b)<.1&&Math.abs(p+M+g-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const U=(p+1)/2,N=(M+1)/2,k=(g+1)/2,H=(v+y)/4,B=(_+C)/4,X=(A+b)/4;return U>N&&U>k?U<.01?(s=0,l=.707106781,c=.707106781):(s=Math.sqrt(U),l=H/s,c=B/s):N>k?N<.01?(s=.707106781,l=0,c=.707106781):(l=Math.sqrt(N),s=H/l,c=X/l):k<.01?(s=.707106781,l=.707106781,c=0):(c=Math.sqrt(k),s=B/c,l=X/c),this.set(s,l,c,i),this}let I=Math.sqrt((b-A)*(b-A)+(_-C)*(_-C)+(y-v)*(y-v));return Math.abs(I)<.001&&(I=1),this.x=(b-A)/I,this.y=(_-C)/I,this.z=(y-v)/I,this.w=Math.acos((p+M+g-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=St(this.x,e.x,i.x),this.y=St(this.y,e.y,i.y),this.z=St(this.z,e.z,i.z),this.w=St(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=St(this.x,e,i),this.y=St(this.y,e,i),this.z=St(this.z,e,i),this.w=St(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(St(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class iM extends zr{constructor(e=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},s),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=s.depth,this.scissor=new kt(0,0,e,i),this.scissorTest=!1,this.viewport=new kt(0,0,e,i);const l={width:e,height:i,depth:s.depth},c=new Un(l);this.textures=[];const d=s.count;for(let h=0;h<d;h++)this.textures[h]=c.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview}_setTextureOptions(e={}){const i={minFilter:Pi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s,this.textures[l].isArrayTexture=this.textures[l].image.depth>1;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new Vh(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Rs extends iM{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class dv extends Un{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=ii,this.minFilter=ii,this.wrapR=Es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class aM extends Un{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=ii,this.minFilter=ii,this.wrapR=Es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class da{constructor(e=new Q(1/0,1/0,1/0),i=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(yi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(yi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=yi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const c=s.getAttribute("position");if(i===!0&&c!==void 0&&e.isInstancedMesh!==!0)for(let d=0,h=c.count;d<h;d++)e.isMesh===!0?e.getVertexPosition(d,yi):yi.fromBufferAttribute(c,d),yi.applyMatrix4(e.matrixWorld),this.expandByPoint(yi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fc.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),fc.copy(s.boundingBox)),fc.applyMatrix4(e.matrixWorld),this.union(fc)}const l=e.children;for(let c=0,d=l.length;c<d;c++)this.expandByObject(l[c],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,yi),yi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Lo),dc.subVectors(this.max,Lo),dr.subVectors(e.a,Lo),hr.subVectors(e.b,Lo),pr.subVectors(e.c,Lo),Ba.subVectors(hr,dr),Ia.subVectors(pr,hr),ps.subVectors(dr,pr);let i=[0,-Ba.z,Ba.y,0,-Ia.z,Ia.y,0,-ps.z,ps.y,Ba.z,0,-Ba.x,Ia.z,0,-Ia.x,ps.z,0,-ps.x,-Ba.y,Ba.x,0,-Ia.y,Ia.x,0,-ps.y,ps.x,0];return!ld(i,dr,hr,pr,dc)||(i=[1,0,0,0,1,0,0,0,1],!ld(i,dr,hr,pr,dc))?!1:(hc.crossVectors(Ba,Ia),i=[hc.x,hc.y,hc.z],ld(i,dr,hr,pr,dc))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(aa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),aa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),aa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),aa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),aa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),aa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),aa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),aa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(aa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const aa=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],yi=new Q,fc=new da,dr=new Q,hr=new Q,pr=new Q,Ba=new Q,Ia=new Q,ps=new Q,Lo=new Q,dc=new Q,hc=new Q,ms=new Q;function ld(o,e,i,s,l){for(let c=0,d=o.length-3;c<=d;c+=3){ms.fromArray(o,c);const h=l.x*Math.abs(ms.x)+l.y*Math.abs(ms.y)+l.z*Math.abs(ms.z),m=e.dot(ms),p=i.dot(ms),v=s.dot(ms);if(Math.max(-Math.max(m,p,v),Math.min(m,p,v))>h)return!1}return!0}const sM=new da,Oo=new Q,cd=new Q;class $o{constructor(e=new Q,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):sM.setFromPoints(e).getCenter(s);let l=0;for(let c=0,d=e.length;c<d;c++)l=Math.max(l,s.distanceToSquared(e[c]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Oo.subVectors(e,this.center);const i=Oo.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(Oo,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Oo.copy(e.center).add(cd)),this.expandByPoint(Oo.copy(e.center).sub(cd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const sa=new Q,ud=new Q,pc=new Q,Fa=new Q,fd=new Q,mc=new Q,dd=new Q;class rM{constructor(e=new Q,i=new Q(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,sa)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=sa.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(sa.copy(this.origin).addScaledVector(this.direction,i),sa.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){ud.copy(e).add(i).multiplyScalar(.5),pc.copy(i).sub(e).normalize(),Fa.copy(this.origin).sub(ud);const c=e.distanceTo(i)*.5,d=-this.direction.dot(pc),h=Fa.dot(this.direction),m=-Fa.dot(pc),p=Fa.lengthSq(),v=Math.abs(1-d*d);let _,y,M,A;if(v>0)if(_=d*m-h,y=d*h-m,A=c*v,_>=0)if(y>=-A)if(y<=A){const C=1/v;_*=C,y*=C,M=_*(_+d*y+2*h)+y*(d*_+y+2*m)+p}else y=c,_=Math.max(0,-(d*y+h)),M=-_*_+y*(y+2*m)+p;else y=-c,_=Math.max(0,-(d*y+h)),M=-_*_+y*(y+2*m)+p;else y<=-A?(_=Math.max(0,-(-d*c+h)),y=_>0?-c:Math.min(Math.max(-c,-m),c),M=-_*_+y*(y+2*m)+p):y<=A?(_=0,y=Math.min(Math.max(-c,-m),c),M=y*(y+2*m)+p):(_=Math.max(0,-(d*c+h)),y=_>0?c:Math.min(Math.max(-c,-m),c),M=-_*_+y*(y+2*m)+p);else y=d>0?-c:c,_=Math.max(0,-(d*y+h)),M=-_*_+y*(y+2*m)+p;return s&&s.copy(this.origin).addScaledVector(this.direction,_),l&&l.copy(ud).addScaledVector(pc,y),M}intersectSphere(e,i){sa.subVectors(e.center,this.origin);const s=sa.dot(this.direction),l=sa.dot(sa)-s*s,c=e.radius*e.radius;if(l>c)return null;const d=Math.sqrt(c-l),h=s-d,m=s+d;return m<0?null:h<0?this.at(m,i):this.at(h,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,c,d,h,m;const p=1/this.direction.x,v=1/this.direction.y,_=1/this.direction.z,y=this.origin;return p>=0?(s=(e.min.x-y.x)*p,l=(e.max.x-y.x)*p):(s=(e.max.x-y.x)*p,l=(e.min.x-y.x)*p),v>=0?(c=(e.min.y-y.y)*v,d=(e.max.y-y.y)*v):(c=(e.max.y-y.y)*v,d=(e.min.y-y.y)*v),s>d||c>l||((c>s||isNaN(s))&&(s=c),(d<l||isNaN(l))&&(l=d),_>=0?(h=(e.min.z-y.z)*_,m=(e.max.z-y.z)*_):(h=(e.max.z-y.z)*_,m=(e.min.z-y.z)*_),s>m||h>l)||((h>s||s!==s)&&(s=h),(m<l||l!==l)&&(l=m),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,sa)!==null}intersectTriangle(e,i,s,l,c){fd.subVectors(i,e),mc.subVectors(s,e),dd.crossVectors(fd,mc);let d=this.direction.dot(dd),h;if(d>0){if(l)return null;h=1}else if(d<0)h=-1,d=-d;else return null;Fa.subVectors(this.origin,e);const m=h*this.direction.dot(mc.crossVectors(Fa,mc));if(m<0)return null;const p=h*this.direction.dot(fd.cross(Fa));if(p<0||m+p>d)return null;const v=-h*Fa.dot(dd);return v<0?null:this.at(v/d,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Kt{constructor(e,i,s,l,c,d,h,m,p,v,_,y,M,A,C,b){Kt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,c,d,h,m,p,v,_,y,M,A,C,b)}set(e,i,s,l,c,d,h,m,p,v,_,y,M,A,C,b){const g=this.elements;return g[0]=e,g[4]=i,g[8]=s,g[12]=l,g[1]=c,g[5]=d,g[9]=h,g[13]=m,g[2]=p,g[6]=v,g[10]=_,g[14]=y,g[3]=M,g[7]=A,g[11]=C,g[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Kt().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,s=e.elements,l=1/mr.setFromMatrixColumn(e,0).length(),c=1/mr.setFromMatrixColumn(e,1).length(),d=1/mr.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*c,i[5]=s[5]*c,i[6]=s[6]*c,i[7]=0,i[8]=s[8]*d,i[9]=s[9]*d,i[10]=s[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,c=e.z,d=Math.cos(s),h=Math.sin(s),m=Math.cos(l),p=Math.sin(l),v=Math.cos(c),_=Math.sin(c);if(e.order==="XYZ"){const y=d*v,M=d*_,A=h*v,C=h*_;i[0]=m*v,i[4]=-m*_,i[8]=p,i[1]=M+A*p,i[5]=y-C*p,i[9]=-h*m,i[2]=C-y*p,i[6]=A+M*p,i[10]=d*m}else if(e.order==="YXZ"){const y=m*v,M=m*_,A=p*v,C=p*_;i[0]=y+C*h,i[4]=A*h-M,i[8]=d*p,i[1]=d*_,i[5]=d*v,i[9]=-h,i[2]=M*h-A,i[6]=C+y*h,i[10]=d*m}else if(e.order==="ZXY"){const y=m*v,M=m*_,A=p*v,C=p*_;i[0]=y-C*h,i[4]=-d*_,i[8]=A+M*h,i[1]=M+A*h,i[5]=d*v,i[9]=C-y*h,i[2]=-d*p,i[6]=h,i[10]=d*m}else if(e.order==="ZYX"){const y=d*v,M=d*_,A=h*v,C=h*_;i[0]=m*v,i[4]=A*p-M,i[8]=y*p+C,i[1]=m*_,i[5]=C*p+y,i[9]=M*p-A,i[2]=-p,i[6]=h*m,i[10]=d*m}else if(e.order==="YZX"){const y=d*m,M=d*p,A=h*m,C=h*p;i[0]=m*v,i[4]=C-y*_,i[8]=A*_+M,i[1]=_,i[5]=d*v,i[9]=-h*v,i[2]=-p*v,i[6]=M*_+A,i[10]=y-C*_}else if(e.order==="XZY"){const y=d*m,M=d*p,A=h*m,C=h*p;i[0]=m*v,i[4]=-_,i[8]=p*v,i[1]=y*_+C,i[5]=d*v,i[9]=M*_-A,i[2]=A*_-M,i[6]=h*v,i[10]=C*_+y}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(oM,e,lM)}lookAt(e,i,s){const l=this.elements;return ti.subVectors(e,i),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),Ha.crossVectors(s,ti),Ha.lengthSq()===0&&(Math.abs(s.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),Ha.crossVectors(s,ti)),Ha.normalize(),gc.crossVectors(ti,Ha),l[0]=Ha.x,l[4]=gc.x,l[8]=ti.x,l[1]=Ha.y,l[5]=gc.y,l[9]=ti.y,l[2]=Ha.z,l[6]=gc.z,l[10]=ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,c=this.elements,d=s[0],h=s[4],m=s[8],p=s[12],v=s[1],_=s[5],y=s[9],M=s[13],A=s[2],C=s[6],b=s[10],g=s[14],I=s[3],U=s[7],N=s[11],k=s[15],H=l[0],B=l[4],X=l[8],S=l[12],E=l[1],F=l[5],V=l[9],J=l[13],ee=l[2],ce=l[6],O=l[10],$=l[14],q=l[3],ve=l[7],Me=l[11],z=l[15];return c[0]=d*H+h*E+m*ee+p*q,c[4]=d*B+h*F+m*ce+p*ve,c[8]=d*X+h*V+m*O+p*Me,c[12]=d*S+h*J+m*$+p*z,c[1]=v*H+_*E+y*ee+M*q,c[5]=v*B+_*F+y*ce+M*ve,c[9]=v*X+_*V+y*O+M*Me,c[13]=v*S+_*J+y*$+M*z,c[2]=A*H+C*E+b*ee+g*q,c[6]=A*B+C*F+b*ce+g*ve,c[10]=A*X+C*V+b*O+g*Me,c[14]=A*S+C*J+b*$+g*z,c[3]=I*H+U*E+N*ee+k*q,c[7]=I*B+U*F+N*ce+k*ve,c[11]=I*X+U*V+N*O+k*Me,c[15]=I*S+U*J+N*$+k*z,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],c=e[12],d=e[1],h=e[5],m=e[9],p=e[13],v=e[2],_=e[6],y=e[10],M=e[14],A=e[3],C=e[7],b=e[11],g=e[15];return A*(+c*m*_-l*p*_-c*h*y+s*p*y+l*h*M-s*m*M)+C*(+i*m*M-i*p*y+c*d*y-l*d*M+l*p*v-c*m*v)+b*(+i*p*_-i*h*M-c*d*_+s*d*M+c*h*v-s*p*v)+g*(-l*h*v-i*m*_+i*h*y+l*d*_-s*d*y+s*m*v)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],d=e[4],h=e[5],m=e[6],p=e[7],v=e[8],_=e[9],y=e[10],M=e[11],A=e[12],C=e[13],b=e[14],g=e[15],I=_*b*p-C*y*p+C*m*M-h*b*M-_*m*g+h*y*g,U=A*y*p-v*b*p-A*m*M+d*b*M+v*m*g-d*y*g,N=v*C*p-A*_*p+A*h*M-d*C*M-v*h*g+d*_*g,k=A*_*m-v*C*m-A*h*y+d*C*y+v*h*b-d*_*b,H=i*I+s*U+l*N+c*k;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/H;return e[0]=I*B,e[1]=(C*y*c-_*b*c-C*l*M+s*b*M+_*l*g-s*y*g)*B,e[2]=(h*b*c-C*m*c+C*l*p-s*b*p-h*l*g+s*m*g)*B,e[3]=(_*m*c-h*y*c-_*l*p+s*y*p+h*l*M-s*m*M)*B,e[4]=U*B,e[5]=(v*b*c-A*y*c+A*l*M-i*b*M-v*l*g+i*y*g)*B,e[6]=(A*m*c-d*b*c-A*l*p+i*b*p+d*l*g-i*m*g)*B,e[7]=(d*y*c-v*m*c+v*l*p-i*y*p-d*l*M+i*m*M)*B,e[8]=N*B,e[9]=(A*_*c-v*C*c-A*s*M+i*C*M+v*s*g-i*_*g)*B,e[10]=(d*C*c-A*h*c+A*s*p-i*C*p-d*s*g+i*h*g)*B,e[11]=(v*h*c-d*_*c-v*s*p+i*_*p+d*s*M-i*h*M)*B,e[12]=k*B,e[13]=(v*C*l-A*_*l+A*s*y-i*C*y-v*s*b+i*_*b)*B,e[14]=(A*h*l-d*C*l-A*s*m+i*C*m+d*s*b-i*h*b)*B,e[15]=(d*_*l-v*h*l+v*s*m-i*_*m-d*s*y+i*h*y)*B,this}scale(e){const i=this.elements,s=e.x,l=e.y,c=e.z;return i[0]*=s,i[4]*=l,i[8]*=c,i[1]*=s,i[5]*=l,i[9]*=c,i[2]*=s,i[6]*=l,i[10]*=c,i[3]*=s,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),c=1-s,d=e.x,h=e.y,m=e.z,p=c*d,v=c*h;return this.set(p*d+s,p*h-l*m,p*m+l*h,0,p*h+l*m,v*h+s,v*m-l*d,0,p*m-l*h,v*m+l*d,c*m*m+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,c,d){return this.set(1,s,c,0,e,1,d,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,c=i._x,d=i._y,h=i._z,m=i._w,p=c+c,v=d+d,_=h+h,y=c*p,M=c*v,A=c*_,C=d*v,b=d*_,g=h*_,I=m*p,U=m*v,N=m*_,k=s.x,H=s.y,B=s.z;return l[0]=(1-(C+g))*k,l[1]=(M+N)*k,l[2]=(A-U)*k,l[3]=0,l[4]=(M-N)*H,l[5]=(1-(y+g))*H,l[6]=(b+I)*H,l[7]=0,l[8]=(A+U)*B,l[9]=(b-I)*B,l[10]=(1-(y+C))*B,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;let c=mr.set(l[0],l[1],l[2]).length();const d=mr.set(l[4],l[5],l[6]).length(),h=mr.set(l[8],l[9],l[10]).length();this.determinant()<0&&(c=-c),e.x=l[12],e.y=l[13],e.z=l[14],Si.copy(this);const p=1/c,v=1/d,_=1/h;return Si.elements[0]*=p,Si.elements[1]*=p,Si.elements[2]*=p,Si.elements[4]*=v,Si.elements[5]*=v,Si.elements[6]*=v,Si.elements[8]*=_,Si.elements[9]*=_,Si.elements[10]*=_,i.setFromRotationMatrix(Si),s.x=c,s.y=d,s.z=h,this}makePerspective(e,i,s,l,c,d,h=Bi,m=!1){const p=this.elements,v=2*c/(i-e),_=2*c/(s-l),y=(i+e)/(i-e),M=(s+l)/(s-l);let A,C;if(m)A=c/(d-c),C=d*c/(d-c);else if(h===Bi)A=-(d+c)/(d-c),C=-2*d*c/(d-c);else if(h===Ic)A=-d/(d-c),C=-d*c/(d-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return p[0]=v,p[4]=0,p[8]=y,p[12]=0,p[1]=0,p[5]=_,p[9]=M,p[13]=0,p[2]=0,p[6]=0,p[10]=A,p[14]=C,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,s,l,c,d,h=Bi,m=!1){const p=this.elements,v=2/(i-e),_=2/(s-l),y=-(i+e)/(i-e),M=-(s+l)/(s-l);let A,C;if(m)A=1/(d-c),C=d/(d-c);else if(h===Bi)A=-2/(d-c),C=-(d+c)/(d-c);else if(h===Ic)A=-1/(d-c),C=-c/(d-c);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return p[0]=v,p[4]=0,p[8]=0,p[12]=y,p[1]=0,p[5]=_,p[9]=0,p[13]=M,p[2]=0,p[6]=0,p[10]=A,p[14]=C,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}}const mr=new Q,Si=new Kt,oM=new Q(0,0,0),lM=new Q(1,1,1),Ha=new Q,gc=new Q,ti=new Q,r_=new Kt,o_=new Jo;class Ai{constructor(e=0,i=0,s=0,l=Ai.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,c=l[0],d=l[4],h=l[8],m=l[1],p=l[5],v=l[9],_=l[2],y=l[6],M=l[10];switch(i){case"XYZ":this._y=Math.asin(St(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-v,M),this._z=Math.atan2(-d,c)):(this._x=Math.atan2(y,p),this._z=0);break;case"YXZ":this._x=Math.asin(-St(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(h,M),this._z=Math.atan2(m,p)):(this._y=Math.atan2(-_,c),this._z=0);break;case"ZXY":this._x=Math.asin(St(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-_,M),this._z=Math.atan2(-d,p)):(this._y=0,this._z=Math.atan2(m,c));break;case"ZYX":this._y=Math.asin(-St(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(y,M),this._z=Math.atan2(m,c)):(this._x=0,this._z=Math.atan2(-d,p));break;case"YZX":this._z=Math.asin(St(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-v,p),this._y=Math.atan2(-_,c)):(this._x=0,this._y=Math.atan2(h,M));break;case"XZY":this._z=Math.asin(-St(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(y,p),this._y=Math.atan2(h,c)):(this._x=Math.atan2(-v,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return r_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(r_,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return o_.setFromEuler(this),this.setFromQuaternion(o_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ai.DEFAULT_ORDER="XYZ";class hv{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let cM=0;const l_=new Q,gr=new Jo,ra=new Kt,_c=new Q,Po=new Q,uM=new Q,fM=new Jo,c_=new Q(1,0,0),u_=new Q(0,1,0),f_=new Q(0,0,1),d_={type:"added"},dM={type:"removed"},_r={type:"childadded",child:null},hd={type:"childremoved",child:null};class Sn extends zr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cM++}),this.uuid=Br(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Sn.DEFAULT_UP.clone();const e=new Q,i=new Ai,s=new Jo,l=new Q(1,1,1);function c(){s.setFromEuler(i,!1)}function d(){i.setFromQuaternion(s,void 0,!1)}i._onChange(c),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new Kt},normalMatrix:{value:new dt}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=Sn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hv,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return gr.setFromAxisAngle(e,i),this.quaternion.multiply(gr),this}rotateOnWorldAxis(e,i){return gr.setFromAxisAngle(e,i),this.quaternion.premultiply(gr),this}rotateX(e){return this.rotateOnAxis(c_,e)}rotateY(e){return this.rotateOnAxis(u_,e)}rotateZ(e){return this.rotateOnAxis(f_,e)}translateOnAxis(e,i){return l_.copy(e).applyQuaternion(this.quaternion),this.position.add(l_.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(c_,e)}translateY(e){return this.translateOnAxis(u_,e)}translateZ(e){return this.translateOnAxis(f_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ra.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?_c.copy(e):_c.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),Po.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ra.lookAt(Po,_c,this.up):ra.lookAt(_c,Po,this.up),this.quaternion.setFromRotationMatrix(ra),l&&(ra.extractRotation(l.matrixWorld),gr.setFromRotationMatrix(ra),this.quaternion.premultiply(gr.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(d_),_r.child=e,this.dispatchEvent(_r),_r.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(dM),hd.child=e,this.dispatchEvent(hd),hd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ra.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ra.multiply(e.parent.matrixWorld)),e.applyMatrix4(ra),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(d_),_r.child=e,this.dispatchEvent(_r),_r.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const d=this.children[s].getObjectByProperty(e,i);if(d!==void 0)return d}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let c=0,d=l.length;c<d;c++)l[c].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,e,uM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,fM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let c=0,d=l.length;c<d;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(h=>({...h})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function c(h,m){return h[m.uuid]===void 0&&(h[m.uuid]=m.toJSON(e)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const m=h.shapes;if(Array.isArray(m))for(let p=0,v=m.length;p<v;p++){const _=m[p];c(e.shapes,_)}else c(e.shapes,m)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let m=0,p=this.material.length;m<p;m++)h.push(c(e.materials,this.material[m]));l.material=h}else l.material=c(e.materials,this.material);if(this.children.length>0){l.children=[];for(let h=0;h<this.children.length;h++)l.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let h=0;h<this.animations.length;h++){const m=this.animations[h];l.animations.push(c(e.animations,m))}}if(i){const h=d(e.geometries),m=d(e.materials),p=d(e.textures),v=d(e.images),_=d(e.shapes),y=d(e.skeletons),M=d(e.animations),A=d(e.nodes);h.length>0&&(s.geometries=h),m.length>0&&(s.materials=m),p.length>0&&(s.textures=p),v.length>0&&(s.images=v),_.length>0&&(s.shapes=_),y.length>0&&(s.skeletons=y),M.length>0&&(s.animations=M),A.length>0&&(s.nodes=A)}return s.object=l,s;function d(h){const m=[];for(const p in h){const v=h[p];delete v.metadata,m.push(v)}return m}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}}Sn.DEFAULT_UP=new Q(0,1,0);Sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Mi=new Q,oa=new Q,pd=new Q,la=new Q,vr=new Q,xr=new Q,h_=new Q,md=new Q,gd=new Q,_d=new Q,vd=new kt,xd=new kt,yd=new kt;class bi{constructor(e=new Q,i=new Q,s=new Q){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),Mi.subVectors(e,i),l.cross(Mi);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(e,i,s,l,c){Mi.subVectors(l,i),oa.subVectors(s,i),pd.subVectors(e,i);const d=Mi.dot(Mi),h=Mi.dot(oa),m=Mi.dot(pd),p=oa.dot(oa),v=oa.dot(pd),_=d*p-h*h;if(_===0)return c.set(0,0,0),null;const y=1/_,M=(p*m-h*v)*y,A=(d*v-h*m)*y;return c.set(1-M-A,A,M)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,la)===null?!1:la.x>=0&&la.y>=0&&la.x+la.y<=1}static getInterpolation(e,i,s,l,c,d,h,m){return this.getBarycoord(e,i,s,l,la)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(c,la.x),m.addScaledVector(d,la.y),m.addScaledVector(h,la.z),m)}static getInterpolatedAttribute(e,i,s,l,c,d){return vd.setScalar(0),xd.setScalar(0),yd.setScalar(0),vd.fromBufferAttribute(e,i),xd.fromBufferAttribute(e,s),yd.fromBufferAttribute(e,l),d.setScalar(0),d.addScaledVector(vd,c.x),d.addScaledVector(xd,c.y),d.addScaledVector(yd,c.z),d}static isFrontFacing(e,i,s,l){return Mi.subVectors(s,i),oa.subVectors(e,i),Mi.cross(oa).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mi.subVectors(this.c,this.b),oa.subVectors(this.a,this.b),Mi.cross(oa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return bi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return bi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,c){return bi.getInterpolation(e,this.a,this.b,this.c,i,s,l,c)}containsPoint(e){return bi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return bi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,c=this.c;let d,h;vr.subVectors(l,s),xr.subVectors(c,s),md.subVectors(e,s);const m=vr.dot(md),p=xr.dot(md);if(m<=0&&p<=0)return i.copy(s);gd.subVectors(e,l);const v=vr.dot(gd),_=xr.dot(gd);if(v>=0&&_<=v)return i.copy(l);const y=m*_-v*p;if(y<=0&&m>=0&&v<=0)return d=m/(m-v),i.copy(s).addScaledVector(vr,d);_d.subVectors(e,c);const M=vr.dot(_d),A=xr.dot(_d);if(A>=0&&M<=A)return i.copy(c);const C=M*p-m*A;if(C<=0&&p>=0&&A<=0)return h=p/(p-A),i.copy(s).addScaledVector(xr,h);const b=v*A-M*_;if(b<=0&&_-v>=0&&M-A>=0)return h_.subVectors(c,l),h=(_-v)/(_-v+(M-A)),i.copy(l).addScaledVector(h_,h);const g=1/(b+C+y);return d=C*g,h=y*g,i.copy(s).addScaledVector(vr,d).addScaledVector(xr,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const pv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ga={h:0,s:0,l:0},vc={h:0,s:0,l:0};function Sd(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class Rt{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=mi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Nt.colorSpaceToWorking(this,i),this}setRGB(e,i,s,l=Nt.workingColorSpace){return this.r=e,this.g=i,this.b=s,Nt.colorSpaceToWorking(this,l),this}setHSL(e,i,s,l=Nt.workingColorSpace){if(e=Gh(e,1),i=St(i,0,1),s=St(s,0,1),i===0)this.r=this.g=this.b=s;else{const c=s<=.5?s*(1+i):s+i-s*i,d=2*s-c;this.r=Sd(d,c,e+1/3),this.g=Sd(d,c,e),this.b=Sd(d,c,e-1/3)}return Nt.colorSpaceToWorking(this,l),this}setStyle(e,i=mi){function s(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const d=l[1],h=l[2];switch(d){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=l[1],d=c.length;if(d===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(c,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=mi){const s=pv[e.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fa(e.r),this.g=fa(e.g),this.b=fa(e.b),this}copyLinearToSRGB(e){return this.r=Dr(e.r),this.g=Dr(e.g),this.b=Dr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mi){return Nt.workingToColorSpace(Nn.copy(this),e),Math.round(St(Nn.r*255,0,255))*65536+Math.round(St(Nn.g*255,0,255))*256+Math.round(St(Nn.b*255,0,255))}getHexString(e=mi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Nt.workingColorSpace){Nt.workingToColorSpace(Nn.copy(this),i);const s=Nn.r,l=Nn.g,c=Nn.b,d=Math.max(s,l,c),h=Math.min(s,l,c);let m,p;const v=(h+d)/2;if(h===d)m=0,p=0;else{const _=d-h;switch(p=v<=.5?_/(d+h):_/(2-d-h),d){case s:m=(l-c)/_+(l<c?6:0);break;case l:m=(c-s)/_+2;break;case c:m=(s-l)/_+4;break}m/=6}return e.h=m,e.s=p,e.l=v,e}getRGB(e,i=Nt.workingColorSpace){return Nt.workingToColorSpace(Nn.copy(this),i),e.r=Nn.r,e.g=Nn.g,e.b=Nn.b,e}getStyle(e=mi){Nt.workingToColorSpace(Nn.copy(this),e);const i=Nn.r,s=Nn.g,l=Nn.b;return e!==mi?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(Ga),this.setHSL(Ga.h+e,Ga.s+i,Ga.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(Ga),e.getHSL(vc);const s=jo(Ga.h,vc.h,i),l=jo(Ga.s,vc.s,i),c=jo(Ga.l,vc.l,i);return this.setHSL(s,l,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,c=e.elements;return this.r=c[0]*i+c[3]*s+c[6]*l,this.g=c[1]*i+c[4]*s+c[7]*l,this.b=c[2]*i+c[5]*s+c[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Nn=new Rt;Rt.NAMES=pv;let hM=0;class Ir extends zr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hM++}),this.uuid=Br(),this.name="",this.type="Material",this.blending=Cr,this.side=Wa,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zd,this.blendDst=Bd,this.blendEquation=Ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=Nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ur,this.stencilZFail=ur,this.stencilZPass=ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==Cr&&(s.blending=this.blending),this.side!==Wa&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==zd&&(s.blendSrc=this.blendSrc),this.blendDst!==Bd&&(s.blendDst=this.blendDst),this.blendEquation!==Ms&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==Nr&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qg&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ur&&(s.stencilFail=this.stencilFail),this.stencilZFail!==ur&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==ur&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(c){const d=[];for(const h in c){const m=c[h];delete m.metadata,d.push(m)}return d}if(i){const c=l(e.textures),d=l(e.images);c.length>0&&(s.textures=c),d.length>0&&(s.images=d)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let c=0;c!==l;++c)s[c]=i[c].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class kh extends Ir{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=Uh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const dn=new Q,xc=new wt;let pM=0;class Ti{constructor(e,i,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pM++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=Jg,this.updateRanges=[],this.gpuType=zi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)xc.fromBufferAttribute(this,i),xc.applyMatrix3(e),this.setXY(i,xc.x,xc.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)dn.fromBufferAttribute(this,i),dn.applyMatrix3(e),this.setXYZ(i,dn.x,dn.y,dn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)dn.fromBufferAttribute(this,i),dn.applyMatrix4(e),this.setXYZ(i,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)dn.fromBufferAttribute(this,i),dn.applyNormalMatrix(e),this.setXYZ(i,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)dn.fromBufferAttribute(this,i),dn.transformDirection(e),this.setXYZ(i,dn.x,dn.y,dn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=Rr(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=Bn(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=Rr(i,this.array)),i}setX(e,i){return this.normalized&&(i=Bn(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=Rr(i,this.array)),i}setY(e,i){return this.normalized&&(i=Bn(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=Rr(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Bn(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=Rr(i,this.array)),i}setW(e,i){return this.normalized&&(i=Bn(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=Bn(i,this.array),s=Bn(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=Bn(i,this.array),s=Bn(s,this.array),l=Bn(l,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,c){return e*=this.itemSize,this.normalized&&(i=Bn(i,this.array),s=Bn(s,this.array),l=Bn(l,this.array),c=Bn(c,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Jg&&(e.usage=this.usage),e}}class mv extends Ti{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class gv extends Ti{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class Ln extends Ti{constructor(e,i,s){super(new Float32Array(e),i,s)}}let mM=0;const hi=new Kt,Md=new Sn,yr=new Q,ni=new da,zo=new da,yn=new Q;class Fi extends zr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mM++}),this.uuid=Br(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fv(e)?gv:mv)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const c=new dt().getNormalMatrix(e);s.applyNormalMatrix(c),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return hi.makeRotationFromQuaternion(e),this.applyMatrix4(hi),this}rotateX(e){return hi.makeRotationX(e),this.applyMatrix4(hi),this}rotateY(e){return hi.makeRotationY(e),this.applyMatrix4(hi),this}rotateZ(e){return hi.makeRotationZ(e),this.applyMatrix4(hi),this}translate(e,i,s){return hi.makeTranslation(e,i,s),this.applyMatrix4(hi),this}scale(e,i,s){return hi.makeScale(e,i,s),this.applyMatrix4(hi),this}lookAt(e){return Md.lookAt(e),Md.updateMatrix(),this.applyMatrix4(Md.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yr).negate(),this.translate(yr.x,yr.y,yr.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,c=e.length;l<c;l++){const d=e[l];s.push(d.x,d.y,d.z||0)}this.setAttribute("position",new Ln(s,3))}else{const s=Math.min(e.length,i.count);for(let l=0;l<s;l++){const c=e[l];i.setXYZ(l,c.x,c.y,c.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new da);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const c=i[s];ni.setFromBufferAttribute(c),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,ni.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $o);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(e){const s=this.boundingSphere.center;if(ni.setFromBufferAttribute(e),i)for(let c=0,d=i.length;c<d;c++){const h=i[c];zo.setFromBufferAttribute(h),this.morphTargetsRelative?(yn.addVectors(ni.min,zo.min),ni.expandByPoint(yn),yn.addVectors(ni.max,zo.max),ni.expandByPoint(yn)):(ni.expandByPoint(zo.min),ni.expandByPoint(zo.max))}ni.getCenter(s);let l=0;for(let c=0,d=e.count;c<d;c++)yn.fromBufferAttribute(e,c),l=Math.max(l,s.distanceToSquared(yn));if(i)for(let c=0,d=i.length;c<d;c++){const h=i[c],m=this.morphTargetsRelative;for(let p=0,v=h.count;p<v;p++)yn.fromBufferAttribute(h,p),m&&(yr.fromBufferAttribute(e,p),yn.add(yr)),l=Math.max(l,s.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,c=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ti(new Float32Array(4*s.count),4));const d=this.getAttribute("tangent"),h=[],m=[];for(let X=0;X<s.count;X++)h[X]=new Q,m[X]=new Q;const p=new Q,v=new Q,_=new Q,y=new wt,M=new wt,A=new wt,C=new Q,b=new Q;function g(X,S,E){p.fromBufferAttribute(s,X),v.fromBufferAttribute(s,S),_.fromBufferAttribute(s,E),y.fromBufferAttribute(c,X),M.fromBufferAttribute(c,S),A.fromBufferAttribute(c,E),v.sub(p),_.sub(p),M.sub(y),A.sub(y);const F=1/(M.x*A.y-A.x*M.y);isFinite(F)&&(C.copy(v).multiplyScalar(A.y).addScaledVector(_,-M.y).multiplyScalar(F),b.copy(_).multiplyScalar(M.x).addScaledVector(v,-A.x).multiplyScalar(F),h[X].add(C),h[S].add(C),h[E].add(C),m[X].add(b),m[S].add(b),m[E].add(b))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let X=0,S=I.length;X<S;++X){const E=I[X],F=E.start,V=E.count;for(let J=F,ee=F+V;J<ee;J+=3)g(e.getX(J+0),e.getX(J+1),e.getX(J+2))}const U=new Q,N=new Q,k=new Q,H=new Q;function B(X){k.fromBufferAttribute(l,X),H.copy(k);const S=h[X];U.copy(S),U.sub(k.multiplyScalar(k.dot(S))).normalize(),N.crossVectors(H,S);const F=N.dot(m[X])<0?-1:1;d.setXYZW(X,U.x,U.y,U.z,F)}for(let X=0,S=I.length;X<S;++X){const E=I[X],F=E.start,V=E.count;for(let J=F,ee=F+V;J<ee;J+=3)B(e.getX(J+0)),B(e.getX(J+1)),B(e.getX(J+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Ti(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let y=0,M=s.count;y<M;y++)s.setXYZ(y,0,0,0);const l=new Q,c=new Q,d=new Q,h=new Q,m=new Q,p=new Q,v=new Q,_=new Q;if(e)for(let y=0,M=e.count;y<M;y+=3){const A=e.getX(y+0),C=e.getX(y+1),b=e.getX(y+2);l.fromBufferAttribute(i,A),c.fromBufferAttribute(i,C),d.fromBufferAttribute(i,b),v.subVectors(d,c),_.subVectors(l,c),v.cross(_),h.fromBufferAttribute(s,A),m.fromBufferAttribute(s,C),p.fromBufferAttribute(s,b),h.add(v),m.add(v),p.add(v),s.setXYZ(A,h.x,h.y,h.z),s.setXYZ(C,m.x,m.y,m.z),s.setXYZ(b,p.x,p.y,p.z)}else for(let y=0,M=i.count;y<M;y+=3)l.fromBufferAttribute(i,y+0),c.fromBufferAttribute(i,y+1),d.fromBufferAttribute(i,y+2),v.subVectors(d,c),_.subVectors(l,c),v.cross(_),s.setXYZ(y+0,v.x,v.y,v.z),s.setXYZ(y+1,v.x,v.y,v.z),s.setXYZ(y+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)yn.fromBufferAttribute(e,i),yn.normalize(),e.setXYZ(i,yn.x,yn.y,yn.z)}toNonIndexed(){function e(h,m){const p=h.array,v=h.itemSize,_=h.normalized,y=new p.constructor(m.length*v);let M=0,A=0;for(let C=0,b=m.length;C<b;C++){h.isInterleavedBufferAttribute?M=m[C]*h.data.stride+h.offset:M=m[C]*v;for(let g=0;g<v;g++)y[A++]=p[M++]}return new Ti(y,v,_)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Fi,s=this.index.array,l=this.attributes;for(const h in l){const m=l[h],p=e(m,s);i.setAttribute(h,p)}const c=this.morphAttributes;for(const h in c){const m=[],p=c[h];for(let v=0,_=p.length;v<_;v++){const y=p[v],M=e(y,s);m.push(M)}i.morphAttributes[h]=m}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,m=d.length;h<m;h++){const p=d[h];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const m=this.parameters;for(const p in m)m[p]!==void 0&&(e[p]=m[p]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const m in s){const p=s[m];e.data.attributes[m]=p.toJSON(e.data)}const l={};let c=!1;for(const m in this.morphAttributes){const p=this.morphAttributes[m],v=[];for(let _=0,y=p.length;_<y;_++){const M=p[_];v.push(M.toJSON(e.data))}v.length>0&&(l[m]=v,c=!0)}c&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere=h.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const l=e.attributes;for(const p in l){const v=l[p];this.setAttribute(p,v.clone(i))}const c=e.morphAttributes;for(const p in c){const v=[],_=c[p];for(let y=0,M=_.length;y<M;y++)v.push(_[y].clone(i));this.morphAttributes[p]=v}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let p=0,v=d.length;p<v;p++){const _=d[p];this.addGroup(_.start,_.count,_.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const m=e.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const p_=new Kt,gs=new rM,yc=new $o,m_=new Q,Sc=new Q,Mc=new Q,bc=new Q,bd=new Q,Ec=new Q,g_=new Q,Tc=new Q;class mn extends Sn{constructor(e=new Fi,i=new kh){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,d=l.length;c<d;c++){const h=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,c=s.morphAttributes.position,d=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const h=this.morphTargetInfluences;if(c&&h){Ec.set(0,0,0);for(let m=0,p=c.length;m<p;m++){const v=h[m],_=c[m];v!==0&&(bd.fromBufferAttribute(_,e),d?Ec.addScaledVector(bd,v):Ec.addScaledVector(bd.sub(i),v))}i.add(Ec)}return i}raycast(e,i){const s=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),yc.copy(s.boundingSphere),yc.applyMatrix4(c),gs.copy(e.ray).recast(e.near),!(yc.containsPoint(gs.origin)===!1&&(gs.intersectSphere(yc,m_)===null||gs.origin.distanceToSquared(m_)>(e.far-e.near)**2))&&(p_.copy(c).invert(),gs.copy(e.ray).applyMatrix4(p_),!(s.boundingBox!==null&&gs.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,gs)))}_computeIntersections(e,i,s){let l;const c=this.geometry,d=this.material,h=c.index,m=c.attributes.position,p=c.attributes.uv,v=c.attributes.uv1,_=c.attributes.normal,y=c.groups,M=c.drawRange;if(h!==null)if(Array.isArray(d))for(let A=0,C=y.length;A<C;A++){const b=y[A],g=d[b.materialIndex],I=Math.max(b.start,M.start),U=Math.min(h.count,Math.min(b.start+b.count,M.start+M.count));for(let N=I,k=U;N<k;N+=3){const H=h.getX(N),B=h.getX(N+1),X=h.getX(N+2);l=Ac(this,g,e,s,p,v,_,H,B,X),l&&(l.faceIndex=Math.floor(N/3),l.face.materialIndex=b.materialIndex,i.push(l))}}else{const A=Math.max(0,M.start),C=Math.min(h.count,M.start+M.count);for(let b=A,g=C;b<g;b+=3){const I=h.getX(b),U=h.getX(b+1),N=h.getX(b+2);l=Ac(this,d,e,s,p,v,_,I,U,N),l&&(l.faceIndex=Math.floor(b/3),i.push(l))}}else if(m!==void 0)if(Array.isArray(d))for(let A=0,C=y.length;A<C;A++){const b=y[A],g=d[b.materialIndex],I=Math.max(b.start,M.start),U=Math.min(m.count,Math.min(b.start+b.count,M.start+M.count));for(let N=I,k=U;N<k;N+=3){const H=N,B=N+1,X=N+2;l=Ac(this,g,e,s,p,v,_,H,B,X),l&&(l.faceIndex=Math.floor(N/3),l.face.materialIndex=b.materialIndex,i.push(l))}}else{const A=Math.max(0,M.start),C=Math.min(m.count,M.start+M.count);for(let b=A,g=C;b<g;b+=3){const I=b,U=b+1,N=b+2;l=Ac(this,d,e,s,p,v,_,I,U,N),l&&(l.faceIndex=Math.floor(b/3),i.push(l))}}}}function gM(o,e,i,s,l,c,d,h){let m;if(e.side===Fn?m=s.intersectTriangle(d,c,l,!0,h):m=s.intersectTriangle(l,c,d,e.side===Wa,h),m===null)return null;Tc.copy(h),Tc.applyMatrix4(o.matrixWorld);const p=i.ray.origin.distanceTo(Tc);return p<i.near||p>i.far?null:{distance:p,point:Tc.clone(),object:o}}function Ac(o,e,i,s,l,c,d,h,m,p){o.getVertexPosition(h,Sc),o.getVertexPosition(m,Mc),o.getVertexPosition(p,bc);const v=gM(o,e,i,s,Sc,Mc,bc,g_);if(v){const _=new Q;bi.getBarycoord(g_,Sc,Mc,bc,_),l&&(v.uv=bi.getInterpolatedAttribute(l,h,m,p,_,new wt)),c&&(v.uv1=bi.getInterpolatedAttribute(c,h,m,p,_,new wt)),d&&(v.normal=bi.getInterpolatedAttribute(d,h,m,p,_,new Q),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const y={a:h,b:m,c:p,normal:new Q,materialIndex:0};bi.getNormal(Sc,Mc,bc,y.normal),v.face=y,v.barycoord=_}return v}class Ya extends Fi{constructor(e=1,i=1,s=1,l=1,c=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:c,depthSegments:d};const h=this;l=Math.floor(l),c=Math.floor(c),d=Math.floor(d);const m=[],p=[],v=[],_=[];let y=0,M=0;A("z","y","x",-1,-1,s,i,e,d,c,0),A("z","y","x",1,-1,s,i,-e,d,c,1),A("x","z","y",1,1,e,s,i,l,d,2),A("x","z","y",1,-1,e,s,-i,l,d,3),A("x","y","z",1,-1,e,i,s,l,c,4),A("x","y","z",-1,-1,e,i,-s,l,c,5),this.setIndex(m),this.setAttribute("position",new Ln(p,3)),this.setAttribute("normal",new Ln(v,3)),this.setAttribute("uv",new Ln(_,2));function A(C,b,g,I,U,N,k,H,B,X,S){const E=N/B,F=k/X,V=N/2,J=k/2,ee=H/2,ce=B+1,O=X+1;let $=0,q=0;const ve=new Q;for(let Me=0;Me<O;Me++){const z=Me*F-J;for(let se=0;se<ce;se++){const ye=se*E-V;ve[C]=ye*I,ve[b]=z*U,ve[g]=ee,p.push(ve.x,ve.y,ve.z),ve[C]=0,ve[b]=0,ve[g]=H>0?1:-1,v.push(ve.x,ve.y,ve.z),_.push(se/B),_.push(1-Me/X),$+=1}}for(let Me=0;Me<X;Me++)for(let z=0;z<B;z++){const se=y+z+ce*Me,ye=y+z+ce*(Me+1),Ae=y+(z+1)+ce*(Me+1),Ne=y+(z+1)+ce*Me;m.push(se,ye,Ne),m.push(ye,Ae,Ne),q+=6}h.addGroup(M,q,S),M+=q,y+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ya(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Pr(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const l=o[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone():Array.isArray(l)?e[i][s]=l.slice():e[i][s]=l}}return e}function In(o){const e={};for(let i=0;i<o.length;i++){const s=Pr(o[i]);for(const l in s)e[l]=s[l]}return e}function _M(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function _v(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Nt.workingColorSpace}const vM={clone:Pr,merge:In};var xM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class qa extends Ir{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xM,this.fragmentShader=yM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Pr(e.uniforms),this.uniformsGroups=_M(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?i.uniforms[l]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?i.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[l]={type:"m4",value:d.toArray()}:i.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class vv extends Sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=Bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Va=new Q,__=new wt,v_=new wt;class gi extends vv{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Zo*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ko*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zo*2*Math.atan(Math.tan(ko*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){Va.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Va.x,Va.y).multiplyScalar(-e/Va.z),Va.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Va.x,Va.y).multiplyScalar(-e/Va.z)}getViewSize(e,i){return this.getViewBounds(e,__,v_),i.subVectors(v_,__)}setViewOffset(e,i,s,l,c,d){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(ko*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,c=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const m=d.fullWidth,p=d.fullHeight;c+=d.offsetX*l/m,i-=d.offsetY*s/p,l*=d.width/m,s*=d.height/p}const h=this.filmOffset;h!==0&&(c+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-s,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const Sr=-90,Mr=1;class SM extends Sn{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new gi(Sr,Mr,e,i);l.layers=this.layers,this.add(l);const c=new gi(Sr,Mr,e,i);c.layers=this.layers,this.add(c);const d=new gi(Sr,Mr,e,i);d.layers=this.layers,this.add(d);const h=new gi(Sr,Mr,e,i);h.layers=this.layers,this.add(h);const m=new gi(Sr,Mr,e,i);m.layers=this.layers,this.add(m);const p=new gi(Sr,Mr,e,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,c,d,h,m]=i;for(const p of i)this.remove(p);if(e===Bi)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(e===Ic)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of i)this.add(p),p.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,d,h,m,p,v]=this.children,_=e.getRenderTarget(),y=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),A=e.xr.enabled;e.xr.enabled=!1;const C=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,l),e.render(i,c),e.setRenderTarget(s,1,l),e.render(i,d),e.setRenderTarget(s,2,l),e.render(i,h),e.setRenderTarget(s,3,l),e.render(i,m),e.setRenderTarget(s,4,l),e.render(i,p),s.texture.generateMipmaps=C,e.setRenderTarget(s,5,l),e.render(i,v),e.setRenderTarget(_,y,M),e.xr.enabled=A,s.texture.needsPMREMUpdate=!0}}class xv extends Un{constructor(e=[],i=Ur,s,l,c,d,h,m,p,v){super(e,i,s,l,c,d,h,m,p,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class MM extends Rs{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new xv(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Ya(5,5,5),c=new qa({name:"CubemapFromEquirect",uniforms:Pr(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Fn,blending:ja});c.uniforms.tEquirect.value=i;const d=new mn(l,c),h=i.minFilter;return i.minFilter===Ts&&(i.minFilter=Pi),new SM(1,10,this).update(e,d),i.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(e,i=!0,s=!0,l=!0){const c=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(i,s,l);e.setRenderTarget(c)}}class Go extends Sn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const bM={type:"move"};class Ed{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Go,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Go,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Go,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,c=null,d=null;const h=this._targetRay,m=this._grip,p=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(p&&e.hand){d=!0;for(const C of e.hand.values()){const b=i.getJointPose(C,s),g=this._getHandJoint(p,C);b!==null&&(g.matrix.fromArray(b.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=b.radius),g.visible=b!==null}const v=p.joints["index-finger-tip"],_=p.joints["thumb-tip"],y=v.position.distanceTo(_.position),M=.02,A=.005;p.inputState.pinching&&y>M+A?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&y<=M-A&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else m!==null&&e.gripSpace&&(c=i.getPose(e.gripSpace,s),c!==null&&(m.matrix.fromArray(c.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,c.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(c.linearVelocity)):m.hasLinearVelocity=!1,c.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(c.angularVelocity)):m.hasAngularVelocity=!1));h!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&c!==null&&(l=c),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(bM)))}return h!==null&&(h.visible=l!==null),m!==null&&(m.visible=c!==null),p!==null&&(p.visible=d!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new Go;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}class yv extends Sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ai,this.environmentIntensity=1,this.environmentRotation=new Ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class EM extends Un{constructor(e=null,i=1,s=1,l,c,d,h,m,p=ii,v=ii,_,y){super(null,d,h,m,p,v,l,c,_,y),this.isDataTexture=!0,this.image={data:e,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class x_ extends Ti{constructor(e,i,s,l=1){super(e,i,s),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=l}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const br=new Kt,y_=new Kt,Rc=[],S_=new da,TM=new Kt,Bo=new mn,Io=new $o;class AM extends mn{constructor(e,i,s){super(e,i),this.isInstancedMesh=!0,this.instanceMatrix=new x_(new Float32Array(s*16),16),this.instanceColor=null,this.morphTexture=null,this.count=s,this.boundingBox=null,this.boundingSphere=null;for(let l=0;l<s;l++)this.setMatrixAt(l,TM)}computeBoundingBox(){const e=this.geometry,i=this.count;this.boundingBox===null&&(this.boundingBox=new da),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let s=0;s<i;s++)this.getMatrixAt(s,br),S_.copy(e.boundingBox).applyMatrix4(br),this.boundingBox.union(S_)}computeBoundingSphere(){const e=this.geometry,i=this.count;this.boundingSphere===null&&(this.boundingSphere=new $o),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let s=0;s<i;s++)this.getMatrixAt(s,br),Io.copy(e.boundingSphere).applyMatrix4(br),this.boundingSphere.union(Io)}copy(e,i){return super.copy(e,i),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,i){i.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,i){i.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,i){const s=i.morphTargetInfluences,l=this.morphTexture.source.data.data,c=s.length+1,d=e*c+1;for(let h=0;h<s.length;h++)s[h]=l[d+h]}raycast(e,i){const s=this.matrixWorld,l=this.count;if(Bo.geometry=this.geometry,Bo.material=this.material,Bo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Io.copy(this.boundingSphere),Io.applyMatrix4(s),e.ray.intersectsSphere(Io)!==!1))for(let c=0;c<l;c++){this.getMatrixAt(c,br),y_.multiplyMatrices(s,br),Bo.matrixWorld=y_,Bo.raycast(e,Rc);for(let d=0,h=Rc.length;d<h;d++){const m=Rc[d];m.instanceId=c,m.object=this,i.push(m)}Rc.length=0}}setColorAt(e,i){this.instanceColor===null&&(this.instanceColor=new x_(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),i.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,i){i.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,i){const s=i.morphTargetInfluences,l=s.length+1;this.morphTexture===null&&(this.morphTexture=new EM(new Float32Array(l*this.count),l,this.count,zh,zi));const c=this.morphTexture.source.data.data;let d=0;for(let p=0;p<s.length;p++)d+=s[p];const h=this.geometry.morphTargetsRelative?1:1-d,m=l*e;c[m]=h,c.set(s,m+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Td=new Q,RM=new Q,wM=new dt;class ys{constructor(e=new Q(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=Td.subVectors(s,i).cross(RM.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const s=e.delta(Td),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:i.copy(e.start).addScaledVector(s,c)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||wM.getNormalMatrix(e),l=this.coplanarPoint(Td).applyMatrix4(e),c=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const _s=new $o,CM=new wt(.5,.5),wc=new Q;class jh{constructor(e=new ys,i=new ys,s=new ys,l=new ys,c=new ys,d=new ys){this.planes=[e,i,s,l,c,d]}set(e,i,s,l,c,d){const h=this.planes;return h[0].copy(e),h[1].copy(i),h[2].copy(s),h[3].copy(l),h[4].copy(c),h[5].copy(d),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=Bi,s=!1){const l=this.planes,c=e.elements,d=c[0],h=c[1],m=c[2],p=c[3],v=c[4],_=c[5],y=c[6],M=c[7],A=c[8],C=c[9],b=c[10],g=c[11],I=c[12],U=c[13],N=c[14],k=c[15];if(l[0].setComponents(p-d,M-v,g-A,k-I).normalize(),l[1].setComponents(p+d,M+v,g+A,k+I).normalize(),l[2].setComponents(p+h,M+_,g+C,k+U).normalize(),l[3].setComponents(p-h,M-_,g-C,k-U).normalize(),s)l[4].setComponents(m,y,b,N).normalize(),l[5].setComponents(p-m,M-y,g-b,k-N).normalize();else if(l[4].setComponents(p-m,M-y,g-b,k-N).normalize(),i===Bi)l[5].setComponents(p+m,M+y,g+b,k+N).normalize();else if(i===Ic)l[5].setComponents(m,y,b,N).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),_s.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(e){_s.center.set(0,0,0);const i=CM.distanceTo(e.center);return _s.radius=.7071067811865476+i,_s.applyMatrix4(e.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(wc.x=l.normal.x>0?e.max.x:e.min.x,wc.y=l.normal.y>0?e.max.y:e.min.y,wc.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(wc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class j2 extends Un{constructor(e,i,s,l,c,d,h,m,p,v,_,y){super(null,d,h,m,p,v,l,c,_,y),this.isCompressedTexture=!0,this.image={width:i,height:s},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}}class Sv extends Un{constructor(e,i,s=As,l,c,d,h=ii,m=ii,p,v=qo,_=1){if(v!==qo&&v!==Yo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const y={width:e,height:i,depth:_};super(y,l,c,d,h,m,v,s,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Vh(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class Mv extends Un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Xh extends Fi{constructor(e=1,i=1,s=1,l=32,c=1,d=!1,h=0,m=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:s,radialSegments:l,heightSegments:c,openEnded:d,thetaStart:h,thetaLength:m};const p=this;l=Math.floor(l),c=Math.floor(c);const v=[],_=[],y=[],M=[];let A=0;const C=[],b=s/2;let g=0;I(),d===!1&&(e>0&&U(!0),i>0&&U(!1)),this.setIndex(v),this.setAttribute("position",new Ln(_,3)),this.setAttribute("normal",new Ln(y,3)),this.setAttribute("uv",new Ln(M,2));function I(){const N=new Q,k=new Q;let H=0;const B=(i-e)/s;for(let X=0;X<=c;X++){const S=[],E=X/c,F=E*(i-e)+e;for(let V=0;V<=l;V++){const J=V/l,ee=J*m+h,ce=Math.sin(ee),O=Math.cos(ee);k.x=F*ce,k.y=-E*s+b,k.z=F*O,_.push(k.x,k.y,k.z),N.set(ce,B,O).normalize(),y.push(N.x,N.y,N.z),M.push(J,1-E),S.push(A++)}C.push(S)}for(let X=0;X<l;X++)for(let S=0;S<c;S++){const E=C[S][X],F=C[S+1][X],V=C[S+1][X+1],J=C[S][X+1];(e>0||S!==0)&&(v.push(E,F,J),H+=3),(i>0||S!==c-1)&&(v.push(F,V,J),H+=3)}p.addGroup(g,H,0),g+=H}function U(N){const k=A,H=new wt,B=new Q;let X=0;const S=N===!0?e:i,E=N===!0?1:-1;for(let V=1;V<=l;V++)_.push(0,b*E,0),y.push(0,E,0),M.push(.5,.5),A++;const F=A;for(let V=0;V<=l;V++){const ee=V/l*m+h,ce=Math.cos(ee),O=Math.sin(ee);B.x=S*O,B.y=b*E,B.z=S*ce,_.push(B.x,B.y,B.z),y.push(0,E,0),H.x=ce*.5+.5,H.y=O*.5*E+.5,M.push(H.x,H.y),A++}for(let V=0;V<l;V++){const J=k+V,ee=F+V;N===!0?v.push(ee,ee+1,J):v.push(ee+1,ee,J),X+=3}p.addGroup(g,X,N===!0?1:2),g+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xh(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Gc extends Fi{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const c=e/2,d=i/2,h=Math.floor(s),m=Math.floor(l),p=h+1,v=m+1,_=e/h,y=i/m,M=[],A=[],C=[],b=[];for(let g=0;g<v;g++){const I=g*y-d;for(let U=0;U<p;U++){const N=U*_-c;A.push(N,-I,0),C.push(0,0,1),b.push(U/h),b.push(1-g/m)}}for(let g=0;g<m;g++)for(let I=0;I<h;I++){const U=I+p*g,N=I+p*(g+1),k=I+1+p*(g+1),H=I+1+p*g;M.push(U,N,H),M.push(N,k,H)}this.setIndex(M),this.setAttribute("position",new Ln(A,3)),this.setAttribute("normal",new Ln(C,3)),this.setAttribute("uv",new Ln(b,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gc(e.width,e.height,e.widthSegments,e.heightSegments)}}class Wh extends Fi{constructor(e=1,i=32,s=16,l=0,c=Math.PI*2,d=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:s,phiStart:l,phiLength:c,thetaStart:d,thetaLength:h},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));const m=Math.min(d+h,Math.PI);let p=0;const v=[],_=new Q,y=new Q,M=[],A=[],C=[],b=[];for(let g=0;g<=s;g++){const I=[],U=g/s;let N=0;g===0&&d===0?N=.5/i:g===s&&m===Math.PI&&(N=-.5/i);for(let k=0;k<=i;k++){const H=k/i;_.x=-e*Math.cos(l+H*c)*Math.sin(d+U*h),_.y=e*Math.cos(d+U*h),_.z=e*Math.sin(l+H*c)*Math.sin(d+U*h),A.push(_.x,_.y,_.z),y.copy(_).normalize(),C.push(y.x,y.y,y.z),b.push(H+N,1-U),I.push(p++)}v.push(I)}for(let g=0;g<s;g++)for(let I=0;I<i;I++){const U=v[g][I+1],N=v[g][I],k=v[g+1][I],H=v[g+1][I+1];(g!==0||d>0)&&M.push(U,N,H),(g!==s-1||m<Math.PI)&&M.push(N,k,H)}this.setIndex(M),this.setAttribute("position",new Ln(A,3)),this.setAttribute("normal",new Ln(C,3)),this.setAttribute("uv",new Ln(b,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wh(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class qh extends Fi{constructor(e=1,i=.4,s=12,l=48,c=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:i,radialSegments:s,tubularSegments:l,arc:c},s=Math.floor(s),l=Math.floor(l);const d=[],h=[],m=[],p=[],v=new Q,_=new Q,y=new Q;for(let M=0;M<=s;M++)for(let A=0;A<=l;A++){const C=A/l*c,b=M/s*Math.PI*2;_.x=(e+i*Math.cos(b))*Math.cos(C),_.y=(e+i*Math.cos(b))*Math.sin(C),_.z=i*Math.sin(b),h.push(_.x,_.y,_.z),v.x=e*Math.cos(C),v.y=e*Math.sin(C),y.subVectors(_,v).normalize(),m.push(y.x,y.y,y.z),p.push(A/l),p.push(M/s)}for(let M=1;M<=s;M++)for(let A=1;A<=l;A++){const C=(l+1)*M+A-1,b=(l+1)*(M-1)+A-1,g=(l+1)*(M-1)+A,I=(l+1)*M+A;d.push(C,b,I),d.push(b,g,I)}this.setIndex(d),this.setAttribute("position",new Ln(h,3)),this.setAttribute("normal",new Ln(m,3)),this.setAttribute("uv",new Ln(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qh(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class bh extends Ir{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hh,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class DM extends Ir{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hh,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=Uh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class NM extends Ir{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=T1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class UM extends Ir{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Yh extends Sn{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new Rt(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}class LM extends Yh{constructor(e,i,s){super(e,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Rt(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}}const Ad=new Kt,M_=new Q,b_=new Q;class bv{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new wt(512,512),this.mapType=Ii,this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new jh,this._frameExtents=new wt(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,s=this.matrix;M_.setFromMatrixPosition(e.matrixWorld),i.position.copy(M_),b_.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(b_),i.updateMatrixWorld(),Ad.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ad,i.coordinateSystem,i.reversedDepth),i.reversedDepth?s.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(Ad)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const E_=new Kt,Fo=new Q,Rd=new Q;class OM extends bv{constructor(){super(new gi(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new wt(4,2),this._viewportCount=6,this._viewports=[new kt(2,1,1,1),new kt(0,1,1,1),new kt(3,1,1,1),new kt(1,1,1,1),new kt(3,0,1,1),new kt(1,0,1,1)],this._cubeDirections=[new Q(1,0,0),new Q(-1,0,0),new Q(0,0,1),new Q(0,0,-1),new Q(0,1,0),new Q(0,-1,0)],this._cubeUps=[new Q(0,1,0),new Q(0,1,0),new Q(0,1,0),new Q(0,1,0),new Q(0,0,1),new Q(0,0,-1)]}updateMatrices(e,i=0){const s=this.camera,l=this.matrix,c=e.distance||s.far;c!==s.far&&(s.far=c,s.updateProjectionMatrix()),Fo.setFromMatrixPosition(e.matrixWorld),s.position.copy(Fo),Rd.copy(s.position),Rd.add(this._cubeDirections[i]),s.up.copy(this._cubeUps[i]),s.lookAt(Rd),s.updateMatrixWorld(),l.makeTranslation(-Fo.x,-Fo.y,-Fo.z),E_.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),this._frustum.setFromProjectionMatrix(E_,s.coordinateSystem,s.reversedDepth)}}class PM extends Yh{constructor(e,i,s=0,l=2){super(e,i),this.isPointLight=!0,this.type="PointLight",this.distance=s,this.decay=l,this.shadow=new OM}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,i){return super.copy(e,i),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Zh extends vv{constructor(e=-1,i=1,s=1,l=-1,c=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=c,this.far=d,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,c,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=s-e,d=s+e,h=l+i,m=l-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=p*this.view.offsetX,d=c+p*this.view.width,h-=v*this.view.offsetY,m=h-v*this.view.height}this.projectionMatrix.makeOrthographic(c,d,h,m,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class zM extends bv{constructor(){super(new Zh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class T_ extends Yh{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.target=new Sn,this.shadow=new zM}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class BM extends gi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Kh="\\[\\]\\.:\\/",IM=new RegExp("["+Kh+"]","g"),Qh="[^"+Kh+"]",FM="[^"+Kh.replace("\\.","")+"]",HM=/((?:WC+[\/:])*)/.source.replace("WC",Qh),GM=/(WCOD+)?/.source.replace("WCOD",FM),VM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qh),kM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qh),jM=new RegExp("^"+HM+GM+VM+kM+"$"),XM=["material","materials","bones","map"];class WM{constructor(e,i,s){const l=s||Vt.parseTrackName(i);this._targetGroup=e,this._bindings=e.subscribe_(i,l)}getValue(e,i){this.bind();const s=this._targetGroup.nCachedObjects_,l=this._bindings[s];l!==void 0&&l.getValue(e,i)}setValue(e,i){const s=this._bindings;for(let l=this._targetGroup.nCachedObjects_,c=s.length;l!==c;++l)s[l].setValue(e,i)}bind(){const e=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=e.length;i!==s;++i)e[i].bind()}unbind(){const e=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=e.length;i!==s;++i)e[i].unbind()}}class Vt{constructor(e,i,s){this.path=i,this.parsedPath=s||Vt.parseTrackName(i),this.node=Vt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,i,s){return e&&e.isAnimationObjectGroup?new Vt.Composite(e,i,s):new Vt(e,i,s)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(IM,"")}static parseTrackName(e){const i=jM.exec(e);if(i===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const s={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},l=s.nodeName&&s.nodeName.lastIndexOf(".");if(l!==void 0&&l!==-1){const c=s.nodeName.substring(l+1);XM.indexOf(c)!==-1&&(s.nodeName=s.nodeName.substring(0,l),s.objectName=c)}if(s.propertyName===null||s.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return s}static findNode(e,i){if(i===void 0||i===""||i==="."||i===-1||i===e.name||i===e.uuid)return e;if(e.skeleton){const s=e.skeleton.getBoneByName(i);if(s!==void 0)return s}if(e.children){const s=function(c){for(let d=0;d<c.length;d++){const h=c[d];if(h.name===i||h.uuid===i)return h;const m=s(h.children);if(m)return m}return null},l=s(e.children);if(l)return l}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,i){e[i]=this.targetObject[this.propertyName]}_getValue_array(e,i){const s=this.resolvedProperty;for(let l=0,c=s.length;l!==c;++l)e[i++]=s[l]}_getValue_arrayElement(e,i){e[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,i){this.resolvedProperty.toArray(e,i)}_setValue_direct(e,i){this.targetObject[this.propertyName]=e[i]}_setValue_direct_setNeedsUpdate(e,i){this.targetObject[this.propertyName]=e[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,i){this.targetObject[this.propertyName]=e[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,i){const s=this.resolvedProperty;for(let l=0,c=s.length;l!==c;++l)s[l]=e[i++]}_setValue_array_setNeedsUpdate(e,i){const s=this.resolvedProperty;for(let l=0,c=s.length;l!==c;++l)s[l]=e[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,i){const s=this.resolvedProperty;for(let l=0,c=s.length;l!==c;++l)s[l]=e[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,i){this.resolvedProperty[this.propertyIndex]=e[i]}_setValue_arrayElement_setNeedsUpdate(e,i){this.resolvedProperty[this.propertyIndex]=e[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,i){this.resolvedProperty[this.propertyIndex]=e[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,i){this.resolvedProperty.fromArray(e,i)}_setValue_fromArray_setNeedsUpdate(e,i){this.resolvedProperty.fromArray(e,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,i){this.resolvedProperty.fromArray(e,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,i){this.bind(),this.getValue(e,i)}_setValue_unbound(e,i){this.bind(),this.setValue(e,i)}bind(){let e=this.node;const i=this.parsedPath,s=i.objectName,l=i.propertyName;let c=i.propertyIndex;if(e||(e=Vt.findNode(this.rootNode,i.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(s){let p=i.objectIndex;switch(s){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let v=0;v<e.length;v++)if(e[v].name===p){p=v;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[s]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[s]}if(p!==void 0){if(e[p]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[p]}}const d=e[l];if(d===void 0){const p=i.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+p+"."+l+" but it wasn't found.",e);return}let h=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?h=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(h=this.Versioning.MatrixWorldNeedsUpdate);let m=this.BindingType.Direct;if(c!==void 0){if(l==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[c]!==void 0&&(c=e.morphTargetDictionary[c])}m=this.BindingType.ArrayElement,this.resolvedProperty=d,this.propertyIndex=c}else d.fromArray!==void 0&&d.toArray!==void 0?(m=this.BindingType.HasFromToArray,this.resolvedProperty=d):Array.isArray(d)?(m=this.BindingType.EntireArray,this.resolvedProperty=d):this.propertyName=l;this.getValue=this.GetterByBindingType[m],this.setValue=this.SetterByBindingTypeAndVersioning[m][h]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Vt.Composite=WM;Vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Vt.prototype.GetterByBindingType=[Vt.prototype._getValue_direct,Vt.prototype._getValue_array,Vt.prototype._getValue_arrayElement,Vt.prototype._getValue_toArray];Vt.prototype.SetterByBindingTypeAndVersioning=[[Vt.prototype._setValue_direct,Vt.prototype._setValue_direct_setNeedsUpdate,Vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_array,Vt.prototype._setValue_array_setNeedsUpdate,Vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_arrayElement,Vt.prototype._setValue_arrayElement_setNeedsUpdate,Vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_fromArray,Vt.prototype._setValue_fromArray_setNeedsUpdate,Vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function A_(o,e,i,s){const l=qM(s);switch(i){case ov:return o*e;case zh:return o*e/l.components*l.byteLength;case Bh:return o*e/l.components*l.byteLength;case cv:return o*e*2/l.components*l.byteLength;case Ih:return o*e*2/l.components*l.byteLength;case lv:return o*e*3/l.components*l.byteLength;case Ei:return o*e*4/l.components*l.byteLength;case Fh:return o*e*4/l.components*l.byteLength;case Uc:case Lc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Oc:case Pc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Kd:case Jd:return Math.max(o,16)*Math.max(e,8)/4;case Zd:case Qd:return Math.max(o,8)*Math.max(e,8)/2;case $d:case eh:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case th:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case nh:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case ih:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case ah:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case sh:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case rh:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case oh:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case lh:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case ch:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case uh:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case fh:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case dh:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case hh:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case ph:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case mh:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case gh:case _h:case vh:return Math.ceil(o/4)*Math.ceil(e/4)*16;case xh:case yh:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Sh:case Mh:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function qM(o){switch(o){case Ii:case iv:return{byteLength:1,components:1};case Xo:case av:case Qo:return{byteLength:2,components:1};case Oh:case Ph:return{byteLength:2,components:4};case As:case Lh:case zi:return{byteLength:4,components:1};case sv:case rv:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Nh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Nh);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ev(){let o=null,e=!1,i=null,s=null;function l(c,d){i(c,d),s=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(s=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(c){i=c},setContext:function(c){o=c}}}function YM(o){const e=new WeakMap;function i(h,m){const p=h.array,v=h.usage,_=p.byteLength,y=o.createBuffer();o.bindBuffer(m,y),o.bufferData(m,p,v),h.onUploadCallback();let M;if(p instanceof Float32Array)M=o.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)M=o.HALF_FLOAT;else if(p instanceof Uint16Array)h.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(p instanceof Int16Array)M=o.SHORT;else if(p instanceof Uint32Array)M=o.UNSIGNED_INT;else if(p instanceof Int32Array)M=o.INT;else if(p instanceof Int8Array)M=o.BYTE;else if(p instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:y,type:M,bytesPerElement:p.BYTES_PER_ELEMENT,version:h.version,size:_}}function s(h,m,p){const v=m.array,_=m.updateRanges;if(o.bindBuffer(p,h),_.length===0)o.bufferSubData(p,0,v);else{_.sort((M,A)=>M.start-A.start);let y=0;for(let M=1;M<_.length;M++){const A=_[y],C=_[M];C.start<=A.start+A.count+1?A.count=Math.max(A.count,C.start+C.count-A.start):(++y,_[y]=C)}_.length=y+1;for(let M=0,A=_.length;M<A;M++){const C=_[M];o.bufferSubData(p,C.start*v.BYTES_PER_ELEMENT,v,C.start,C.count)}m.clearUpdateRanges()}m.onUploadCallback()}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function c(h){h.isInterleavedBufferAttribute&&(h=h.data);const m=e.get(h);m&&(o.deleteBuffer(m.buffer),e.delete(h))}function d(h,m){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const v=e.get(h);(!v||v.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const p=e.get(h);if(p===void 0)e.set(h,i(h,m));else if(p.version<h.version){if(p.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(p.buffer,h,m),p.version=h.version}}return{get:l,remove:c,update:d}}var ZM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,KM=`#ifdef USE_ALPHAHASH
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
#endif`,QM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,JM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$M=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,eb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tb=`#ifdef USE_AOMAP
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
#endif`,nb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ib=`#ifdef USE_BATCHING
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
#endif`,ab=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ob=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lb=`#ifdef USE_IRIDESCENCE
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
#endif`,cb=`#ifdef USE_BUMPMAP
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
#endif`,ub=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,db=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,mb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,gb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_b=`#if defined( USE_COLOR_ALPHA )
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
#endif`,vb=`#define PI 3.141592653589793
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
} // validated`,xb=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,yb=`vec3 transformedNormal = objectNormal;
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
#endif`,Sb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Eb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ab=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rb=`#ifdef USE_ENVMAP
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
#endif`,wb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cb=`#ifdef USE_ENVMAP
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
#endif`,Db=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nb=`#ifdef USE_ENVMAP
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
#endif`,Ub=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ob=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zb=`#ifdef USE_GRADIENTMAP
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
}`,Bb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ib=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hb=`uniform bool receiveShadow;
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
#endif`,Gb=`#ifdef USE_ENVMAP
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
#endif`,Vb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wb=`PhysicalMaterial material;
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
#endif`,qb=`struct PhysicalMaterial {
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
}`,Yb=`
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
#endif`,Zb=`#if defined( RE_IndirectDiffuse )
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
#endif`,Kb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$b=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,iE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,aE=`#if defined( USE_POINTS_UV )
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
#endif`,sE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,oE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lE=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uE=`#ifdef USE_MORPHTARGETS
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
#endif`,fE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_E=`#ifdef USE_NORMALMAP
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
#endif`,vE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,SE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ME=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,EE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,TE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,AE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,RE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,CE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,DE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,NE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,UE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,LE=`float getShadowMask() {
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
}`,OE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,PE=`#ifdef USE_SKINNING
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
#endif`,zE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,BE=`#ifdef USE_SKINNING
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
#endif`,IE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,FE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,HE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,GE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,VE=`#ifdef USE_TRANSMISSION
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
#endif`,kE=`#ifdef USE_TRANSMISSION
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
#endif`,jE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,XE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,WE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const YE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ZE=`uniform sampler2D t2D;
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
}`,KE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,QE=`#ifdef ENVMAP_TYPE_CUBE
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
}`,JE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$E=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eT=`#include <common>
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
}`,tT=`#if DEPTH_PACKING == 3200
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
}`,nT=`#define DISTANCE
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
}`,iT=`#define DISTANCE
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
}`,aT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rT=`uniform float scale;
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
}`,oT=`uniform vec3 diffuse;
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
}`,lT=`#include <common>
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
}`,cT=`uniform vec3 diffuse;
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
}`,uT=`#define LAMBERT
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
}`,fT=`#define LAMBERT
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
}`,dT=`#define MATCAP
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
}`,hT=`#define MATCAP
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
}`,pT=`#define NORMAL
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
}`,mT=`#define NORMAL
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
}`,gT=`#define PHONG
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
}`,_T=`#define PHONG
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
}`,vT=`#define STANDARD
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
}`,xT=`#define STANDARD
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
}`,yT=`#define TOON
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
}`,ST=`#define TOON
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
}`,MT=`uniform float size;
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
}`,bT=`uniform vec3 diffuse;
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
}`,ET=`#include <common>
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
}`,TT=`uniform vec3 color;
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
}`,AT=`uniform float rotation;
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
}`,RT=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:ZM,alphahash_pars_fragment:KM,alphamap_fragment:QM,alphamap_pars_fragment:JM,alphatest_fragment:$M,alphatest_pars_fragment:eb,aomap_fragment:tb,aomap_pars_fragment:nb,batching_pars_vertex:ib,batching_vertex:ab,begin_vertex:sb,beginnormal_vertex:rb,bsdfs:ob,iridescence_fragment:lb,bumpmap_pars_fragment:cb,clipping_planes_fragment:ub,clipping_planes_pars_fragment:fb,clipping_planes_pars_vertex:db,clipping_planes_vertex:hb,color_fragment:pb,color_pars_fragment:mb,color_pars_vertex:gb,color_vertex:_b,common:vb,cube_uv_reflection_fragment:xb,defaultnormal_vertex:yb,displacementmap_pars_vertex:Sb,displacementmap_vertex:Mb,emissivemap_fragment:bb,emissivemap_pars_fragment:Eb,colorspace_fragment:Tb,colorspace_pars_fragment:Ab,envmap_fragment:Rb,envmap_common_pars_fragment:wb,envmap_pars_fragment:Cb,envmap_pars_vertex:Db,envmap_physical_pars_fragment:Gb,envmap_vertex:Nb,fog_vertex:Ub,fog_pars_vertex:Lb,fog_fragment:Ob,fog_pars_fragment:Pb,gradientmap_pars_fragment:zb,lightmap_pars_fragment:Bb,lights_lambert_fragment:Ib,lights_lambert_pars_fragment:Fb,lights_pars_begin:Hb,lights_toon_fragment:Vb,lights_toon_pars_fragment:kb,lights_phong_fragment:jb,lights_phong_pars_fragment:Xb,lights_physical_fragment:Wb,lights_physical_pars_fragment:qb,lights_fragment_begin:Yb,lights_fragment_maps:Zb,lights_fragment_end:Kb,logdepthbuf_fragment:Qb,logdepthbuf_pars_fragment:Jb,logdepthbuf_pars_vertex:$b,logdepthbuf_vertex:eE,map_fragment:tE,map_pars_fragment:nE,map_particle_fragment:iE,map_particle_pars_fragment:aE,metalnessmap_fragment:sE,metalnessmap_pars_fragment:rE,morphinstance_vertex:oE,morphcolor_vertex:lE,morphnormal_vertex:cE,morphtarget_pars_vertex:uE,morphtarget_vertex:fE,normal_fragment_begin:dE,normal_fragment_maps:hE,normal_pars_fragment:pE,normal_pars_vertex:mE,normal_vertex:gE,normalmap_pars_fragment:_E,clearcoat_normal_fragment_begin:vE,clearcoat_normal_fragment_maps:xE,clearcoat_pars_fragment:yE,iridescence_pars_fragment:SE,opaque_fragment:ME,packing:bE,premultiplied_alpha_fragment:EE,project_vertex:TE,dithering_fragment:AE,dithering_pars_fragment:RE,roughnessmap_fragment:wE,roughnessmap_pars_fragment:CE,shadowmap_pars_fragment:DE,shadowmap_pars_vertex:NE,shadowmap_vertex:UE,shadowmask_pars_fragment:LE,skinbase_vertex:OE,skinning_pars_vertex:PE,skinning_vertex:zE,skinnormal_vertex:BE,specularmap_fragment:IE,specularmap_pars_fragment:FE,tonemapping_fragment:HE,tonemapping_pars_fragment:GE,transmission_fragment:VE,transmission_pars_fragment:kE,uv_pars_fragment:jE,uv_pars_vertex:XE,uv_vertex:WE,worldpos_vertex:qE,background_vert:YE,background_frag:ZE,backgroundCube_vert:KE,backgroundCube_frag:QE,cube_vert:JE,cube_frag:$E,depth_vert:eT,depth_frag:tT,distanceRGBA_vert:nT,distanceRGBA_frag:iT,equirect_vert:aT,equirect_frag:sT,linedashed_vert:rT,linedashed_frag:oT,meshbasic_vert:lT,meshbasic_frag:cT,meshlambert_vert:uT,meshlambert_frag:fT,meshmatcap_vert:dT,meshmatcap_frag:hT,meshnormal_vert:pT,meshnormal_frag:mT,meshphong_vert:gT,meshphong_frag:_T,meshphysical_vert:vT,meshphysical_frag:xT,meshtoon_vert:yT,meshtoon_frag:ST,points_vert:MT,points_frag:bT,shadow_vert:ET,shadow_frag:TT,sprite_vert:AT,sprite_frag:RT},Oe={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},envMapRotation:{value:new dt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},Li={basic:{uniforms:In([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:In([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Rt(0)}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:In([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:In([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:In([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new Rt(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:In([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:In([Oe.points,Oe.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:In([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:In([Oe.common,Oe.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:In([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:In([Oe.sprite,Oe.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new dt}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distanceRGBA:{uniforms:In([Oe.common,Oe.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distanceRGBA_vert,fragmentShader:ht.distanceRGBA_frag},shadow:{uniforms:In([Oe.lights,Oe.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};Li.physical={uniforms:In([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};const Cc={r:0,b:0,g:0},vs=new Ai,wT=new Kt;function CT(o,e,i,s,l,c,d){const h=new Rt(0);let m=c===!0?0:1,p,v,_=null,y=0,M=null;function A(U){let N=U.isScene===!0?U.background:null;return N&&N.isTexture&&(N=(U.backgroundBlurriness>0?i:e).get(N)),N}function C(U){let N=!1;const k=A(U);k===null?g(h,m):k&&k.isColor&&(g(k,1),N=!0);const H=o.xr.getEnvironmentBlendMode();H==="additive"?s.buffers.color.setClear(0,0,0,1,d):H==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,d),(o.autoClear||N)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function b(U,N){const k=A(N);k&&(k.isCubeTexture||k.mapping===Hc)?(v===void 0&&(v=new mn(new Ya(1,1,1),new qa({name:"BackgroundCubeMaterial",uniforms:Pr(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(H,B,X){this.matrixWorld.copyPosition(X.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(v)),vs.copy(N.backgroundRotation),vs.x*=-1,vs.y*=-1,vs.z*=-1,k.isCubeTexture&&k.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),v.material.uniforms.envMap.value=k,v.material.uniforms.flipEnvMap.value=k.isCubeTexture&&k.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(wT.makeRotationFromEuler(vs)),v.material.toneMapped=Nt.getTransfer(k.colorSpace)!==Gt,(_!==k||y!==k.version||M!==o.toneMapping)&&(v.material.needsUpdate=!0,_=k,y=k.version,M=o.toneMapping),v.layers.enableAll(),U.unshift(v,v.geometry,v.material,0,0,null)):k&&k.isTexture&&(p===void 0&&(p=new mn(new Gc(2,2),new qa({name:"BackgroundMaterial",uniforms:Pr(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:Wa,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(p)),p.material.uniforms.t2D.value=k,p.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,p.material.toneMapped=Nt.getTransfer(k.colorSpace)!==Gt,k.matrixAutoUpdate===!0&&k.updateMatrix(),p.material.uniforms.uvTransform.value.copy(k.matrix),(_!==k||y!==k.version||M!==o.toneMapping)&&(p.material.needsUpdate=!0,_=k,y=k.version,M=o.toneMapping),p.layers.enableAll(),U.unshift(p,p.geometry,p.material,0,0,null))}function g(U,N){U.getRGB(Cc,_v(o)),s.buffers.color.setClear(Cc.r,Cc.g,Cc.b,N,d)}function I(){v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return h},setClearColor:function(U,N=1){h.set(U),m=N,g(h,m)},getClearAlpha:function(){return m},setClearAlpha:function(U){m=U,g(h,m)},render:C,addToRenderList:b,dispose:I}}function DT(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=y(null);let c=l,d=!1;function h(E,F,V,J,ee){let ce=!1;const O=_(J,V,F);c!==O&&(c=O,p(c.object)),ce=M(E,J,V,ee),ce&&A(E,J,V,ee),ee!==null&&e.update(ee,o.ELEMENT_ARRAY_BUFFER),(ce||d)&&(d=!1,N(E,F,V,J),ee!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(ee).buffer))}function m(){return o.createVertexArray()}function p(E){return o.bindVertexArray(E)}function v(E){return o.deleteVertexArray(E)}function _(E,F,V){const J=V.wireframe===!0;let ee=s[E.id];ee===void 0&&(ee={},s[E.id]=ee);let ce=ee[F.id];ce===void 0&&(ce={},ee[F.id]=ce);let O=ce[J];return O===void 0&&(O=y(m()),ce[J]=O),O}function y(E){const F=[],V=[],J=[];for(let ee=0;ee<i;ee++)F[ee]=0,V[ee]=0,J[ee]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:V,attributeDivisors:J,object:E,attributes:{},index:null}}function M(E,F,V,J){const ee=c.attributes,ce=F.attributes;let O=0;const $=V.getAttributes();for(const q in $)if($[q].location>=0){const Me=ee[q];let z=ce[q];if(z===void 0&&(q==="instanceMatrix"&&E.instanceMatrix&&(z=E.instanceMatrix),q==="instanceColor"&&E.instanceColor&&(z=E.instanceColor)),Me===void 0||Me.attribute!==z||z&&Me.data!==z.data)return!0;O++}return c.attributesNum!==O||c.index!==J}function A(E,F,V,J){const ee={},ce=F.attributes;let O=0;const $=V.getAttributes();for(const q in $)if($[q].location>=0){let Me=ce[q];Me===void 0&&(q==="instanceMatrix"&&E.instanceMatrix&&(Me=E.instanceMatrix),q==="instanceColor"&&E.instanceColor&&(Me=E.instanceColor));const z={};z.attribute=Me,Me&&Me.data&&(z.data=Me.data),ee[q]=z,O++}c.attributes=ee,c.attributesNum=O,c.index=J}function C(){const E=c.newAttributes;for(let F=0,V=E.length;F<V;F++)E[F]=0}function b(E){g(E,0)}function g(E,F){const V=c.newAttributes,J=c.enabledAttributes,ee=c.attributeDivisors;V[E]=1,J[E]===0&&(o.enableVertexAttribArray(E),J[E]=1),ee[E]!==F&&(o.vertexAttribDivisor(E,F),ee[E]=F)}function I(){const E=c.newAttributes,F=c.enabledAttributes;for(let V=0,J=F.length;V<J;V++)F[V]!==E[V]&&(o.disableVertexAttribArray(V),F[V]=0)}function U(E,F,V,J,ee,ce,O){O===!0?o.vertexAttribIPointer(E,F,V,ee,ce):o.vertexAttribPointer(E,F,V,J,ee,ce)}function N(E,F,V,J){C();const ee=J.attributes,ce=V.getAttributes(),O=F.defaultAttributeValues;for(const $ in ce){const q=ce[$];if(q.location>=0){let ve=ee[$];if(ve===void 0&&($==="instanceMatrix"&&E.instanceMatrix&&(ve=E.instanceMatrix),$==="instanceColor"&&E.instanceColor&&(ve=E.instanceColor)),ve!==void 0){const Me=ve.normalized,z=ve.itemSize,se=e.get(ve);if(se===void 0)continue;const ye=se.buffer,Ae=se.type,Ne=se.bytesPerElement,ie=Ae===o.INT||Ae===o.UNSIGNED_INT||ve.gpuType===Lh;if(ve.isInterleavedBufferAttribute){const fe=ve.data,Re=fe.stride,Be=ve.offset;if(fe.isInstancedInterleavedBuffer){for(let ke=0;ke<q.locationSize;ke++)g(q.location+ke,fe.meshPerAttribute);E.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let ke=0;ke<q.locationSize;ke++)b(q.location+ke);o.bindBuffer(o.ARRAY_BUFFER,ye);for(let ke=0;ke<q.locationSize;ke++)U(q.location+ke,z/q.locationSize,Ae,Me,Re*Ne,(Be+z/q.locationSize*ke)*Ne,ie)}else{if(ve.isInstancedBufferAttribute){for(let fe=0;fe<q.locationSize;fe++)g(q.location+fe,ve.meshPerAttribute);E.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let fe=0;fe<q.locationSize;fe++)b(q.location+fe);o.bindBuffer(o.ARRAY_BUFFER,ye);for(let fe=0;fe<q.locationSize;fe++)U(q.location+fe,z/q.locationSize,Ae,Me,z*Ne,z/q.locationSize*fe*Ne,ie)}}else if(O!==void 0){const Me=O[$];if(Me!==void 0)switch(Me.length){case 2:o.vertexAttrib2fv(q.location,Me);break;case 3:o.vertexAttrib3fv(q.location,Me);break;case 4:o.vertexAttrib4fv(q.location,Me);break;default:o.vertexAttrib1fv(q.location,Me)}}}}I()}function k(){X();for(const E in s){const F=s[E];for(const V in F){const J=F[V];for(const ee in J)v(J[ee].object),delete J[ee];delete F[V]}delete s[E]}}function H(E){if(s[E.id]===void 0)return;const F=s[E.id];for(const V in F){const J=F[V];for(const ee in J)v(J[ee].object),delete J[ee];delete F[V]}delete s[E.id]}function B(E){for(const F in s){const V=s[F];if(V[E.id]===void 0)continue;const J=V[E.id];for(const ee in J)v(J[ee].object),delete J[ee];delete V[E.id]}}function X(){S(),d=!0,c!==l&&(c=l,p(c.object))}function S(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:X,resetDefaultState:S,dispose:k,releaseStatesOfGeometry:H,releaseStatesOfProgram:B,initAttributes:C,enableAttribute:b,disableUnusedAttributes:I}}function NT(o,e,i){let s;function l(p){s=p}function c(p,v){o.drawArrays(s,p,v),i.update(v,s,1)}function d(p,v,_){_!==0&&(o.drawArraysInstanced(s,p,v,_),i.update(v,s,_))}function h(p,v,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,p,0,v,0,_);let M=0;for(let A=0;A<_;A++)M+=v[A];i.update(M,s,1)}function m(p,v,_,y){if(_===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let A=0;A<p.length;A++)d(p[A],v[A],y[A]);else{M.multiDrawArraysInstancedWEBGL(s,p,0,v,0,y,0,_);let A=0;for(let C=0;C<_;C++)A+=v[C]*y[C];i.update(A,s,1)}}this.setMode=l,this.render=c,this.renderInstances=d,this.renderMultiDraw=h,this.renderMultiDrawInstances=m}function UT(o,e,i,s){let l;function c(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const B=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(B){return!(B!==Ei&&s.convert(B)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(B){const X=B===Qo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(B!==Ii&&s.convert(B)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&B!==zi&&!X)}function m(B){if(B==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";B="mediump"}return B==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=i.precision!==void 0?i.precision:"highp";const v=m(p);v!==p&&(console.warn("THREE.WebGLRenderer:",p,"not supported, using",v,"instead."),p=v);const _=i.logarithmicDepthBuffer===!0,y=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),A=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=o.getParameter(o.MAX_TEXTURE_SIZE),b=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),g=o.getParameter(o.MAX_VERTEX_ATTRIBS),I=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),U=o.getParameter(o.MAX_VARYING_VECTORS),N=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),k=A>0,H=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:m,textureFormatReadable:d,textureTypeReadable:h,precision:p,logarithmicDepthBuffer:_,reversedDepthBuffer:y,maxTextures:M,maxVertexTextures:A,maxTextureSize:C,maxCubemapSize:b,maxAttributes:g,maxVertexUniforms:I,maxVaryings:U,maxFragmentUniforms:N,vertexTextures:k,maxSamples:H}}function LT(o){const e=this;let i=null,s=0,l=!1,c=!1;const d=new ys,h=new dt,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(_,y){const M=_.length!==0||y||s!==0||l;return l=y,s=_.length,M},this.beginShadows=function(){c=!0,v(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(_,y){i=v(_,y,0)},this.setState=function(_,y,M){const A=_.clippingPlanes,C=_.clipIntersection,b=_.clipShadows,g=o.get(_);if(!l||A===null||A.length===0||c&&!b)c?v(null):p();else{const I=c?0:s,U=I*4;let N=g.clippingState||null;m.value=N,N=v(A,y,U,M);for(let k=0;k!==U;++k)N[k]=i[k];g.clippingState=N,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=I}};function p(){m.value!==i&&(m.value=i,m.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function v(_,y,M,A){const C=_!==null?_.length:0;let b=null;if(C!==0){if(b=m.value,A!==!0||b===null){const g=M+C*4,I=y.matrixWorldInverse;h.getNormalMatrix(I),(b===null||b.length<g)&&(b=new Float32Array(g));for(let U=0,N=M;U!==C;++U,N+=4)d.copy(_[U]).applyMatrix4(I,h),d.normal.toArray(b,N),b[N+3]=d.constant}m.value=b,m.needsUpdate=!0}return e.numPlanes=C,e.numIntersection=0,b}}function OT(o){let e=new WeakMap;function i(d,h){return h===Xd?d.mapping=Ur:h===Wd&&(d.mapping=Lr),d}function s(d){if(d&&d.isTexture){const h=d.mapping;if(h===Xd||h===Wd)if(e.has(d)){const m=e.get(d).texture;return i(m,d.mapping)}else{const m=d.image;if(m&&m.height>0){const p=new MM(m.height);return p.fromEquirectangularTexture(o,d),e.set(d,p),d.addEventListener("dispose",l),i(p.texture,d.mapping)}else return null}}return d}function l(d){const h=d.target;h.removeEventListener("dispose",l);const m=e.get(h);m!==void 0&&(e.delete(h),m.dispose())}function c(){e=new WeakMap}return{get:s,dispose:c}}const wr=4,R_=[.125,.215,.35,.446,.526,.582],bs=20,wd=new Zh,w_=new Rt;let Cd=null,Dd=0,Nd=0,Ud=!1;const Ss=(1+Math.sqrt(5))/2,Er=1/Ss,C_=[new Q(-Ss,Er,0),new Q(Ss,Er,0),new Q(-Er,0,Ss),new Q(Er,0,Ss),new Q(0,Ss,-Er),new Q(0,Ss,Er),new Q(-1,1,-1),new Q(1,1,-1),new Q(-1,1,1),new Q(1,1,1)],PT=new Q;class Eh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,s=.1,l=100,c={}){const{size:d=256,position:h=PT}=c;Cd=this._renderer.getRenderTarget(),Dd=this._renderer.getActiveCubeFace(),Nd=this._renderer.getActiveMipmapLevel(),Ud=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(d);const m=this._allocateTargets();return m.depthBuffer=!0,this._sceneToCubeUV(e,s,l,m,h),i>0&&this._blur(m,0,0,i),this._applyPMREM(m),this._cleanup(m),m}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=U_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=N_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Cd,Dd,Nd),this._renderer.xr.enabled=Ud,e.scissorTest=!1,Dc(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===Ur||e.mapping===Lr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Cd=this._renderer.getRenderTarget(),Dd=this._renderer.getActiveCubeFace(),Nd=this._renderer.getActiveMipmapLevel(),Ud=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:Pi,minFilter:Pi,generateMipmaps:!1,type:Qo,format:Ei,colorSpace:Or,depthBuffer:!1},l=D_(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=D_(e,i,s);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zT(c)),this._blurMaterial=BT(c,e,i)}return l}_compileMaterial(e){const i=new mn(this._lodPlanes[0],e);this._renderer.compile(i,wd)}_sceneToCubeUV(e,i,s,l,c){const m=new gi(90,1,i,s),p=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],_=this._renderer,y=_.autoClear,M=_.toneMapping;_.getClearColor(w_),_.toneMapping=Xa,_.autoClear=!1,_.state.buffers.depth.getReversed()&&(_.setRenderTarget(l),_.clearDepth(),_.setRenderTarget(null));const C=new kh({name:"PMREM.Background",side:Fn,depthWrite:!1,depthTest:!1}),b=new mn(new Ya,C);let g=!1;const I=e.background;I?I.isColor&&(C.color.copy(I),e.background=null,g=!0):(C.color.copy(w_),g=!0);for(let U=0;U<6;U++){const N=U%3;N===0?(m.up.set(0,p[U],0),m.position.set(c.x,c.y,c.z),m.lookAt(c.x+v[U],c.y,c.z)):N===1?(m.up.set(0,0,p[U]),m.position.set(c.x,c.y,c.z),m.lookAt(c.x,c.y+v[U],c.z)):(m.up.set(0,p[U],0),m.position.set(c.x,c.y,c.z),m.lookAt(c.x,c.y,c.z+v[U]));const k=this._cubeSize;Dc(l,N*k,U>2?k:0,k,k),_.setRenderTarget(l),g&&_.render(b,m),_.render(e,m)}b.geometry.dispose(),b.material.dispose(),_.toneMapping=M,_.autoClear=y,e.background=I}_textureToCubeUV(e,i){const s=this._renderer,l=e.mapping===Ur||e.mapping===Lr;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=U_()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=N_());const c=l?this._cubemapMaterial:this._equirectMaterial,d=new mn(this._lodPlanes[0],c),h=c.uniforms;h.envMap.value=e;const m=this._cubeSize;Dc(i,0,0,3*m,2*m),s.setRenderTarget(i),s.render(d,wd)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let c=1;c<l;c++){const d=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),h=C_[(l-c-1)%C_.length];this._blur(e,c-1,c,d,h)}i.autoClear=s}_blur(e,i,s,l,c){const d=this._pingPongRenderTarget;this._halfBlur(e,d,i,s,l,"latitudinal",c),this._halfBlur(d,e,s,s,l,"longitudinal",c)}_halfBlur(e,i,s,l,c,d,h){const m=this._renderer,p=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,_=new mn(this._lodPlanes[l],p),y=p.uniforms,M=this._sizeLods[s]-1,A=isFinite(c)?Math.PI/(2*M):2*Math.PI/(2*bs-1),C=c/A,b=isFinite(c)?1+Math.floor(v*C):bs;b>bs&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${b} samples when the maximum is set to ${bs}`);const g=[];let I=0;for(let B=0;B<bs;++B){const X=B/C,S=Math.exp(-X*X/2);g.push(S),B===0?I+=S:B<b&&(I+=2*S)}for(let B=0;B<g.length;B++)g[B]=g[B]/I;y.envMap.value=e.texture,y.samples.value=b,y.weights.value=g,y.latitudinal.value=d==="latitudinal",h&&(y.poleAxis.value=h);const{_lodMax:U}=this;y.dTheta.value=A,y.mipInt.value=U-s;const N=this._sizeLods[l],k=3*N*(l>U-wr?l-U+wr:0),H=4*(this._cubeSize-N);Dc(i,k,H,3*N,2*N),m.setRenderTarget(i),m.render(_,wd)}}function zT(o){const e=[],i=[],s=[];let l=o;const c=o-wr+1+R_.length;for(let d=0;d<c;d++){const h=Math.pow(2,l);i.push(h);let m=1/h;d>o-wr?m=R_[d-o+wr-1]:d===0&&(m=0),s.push(m);const p=1/(h-2),v=-p,_=1+p,y=[v,v,_,v,_,_,v,v,_,_,v,_],M=6,A=6,C=3,b=2,g=1,I=new Float32Array(C*A*M),U=new Float32Array(b*A*M),N=new Float32Array(g*A*M);for(let H=0;H<M;H++){const B=H%3*2/3-1,X=H>2?0:-1,S=[B,X,0,B+2/3,X,0,B+2/3,X+1,0,B,X,0,B+2/3,X+1,0,B,X+1,0];I.set(S,C*A*H),U.set(y,b*A*H);const E=[H,H,H,H,H,H];N.set(E,g*A*H)}const k=new Fi;k.setAttribute("position",new Ti(I,C)),k.setAttribute("uv",new Ti(U,b)),k.setAttribute("faceIndex",new Ti(N,g)),e.push(k),l>wr&&l--}return{lodPlanes:e,sizeLods:i,sigmas:s}}function D_(o,e,i){const s=new Rs(o,e,i);return s.texture.mapping=Hc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function Dc(o,e,i,s,l){o.viewport.set(e,i,s,l),o.scissor.set(e,i,s,l)}function BT(o,e,i){const s=new Float32Array(bs),l=new Q(0,1,0);return new qa({name:"SphericalGaussianBlur",defines:{n:bs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Jh(),fragmentShader:`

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
		`,blending:ja,depthTest:!1,depthWrite:!1})}function N_(){return new qa({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jh(),fragmentShader:`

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
		`,blending:ja,depthTest:!1,depthWrite:!1})}function U_(){return new qa({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ja,depthTest:!1,depthWrite:!1})}function Jh(){return`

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
	`}function IT(o){let e=new WeakMap,i=null;function s(h){if(h&&h.isTexture){const m=h.mapping,p=m===Xd||m===Wd,v=m===Ur||m===Lr;if(p||v){let _=e.get(h);const y=_!==void 0?_.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==y)return i===null&&(i=new Eh(o)),_=p?i.fromEquirectangular(h,_):i.fromCubemap(h,_),_.texture.pmremVersion=h.pmremVersion,e.set(h,_),_.texture;if(_!==void 0)return _.texture;{const M=h.image;return p&&M&&M.height>0||v&&M&&l(M)?(i===null&&(i=new Eh(o)),_=p?i.fromEquirectangular(h):i.fromCubemap(h),_.texture.pmremVersion=h.pmremVersion,e.set(h,_),h.addEventListener("dispose",c),_.texture):null}}}return h}function l(h){let m=0;const p=6;for(let v=0;v<p;v++)h[v]!==void 0&&m++;return m===p}function c(h){const m=h.target;m.removeEventListener("dispose",c);const p=e.get(m);p!==void 0&&(e.delete(m),p.dispose())}function d(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function FT(o){const e={};function i(s){if(e[s]!==void 0)return e[s];let l;switch(s){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(s)}return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&Ko("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function HT(o,e,i,s){const l={},c=new WeakMap;function d(_){const y=_.target;y.index!==null&&e.remove(y.index);for(const A in y.attributes)e.remove(y.attributes[A]);y.removeEventListener("dispose",d),delete l[y.id];const M=c.get(y);M&&(e.remove(M),c.delete(y)),s.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,i.memory.geometries--}function h(_,y){return l[y.id]===!0||(y.addEventListener("dispose",d),l[y.id]=!0,i.memory.geometries++),y}function m(_){const y=_.attributes;for(const M in y)e.update(y[M],o.ARRAY_BUFFER)}function p(_){const y=[],M=_.index,A=_.attributes.position;let C=0;if(M!==null){const I=M.array;C=M.version;for(let U=0,N=I.length;U<N;U+=3){const k=I[U+0],H=I[U+1],B=I[U+2];y.push(k,H,H,B,B,k)}}else if(A!==void 0){const I=A.array;C=A.version;for(let U=0,N=I.length/3-1;U<N;U+=3){const k=U+0,H=U+1,B=U+2;y.push(k,H,H,B,B,k)}}else return;const b=new(fv(y)?gv:mv)(y,1);b.version=C;const g=c.get(_);g&&e.remove(g),c.set(_,b)}function v(_){const y=c.get(_);if(y){const M=_.index;M!==null&&y.version<M.version&&p(_)}else p(_);return c.get(_)}return{get:h,update:m,getWireframeAttribute:v}}function GT(o,e,i){let s;function l(y){s=y}let c,d;function h(y){c=y.type,d=y.bytesPerElement}function m(y,M){o.drawElements(s,M,c,y*d),i.update(M,s,1)}function p(y,M,A){A!==0&&(o.drawElementsInstanced(s,M,c,y*d,A),i.update(M,s,A))}function v(y,M,A){if(A===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,M,0,c,y,0,A);let b=0;for(let g=0;g<A;g++)b+=M[g];i.update(b,s,1)}function _(y,M,A,C){if(A===0)return;const b=e.get("WEBGL_multi_draw");if(b===null)for(let g=0;g<y.length;g++)p(y[g]/d,M[g],C[g]);else{b.multiDrawElementsInstancedWEBGL(s,M,0,c,y,0,C,0,A);let g=0;for(let I=0;I<A;I++)g+=M[I]*C[I];i.update(g,s,1)}}this.setMode=l,this.setIndex=h,this.render=m,this.renderInstances=p,this.renderMultiDraw=v,this.renderMultiDrawInstances=_}function VT(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(c,d,h){switch(i.calls++,d){case o.TRIANGLES:i.triangles+=h*(c/3);break;case o.LINES:i.lines+=h*(c/2);break;case o.LINE_STRIP:i.lines+=h*(c-1);break;case o.LINE_LOOP:i.lines+=h*c;break;case o.POINTS:i.points+=h*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function kT(o,e,i){const s=new WeakMap,l=new kt;function c(d,h,m){const p=d.morphTargetInfluences,v=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,_=v!==void 0?v.length:0;let y=s.get(h);if(y===void 0||y.count!==_){let S=function(){B.dispose(),s.delete(h),h.removeEventListener("dispose",S)};y!==void 0&&y.texture.dispose();const M=h.morphAttributes.position!==void 0,A=h.morphAttributes.normal!==void 0,C=h.morphAttributes.color!==void 0,b=h.morphAttributes.position||[],g=h.morphAttributes.normal||[],I=h.morphAttributes.color||[];let U=0;M===!0&&(U=1),A===!0&&(U=2),C===!0&&(U=3);let N=h.attributes.position.count*U,k=1;N>e.maxTextureSize&&(k=Math.ceil(N/e.maxTextureSize),N=e.maxTextureSize);const H=new Float32Array(N*k*4*_),B=new dv(H,N,k,_);B.type=zi,B.needsUpdate=!0;const X=U*4;for(let E=0;E<_;E++){const F=b[E],V=g[E],J=I[E],ee=N*k*4*E;for(let ce=0;ce<F.count;ce++){const O=ce*X;M===!0&&(l.fromBufferAttribute(F,ce),H[ee+O+0]=l.x,H[ee+O+1]=l.y,H[ee+O+2]=l.z,H[ee+O+3]=0),A===!0&&(l.fromBufferAttribute(V,ce),H[ee+O+4]=l.x,H[ee+O+5]=l.y,H[ee+O+6]=l.z,H[ee+O+7]=0),C===!0&&(l.fromBufferAttribute(J,ce),H[ee+O+8]=l.x,H[ee+O+9]=l.y,H[ee+O+10]=l.z,H[ee+O+11]=J.itemSize===4?l.w:1)}}y={count:_,texture:B,size:new wt(N,k)},s.set(h,y),h.addEventListener("dispose",S)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)m.getUniforms().setValue(o,"morphTexture",d.morphTexture,i);else{let M=0;for(let C=0;C<p.length;C++)M+=p[C];const A=h.morphTargetsRelative?1:1-M;m.getUniforms().setValue(o,"morphTargetBaseInfluence",A),m.getUniforms().setValue(o,"morphTargetInfluences",p)}m.getUniforms().setValue(o,"morphTargetsTexture",y.texture,i),m.getUniforms().setValue(o,"morphTargetsTextureSize",y.size)}return{update:c}}function jT(o,e,i,s){let l=new WeakMap;function c(m){const p=s.render.frame,v=m.geometry,_=e.get(m,v);if(l.get(_)!==p&&(e.update(_),l.set(_,p)),m.isInstancedMesh&&(m.hasEventListener("dispose",h)===!1&&m.addEventListener("dispose",h),l.get(m)!==p&&(i.update(m.instanceMatrix,o.ARRAY_BUFFER),m.instanceColor!==null&&i.update(m.instanceColor,o.ARRAY_BUFFER),l.set(m,p))),m.isSkinnedMesh){const y=m.skeleton;l.get(y)!==p&&(y.update(),l.set(y,p))}return _}function d(){l=new WeakMap}function h(m){const p=m.target;p.removeEventListener("dispose",h),i.remove(p.instanceMatrix),p.instanceColor!==null&&i.remove(p.instanceColor)}return{update:c,dispose:d}}const Tv=new Un,L_=new Sv(1,1),Av=new dv,Rv=new aM,wv=new xv,O_=[],P_=[],z_=new Float32Array(16),B_=new Float32Array(9),I_=new Float32Array(4);function Fr(o,e,i){const s=o[0];if(s<=0||s>0)return o;const l=e*i;let c=O_[l];if(c===void 0&&(c=new Float32Array(l),O_[l]=c),e!==0){s.toArray(c,0);for(let d=1,h=0;d!==e;++d)h+=i,o[d].toArray(c,h)}return c}function gn(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function _n(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function Vc(o,e){let i=P_[e];i===void 0&&(i=new Int32Array(e),P_[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function XT(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function WT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(gn(i,e))return;o.uniform2fv(this.addr,e),_n(i,e)}}function qT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(gn(i,e))return;o.uniform3fv(this.addr,e),_n(i,e)}}function YT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(gn(i,e))return;o.uniform4fv(this.addr,e),_n(i,e)}}function ZT(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(gn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),_n(i,e)}else{if(gn(i,s))return;I_.set(s),o.uniformMatrix2fv(this.addr,!1,I_),_n(i,s)}}function KT(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(gn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),_n(i,e)}else{if(gn(i,s))return;B_.set(s),o.uniformMatrix3fv(this.addr,!1,B_),_n(i,s)}}function QT(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(gn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),_n(i,e)}else{if(gn(i,s))return;z_.set(s),o.uniformMatrix4fv(this.addr,!1,z_),_n(i,s)}}function JT(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function $T(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(gn(i,e))return;o.uniform2iv(this.addr,e),_n(i,e)}}function eA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(gn(i,e))return;o.uniform3iv(this.addr,e),_n(i,e)}}function tA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(gn(i,e))return;o.uniform4iv(this.addr,e),_n(i,e)}}function nA(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function iA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(gn(i,e))return;o.uniform2uiv(this.addr,e),_n(i,e)}}function aA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(gn(i,e))return;o.uniform3uiv(this.addr,e),_n(i,e)}}function sA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(gn(i,e))return;o.uniform4uiv(this.addr,e),_n(i,e)}}function rA(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let c;this.type===o.SAMPLER_2D_SHADOW?(L_.compareFunction=uv,c=L_):c=Tv,i.setTexture2D(e||c,l)}function oA(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||Rv,l)}function lA(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(e||wv,l)}function cA(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||Av,l)}function uA(o){switch(o){case 5126:return XT;case 35664:return WT;case 35665:return qT;case 35666:return YT;case 35674:return ZT;case 35675:return KT;case 35676:return QT;case 5124:case 35670:return JT;case 35667:case 35671:return $T;case 35668:case 35672:return eA;case 35669:case 35673:return tA;case 5125:return nA;case 36294:return iA;case 36295:return aA;case 36296:return sA;case 35678:case 36198:case 36298:case 36306:case 35682:return rA;case 35679:case 36299:case 36307:return oA;case 35680:case 36300:case 36308:case 36293:return lA;case 36289:case 36303:case 36311:case 36292:return cA}}function fA(o,e){o.uniform1fv(this.addr,e)}function dA(o,e){const i=Fr(e,this.size,2);o.uniform2fv(this.addr,i)}function hA(o,e){const i=Fr(e,this.size,3);o.uniform3fv(this.addr,i)}function pA(o,e){const i=Fr(e,this.size,4);o.uniform4fv(this.addr,i)}function mA(o,e){const i=Fr(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function gA(o,e){const i=Fr(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function _A(o,e){const i=Fr(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function vA(o,e){o.uniform1iv(this.addr,e)}function xA(o,e){o.uniform2iv(this.addr,e)}function yA(o,e){o.uniform3iv(this.addr,e)}function SA(o,e){o.uniform4iv(this.addr,e)}function MA(o,e){o.uniform1uiv(this.addr,e)}function bA(o,e){o.uniform2uiv(this.addr,e)}function EA(o,e){o.uniform3uiv(this.addr,e)}function TA(o,e){o.uniform4uiv(this.addr,e)}function AA(o,e,i){const s=this.cache,l=e.length,c=Vc(i,l);gn(s,c)||(o.uniform1iv(this.addr,c),_n(s,c));for(let d=0;d!==l;++d)i.setTexture2D(e[d]||Tv,c[d])}function RA(o,e,i){const s=this.cache,l=e.length,c=Vc(i,l);gn(s,c)||(o.uniform1iv(this.addr,c),_n(s,c));for(let d=0;d!==l;++d)i.setTexture3D(e[d]||Rv,c[d])}function wA(o,e,i){const s=this.cache,l=e.length,c=Vc(i,l);gn(s,c)||(o.uniform1iv(this.addr,c),_n(s,c));for(let d=0;d!==l;++d)i.setTextureCube(e[d]||wv,c[d])}function CA(o,e,i){const s=this.cache,l=e.length,c=Vc(i,l);gn(s,c)||(o.uniform1iv(this.addr,c),_n(s,c));for(let d=0;d!==l;++d)i.setTexture2DArray(e[d]||Av,c[d])}function DA(o){switch(o){case 5126:return fA;case 35664:return dA;case 35665:return hA;case 35666:return pA;case 35674:return mA;case 35675:return gA;case 35676:return _A;case 5124:case 35670:return vA;case 35667:case 35671:return xA;case 35668:case 35672:return yA;case 35669:case 35673:return SA;case 5125:return MA;case 36294:return bA;case 36295:return EA;case 36296:return TA;case 35678:case 36198:case 36298:case 36306:case 35682:return AA;case 35679:case 36299:case 36307:return RA;case 35680:case 36300:case 36308:case 36293:return wA;case 36289:case 36303:case 36311:case 36292:return CA}}class NA{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=uA(i.type)}}class UA{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=DA(i.type)}}class LA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let c=0,d=l.length;c!==d;++c){const h=l[c];h.setValue(e,i[h.id],s)}}}const Ld=/(\w+)(\])?(\[|\.)?/g;function F_(o,e){o.seq.push(e),o.map[e.id]=e}function OA(o,e,i){const s=o.name,l=s.length;for(Ld.lastIndex=0;;){const c=Ld.exec(s),d=Ld.lastIndex;let h=c[1];const m=c[2]==="]",p=c[3];if(m&&(h=h|0),p===void 0||p==="["&&d+2===l){F_(i,p===void 0?new NA(h,o,e):new UA(h,o,e));break}else{let _=i.map[h];_===void 0&&(_=new LA(h),F_(i,_)),i=_}}}class zc{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const c=e.getActiveUniform(i,l),d=e.getUniformLocation(i,c.name);OA(c,d,this)}}setValue(e,i,s,l){const c=this.map[i];c!==void 0&&c.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let c=0,d=i.length;c!==d;++c){const h=i[c],m=s[h.id];m.needsUpdate!==!1&&h.setValue(e,m.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,c=e.length;l!==c;++l){const d=e[l];d.id in i&&s.push(d)}return s}}function H_(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const PA=37297;let zA=0;function BA(o,e){const i=o.split(`
`),s=[],l=Math.max(e-6,0),c=Math.min(e+6,i.length);for(let d=l;d<c;d++){const h=d+1;s.push(`${h===e?">":" "} ${h}: ${i[d]}`)}return s.join(`
`)}const G_=new dt;function IA(o){Nt._getMatrix(G_,Nt.workingColorSpace,o);const e=`mat3( ${G_.elements.map(i=>i.toFixed(4))} )`;switch(Nt.getTransfer(o)){case Bc:return[e,"LinearTransferOETF"];case Gt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function V_(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),c=(o.getShaderInfoLog(e)||"").trim();if(s&&c==="")return"";const d=/ERROR: 0:(\d+)/.exec(c);if(d){const h=parseInt(d[1]);return i.toUpperCase()+`

`+c+`

`+BA(o.getShaderSource(e),h)}else return c}function FA(o,e){const i=IA(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function HA(o,e){let i;switch(e){case v1:i="Linear";break;case x1:i="Reinhard";break;case y1:i="Cineon";break;case tv:i="ACESFilmic";break;case M1:i="AgX";break;case b1:i="Neutral";break;case S1:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Nc=new Q;function GA(){Nt.getLuminanceCoefficients(Nc);const o=Nc.x.toFixed(4),e=Nc.y.toFixed(4),i=Nc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function VA(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vo).join(`
`)}function kA(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function jA(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const c=o.getActiveAttrib(e,l),d=c.name;let h=1;c.type===o.FLOAT_MAT2&&(h=2),c.type===o.FLOAT_MAT3&&(h=3),c.type===o.FLOAT_MAT4&&(h=4),i[d]={type:c.type,location:o.getAttribLocation(e,d),locationSize:h}}return i}function Vo(o){return o!==""}function k_(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function j_(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const XA=/^[ \t]*#include +<([\w\d./]+)>/gm;function Th(o){return o.replace(XA,qA)}const WA=new Map;function qA(o,e){let i=ht[e];if(i===void 0){const s=WA.get(e);if(s!==void 0)i=ht[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return Th(i)}const YA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function X_(o){return o.replace(YA,ZA)}function ZA(o,e,i,s){let l="";for(let c=parseInt(e);c<parseInt(i);c++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function W_(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function KA(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===ev?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===QS?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===ca&&(e="SHADOWMAP_TYPE_VSM"),e}function QA(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case Ur:case Lr:e="ENVMAP_TYPE_CUBE";break;case Hc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function JA(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case Lr:e="ENVMAP_MODE_REFRACTION";break}return e}function $A(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Uh:e="ENVMAP_BLENDING_MULTIPLY";break;case g1:e="ENVMAP_BLENDING_MIX";break;case _1:e="ENVMAP_BLENDING_ADD";break}return e}function e2(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function t2(o,e,i,s){const l=o.getContext(),c=i.defines;let d=i.vertexShader,h=i.fragmentShader;const m=KA(i),p=QA(i),v=JA(i),_=$A(i),y=e2(i),M=VA(i),A=kA(c),C=l.createProgram();let b,g,I=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(b=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,A].filter(Vo).join(`
`),b.length>0&&(b+=`
`),g=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,A].filter(Vo).join(`
`),g.length>0&&(g+=`
`)):(b=[W_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,A,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vo).join(`
`),g=[W_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,A,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+v:"",i.envMap?"#define "+_:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Xa?"#define TONE_MAPPING":"",i.toneMapping!==Xa?ht.tonemapping_pars_fragment:"",i.toneMapping!==Xa?HA("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,FA("linearToOutputTexel",i.outputColorSpace),GA(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Vo).join(`
`)),d=Th(d),d=k_(d,i),d=j_(d,i),h=Th(h),h=k_(h,i),h=j_(h,i),d=X_(d),h=X_(h),i.isRawShaderMaterial!==!0&&(I=`#version 300 es
`,b=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,g=["#define varying in",i.glslVersion===$g?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===$g?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const U=I+b+d,N=I+g+h,k=H_(l,l.VERTEX_SHADER,U),H=H_(l,l.FRAGMENT_SHADER,N);l.attachShader(C,k),l.attachShader(C,H),i.index0AttributeName!==void 0?l.bindAttribLocation(C,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(C,0,"position"),l.linkProgram(C);function B(F){if(o.debug.checkShaderErrors){const V=l.getProgramInfoLog(C)||"",J=l.getShaderInfoLog(k)||"",ee=l.getShaderInfoLog(H)||"",ce=V.trim(),O=J.trim(),$=ee.trim();let q=!0,ve=!0;if(l.getProgramParameter(C,l.LINK_STATUS)===!1)if(q=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,C,k,H);else{const Me=V_(l,k,"vertex"),z=V_(l,H,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(C,l.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+ce+`
`+Me+`
`+z)}else ce!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ce):(O===""||$==="")&&(ve=!1);ve&&(F.diagnostics={runnable:q,programLog:ce,vertexShader:{log:O,prefix:b},fragmentShader:{log:$,prefix:g}})}l.deleteShader(k),l.deleteShader(H),X=new zc(l,C),S=jA(l,C)}let X;this.getUniforms=function(){return X===void 0&&B(this),X};let S;this.getAttributes=function(){return S===void 0&&B(this),S};let E=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=l.getProgramParameter(C,PA)),E},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(C),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=zA++,this.cacheKey=e,this.usedTimes=1,this.program=C,this.vertexShader=k,this.fragmentShader=H,this}let n2=0;class i2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,s=e.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(s),d=this._getShaderCacheForMaterial(e);return d.has(l)===!1&&(d.add(l),l.usedTimes++),d.has(c)===!1&&(d.add(c),c.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new a2(e),i.set(e,s)),s}}class a2{constructor(e){this.id=n2++,this.code=e,this.usedTimes=0}}function s2(o,e,i,s,l,c,d){const h=new hv,m=new i2,p=new Set,v=[],_=l.logarithmicDepthBuffer,y=l.vertexTextures;let M=l.precision;const A={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function C(S){return p.add(S),S===0?"uv":`uv${S}`}function b(S,E,F,V,J){const ee=V.fog,ce=J.geometry,O=S.isMeshStandardMaterial?V.environment:null,$=(S.isMeshStandardMaterial?i:e).get(S.envMap||O),q=$&&$.mapping===Hc?$.image.height:null,ve=A[S.type];S.precision!==null&&(M=l.getMaxPrecision(S.precision),M!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",M,"instead."));const Me=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,z=Me!==void 0?Me.length:0;let se=0;ce.morphAttributes.position!==void 0&&(se=1),ce.morphAttributes.normal!==void 0&&(se=2),ce.morphAttributes.color!==void 0&&(se=3);let ye,Ae,Ne,ie;if(ve){const Et=Li[ve];ye=Et.vertexShader,Ae=Et.fragmentShader}else ye=S.vertexShader,Ae=S.fragmentShader,m.update(S),Ne=m.getVertexShaderID(S),ie=m.getFragmentShaderID(S);const fe=o.getRenderTarget(),Re=o.state.buffers.depth.getReversed(),Be=J.isInstancedMesh===!0,ke=J.isBatchedMesh===!0,ct=!!S.map,Jt=!!S.matcap,P=!!$,at=!!S.aoMap,et=!!S.lightMap,Qe=!!S.bumpMap,Fe=!!S.normalMap,bt=!!S.displacementMap,Ge=!!S.emissiveMap,st=!!S.metalnessMap,en=!!S.roughnessMap,$t=S.anisotropy>0,L=S.clearcoat>0,T=S.dispersion>0,ae=S.iridescence>0,pe=S.sheen>0,Se=S.transmission>0,de=$t&&!!S.anisotropyMap,Ze=L&&!!S.clearcoatMap,we=L&&!!S.clearcoatNormalMap,qe=L&&!!S.clearcoatRoughnessMap,Ye=ae&&!!S.iridescenceMap,Ee=ae&&!!S.iridescenceThicknessMap,Ce=pe&&!!S.sheenColorMap,Ke=pe&&!!S.sheenRoughnessMap,ze=!!S.specularMap,Ue=!!S.specularColorMap,lt=!!S.specularIntensityMap,W=Se&&!!S.transmissionMap,Te=Se&&!!S.thicknessMap,De=!!S.gradientMap,Ie=!!S.alphaMap,be=S.alphaTest>0,_e=!!S.alphaHash,He=!!S.extensions;let rt=Xa;S.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(rt=o.toneMapping);const Pt={shaderID:ve,shaderType:S.type,shaderName:S.name,vertexShader:ye,fragmentShader:Ae,defines:S.defines,customVertexShaderID:Ne,customFragmentShaderID:ie,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:M,batching:ke,batchingColor:ke&&J._colorsTexture!==null,instancing:Be,instancingColor:Be&&J.instanceColor!==null,instancingMorph:Be&&J.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:fe===null?o.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:Or,alphaToCoverage:!!S.alphaToCoverage,map:ct,matcap:Jt,envMap:P,envMapMode:P&&$.mapping,envMapCubeUVHeight:q,aoMap:at,lightMap:et,bumpMap:Qe,normalMap:Fe,displacementMap:y&&bt,emissiveMap:Ge,normalMapObjectSpace:Fe&&S.normalMapType===R1,normalMapTangentSpace:Fe&&S.normalMapType===Hh,metalnessMap:st,roughnessMap:en,anisotropy:$t,anisotropyMap:de,clearcoat:L,clearcoatMap:Ze,clearcoatNormalMap:we,clearcoatRoughnessMap:qe,dispersion:T,iridescence:ae,iridescenceMap:Ye,iridescenceThicknessMap:Ee,sheen:pe,sheenColorMap:Ce,sheenRoughnessMap:Ke,specularMap:ze,specularColorMap:Ue,specularIntensityMap:lt,transmission:Se,transmissionMap:W,thicknessMap:Te,gradientMap:De,opaque:S.transparent===!1&&S.blending===Cr&&S.alphaToCoverage===!1,alphaMap:Ie,alphaTest:be,alphaHash:_e,combine:S.combine,mapUv:ct&&C(S.map.channel),aoMapUv:at&&C(S.aoMap.channel),lightMapUv:et&&C(S.lightMap.channel),bumpMapUv:Qe&&C(S.bumpMap.channel),normalMapUv:Fe&&C(S.normalMap.channel),displacementMapUv:bt&&C(S.displacementMap.channel),emissiveMapUv:Ge&&C(S.emissiveMap.channel),metalnessMapUv:st&&C(S.metalnessMap.channel),roughnessMapUv:en&&C(S.roughnessMap.channel),anisotropyMapUv:de&&C(S.anisotropyMap.channel),clearcoatMapUv:Ze&&C(S.clearcoatMap.channel),clearcoatNormalMapUv:we&&C(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:qe&&C(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ye&&C(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&C(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&C(S.sheenColorMap.channel),sheenRoughnessMapUv:Ke&&C(S.sheenRoughnessMap.channel),specularMapUv:ze&&C(S.specularMap.channel),specularColorMapUv:Ue&&C(S.specularColorMap.channel),specularIntensityMapUv:lt&&C(S.specularIntensityMap.channel),transmissionMapUv:W&&C(S.transmissionMap.channel),thicknessMapUv:Te&&C(S.thicknessMap.channel),alphaMapUv:Ie&&C(S.alphaMap.channel),vertexTangents:!!ce.attributes.tangent&&(Fe||$t),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,pointsUvs:J.isPoints===!0&&!!ce.attributes.uv&&(ct||Ie),fog:!!ee,useFog:S.fog===!0,fogExp2:!!ee&&ee.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:Re,skinning:J.isSkinnedMesh===!0,morphTargets:ce.morphAttributes.position!==void 0,morphNormals:ce.morphAttributes.normal!==void 0,morphColors:ce.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:se,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:S.dithering,shadowMapEnabled:o.shadowMap.enabled&&F.length>0,shadowMapType:o.shadowMap.type,toneMapping:rt,decodeVideoTexture:ct&&S.map.isVideoTexture===!0&&Nt.getTransfer(S.map.colorSpace)===Gt,decodeVideoTextureEmissive:Ge&&S.emissiveMap.isVideoTexture===!0&&Nt.getTransfer(S.emissiveMap.colorSpace)===Gt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ua,flipSided:S.side===Fn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:He&&S.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&S.extensions.multiDraw===!0||ke)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Pt.vertexUv1s=p.has(1),Pt.vertexUv2s=p.has(2),Pt.vertexUv3s=p.has(3),p.clear(),Pt}function g(S){const E=[];if(S.shaderID?E.push(S.shaderID):(E.push(S.customVertexShaderID),E.push(S.customFragmentShaderID)),S.defines!==void 0)for(const F in S.defines)E.push(F),E.push(S.defines[F]);return S.isRawShaderMaterial===!1&&(I(E,S),U(E,S),E.push(o.outputColorSpace)),E.push(S.customProgramCacheKey),E.join()}function I(S,E){S.push(E.precision),S.push(E.outputColorSpace),S.push(E.envMapMode),S.push(E.envMapCubeUVHeight),S.push(E.mapUv),S.push(E.alphaMapUv),S.push(E.lightMapUv),S.push(E.aoMapUv),S.push(E.bumpMapUv),S.push(E.normalMapUv),S.push(E.displacementMapUv),S.push(E.emissiveMapUv),S.push(E.metalnessMapUv),S.push(E.roughnessMapUv),S.push(E.anisotropyMapUv),S.push(E.clearcoatMapUv),S.push(E.clearcoatNormalMapUv),S.push(E.clearcoatRoughnessMapUv),S.push(E.iridescenceMapUv),S.push(E.iridescenceThicknessMapUv),S.push(E.sheenColorMapUv),S.push(E.sheenRoughnessMapUv),S.push(E.specularMapUv),S.push(E.specularColorMapUv),S.push(E.specularIntensityMapUv),S.push(E.transmissionMapUv),S.push(E.thicknessMapUv),S.push(E.combine),S.push(E.fogExp2),S.push(E.sizeAttenuation),S.push(E.morphTargetsCount),S.push(E.morphAttributeCount),S.push(E.numDirLights),S.push(E.numPointLights),S.push(E.numSpotLights),S.push(E.numSpotLightMaps),S.push(E.numHemiLights),S.push(E.numRectAreaLights),S.push(E.numDirLightShadows),S.push(E.numPointLightShadows),S.push(E.numSpotLightShadows),S.push(E.numSpotLightShadowsWithMaps),S.push(E.numLightProbes),S.push(E.shadowMapType),S.push(E.toneMapping),S.push(E.numClippingPlanes),S.push(E.numClipIntersection),S.push(E.depthPacking)}function U(S,E){h.disableAll(),E.supportsVertexTextures&&h.enable(0),E.instancing&&h.enable(1),E.instancingColor&&h.enable(2),E.instancingMorph&&h.enable(3),E.matcap&&h.enable(4),E.envMap&&h.enable(5),E.normalMapObjectSpace&&h.enable(6),E.normalMapTangentSpace&&h.enable(7),E.clearcoat&&h.enable(8),E.iridescence&&h.enable(9),E.alphaTest&&h.enable(10),E.vertexColors&&h.enable(11),E.vertexAlphas&&h.enable(12),E.vertexUv1s&&h.enable(13),E.vertexUv2s&&h.enable(14),E.vertexUv3s&&h.enable(15),E.vertexTangents&&h.enable(16),E.anisotropy&&h.enable(17),E.alphaHash&&h.enable(18),E.batching&&h.enable(19),E.dispersion&&h.enable(20),E.batchingColor&&h.enable(21),E.gradientMap&&h.enable(22),S.push(h.mask),h.disableAll(),E.fog&&h.enable(0),E.useFog&&h.enable(1),E.flatShading&&h.enable(2),E.logarithmicDepthBuffer&&h.enable(3),E.reversedDepthBuffer&&h.enable(4),E.skinning&&h.enable(5),E.morphTargets&&h.enable(6),E.morphNormals&&h.enable(7),E.morphColors&&h.enable(8),E.premultipliedAlpha&&h.enable(9),E.shadowMapEnabled&&h.enable(10),E.doubleSided&&h.enable(11),E.flipSided&&h.enable(12),E.useDepthPacking&&h.enable(13),E.dithering&&h.enable(14),E.transmission&&h.enable(15),E.sheen&&h.enable(16),E.opaque&&h.enable(17),E.pointsUvs&&h.enable(18),E.decodeVideoTexture&&h.enable(19),E.decodeVideoTextureEmissive&&h.enable(20),E.alphaToCoverage&&h.enable(21),S.push(h.mask)}function N(S){const E=A[S.type];let F;if(E){const V=Li[E];F=vM.clone(V.uniforms)}else F=S.uniforms;return F}function k(S,E){let F;for(let V=0,J=v.length;V<J;V++){const ee=v[V];if(ee.cacheKey===E){F=ee,++F.usedTimes;break}}return F===void 0&&(F=new t2(o,E,S,c),v.push(F)),F}function H(S){if(--S.usedTimes===0){const E=v.indexOf(S);v[E]=v[v.length-1],v.pop(),S.destroy()}}function B(S){m.remove(S)}function X(){m.dispose()}return{getParameters:b,getProgramCacheKey:g,getUniforms:N,acquireProgram:k,releaseProgram:H,releaseShaderCache:B,programs:v,dispose:X}}function r2(){let o=new WeakMap;function e(d){return o.has(d)}function i(d){let h=o.get(d);return h===void 0&&(h={},o.set(d,h)),h}function s(d){o.delete(d)}function l(d,h,m){o.get(d)[h]=m}function c(){o=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:c}}function o2(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function q_(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function Y_(){const o=[];let e=0;const i=[],s=[],l=[];function c(){e=0,i.length=0,s.length=0,l.length=0}function d(_,y,M,A,C,b){let g=o[e];return g===void 0?(g={id:_.id,object:_,geometry:y,material:M,groupOrder:A,renderOrder:_.renderOrder,z:C,group:b},o[e]=g):(g.id=_.id,g.object=_,g.geometry=y,g.material=M,g.groupOrder=A,g.renderOrder=_.renderOrder,g.z=C,g.group=b),e++,g}function h(_,y,M,A,C,b){const g=d(_,y,M,A,C,b);M.transmission>0?s.push(g):M.transparent===!0?l.push(g):i.push(g)}function m(_,y,M,A,C,b){const g=d(_,y,M,A,C,b);M.transmission>0?s.unshift(g):M.transparent===!0?l.unshift(g):i.unshift(g)}function p(_,y){i.length>1&&i.sort(_||o2),s.length>1&&s.sort(y||q_),l.length>1&&l.sort(y||q_)}function v(){for(let _=e,y=o.length;_<y;_++){const M=o[_];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:i,transmissive:s,transparent:l,init:c,push:h,unshift:m,finish:v,sort:p}}function l2(){let o=new WeakMap;function e(s,l){const c=o.get(s);let d;return c===void 0?(d=new Y_,o.set(s,[d])):l>=c.length?(d=new Y_,c.push(d)):d=c[l],d}function i(){o=new WeakMap}return{get:e,dispose:i}}function c2(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new Q,color:new Rt};break;case"SpotLight":i={position:new Q,direction:new Q,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new Q,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":i={direction:new Q,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":i={color:new Rt,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return o[e.id]=i,i}}}function u2(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let f2=0;function d2(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function h2(o){const e=new c2,i=u2(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)s.probe.push(new Q);const l=new Q,c=new Kt,d=new Kt;function h(p){let v=0,_=0,y=0;for(let S=0;S<9;S++)s.probe[S].set(0,0,0);let M=0,A=0,C=0,b=0,g=0,I=0,U=0,N=0,k=0,H=0,B=0;p.sort(d2);for(let S=0,E=p.length;S<E;S++){const F=p[S],V=F.color,J=F.intensity,ee=F.distance,ce=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)v+=V.r*J,_+=V.g*J,y+=V.b*J;else if(F.isLightProbe){for(let O=0;O<9;O++)s.probe[O].addScaledVector(F.sh.coefficients[O],J);B++}else if(F.isDirectionalLight){const O=e.get(F);if(O.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const $=F.shadow,q=i.get(F);q.shadowIntensity=$.intensity,q.shadowBias=$.bias,q.shadowNormalBias=$.normalBias,q.shadowRadius=$.radius,q.shadowMapSize=$.mapSize,s.directionalShadow[M]=q,s.directionalShadowMap[M]=ce,s.directionalShadowMatrix[M]=F.shadow.matrix,I++}s.directional[M]=O,M++}else if(F.isSpotLight){const O=e.get(F);O.position.setFromMatrixPosition(F.matrixWorld),O.color.copy(V).multiplyScalar(J),O.distance=ee,O.coneCos=Math.cos(F.angle),O.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),O.decay=F.decay,s.spot[C]=O;const $=F.shadow;if(F.map&&(s.spotLightMap[k]=F.map,k++,$.updateMatrices(F),F.castShadow&&H++),s.spotLightMatrix[C]=$.matrix,F.castShadow){const q=i.get(F);q.shadowIntensity=$.intensity,q.shadowBias=$.bias,q.shadowNormalBias=$.normalBias,q.shadowRadius=$.radius,q.shadowMapSize=$.mapSize,s.spotShadow[C]=q,s.spotShadowMap[C]=ce,N++}C++}else if(F.isRectAreaLight){const O=e.get(F);O.color.copy(V).multiplyScalar(J),O.halfWidth.set(F.width*.5,0,0),O.halfHeight.set(0,F.height*.5,0),s.rectArea[b]=O,b++}else if(F.isPointLight){const O=e.get(F);if(O.color.copy(F.color).multiplyScalar(F.intensity),O.distance=F.distance,O.decay=F.decay,F.castShadow){const $=F.shadow,q=i.get(F);q.shadowIntensity=$.intensity,q.shadowBias=$.bias,q.shadowNormalBias=$.normalBias,q.shadowRadius=$.radius,q.shadowMapSize=$.mapSize,q.shadowCameraNear=$.camera.near,q.shadowCameraFar=$.camera.far,s.pointShadow[A]=q,s.pointShadowMap[A]=ce,s.pointShadowMatrix[A]=F.shadow.matrix,U++}s.point[A]=O,A++}else if(F.isHemisphereLight){const O=e.get(F);O.skyColor.copy(F.color).multiplyScalar(J),O.groundColor.copy(F.groundColor).multiplyScalar(J),s.hemi[g]=O,g++}}b>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Oe.LTC_FLOAT_1,s.rectAreaLTC2=Oe.LTC_FLOAT_2):(s.rectAreaLTC1=Oe.LTC_HALF_1,s.rectAreaLTC2=Oe.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=_,s.ambient[2]=y;const X=s.hash;(X.directionalLength!==M||X.pointLength!==A||X.spotLength!==C||X.rectAreaLength!==b||X.hemiLength!==g||X.numDirectionalShadows!==I||X.numPointShadows!==U||X.numSpotShadows!==N||X.numSpotMaps!==k||X.numLightProbes!==B)&&(s.directional.length=M,s.spot.length=C,s.rectArea.length=b,s.point.length=A,s.hemi.length=g,s.directionalShadow.length=I,s.directionalShadowMap.length=I,s.pointShadow.length=U,s.pointShadowMap.length=U,s.spotShadow.length=N,s.spotShadowMap.length=N,s.directionalShadowMatrix.length=I,s.pointShadowMatrix.length=U,s.spotLightMatrix.length=N+k-H,s.spotLightMap.length=k,s.numSpotLightShadowsWithMaps=H,s.numLightProbes=B,X.directionalLength=M,X.pointLength=A,X.spotLength=C,X.rectAreaLength=b,X.hemiLength=g,X.numDirectionalShadows=I,X.numPointShadows=U,X.numSpotShadows=N,X.numSpotMaps=k,X.numLightProbes=B,s.version=f2++)}function m(p,v){let _=0,y=0,M=0,A=0,C=0;const b=v.matrixWorldInverse;for(let g=0,I=p.length;g<I;g++){const U=p[g];if(U.isDirectionalLight){const N=s.directional[_];N.direction.setFromMatrixPosition(U.matrixWorld),l.setFromMatrixPosition(U.target.matrixWorld),N.direction.sub(l),N.direction.transformDirection(b),_++}else if(U.isSpotLight){const N=s.spot[M];N.position.setFromMatrixPosition(U.matrixWorld),N.position.applyMatrix4(b),N.direction.setFromMatrixPosition(U.matrixWorld),l.setFromMatrixPosition(U.target.matrixWorld),N.direction.sub(l),N.direction.transformDirection(b),M++}else if(U.isRectAreaLight){const N=s.rectArea[A];N.position.setFromMatrixPosition(U.matrixWorld),N.position.applyMatrix4(b),d.identity(),c.copy(U.matrixWorld),c.premultiply(b),d.extractRotation(c),N.halfWidth.set(U.width*.5,0,0),N.halfHeight.set(0,U.height*.5,0),N.halfWidth.applyMatrix4(d),N.halfHeight.applyMatrix4(d),A++}else if(U.isPointLight){const N=s.point[y];N.position.setFromMatrixPosition(U.matrixWorld),N.position.applyMatrix4(b),y++}else if(U.isHemisphereLight){const N=s.hemi[C];N.direction.setFromMatrixPosition(U.matrixWorld),N.direction.transformDirection(b),C++}}}return{setup:h,setupView:m,state:s}}function Z_(o){const e=new h2(o),i=[],s=[];function l(v){p.camera=v,i.length=0,s.length=0}function c(v){i.push(v)}function d(v){s.push(v)}function h(){e.setup(i)}function m(v){e.setupView(i,v)}const p={lightsArray:i,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:p,setupLights:h,setupLightsView:m,pushLight:c,pushShadow:d}}function p2(o){let e=new WeakMap;function i(l,c=0){const d=e.get(l);let h;return d===void 0?(h=new Z_(o),e.set(l,[h])):c>=d.length?(h=new Z_(o),d.push(h)):h=d[c],h}function s(){e=new WeakMap}return{get:i,dispose:s}}const m2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,g2=`uniform sampler2D shadow_pass;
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
}`;function _2(o,e,i){let s=new jh;const l=new wt,c=new wt,d=new kt,h=new NM({depthPacking:A1}),m=new UM,p={},v=i.maxTextureSize,_={[Wa]:Fn,[Fn]:Wa,[ua]:ua},y=new qa({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:m2,fragmentShader:g2}),M=y.clone();M.defines.HORIZONTAL_PASS=1;const A=new Fi;A.setAttribute("position",new Ti(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const C=new mn(A,y),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ev;let g=this.type;this.render=function(H,B,X){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||H.length===0)return;const S=o.getRenderTarget(),E=o.getActiveCubeFace(),F=o.getActiveMipmapLevel(),V=o.state;V.setBlending(ja),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const J=g!==ca&&this.type===ca,ee=g===ca&&this.type!==ca;for(let ce=0,O=H.length;ce<O;ce++){const $=H[ce],q=$.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;l.copy(q.mapSize);const ve=q.getFrameExtents();if(l.multiply(ve),c.copy(q.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(c.x=Math.floor(v/ve.x),l.x=c.x*ve.x,q.mapSize.x=c.x),l.y>v&&(c.y=Math.floor(v/ve.y),l.y=c.y*ve.y,q.mapSize.y=c.y)),q.map===null||J===!0||ee===!0){const z=this.type!==ca?{minFilter:ii,magFilter:ii}:{};q.map!==null&&q.map.dispose(),q.map=new Rs(l.x,l.y,z),q.map.texture.name=$.name+".shadowMap",q.camera.updateProjectionMatrix()}o.setRenderTarget(q.map),o.clear();const Me=q.getViewportCount();for(let z=0;z<Me;z++){const se=q.getViewport(z);d.set(c.x*se.x,c.y*se.y,c.x*se.z,c.y*se.w),V.viewport(d),q.updateMatrices($,z),s=q.getFrustum(),N(B,X,q.camera,$,this.type)}q.isPointLightShadow!==!0&&this.type===ca&&I(q,X),q.needsUpdate=!1}g=this.type,b.needsUpdate=!1,o.setRenderTarget(S,E,F)};function I(H,B){const X=e.update(C);y.defines.VSM_SAMPLES!==H.blurSamples&&(y.defines.VSM_SAMPLES=H.blurSamples,M.defines.VSM_SAMPLES=H.blurSamples,y.needsUpdate=!0,M.needsUpdate=!0),H.mapPass===null&&(H.mapPass=new Rs(l.x,l.y)),y.uniforms.shadow_pass.value=H.map.texture,y.uniforms.resolution.value=H.mapSize,y.uniforms.radius.value=H.radius,o.setRenderTarget(H.mapPass),o.clear(),o.renderBufferDirect(B,null,X,y,C,null),M.uniforms.shadow_pass.value=H.mapPass.texture,M.uniforms.resolution.value=H.mapSize,M.uniforms.radius.value=H.radius,o.setRenderTarget(H.map),o.clear(),o.renderBufferDirect(B,null,X,M,C,null)}function U(H,B,X,S){let E=null;const F=X.isPointLight===!0?H.customDistanceMaterial:H.customDepthMaterial;if(F!==void 0)E=F;else if(E=X.isPointLight===!0?m:h,o.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0||B.alphaToCoverage===!0){const V=E.uuid,J=B.uuid;let ee=p[V];ee===void 0&&(ee={},p[V]=ee);let ce=ee[J];ce===void 0&&(ce=E.clone(),ee[J]=ce,B.addEventListener("dispose",k)),E=ce}if(E.visible=B.visible,E.wireframe=B.wireframe,S===ca?E.side=B.shadowSide!==null?B.shadowSide:B.side:E.side=B.shadowSide!==null?B.shadowSide:_[B.side],E.alphaMap=B.alphaMap,E.alphaTest=B.alphaToCoverage===!0?.5:B.alphaTest,E.map=B.map,E.clipShadows=B.clipShadows,E.clippingPlanes=B.clippingPlanes,E.clipIntersection=B.clipIntersection,E.displacementMap=B.displacementMap,E.displacementScale=B.displacementScale,E.displacementBias=B.displacementBias,E.wireframeLinewidth=B.wireframeLinewidth,E.linewidth=B.linewidth,X.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const V=o.properties.get(E);V.light=X}return E}function N(H,B,X,S,E){if(H.visible===!1)return;if(H.layers.test(B.layers)&&(H.isMesh||H.isLine||H.isPoints)&&(H.castShadow||H.receiveShadow&&E===ca)&&(!H.frustumCulled||s.intersectsObject(H))){H.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,H.matrixWorld);const J=e.update(H),ee=H.material;if(Array.isArray(ee)){const ce=J.groups;for(let O=0,$=ce.length;O<$;O++){const q=ce[O],ve=ee[q.materialIndex];if(ve&&ve.visible){const Me=U(H,ve,S,E);H.onBeforeShadow(o,H,B,X,J,Me,q),o.renderBufferDirect(X,null,J,Me,H,q),H.onAfterShadow(o,H,B,X,J,Me,q)}}}else if(ee.visible){const ce=U(H,ee,S,E);H.onBeforeShadow(o,H,B,X,J,ce,null),o.renderBufferDirect(X,null,J,ce,H,null),H.onAfterShadow(o,H,B,X,J,ce,null)}}const V=H.children;for(let J=0,ee=V.length;J<ee;J++)N(V[J],B,X,S,E)}function k(H){H.target.removeEventListener("dispose",k);for(const X in p){const S=p[X],E=H.target.uuid;E in S&&(S[E].dispose(),delete S[E])}}}const v2={[Id]:Fd,[Hd]:kd,[Gd]:jd,[Nr]:Vd,[Fd]:Id,[kd]:Hd,[jd]:Gd,[Vd]:Nr};function x2(o,e){function i(){let W=!1;const Te=new kt;let De=null;const Ie=new kt(0,0,0,0);return{setMask:function(be){De!==be&&!W&&(o.colorMask(be,be,be,be),De=be)},setLocked:function(be){W=be},setClear:function(be,_e,He,rt,Pt){Pt===!0&&(be*=rt,_e*=rt,He*=rt),Te.set(be,_e,He,rt),Ie.equals(Te)===!1&&(o.clearColor(be,_e,He,rt),Ie.copy(Te))},reset:function(){W=!1,De=null,Ie.set(-1,0,0,0)}}}function s(){let W=!1,Te=!1,De=null,Ie=null,be=null;return{setReversed:function(_e){if(Te!==_e){const He=e.get("EXT_clip_control");_e?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),Te=_e;const rt=be;be=null,this.setClear(rt)}},getReversed:function(){return Te},setTest:function(_e){_e?fe(o.DEPTH_TEST):Re(o.DEPTH_TEST)},setMask:function(_e){De!==_e&&!W&&(o.depthMask(_e),De=_e)},setFunc:function(_e){if(Te&&(_e=v2[_e]),Ie!==_e){switch(_e){case Id:o.depthFunc(o.NEVER);break;case Fd:o.depthFunc(o.ALWAYS);break;case Hd:o.depthFunc(o.LESS);break;case Nr:o.depthFunc(o.LEQUAL);break;case Gd:o.depthFunc(o.EQUAL);break;case Vd:o.depthFunc(o.GEQUAL);break;case kd:o.depthFunc(o.GREATER);break;case jd:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Ie=_e}},setLocked:function(_e){W=_e},setClear:function(_e){be!==_e&&(Te&&(_e=1-_e),o.clearDepth(_e),be=_e)},reset:function(){W=!1,De=null,Ie=null,be=null,Te=!1}}}function l(){let W=!1,Te=null,De=null,Ie=null,be=null,_e=null,He=null,rt=null,Pt=null;return{setTest:function(Et){W||(Et?fe(o.STENCIL_TEST):Re(o.STENCIL_TEST))},setMask:function(Et){Te!==Et&&!W&&(o.stencilMask(Et),Te=Et)},setFunc:function(Et,On,ai){(De!==Et||Ie!==On||be!==ai)&&(o.stencilFunc(Et,On,ai),De=Et,Ie=On,be=ai)},setOp:function(Et,On,ai){(_e!==Et||He!==On||rt!==ai)&&(o.stencilOp(Et,On,ai),_e=Et,He=On,rt=ai)},setLocked:function(Et){W=Et},setClear:function(Et){Pt!==Et&&(o.clearStencil(Et),Pt=Et)},reset:function(){W=!1,Te=null,De=null,Ie=null,be=null,_e=null,He=null,rt=null,Pt=null}}}const c=new i,d=new s,h=new l,m=new WeakMap,p=new WeakMap;let v={},_={},y=new WeakMap,M=[],A=null,C=!1,b=null,g=null,I=null,U=null,N=null,k=null,H=null,B=new Rt(0,0,0),X=0,S=!1,E=null,F=null,V=null,J=null,ee=null;const ce=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,$=0;const q=o.getParameter(o.VERSION);q.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(q)[1]),O=$>=1):q.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),O=$>=2);let ve=null,Me={};const z=o.getParameter(o.SCISSOR_BOX),se=o.getParameter(o.VIEWPORT),ye=new kt().fromArray(z),Ae=new kt().fromArray(se);function Ne(W,Te,De,Ie){const be=new Uint8Array(4),_e=o.createTexture();o.bindTexture(W,_e),o.texParameteri(W,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(W,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let He=0;He<De;He++)W===o.TEXTURE_3D||W===o.TEXTURE_2D_ARRAY?o.texImage3D(Te,0,o.RGBA,1,1,Ie,0,o.RGBA,o.UNSIGNED_BYTE,be):o.texImage2D(Te+He,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,be);return _e}const ie={};ie[o.TEXTURE_2D]=Ne(o.TEXTURE_2D,o.TEXTURE_2D,1),ie[o.TEXTURE_CUBE_MAP]=Ne(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[o.TEXTURE_2D_ARRAY]=Ne(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),ie[o.TEXTURE_3D]=Ne(o.TEXTURE_3D,o.TEXTURE_3D,1,1),c.setClear(0,0,0,1),d.setClear(1),h.setClear(0),fe(o.DEPTH_TEST),d.setFunc(Nr),Qe(!1),Fe(qg),fe(o.CULL_FACE),at(ja);function fe(W){v[W]!==!0&&(o.enable(W),v[W]=!0)}function Re(W){v[W]!==!1&&(o.disable(W),v[W]=!1)}function Be(W,Te){return _[W]!==Te?(o.bindFramebuffer(W,Te),_[W]=Te,W===o.DRAW_FRAMEBUFFER&&(_[o.FRAMEBUFFER]=Te),W===o.FRAMEBUFFER&&(_[o.DRAW_FRAMEBUFFER]=Te),!0):!1}function ke(W,Te){let De=M,Ie=!1;if(W){De=y.get(Te),De===void 0&&(De=[],y.set(Te,De));const be=W.textures;if(De.length!==be.length||De[0]!==o.COLOR_ATTACHMENT0){for(let _e=0,He=be.length;_e<He;_e++)De[_e]=o.COLOR_ATTACHMENT0+_e;De.length=be.length,Ie=!0}}else De[0]!==o.BACK&&(De[0]=o.BACK,Ie=!0);Ie&&o.drawBuffers(De)}function ct(W){return A!==W?(o.useProgram(W),A=W,!0):!1}const Jt={[Ms]:o.FUNC_ADD,[$S]:o.FUNC_SUBTRACT,[e1]:o.FUNC_REVERSE_SUBTRACT};Jt[t1]=o.MIN,Jt[n1]=o.MAX;const P={[i1]:o.ZERO,[a1]:o.ONE,[s1]:o.SRC_COLOR,[zd]:o.SRC_ALPHA,[f1]:o.SRC_ALPHA_SATURATE,[c1]:o.DST_COLOR,[o1]:o.DST_ALPHA,[r1]:o.ONE_MINUS_SRC_COLOR,[Bd]:o.ONE_MINUS_SRC_ALPHA,[u1]:o.ONE_MINUS_DST_COLOR,[l1]:o.ONE_MINUS_DST_ALPHA,[d1]:o.CONSTANT_COLOR,[h1]:o.ONE_MINUS_CONSTANT_COLOR,[p1]:o.CONSTANT_ALPHA,[m1]:o.ONE_MINUS_CONSTANT_ALPHA};function at(W,Te,De,Ie,be,_e,He,rt,Pt,Et){if(W===ja){C===!0&&(Re(o.BLEND),C=!1);return}if(C===!1&&(fe(o.BLEND),C=!0),W!==JS){if(W!==b||Et!==S){if((g!==Ms||N!==Ms)&&(o.blendEquation(o.FUNC_ADD),g=Ms,N=Ms),Et)switch(W){case Cr:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Yg:o.blendFunc(o.ONE,o.ONE);break;case Zg:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Kg:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case Cr:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Yg:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case Zg:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kg:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}I=null,U=null,k=null,H=null,B.set(0,0,0),X=0,b=W,S=Et}return}be=be||Te,_e=_e||De,He=He||Ie,(Te!==g||be!==N)&&(o.blendEquationSeparate(Jt[Te],Jt[be]),g=Te,N=be),(De!==I||Ie!==U||_e!==k||He!==H)&&(o.blendFuncSeparate(P[De],P[Ie],P[_e],P[He]),I=De,U=Ie,k=_e,H=He),(rt.equals(B)===!1||Pt!==X)&&(o.blendColor(rt.r,rt.g,rt.b,Pt),B.copy(rt),X=Pt),b=W,S=!1}function et(W,Te){W.side===ua?Re(o.CULL_FACE):fe(o.CULL_FACE);let De=W.side===Fn;Te&&(De=!De),Qe(De),W.blending===Cr&&W.transparent===!1?at(ja):at(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),d.setFunc(W.depthFunc),d.setTest(W.depthTest),d.setMask(W.depthWrite),c.setMask(W.colorWrite);const Ie=W.stencilWrite;h.setTest(Ie),Ie&&(h.setMask(W.stencilWriteMask),h.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),h.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Ge(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?fe(o.SAMPLE_ALPHA_TO_COVERAGE):Re(o.SAMPLE_ALPHA_TO_COVERAGE)}function Qe(W){E!==W&&(W?o.frontFace(o.CW):o.frontFace(o.CCW),E=W)}function Fe(W){W!==ZS?(fe(o.CULL_FACE),W!==F&&(W===qg?o.cullFace(o.BACK):W===KS?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Re(o.CULL_FACE),F=W}function bt(W){W!==V&&(O&&o.lineWidth(W),V=W)}function Ge(W,Te,De){W?(fe(o.POLYGON_OFFSET_FILL),(J!==Te||ee!==De)&&(o.polygonOffset(Te,De),J=Te,ee=De)):Re(o.POLYGON_OFFSET_FILL)}function st(W){W?fe(o.SCISSOR_TEST):Re(o.SCISSOR_TEST)}function en(W){W===void 0&&(W=o.TEXTURE0+ce-1),ve!==W&&(o.activeTexture(W),ve=W)}function $t(W,Te,De){De===void 0&&(ve===null?De=o.TEXTURE0+ce-1:De=ve);let Ie=Me[De];Ie===void 0&&(Ie={type:void 0,texture:void 0},Me[De]=Ie),(Ie.type!==W||Ie.texture!==Te)&&(ve!==De&&(o.activeTexture(De),ve=De),o.bindTexture(W,Te||ie[W]),Ie.type=W,Ie.texture=Te)}function L(){const W=Me[ve];W!==void 0&&W.type!==void 0&&(o.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function T(){try{o.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ae(){try{o.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function pe(){try{o.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Se(){try{o.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function de(){try{o.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ze(){try{o.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function we(){try{o.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function qe(){try{o.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ye(){try{o.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ee(){try{o.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ce(W){ye.equals(W)===!1&&(o.scissor(W.x,W.y,W.z,W.w),ye.copy(W))}function Ke(W){Ae.equals(W)===!1&&(o.viewport(W.x,W.y,W.z,W.w),Ae.copy(W))}function ze(W,Te){let De=p.get(Te);De===void 0&&(De=new WeakMap,p.set(Te,De));let Ie=De.get(W);Ie===void 0&&(Ie=o.getUniformBlockIndex(Te,W.name),De.set(W,Ie))}function Ue(W,Te){const Ie=p.get(Te).get(W);m.get(Te)!==Ie&&(o.uniformBlockBinding(Te,Ie,W.__bindingPointIndex),m.set(Te,Ie))}function lt(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},ve=null,Me={},_={},y=new WeakMap,M=[],A=null,C=!1,b=null,g=null,I=null,U=null,N=null,k=null,H=null,B=new Rt(0,0,0),X=0,S=!1,E=null,F=null,V=null,J=null,ee=null,ye.set(0,0,o.canvas.width,o.canvas.height),Ae.set(0,0,o.canvas.width,o.canvas.height),c.reset(),d.reset(),h.reset()}return{buffers:{color:c,depth:d,stencil:h},enable:fe,disable:Re,bindFramebuffer:Be,drawBuffers:ke,useProgram:ct,setBlending:at,setMaterial:et,setFlipSided:Qe,setCullFace:Fe,setLineWidth:bt,setPolygonOffset:Ge,setScissorTest:st,activeTexture:en,bindTexture:$t,unbindTexture:L,compressedTexImage2D:T,compressedTexImage3D:ae,texImage2D:Ye,texImage3D:Ee,updateUBOMapping:ze,uniformBlockBinding:Ue,texStorage2D:we,texStorage3D:qe,texSubImage2D:pe,texSubImage3D:Se,compressedTexSubImage2D:de,compressedTexSubImage3D:Ze,scissor:Ce,viewport:Ke,reset:lt}}function y2(o,e,i,s,l,c,d){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new wt,v=new WeakMap;let _;const y=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function A(L,T){return M?new OffscreenCanvas(L,T):Fc("canvas")}function C(L,T,ae){let pe=1;const Se=$t(L);if((Se.width>ae||Se.height>ae)&&(pe=ae/Math.max(Se.width,Se.height)),pe<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const de=Math.floor(pe*Se.width),Ze=Math.floor(pe*Se.height);_===void 0&&(_=A(de,Ze));const we=T?A(de,Ze):_;return we.width=de,we.height=Ze,we.getContext("2d").drawImage(L,0,0,de,Ze),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Se.width+"x"+Se.height+") to ("+de+"x"+Ze+")."),we}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Se.width+"x"+Se.height+")."),L;return L}function b(L){return L.generateMipmaps}function g(L){o.generateMipmap(L)}function I(L){return L.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?o.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function U(L,T,ae,pe,Se=!1){if(L!==null){if(o[L]!==void 0)return o[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let de=T;if(T===o.RED&&(ae===o.FLOAT&&(de=o.R32F),ae===o.HALF_FLOAT&&(de=o.R16F),ae===o.UNSIGNED_BYTE&&(de=o.R8)),T===o.RED_INTEGER&&(ae===o.UNSIGNED_BYTE&&(de=o.R8UI),ae===o.UNSIGNED_SHORT&&(de=o.R16UI),ae===o.UNSIGNED_INT&&(de=o.R32UI),ae===o.BYTE&&(de=o.R8I),ae===o.SHORT&&(de=o.R16I),ae===o.INT&&(de=o.R32I)),T===o.RG&&(ae===o.FLOAT&&(de=o.RG32F),ae===o.HALF_FLOAT&&(de=o.RG16F),ae===o.UNSIGNED_BYTE&&(de=o.RG8)),T===o.RG_INTEGER&&(ae===o.UNSIGNED_BYTE&&(de=o.RG8UI),ae===o.UNSIGNED_SHORT&&(de=o.RG16UI),ae===o.UNSIGNED_INT&&(de=o.RG32UI),ae===o.BYTE&&(de=o.RG8I),ae===o.SHORT&&(de=o.RG16I),ae===o.INT&&(de=o.RG32I)),T===o.RGB_INTEGER&&(ae===o.UNSIGNED_BYTE&&(de=o.RGB8UI),ae===o.UNSIGNED_SHORT&&(de=o.RGB16UI),ae===o.UNSIGNED_INT&&(de=o.RGB32UI),ae===o.BYTE&&(de=o.RGB8I),ae===o.SHORT&&(de=o.RGB16I),ae===o.INT&&(de=o.RGB32I)),T===o.RGBA_INTEGER&&(ae===o.UNSIGNED_BYTE&&(de=o.RGBA8UI),ae===o.UNSIGNED_SHORT&&(de=o.RGBA16UI),ae===o.UNSIGNED_INT&&(de=o.RGBA32UI),ae===o.BYTE&&(de=o.RGBA8I),ae===o.SHORT&&(de=o.RGBA16I),ae===o.INT&&(de=o.RGBA32I)),T===o.RGB&&(ae===o.UNSIGNED_INT_5_9_9_9_REV&&(de=o.RGB9_E5),ae===o.UNSIGNED_INT_10F_11F_11F_REV&&(de=o.R11F_G11F_B10F)),T===o.RGBA){const Ze=Se?Bc:Nt.getTransfer(pe);ae===o.FLOAT&&(de=o.RGBA32F),ae===o.HALF_FLOAT&&(de=o.RGBA16F),ae===o.UNSIGNED_BYTE&&(de=Ze===Gt?o.SRGB8_ALPHA8:o.RGBA8),ae===o.UNSIGNED_SHORT_4_4_4_4&&(de=o.RGBA4),ae===o.UNSIGNED_SHORT_5_5_5_1&&(de=o.RGB5_A1)}return(de===o.R16F||de===o.R32F||de===o.RG16F||de===o.RG32F||de===o.RGBA16F||de===o.RGBA32F)&&e.get("EXT_color_buffer_float"),de}function N(L,T){let ae;return L?T===null||T===As||T===Wo?ae=o.DEPTH24_STENCIL8:T===zi?ae=o.DEPTH32F_STENCIL8:T===Xo&&(ae=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===As||T===Wo?ae=o.DEPTH_COMPONENT24:T===zi?ae=o.DEPTH_COMPONENT32F:T===Xo&&(ae=o.DEPTH_COMPONENT16),ae}function k(L,T){return b(L)===!0||L.isFramebufferTexture&&L.minFilter!==ii&&L.minFilter!==Pi?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function H(L){const T=L.target;T.removeEventListener("dispose",H),X(T),T.isVideoTexture&&v.delete(T)}function B(L){const T=L.target;T.removeEventListener("dispose",B),E(T)}function X(L){const T=s.get(L);if(T.__webglInit===void 0)return;const ae=L.source,pe=y.get(ae);if(pe){const Se=pe[T.__cacheKey];Se.usedTimes--,Se.usedTimes===0&&S(L),Object.keys(pe).length===0&&y.delete(ae)}s.remove(L)}function S(L){const T=s.get(L);o.deleteTexture(T.__webglTexture);const ae=L.source,pe=y.get(ae);delete pe[T.__cacheKey],d.memory.textures--}function E(L){const T=s.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),s.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(T.__webglFramebuffer[pe]))for(let Se=0;Se<T.__webglFramebuffer[pe].length;Se++)o.deleteFramebuffer(T.__webglFramebuffer[pe][Se]);else o.deleteFramebuffer(T.__webglFramebuffer[pe]);T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer[pe])}else{if(Array.isArray(T.__webglFramebuffer))for(let pe=0;pe<T.__webglFramebuffer.length;pe++)o.deleteFramebuffer(T.__webglFramebuffer[pe]);else o.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&o.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let pe=0;pe<T.__webglColorRenderbuffer.length;pe++)T.__webglColorRenderbuffer[pe]&&o.deleteRenderbuffer(T.__webglColorRenderbuffer[pe]);T.__webglDepthRenderbuffer&&o.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const ae=L.textures;for(let pe=0,Se=ae.length;pe<Se;pe++){const de=s.get(ae[pe]);de.__webglTexture&&(o.deleteTexture(de.__webglTexture),d.memory.textures--),s.remove(ae[pe])}s.remove(L)}let F=0;function V(){F=0}function J(){const L=F;return L>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+l.maxTextures),F+=1,L}function ee(L){const T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function ce(L,T){const ae=s.get(L);if(L.isVideoTexture&&st(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&ae.__version!==L.version){const pe=L.image;if(pe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ie(ae,L,T);return}}else L.isExternalTexture&&(ae.__webglTexture=L.sourceTexture?L.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,ae.__webglTexture,o.TEXTURE0+T)}function O(L,T){const ae=s.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&ae.__version!==L.version){ie(ae,L,T);return}i.bindTexture(o.TEXTURE_2D_ARRAY,ae.__webglTexture,o.TEXTURE0+T)}function $(L,T){const ae=s.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&ae.__version!==L.version){ie(ae,L,T);return}i.bindTexture(o.TEXTURE_3D,ae.__webglTexture,o.TEXTURE0+T)}function q(L,T){const ae=s.get(L);if(L.version>0&&ae.__version!==L.version){fe(ae,L,T);return}i.bindTexture(o.TEXTURE_CUBE_MAP,ae.__webglTexture,o.TEXTURE0+T)}const ve={[qd]:o.REPEAT,[Es]:o.CLAMP_TO_EDGE,[Yd]:o.MIRRORED_REPEAT},Me={[ii]:o.NEAREST,[E1]:o.NEAREST_MIPMAP_NEAREST,[uc]:o.NEAREST_MIPMAP_LINEAR,[Pi]:o.LINEAR,[id]:o.LINEAR_MIPMAP_NEAREST,[Ts]:o.LINEAR_MIPMAP_LINEAR},z={[w1]:o.NEVER,[O1]:o.ALWAYS,[C1]:o.LESS,[uv]:o.LEQUAL,[D1]:o.EQUAL,[L1]:o.GEQUAL,[N1]:o.GREATER,[U1]:o.NOTEQUAL};function se(L,T){if(T.type===zi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Pi||T.magFilter===id||T.magFilter===uc||T.magFilter===Ts||T.minFilter===Pi||T.minFilter===id||T.minFilter===uc||T.minFilter===Ts)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(L,o.TEXTURE_WRAP_S,ve[T.wrapS]),o.texParameteri(L,o.TEXTURE_WRAP_T,ve[T.wrapT]),(L===o.TEXTURE_3D||L===o.TEXTURE_2D_ARRAY)&&o.texParameteri(L,o.TEXTURE_WRAP_R,ve[T.wrapR]),o.texParameteri(L,o.TEXTURE_MAG_FILTER,Me[T.magFilter]),o.texParameteri(L,o.TEXTURE_MIN_FILTER,Me[T.minFilter]),T.compareFunction&&(o.texParameteri(L,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(L,o.TEXTURE_COMPARE_FUNC,z[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===ii||T.minFilter!==uc&&T.minFilter!==Ts||T.type===zi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||s.get(T).__currentAnisotropy){const ae=e.get("EXT_texture_filter_anisotropic");o.texParameterf(L,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,l.getMaxAnisotropy())),s.get(T).__currentAnisotropy=T.anisotropy}}}function ye(L,T){let ae=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",H));const pe=T.source;let Se=y.get(pe);Se===void 0&&(Se={},y.set(pe,Se));const de=ee(T);if(de!==L.__cacheKey){Se[de]===void 0&&(Se[de]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,ae=!0),Se[de].usedTimes++;const Ze=Se[L.__cacheKey];Ze!==void 0&&(Se[L.__cacheKey].usedTimes--,Ze.usedTimes===0&&S(T)),L.__cacheKey=de,L.__webglTexture=Se[de].texture}return ae}function Ae(L,T,ae){return Math.floor(Math.floor(L/ae)/T)}function Ne(L,T,ae,pe){const de=L.updateRanges;if(de.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,T.width,T.height,ae,pe,T.data);else{de.sort((Ee,Ce)=>Ee.start-Ce.start);let Ze=0;for(let Ee=1;Ee<de.length;Ee++){const Ce=de[Ze],Ke=de[Ee],ze=Ce.start+Ce.count,Ue=Ae(Ke.start,T.width,4),lt=Ae(Ce.start,T.width,4);Ke.start<=ze+1&&Ue===lt&&Ae(Ke.start+Ke.count-1,T.width,4)===Ue?Ce.count=Math.max(Ce.count,Ke.start+Ke.count-Ce.start):(++Ze,de[Ze]=Ke)}de.length=Ze+1;const we=o.getParameter(o.UNPACK_ROW_LENGTH),qe=o.getParameter(o.UNPACK_SKIP_PIXELS),Ye=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,T.width);for(let Ee=0,Ce=de.length;Ee<Ce;Ee++){const Ke=de[Ee],ze=Math.floor(Ke.start/4),Ue=Math.ceil(Ke.count/4),lt=ze%T.width,W=Math.floor(ze/T.width),Te=Ue,De=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,lt),o.pixelStorei(o.UNPACK_SKIP_ROWS,W),i.texSubImage2D(o.TEXTURE_2D,0,lt,W,Te,De,ae,pe,T.data)}L.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,we),o.pixelStorei(o.UNPACK_SKIP_PIXELS,qe),o.pixelStorei(o.UNPACK_SKIP_ROWS,Ye)}}function ie(L,T,ae){let pe=o.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(pe=o.TEXTURE_2D_ARRAY),T.isData3DTexture&&(pe=o.TEXTURE_3D);const Se=ye(L,T),de=T.source;i.bindTexture(pe,L.__webglTexture,o.TEXTURE0+ae);const Ze=s.get(de);if(de.version!==Ze.__version||Se===!0){i.activeTexture(o.TEXTURE0+ae);const we=Nt.getPrimaries(Nt.workingColorSpace),qe=T.colorSpace===ka?null:Nt.getPrimaries(T.colorSpace),Ye=T.colorSpace===ka||we===qe?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye);let Ee=C(T.image,!1,l.maxTextureSize);Ee=en(T,Ee);const Ce=c.convert(T.format,T.colorSpace),Ke=c.convert(T.type);let ze=U(T.internalFormat,Ce,Ke,T.colorSpace,T.isVideoTexture);se(pe,T);let Ue;const lt=T.mipmaps,W=T.isVideoTexture!==!0,Te=Ze.__version===void 0||Se===!0,De=de.dataReady,Ie=k(T,Ee);if(T.isDepthTexture)ze=N(T.format===Yo,T.type),Te&&(W?i.texStorage2D(o.TEXTURE_2D,1,ze,Ee.width,Ee.height):i.texImage2D(o.TEXTURE_2D,0,ze,Ee.width,Ee.height,0,Ce,Ke,null));else if(T.isDataTexture)if(lt.length>0){W&&Te&&i.texStorage2D(o.TEXTURE_2D,Ie,ze,lt[0].width,lt[0].height);for(let be=0,_e=lt.length;be<_e;be++)Ue=lt[be],W?De&&i.texSubImage2D(o.TEXTURE_2D,be,0,0,Ue.width,Ue.height,Ce,Ke,Ue.data):i.texImage2D(o.TEXTURE_2D,be,ze,Ue.width,Ue.height,0,Ce,Ke,Ue.data);T.generateMipmaps=!1}else W?(Te&&i.texStorage2D(o.TEXTURE_2D,Ie,ze,Ee.width,Ee.height),De&&Ne(T,Ee,Ce,Ke)):i.texImage2D(o.TEXTURE_2D,0,ze,Ee.width,Ee.height,0,Ce,Ke,Ee.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){W&&Te&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Ie,ze,lt[0].width,lt[0].height,Ee.depth);for(let be=0,_e=lt.length;be<_e;be++)if(Ue=lt[be],T.format!==Ei)if(Ce!==null)if(W){if(De)if(T.layerUpdates.size>0){const He=A_(Ue.width,Ue.height,T.format,T.type);for(const rt of T.layerUpdates){const Pt=Ue.data.subarray(rt*He/Ue.data.BYTES_PER_ELEMENT,(rt+1)*He/Ue.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,be,0,0,rt,Ue.width,Ue.height,1,Ce,Pt)}T.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,be,0,0,0,Ue.width,Ue.height,Ee.depth,Ce,Ue.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,be,ze,Ue.width,Ue.height,Ee.depth,0,Ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else W?De&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,be,0,0,0,Ue.width,Ue.height,Ee.depth,Ce,Ke,Ue.data):i.texImage3D(o.TEXTURE_2D_ARRAY,be,ze,Ue.width,Ue.height,Ee.depth,0,Ce,Ke,Ue.data)}else{W&&Te&&i.texStorage2D(o.TEXTURE_2D,Ie,ze,lt[0].width,lt[0].height);for(let be=0,_e=lt.length;be<_e;be++)Ue=lt[be],T.format!==Ei?Ce!==null?W?De&&i.compressedTexSubImage2D(o.TEXTURE_2D,be,0,0,Ue.width,Ue.height,Ce,Ue.data):i.compressedTexImage2D(o.TEXTURE_2D,be,ze,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):W?De&&i.texSubImage2D(o.TEXTURE_2D,be,0,0,Ue.width,Ue.height,Ce,Ke,Ue.data):i.texImage2D(o.TEXTURE_2D,be,ze,Ue.width,Ue.height,0,Ce,Ke,Ue.data)}else if(T.isDataArrayTexture)if(W){if(Te&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Ie,ze,Ee.width,Ee.height,Ee.depth),De)if(T.layerUpdates.size>0){const be=A_(Ee.width,Ee.height,T.format,T.type);for(const _e of T.layerUpdates){const He=Ee.data.subarray(_e*be/Ee.data.BYTES_PER_ELEMENT,(_e+1)*be/Ee.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,_e,Ee.width,Ee.height,1,Ce,Ke,He)}T.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Ee.width,Ee.height,Ee.depth,Ce,Ke,Ee.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,ze,Ee.width,Ee.height,Ee.depth,0,Ce,Ke,Ee.data);else if(T.isData3DTexture)W?(Te&&i.texStorage3D(o.TEXTURE_3D,Ie,ze,Ee.width,Ee.height,Ee.depth),De&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Ee.width,Ee.height,Ee.depth,Ce,Ke,Ee.data)):i.texImage3D(o.TEXTURE_3D,0,ze,Ee.width,Ee.height,Ee.depth,0,Ce,Ke,Ee.data);else if(T.isFramebufferTexture){if(Te)if(W)i.texStorage2D(o.TEXTURE_2D,Ie,ze,Ee.width,Ee.height);else{let be=Ee.width,_e=Ee.height;for(let He=0;He<Ie;He++)i.texImage2D(o.TEXTURE_2D,He,ze,be,_e,0,Ce,Ke,null),be>>=1,_e>>=1}}else if(lt.length>0){if(W&&Te){const be=$t(lt[0]);i.texStorage2D(o.TEXTURE_2D,Ie,ze,be.width,be.height)}for(let be=0,_e=lt.length;be<_e;be++)Ue=lt[be],W?De&&i.texSubImage2D(o.TEXTURE_2D,be,0,0,Ce,Ke,Ue):i.texImage2D(o.TEXTURE_2D,be,ze,Ce,Ke,Ue);T.generateMipmaps=!1}else if(W){if(Te){const be=$t(Ee);i.texStorage2D(o.TEXTURE_2D,Ie,ze,be.width,be.height)}De&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Ce,Ke,Ee)}else i.texImage2D(o.TEXTURE_2D,0,ze,Ce,Ke,Ee);b(T)&&g(pe),Ze.__version=de.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function fe(L,T,ae){if(T.image.length!==6)return;const pe=ye(L,T),Se=T.source;i.bindTexture(o.TEXTURE_CUBE_MAP,L.__webglTexture,o.TEXTURE0+ae);const de=s.get(Se);if(Se.version!==de.__version||pe===!0){i.activeTexture(o.TEXTURE0+ae);const Ze=Nt.getPrimaries(Nt.workingColorSpace),we=T.colorSpace===ka?null:Nt.getPrimaries(T.colorSpace),qe=T.colorSpace===ka||Ze===we?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe);const Ye=T.isCompressedTexture||T.image[0].isCompressedTexture,Ee=T.image[0]&&T.image[0].isDataTexture,Ce=[];for(let _e=0;_e<6;_e++)!Ye&&!Ee?Ce[_e]=C(T.image[_e],!0,l.maxCubemapSize):Ce[_e]=Ee?T.image[_e].image:T.image[_e],Ce[_e]=en(T,Ce[_e]);const Ke=Ce[0],ze=c.convert(T.format,T.colorSpace),Ue=c.convert(T.type),lt=U(T.internalFormat,ze,Ue,T.colorSpace),W=T.isVideoTexture!==!0,Te=de.__version===void 0||pe===!0,De=Se.dataReady;let Ie=k(T,Ke);se(o.TEXTURE_CUBE_MAP,T);let be;if(Ye){W&&Te&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Ie,lt,Ke.width,Ke.height);for(let _e=0;_e<6;_e++){be=Ce[_e].mipmaps;for(let He=0;He<be.length;He++){const rt=be[He];T.format!==Ei?ze!==null?W?De&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He,0,0,rt.width,rt.height,ze,rt.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He,lt,rt.width,rt.height,0,rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?De&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He,0,0,rt.width,rt.height,ze,Ue,rt.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He,lt,rt.width,rt.height,0,ze,Ue,rt.data)}}}else{if(be=T.mipmaps,W&&Te){be.length>0&&Ie++;const _e=$t(Ce[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Ie,lt,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(Ee){W?De&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Ce[_e].width,Ce[_e].height,ze,Ue,Ce[_e].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,lt,Ce[_e].width,Ce[_e].height,0,ze,Ue,Ce[_e].data);for(let He=0;He<be.length;He++){const Pt=be[He].image[_e].image;W?De&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He+1,0,0,Pt.width,Pt.height,ze,Ue,Pt.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He+1,lt,Pt.width,Pt.height,0,ze,Ue,Pt.data)}}else{W?De&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,ze,Ue,Ce[_e]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,lt,ze,Ue,Ce[_e]);for(let He=0;He<be.length;He++){const rt=be[He];W?De&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He+1,0,0,ze,Ue,rt.image[_e]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He+1,lt,ze,Ue,rt.image[_e])}}}b(T)&&g(o.TEXTURE_CUBE_MAP),de.__version=Se.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Re(L,T,ae,pe,Se,de){const Ze=c.convert(ae.format,ae.colorSpace),we=c.convert(ae.type),qe=U(ae.internalFormat,Ze,we,ae.colorSpace),Ye=s.get(T),Ee=s.get(ae);if(Ee.__renderTarget=T,!Ye.__hasExternalTextures){const Ce=Math.max(1,T.width>>de),Ke=Math.max(1,T.height>>de);Se===o.TEXTURE_3D||Se===o.TEXTURE_2D_ARRAY?i.texImage3D(Se,de,qe,Ce,Ke,T.depth,0,Ze,we,null):i.texImage2D(Se,de,qe,Ce,Ke,0,Ze,we,null)}i.bindFramebuffer(o.FRAMEBUFFER,L),Ge(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,pe,Se,Ee.__webglTexture,0,bt(T)):(Se===o.TEXTURE_2D||Se>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Se<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,pe,Se,Ee.__webglTexture,de),i.bindFramebuffer(o.FRAMEBUFFER,null)}function Be(L,T,ae){if(o.bindRenderbuffer(o.RENDERBUFFER,L),T.depthBuffer){const pe=T.depthTexture,Se=pe&&pe.isDepthTexture?pe.type:null,de=N(T.stencilBuffer,Se),Ze=T.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,we=bt(T);Ge(T)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,we,de,T.width,T.height):ae?o.renderbufferStorageMultisample(o.RENDERBUFFER,we,de,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,de,T.width,T.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Ze,o.RENDERBUFFER,L)}else{const pe=T.textures;for(let Se=0;Se<pe.length;Se++){const de=pe[Se],Ze=c.convert(de.format,de.colorSpace),we=c.convert(de.type),qe=U(de.internalFormat,Ze,we,de.colorSpace),Ye=bt(T);ae&&Ge(T)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ye,qe,T.width,T.height):Ge(T)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ye,qe,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,qe,T.width,T.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function ke(L,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const pe=s.get(T.depthTexture);pe.__renderTarget=T,(!pe.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),ce(T.depthTexture,0);const Se=pe.__webglTexture,de=bt(T);if(T.depthTexture.format===qo)Ge(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Se,0,de):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Se,0);else if(T.depthTexture.format===Yo)Ge(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Se,0,de):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Se,0);else throw new Error("Unknown depthTexture format")}function ct(L){const T=s.get(L),ae=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){const pe=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),pe){const Se=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,pe.removeEventListener("dispose",Se)};pe.addEventListener("dispose",Se),T.__depthDisposeCallback=Se}T.__boundDepthTexture=pe}if(L.depthTexture&&!T.__autoAllocateDepthBuffer){if(ae)throw new Error("target.depthTexture not supported in Cube render targets");const pe=L.texture.mipmaps;pe&&pe.length>0?ke(T.__webglFramebuffer[0],L):ke(T.__webglFramebuffer,L)}else if(ae){T.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[pe]),T.__webglDepthbuffer[pe]===void 0)T.__webglDepthbuffer[pe]=o.createRenderbuffer(),Be(T.__webglDepthbuffer[pe],L,!1);else{const Se=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,de=T.__webglDepthbuffer[pe];o.bindRenderbuffer(o.RENDERBUFFER,de),o.framebufferRenderbuffer(o.FRAMEBUFFER,Se,o.RENDERBUFFER,de)}}else{const pe=L.texture.mipmaps;if(pe&&pe.length>0?i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=o.createRenderbuffer(),Be(T.__webglDepthbuffer,L,!1);else{const Se=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,de=T.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,de),o.framebufferRenderbuffer(o.FRAMEBUFFER,Se,o.RENDERBUFFER,de)}}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Jt(L,T,ae){const pe=s.get(L);T!==void 0&&Re(pe.__webglFramebuffer,L,L.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),ae!==void 0&&ct(L)}function P(L){const T=L.texture,ae=s.get(L),pe=s.get(T);L.addEventListener("dispose",B);const Se=L.textures,de=L.isWebGLCubeRenderTarget===!0,Ze=Se.length>1;if(Ze||(pe.__webglTexture===void 0&&(pe.__webglTexture=o.createTexture()),pe.__version=T.version,d.memory.textures++),de){ae.__webglFramebuffer=[];for(let we=0;we<6;we++)if(T.mipmaps&&T.mipmaps.length>0){ae.__webglFramebuffer[we]=[];for(let qe=0;qe<T.mipmaps.length;qe++)ae.__webglFramebuffer[we][qe]=o.createFramebuffer()}else ae.__webglFramebuffer[we]=o.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){ae.__webglFramebuffer=[];for(let we=0;we<T.mipmaps.length;we++)ae.__webglFramebuffer[we]=o.createFramebuffer()}else ae.__webglFramebuffer=o.createFramebuffer();if(Ze)for(let we=0,qe=Se.length;we<qe;we++){const Ye=s.get(Se[we]);Ye.__webglTexture===void 0&&(Ye.__webglTexture=o.createTexture(),d.memory.textures++)}if(L.samples>0&&Ge(L)===!1){ae.__webglMultisampledFramebuffer=o.createFramebuffer(),ae.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,ae.__webglMultisampledFramebuffer);for(let we=0;we<Se.length;we++){const qe=Se[we];ae.__webglColorRenderbuffer[we]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,ae.__webglColorRenderbuffer[we]);const Ye=c.convert(qe.format,qe.colorSpace),Ee=c.convert(qe.type),Ce=U(qe.internalFormat,Ye,Ee,qe.colorSpace,L.isXRRenderTarget===!0),Ke=bt(L);o.renderbufferStorageMultisample(o.RENDERBUFFER,Ke,Ce,L.width,L.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+we,o.RENDERBUFFER,ae.__webglColorRenderbuffer[we])}o.bindRenderbuffer(o.RENDERBUFFER,null),L.depthBuffer&&(ae.__webglDepthRenderbuffer=o.createRenderbuffer(),Be(ae.__webglDepthRenderbuffer,L,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(de){i.bindTexture(o.TEXTURE_CUBE_MAP,pe.__webglTexture),se(o.TEXTURE_CUBE_MAP,T);for(let we=0;we<6;we++)if(T.mipmaps&&T.mipmaps.length>0)for(let qe=0;qe<T.mipmaps.length;qe++)Re(ae.__webglFramebuffer[we][qe],L,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+we,qe);else Re(ae.__webglFramebuffer[we],L,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+we,0);b(T)&&g(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Ze){for(let we=0,qe=Se.length;we<qe;we++){const Ye=Se[we],Ee=s.get(Ye);let Ce=o.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Ce=L.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Ce,Ee.__webglTexture),se(Ce,Ye),Re(ae.__webglFramebuffer,L,Ye,o.COLOR_ATTACHMENT0+we,Ce,0),b(Ye)&&g(Ce)}i.unbindTexture()}else{let we=o.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(we=L.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(we,pe.__webglTexture),se(we,T),T.mipmaps&&T.mipmaps.length>0)for(let qe=0;qe<T.mipmaps.length;qe++)Re(ae.__webglFramebuffer[qe],L,T,o.COLOR_ATTACHMENT0,we,qe);else Re(ae.__webglFramebuffer,L,T,o.COLOR_ATTACHMENT0,we,0);b(T)&&g(we),i.unbindTexture()}L.depthBuffer&&ct(L)}function at(L){const T=L.textures;for(let ae=0,pe=T.length;ae<pe;ae++){const Se=T[ae];if(b(Se)){const de=I(L),Ze=s.get(Se).__webglTexture;i.bindTexture(de,Ze),g(de),i.unbindTexture()}}}const et=[],Qe=[];function Fe(L){if(L.samples>0){if(Ge(L)===!1){const T=L.textures,ae=L.width,pe=L.height;let Se=o.COLOR_BUFFER_BIT;const de=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ze=s.get(L),we=T.length>1;if(we)for(let Ye=0;Ye<T.length;Ye++)i.bindFramebuffer(o.FRAMEBUFFER,Ze.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ye,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Ze.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ye,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Ze.__webglMultisampledFramebuffer);const qe=L.texture.mipmaps;qe&&qe.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer);for(let Ye=0;Ye<T.length;Ye++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Se|=o.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Se|=o.STENCIL_BUFFER_BIT)),we){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Ze.__webglColorRenderbuffer[Ye]);const Ee=s.get(T[Ye]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Ee,0)}o.blitFramebuffer(0,0,ae,pe,0,0,ae,pe,Se,o.NEAREST),m===!0&&(et.length=0,Qe.length=0,et.push(o.COLOR_ATTACHMENT0+Ye),L.depthBuffer&&L.resolveDepthBuffer===!1&&(et.push(de),Qe.push(de),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,Qe)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,et))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),we)for(let Ye=0;Ye<T.length;Ye++){i.bindFramebuffer(o.FRAMEBUFFER,Ze.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ye,o.RENDERBUFFER,Ze.__webglColorRenderbuffer[Ye]);const Ee=s.get(T[Ye]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Ze.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ye,o.TEXTURE_2D,Ee,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ze.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&m){const T=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[T])}}}function bt(L){return Math.min(l.maxSamples,L.samples)}function Ge(L){const T=s.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function st(L){const T=d.render.frame;v.get(L)!==T&&(v.set(L,T),L.update())}function en(L,T){const ae=L.colorSpace,pe=L.format,Se=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||ae!==Or&&ae!==ka&&(Nt.getTransfer(ae)===Gt?(pe!==Ei||Se!==Ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ae)),T}function $t(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(p.width=L.naturalWidth||L.width,p.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(p.width=L.displayWidth,p.height=L.displayHeight):(p.width=L.width,p.height=L.height),p}this.allocateTextureUnit=J,this.resetTextureUnits=V,this.setTexture2D=ce,this.setTexture2DArray=O,this.setTexture3D=$,this.setTextureCube=q,this.rebindTextures=Jt,this.setupRenderTarget=P,this.updateRenderTargetMipmap=at,this.updateMultisampleRenderTarget=Fe,this.setupDepthRenderbuffer=ct,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=Ge}function S2(o,e){function i(s,l=ka){let c;const d=Nt.getTransfer(l);if(s===Ii)return o.UNSIGNED_BYTE;if(s===Oh)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Ph)return o.UNSIGNED_SHORT_5_5_5_1;if(s===sv)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===rv)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===iv)return o.BYTE;if(s===av)return o.SHORT;if(s===Xo)return o.UNSIGNED_SHORT;if(s===Lh)return o.INT;if(s===As)return o.UNSIGNED_INT;if(s===zi)return o.FLOAT;if(s===Qo)return o.HALF_FLOAT;if(s===ov)return o.ALPHA;if(s===lv)return o.RGB;if(s===Ei)return o.RGBA;if(s===qo)return o.DEPTH_COMPONENT;if(s===Yo)return o.DEPTH_STENCIL;if(s===zh)return o.RED;if(s===Bh)return o.RED_INTEGER;if(s===cv)return o.RG;if(s===Ih)return o.RG_INTEGER;if(s===Fh)return o.RGBA_INTEGER;if(s===Uc||s===Lc||s===Oc||s===Pc)if(d===Gt)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(s===Uc)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Lc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Oc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Pc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(s===Uc)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Lc)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Oc)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Pc)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Zd||s===Kd||s===Qd||s===Jd)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(s===Zd)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Kd)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Qd)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Jd)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===$d||s===eh||s===th)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(s===$d||s===eh)return d===Gt?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(s===th)return d===Gt?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===nh||s===ih||s===ah||s===sh||s===rh||s===oh||s===lh||s===ch||s===uh||s===fh||s===dh||s===hh||s===ph||s===mh)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(s===nh)return d===Gt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===ih)return d===Gt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===ah)return d===Gt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===sh)return d===Gt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===rh)return d===Gt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===oh)return d===Gt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===lh)return d===Gt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===ch)return d===Gt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===uh)return d===Gt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===fh)return d===Gt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===dh)return d===Gt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===hh)return d===Gt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===ph)return d===Gt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===mh)return d===Gt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===gh||s===_h||s===vh)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(s===gh)return d===Gt?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===_h)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===vh)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===xh||s===yh||s===Sh||s===Mh)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(s===xh)return c.COMPRESSED_RED_RGTC1_EXT;if(s===yh)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Sh)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Mh)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Wo?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const M2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,b2=`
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

}`;class E2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const s=new Mv(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new qa({vertexShader:M2,fragmentShader:b2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new mn(new Gc(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class T2 extends zr{constructor(e,i){super();const s=this;let l=null,c=1,d=null,h="local-floor",m=1,p=null,v=null,_=null,y=null,M=null,A=null;const C=typeof XRWebGLBinding<"u",b=new E2,g={},I=i.getContextAttributes();let U=null,N=null;const k=[],H=[],B=new wt;let X=null;const S=new gi;S.viewport=new kt;const E=new gi;E.viewport=new kt;const F=[S,E],V=new BM;let J=null,ee=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let fe=k[ie];return fe===void 0&&(fe=new Ed,k[ie]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(ie){let fe=k[ie];return fe===void 0&&(fe=new Ed,k[ie]=fe),fe.getGripSpace()},this.getHand=function(ie){let fe=k[ie];return fe===void 0&&(fe=new Ed,k[ie]=fe),fe.getHandSpace()};function ce(ie){const fe=H.indexOf(ie.inputSource);if(fe===-1)return;const Re=k[fe];Re!==void 0&&(Re.update(ie.inputSource,ie.frame,p||d),Re.dispatchEvent({type:ie.type,data:ie.inputSource}))}function O(){l.removeEventListener("select",ce),l.removeEventListener("selectstart",ce),l.removeEventListener("selectend",ce),l.removeEventListener("squeeze",ce),l.removeEventListener("squeezestart",ce),l.removeEventListener("squeezeend",ce),l.removeEventListener("end",O),l.removeEventListener("inputsourceschange",$);for(let ie=0;ie<k.length;ie++){const fe=H[ie];fe!==null&&(H[ie]=null,k[ie].disconnect(fe))}J=null,ee=null,b.reset();for(const ie in g)delete g[ie];e.setRenderTarget(U),M=null,y=null,_=null,l=null,N=null,Ne.stop(),s.isPresenting=!1,e.setPixelRatio(X),e.setSize(B.width,B.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){c=ie,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){h=ie,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||d},this.setReferenceSpace=function(ie){p=ie},this.getBaseLayer=function(){return y!==null?y:M},this.getBinding=function(){return _===null&&C&&(_=new XRWebGLBinding(l,i)),_},this.getFrame=function(){return A},this.getSession=function(){return l},this.setSession=async function(ie){if(l=ie,l!==null){if(U=e.getRenderTarget(),l.addEventListener("select",ce),l.addEventListener("selectstart",ce),l.addEventListener("selectend",ce),l.addEventListener("squeeze",ce),l.addEventListener("squeezestart",ce),l.addEventListener("squeezeend",ce),l.addEventListener("end",O),l.addEventListener("inputsourceschange",$),I.xrCompatible!==!0&&await i.makeXRCompatible(),X=e.getPixelRatio(),e.getSize(B),C&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,Be=null,ke=null;I.depth&&(ke=I.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Re=I.stencil?Yo:qo,Be=I.stencil?Wo:As);const ct={colorFormat:i.RGBA8,depthFormat:ke,scaleFactor:c};_=this.getBinding(),y=_.createProjectionLayer(ct),l.updateRenderState({layers:[y]}),e.setPixelRatio(1),e.setSize(y.textureWidth,y.textureHeight,!1),N=new Rs(y.textureWidth,y.textureHeight,{format:Ei,type:Ii,depthTexture:new Sv(y.textureWidth,y.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:I.stencil,colorSpace:e.outputColorSpace,samples:I.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}else{const Re={antialias:I.antialias,alpha:!0,depth:I.depth,stencil:I.stencil,framebufferScaleFactor:c};M=new XRWebGLLayer(l,i,Re),l.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),N=new Rs(M.framebufferWidth,M.framebufferHeight,{format:Ei,type:Ii,colorSpace:e.outputColorSpace,stencilBuffer:I.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}N.isXRRenderTarget=!0,this.setFoveation(m),p=null,d=await l.requestReferenceSpace(h),Ne.setContext(l),Ne.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function $(ie){for(let fe=0;fe<ie.removed.length;fe++){const Re=ie.removed[fe],Be=H.indexOf(Re);Be>=0&&(H[Be]=null,k[Be].disconnect(Re))}for(let fe=0;fe<ie.added.length;fe++){const Re=ie.added[fe];let Be=H.indexOf(Re);if(Be===-1){for(let ct=0;ct<k.length;ct++)if(ct>=H.length){H.push(Re),Be=ct;break}else if(H[ct]===null){H[ct]=Re,Be=ct;break}if(Be===-1)break}const ke=k[Be];ke&&ke.connect(Re)}}const q=new Q,ve=new Q;function Me(ie,fe,Re){q.setFromMatrixPosition(fe.matrixWorld),ve.setFromMatrixPosition(Re.matrixWorld);const Be=q.distanceTo(ve),ke=fe.projectionMatrix.elements,ct=Re.projectionMatrix.elements,Jt=ke[14]/(ke[10]-1),P=ke[14]/(ke[10]+1),at=(ke[9]+1)/ke[5],et=(ke[9]-1)/ke[5],Qe=(ke[8]-1)/ke[0],Fe=(ct[8]+1)/ct[0],bt=Jt*Qe,Ge=Jt*Fe,st=Be/(-Qe+Fe),en=st*-Qe;if(fe.matrixWorld.decompose(ie.position,ie.quaternion,ie.scale),ie.translateX(en),ie.translateZ(st),ie.matrixWorld.compose(ie.position,ie.quaternion,ie.scale),ie.matrixWorldInverse.copy(ie.matrixWorld).invert(),ke[10]===-1)ie.projectionMatrix.copy(fe.projectionMatrix),ie.projectionMatrixInverse.copy(fe.projectionMatrixInverse);else{const $t=Jt+st,L=P+st,T=bt-en,ae=Ge+(Be-en),pe=at*P/L*$t,Se=et*P/L*$t;ie.projectionMatrix.makePerspective(T,ae,pe,Se,$t,L),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert()}}function z(ie,fe){fe===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(fe.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(l===null)return;let fe=ie.near,Re=ie.far;b.texture!==null&&(b.depthNear>0&&(fe=b.depthNear),b.depthFar>0&&(Re=b.depthFar)),V.near=E.near=S.near=fe,V.far=E.far=S.far=Re,(J!==V.near||ee!==V.far)&&(l.updateRenderState({depthNear:V.near,depthFar:V.far}),J=V.near,ee=V.far),V.layers.mask=ie.layers.mask|6,S.layers.mask=V.layers.mask&3,E.layers.mask=V.layers.mask&5;const Be=ie.parent,ke=V.cameras;z(V,Be);for(let ct=0;ct<ke.length;ct++)z(ke[ct],Be);ke.length===2?Me(V,S,E):V.projectionMatrix.copy(S.projectionMatrix),se(ie,V,Be)};function se(ie,fe,Re){Re===null?ie.matrix.copy(fe.matrixWorld):(ie.matrix.copy(Re.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(fe.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(fe.projectionMatrix),ie.projectionMatrixInverse.copy(fe.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=Zo*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(y===null&&M===null))return m},this.setFoveation=function(ie){m=ie,y!==null&&(y.fixedFoveation=ie),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=ie)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(V)},this.getCameraTexture=function(ie){return g[ie]};let ye=null;function Ae(ie,fe){if(v=fe.getViewerPose(p||d),A=fe,v!==null){const Re=v.views;M!==null&&(e.setRenderTargetFramebuffer(N,M.framebuffer),e.setRenderTarget(N));let Be=!1;Re.length!==V.cameras.length&&(V.cameras.length=0,Be=!0);for(let P=0;P<Re.length;P++){const at=Re[P];let et=null;if(M!==null)et=M.getViewport(at);else{const Fe=_.getViewSubImage(y,at);et=Fe.viewport,P===0&&(e.setRenderTargetTextures(N,Fe.colorTexture,Fe.depthStencilTexture),e.setRenderTarget(N))}let Qe=F[P];Qe===void 0&&(Qe=new gi,Qe.layers.enable(P),Qe.viewport=new kt,F[P]=Qe),Qe.matrix.fromArray(at.transform.matrix),Qe.matrix.decompose(Qe.position,Qe.quaternion,Qe.scale),Qe.projectionMatrix.fromArray(at.projectionMatrix),Qe.projectionMatrixInverse.copy(Qe.projectionMatrix).invert(),Qe.viewport.set(et.x,et.y,et.width,et.height),P===0&&(V.matrix.copy(Qe.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Be===!0&&V.cameras.push(Qe)}const ke=l.enabledFeatures;if(ke&&ke.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&C){_=s.getBinding();const P=_.getDepthInformation(Re[0]);P&&P.isValid&&P.texture&&b.init(P,l.renderState)}if(ke&&ke.includes("camera-access")&&C){e.state.unbindTexture(),_=s.getBinding();for(let P=0;P<Re.length;P++){const at=Re[P].camera;if(at){let et=g[at];et||(et=new Mv,g[at]=et);const Qe=_.getCameraImage(at);et.sourceTexture=Qe}}}}for(let Re=0;Re<k.length;Re++){const Be=H[Re],ke=k[Re];Be!==null&&ke!==void 0&&ke.update(Be,fe,p||d)}ye&&ye(ie,fe),fe.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:fe}),A=null}const Ne=new Ev;Ne.setAnimationLoop(Ae),this.setAnimationLoop=function(ie){ye=ie},this.dispose=function(){}}}const xs=new Ai,A2=new Kt;function R2(o,e){function i(b,g){b.matrixAutoUpdate===!0&&b.updateMatrix(),g.value.copy(b.matrix)}function s(b,g){g.color.getRGB(b.fogColor.value,_v(o)),g.isFog?(b.fogNear.value=g.near,b.fogFar.value=g.far):g.isFogExp2&&(b.fogDensity.value=g.density)}function l(b,g,I,U,N){g.isMeshBasicMaterial||g.isMeshLambertMaterial?c(b,g):g.isMeshToonMaterial?(c(b,g),_(b,g)):g.isMeshPhongMaterial?(c(b,g),v(b,g)):g.isMeshStandardMaterial?(c(b,g),y(b,g),g.isMeshPhysicalMaterial&&M(b,g,N)):g.isMeshMatcapMaterial?(c(b,g),A(b,g)):g.isMeshDepthMaterial?c(b,g):g.isMeshDistanceMaterial?(c(b,g),C(b,g)):g.isMeshNormalMaterial?c(b,g):g.isLineBasicMaterial?(d(b,g),g.isLineDashedMaterial&&h(b,g)):g.isPointsMaterial?m(b,g,I,U):g.isSpriteMaterial?p(b,g):g.isShadowMaterial?(b.color.value.copy(g.color),b.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function c(b,g){b.opacity.value=g.opacity,g.color&&b.diffuse.value.copy(g.color),g.emissive&&b.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(b.map.value=g.map,i(g.map,b.mapTransform)),g.alphaMap&&(b.alphaMap.value=g.alphaMap,i(g.alphaMap,b.alphaMapTransform)),g.bumpMap&&(b.bumpMap.value=g.bumpMap,i(g.bumpMap,b.bumpMapTransform),b.bumpScale.value=g.bumpScale,g.side===Fn&&(b.bumpScale.value*=-1)),g.normalMap&&(b.normalMap.value=g.normalMap,i(g.normalMap,b.normalMapTransform),b.normalScale.value.copy(g.normalScale),g.side===Fn&&b.normalScale.value.negate()),g.displacementMap&&(b.displacementMap.value=g.displacementMap,i(g.displacementMap,b.displacementMapTransform),b.displacementScale.value=g.displacementScale,b.displacementBias.value=g.displacementBias),g.emissiveMap&&(b.emissiveMap.value=g.emissiveMap,i(g.emissiveMap,b.emissiveMapTransform)),g.specularMap&&(b.specularMap.value=g.specularMap,i(g.specularMap,b.specularMapTransform)),g.alphaTest>0&&(b.alphaTest.value=g.alphaTest);const I=e.get(g),U=I.envMap,N=I.envMapRotation;U&&(b.envMap.value=U,xs.copy(N),xs.x*=-1,xs.y*=-1,xs.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(xs.y*=-1,xs.z*=-1),b.envMapRotation.value.setFromMatrix4(A2.makeRotationFromEuler(xs)),b.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,b.reflectivity.value=g.reflectivity,b.ior.value=g.ior,b.refractionRatio.value=g.refractionRatio),g.lightMap&&(b.lightMap.value=g.lightMap,b.lightMapIntensity.value=g.lightMapIntensity,i(g.lightMap,b.lightMapTransform)),g.aoMap&&(b.aoMap.value=g.aoMap,b.aoMapIntensity.value=g.aoMapIntensity,i(g.aoMap,b.aoMapTransform))}function d(b,g){b.diffuse.value.copy(g.color),b.opacity.value=g.opacity,g.map&&(b.map.value=g.map,i(g.map,b.mapTransform))}function h(b,g){b.dashSize.value=g.dashSize,b.totalSize.value=g.dashSize+g.gapSize,b.scale.value=g.scale}function m(b,g,I,U){b.diffuse.value.copy(g.color),b.opacity.value=g.opacity,b.size.value=g.size*I,b.scale.value=U*.5,g.map&&(b.map.value=g.map,i(g.map,b.uvTransform)),g.alphaMap&&(b.alphaMap.value=g.alphaMap,i(g.alphaMap,b.alphaMapTransform)),g.alphaTest>0&&(b.alphaTest.value=g.alphaTest)}function p(b,g){b.diffuse.value.copy(g.color),b.opacity.value=g.opacity,b.rotation.value=g.rotation,g.map&&(b.map.value=g.map,i(g.map,b.mapTransform)),g.alphaMap&&(b.alphaMap.value=g.alphaMap,i(g.alphaMap,b.alphaMapTransform)),g.alphaTest>0&&(b.alphaTest.value=g.alphaTest)}function v(b,g){b.specular.value.copy(g.specular),b.shininess.value=Math.max(g.shininess,1e-4)}function _(b,g){g.gradientMap&&(b.gradientMap.value=g.gradientMap)}function y(b,g){b.metalness.value=g.metalness,g.metalnessMap&&(b.metalnessMap.value=g.metalnessMap,i(g.metalnessMap,b.metalnessMapTransform)),b.roughness.value=g.roughness,g.roughnessMap&&(b.roughnessMap.value=g.roughnessMap,i(g.roughnessMap,b.roughnessMapTransform)),g.envMap&&(b.envMapIntensity.value=g.envMapIntensity)}function M(b,g,I){b.ior.value=g.ior,g.sheen>0&&(b.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),b.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(b.sheenColorMap.value=g.sheenColorMap,i(g.sheenColorMap,b.sheenColorMapTransform)),g.sheenRoughnessMap&&(b.sheenRoughnessMap.value=g.sheenRoughnessMap,i(g.sheenRoughnessMap,b.sheenRoughnessMapTransform))),g.clearcoat>0&&(b.clearcoat.value=g.clearcoat,b.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(b.clearcoatMap.value=g.clearcoatMap,i(g.clearcoatMap,b.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(b.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,i(g.clearcoatRoughnessMap,b.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(b.clearcoatNormalMap.value=g.clearcoatNormalMap,i(g.clearcoatNormalMap,b.clearcoatNormalMapTransform),b.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Fn&&b.clearcoatNormalScale.value.negate())),g.dispersion>0&&(b.dispersion.value=g.dispersion),g.iridescence>0&&(b.iridescence.value=g.iridescence,b.iridescenceIOR.value=g.iridescenceIOR,b.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],b.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(b.iridescenceMap.value=g.iridescenceMap,i(g.iridescenceMap,b.iridescenceMapTransform)),g.iridescenceThicknessMap&&(b.iridescenceThicknessMap.value=g.iridescenceThicknessMap,i(g.iridescenceThicknessMap,b.iridescenceThicknessMapTransform))),g.transmission>0&&(b.transmission.value=g.transmission,b.transmissionSamplerMap.value=I.texture,b.transmissionSamplerSize.value.set(I.width,I.height),g.transmissionMap&&(b.transmissionMap.value=g.transmissionMap,i(g.transmissionMap,b.transmissionMapTransform)),b.thickness.value=g.thickness,g.thicknessMap&&(b.thicknessMap.value=g.thicknessMap,i(g.thicknessMap,b.thicknessMapTransform)),b.attenuationDistance.value=g.attenuationDistance,b.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(b.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(b.anisotropyMap.value=g.anisotropyMap,i(g.anisotropyMap,b.anisotropyMapTransform))),b.specularIntensity.value=g.specularIntensity,b.specularColor.value.copy(g.specularColor),g.specularColorMap&&(b.specularColorMap.value=g.specularColorMap,i(g.specularColorMap,b.specularColorMapTransform)),g.specularIntensityMap&&(b.specularIntensityMap.value=g.specularIntensityMap,i(g.specularIntensityMap,b.specularIntensityMapTransform))}function A(b,g){g.matcap&&(b.matcap.value=g.matcap)}function C(b,g){const I=e.get(g).light;b.referencePosition.value.setFromMatrixPosition(I.matrixWorld),b.nearDistance.value=I.shadow.camera.near,b.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function w2(o,e,i,s){let l={},c={},d=[];const h=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function m(I,U){const N=U.program;s.uniformBlockBinding(I,N)}function p(I,U){let N=l[I.id];N===void 0&&(A(I),N=v(I),l[I.id]=N,I.addEventListener("dispose",b));const k=U.program;s.updateUBOMapping(I,k);const H=e.render.frame;c[I.id]!==H&&(y(I),c[I.id]=H)}function v(I){const U=_();I.__bindingPointIndex=U;const N=o.createBuffer(),k=I.__size,H=I.usage;return o.bindBuffer(o.UNIFORM_BUFFER,N),o.bufferData(o.UNIFORM_BUFFER,k,H),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,U,N),N}function _(){for(let I=0;I<h;I++)if(d.indexOf(I)===-1)return d.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(I){const U=l[I.id],N=I.uniforms,k=I.__cache;o.bindBuffer(o.UNIFORM_BUFFER,U);for(let H=0,B=N.length;H<B;H++){const X=Array.isArray(N[H])?N[H]:[N[H]];for(let S=0,E=X.length;S<E;S++){const F=X[S];if(M(F,H,S,k)===!0){const V=F.__offset,J=Array.isArray(F.value)?F.value:[F.value];let ee=0;for(let ce=0;ce<J.length;ce++){const O=J[ce],$=C(O);typeof O=="number"||typeof O=="boolean"?(F.__data[0]=O,o.bufferSubData(o.UNIFORM_BUFFER,V+ee,F.__data)):O.isMatrix3?(F.__data[0]=O.elements[0],F.__data[1]=O.elements[1],F.__data[2]=O.elements[2],F.__data[3]=0,F.__data[4]=O.elements[3],F.__data[5]=O.elements[4],F.__data[6]=O.elements[5],F.__data[7]=0,F.__data[8]=O.elements[6],F.__data[9]=O.elements[7],F.__data[10]=O.elements[8],F.__data[11]=0):(O.toArray(F.__data,ee),ee+=$.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,V,F.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(I,U,N,k){const H=I.value,B=U+"_"+N;if(k[B]===void 0)return typeof H=="number"||typeof H=="boolean"?k[B]=H:k[B]=H.clone(),!0;{const X=k[B];if(typeof H=="number"||typeof H=="boolean"){if(X!==H)return k[B]=H,!0}else if(X.equals(H)===!1)return X.copy(H),!0}return!1}function A(I){const U=I.uniforms;let N=0;const k=16;for(let B=0,X=U.length;B<X;B++){const S=Array.isArray(U[B])?U[B]:[U[B]];for(let E=0,F=S.length;E<F;E++){const V=S[E],J=Array.isArray(V.value)?V.value:[V.value];for(let ee=0,ce=J.length;ee<ce;ee++){const O=J[ee],$=C(O),q=N%k,ve=q%$.boundary,Me=q+ve;N+=ve,Me!==0&&k-Me<$.storage&&(N+=k-Me),V.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=N,N+=$.storage}}}const H=N%k;return H>0&&(N+=k-H),I.__size=N,I.__cache={},this}function C(I){const U={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(U.boundary=4,U.storage=4):I.isVector2?(U.boundary=8,U.storage=8):I.isVector3||I.isColor?(U.boundary=16,U.storage=12):I.isVector4?(U.boundary=16,U.storage=16):I.isMatrix3?(U.boundary=48,U.storage=48):I.isMatrix4?(U.boundary=64,U.storage=64):I.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",I),U}function b(I){const U=I.target;U.removeEventListener("dispose",b);const N=d.indexOf(U.__bindingPointIndex);d.splice(N,1),o.deleteBuffer(l[U.id]),delete l[U.id],delete c[U.id]}function g(){for(const I in l)o.deleteBuffer(l[I]);d=[],l={},c={}}return{bind:m,update:p,dispose:g}}class C2{constructor(e={}){const{canvas:i=Q1(),context:s=null,depth:l=!0,stencil:c=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:p=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:y=!1}=e;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=d;const A=new Uint32Array(4),C=new Int32Array(4);let b=null,g=null;const I=[],U=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xa,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const N=this;let k=!1;this._outputColorSpace=mi;let H=0,B=0,X=null,S=-1,E=null;const F=new kt,V=new kt;let J=null;const ee=new Rt(0);let ce=0,O=i.width,$=i.height,q=1,ve=null,Me=null;const z=new kt(0,0,O,$),se=new kt(0,0,O,$);let ye=!1;const Ae=new jh;let Ne=!1,ie=!1;const fe=new Kt,Re=new Q,Be=new kt,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ct=!1;function Jt(){return X===null?q:1}let P=s;function at(D,Y){return i.getContext(D,Y)}try{const D={alpha:!0,depth:l,stencil:c,antialias:h,premultipliedAlpha:m,preserveDrawingBuffer:p,powerPreference:v,failIfMajorPerformanceCaveat:_};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Nh}`),i.addEventListener("webglcontextlost",De,!1),i.addEventListener("webglcontextrestored",Ie,!1),i.addEventListener("webglcontextcreationerror",be,!1),P===null){const Y="webgl2";if(P=at(Y,D),P===null)throw at(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let et,Qe,Fe,bt,Ge,st,en,$t,L,T,ae,pe,Se,de,Ze,we,qe,Ye,Ee,Ce,Ke,ze,Ue,lt;function W(){et=new FT(P),et.init(),ze=new S2(P,et),Qe=new UT(P,et,e,ze),Fe=new x2(P,et),Qe.reversedDepthBuffer&&y&&Fe.buffers.depth.setReversed(!0),bt=new VT(P),Ge=new r2,st=new y2(P,et,Fe,Ge,Qe,ze,bt),en=new OT(N),$t=new IT(N),L=new YM(P),Ue=new DT(P,L),T=new HT(P,L,bt,Ue),ae=new jT(P,T,L,bt),Ee=new kT(P,Qe,st),we=new LT(Ge),pe=new s2(N,en,$t,et,Qe,Ue,we),Se=new R2(N,Ge),de=new l2,Ze=new p2(et),Ye=new CT(N,en,$t,Fe,ae,M,m),qe=new _2(N,ae,Qe),lt=new w2(P,bt,Qe,Fe),Ce=new NT(P,et,bt),Ke=new GT(P,et,bt),bt.programs=pe.programs,N.capabilities=Qe,N.extensions=et,N.properties=Ge,N.renderLists=de,N.shadowMap=qe,N.state=Fe,N.info=bt}W();const Te=new T2(N,P);this.xr=Te,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const D=et.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=et.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(D){D!==void 0&&(q=D,this.setSize(O,$,!1))},this.getSize=function(D){return D.set(O,$)},this.setSize=function(D,Y,oe=!0){if(Te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=D,$=Y,i.width=Math.floor(D*q),i.height=Math.floor(Y*q),oe===!0&&(i.style.width=D+"px",i.style.height=Y+"px"),this.setViewport(0,0,D,Y)},this.getDrawingBufferSize=function(D){return D.set(O*q,$*q).floor()},this.setDrawingBufferSize=function(D,Y,oe){O=D,$=Y,q=oe,i.width=Math.floor(D*oe),i.height=Math.floor(Y*oe),this.setViewport(0,0,D,Y)},this.getCurrentViewport=function(D){return D.copy(F)},this.getViewport=function(D){return D.copy(z)},this.setViewport=function(D,Y,oe,le){D.isVector4?z.set(D.x,D.y,D.z,D.w):z.set(D,Y,oe,le),Fe.viewport(F.copy(z).multiplyScalar(q).round())},this.getScissor=function(D){return D.copy(se)},this.setScissor=function(D,Y,oe,le){D.isVector4?se.set(D.x,D.y,D.z,D.w):se.set(D,Y,oe,le),Fe.scissor(V.copy(se).multiplyScalar(q).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(D){Fe.setScissorTest(ye=D)},this.setOpaqueSort=function(D){ve=D},this.setTransparentSort=function(D){Me=D},this.getClearColor=function(D){return D.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor(...arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha(...arguments)},this.clear=function(D=!0,Y=!0,oe=!0){let le=0;if(D){let K=!1;if(X!==null){const xe=X.texture.format;K=xe===Fh||xe===Ih||xe===Bh}if(K){const xe=X.texture.type,Le=xe===Ii||xe===As||xe===Xo||xe===Wo||xe===Oh||xe===Ph,je=Ye.getClearColor(),Pe=Ye.getClearAlpha(),Je=je.r,it=je.g,$e=je.b;Le?(A[0]=Je,A[1]=it,A[2]=$e,A[3]=Pe,P.clearBufferuiv(P.COLOR,0,A)):(C[0]=Je,C[1]=it,C[2]=$e,C[3]=Pe,P.clearBufferiv(P.COLOR,0,C))}else le|=P.COLOR_BUFFER_BIT}Y&&(le|=P.DEPTH_BUFFER_BIT),oe&&(le|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",De,!1),i.removeEventListener("webglcontextrestored",Ie,!1),i.removeEventListener("webglcontextcreationerror",be,!1),Ye.dispose(),de.dispose(),Ze.dispose(),Ge.dispose(),en.dispose(),$t.dispose(),ae.dispose(),Ue.dispose(),lt.dispose(),pe.dispose(),Te.dispose(),Te.removeEventListener("sessionstart",ai),Te.removeEventListener("sessionend",Hr),Ri.stop()};function De(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),k=!0}function Ie(){console.log("THREE.WebGLRenderer: Context Restored."),k=!1;const D=bt.autoReset,Y=qe.enabled,oe=qe.autoUpdate,le=qe.needsUpdate,K=qe.type;W(),bt.autoReset=D,qe.enabled=Y,qe.autoUpdate=oe,qe.needsUpdate=le,qe.type=K}function be(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function _e(D){const Y=D.target;Y.removeEventListener("dispose",_e),He(Y)}function He(D){rt(D),Ge.remove(D)}function rt(D){const Y=Ge.get(D).programs;Y!==void 0&&(Y.forEach(function(oe){pe.releaseProgram(oe)}),D.isShaderMaterial&&pe.releaseShaderCache(D))}this.renderBufferDirect=function(D,Y,oe,le,K,xe){Y===null&&(Y=ke);const Le=K.isMesh&&K.matrixWorld.determinant()<0,je=ha(D,Y,oe,le,K);Fe.setMaterial(le,Le);let Pe=oe.index,Je=1;if(le.wireframe===!0){if(Pe=T.getWireframeAttribute(oe),Pe===void 0)return;Je=2}const it=oe.drawRange,$e=oe.attributes.position;let pt=it.start*Je,Lt=(it.start+it.count)*Je;xe!==null&&(pt=Math.max(pt,xe.start*Je),Lt=Math.min(Lt,(xe.start+xe.count)*Je)),Pe!==null?(pt=Math.max(pt,0),Lt=Math.min(Lt,Pe.count)):$e!=null&&(pt=Math.max(pt,0),Lt=Math.min(Lt,$e.count));const jt=Lt-pt;if(jt<0||jt===1/0)return;Ue.setup(K,le,je,oe,Pe);let Ot,mt=Ce;if(Pe!==null&&(Ot=L.get(Pe),mt=Ke,mt.setIndex(Ot)),K.isMesh)le.wireframe===!0?(Fe.setLineWidth(le.wireframeLinewidth*Jt()),mt.setMode(P.LINES)):mt.setMode(P.TRIANGLES);else if(K.isLine){let Xe=le.linewidth;Xe===void 0&&(Xe=1),Fe.setLineWidth(Xe*Jt()),K.isLineSegments?mt.setMode(P.LINES):K.isLineLoop?mt.setMode(P.LINE_LOOP):mt.setMode(P.LINE_STRIP)}else K.isPoints?mt.setMode(P.POINTS):K.isSprite&&mt.setMode(P.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)Ko("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),mt.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))mt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const Xe=K._multiDrawStarts,qt=K._multiDrawCounts,Tt=K._multiDrawCount,bn=Pe?L.get(Pe).bytesPerElement:1,Hi=Ge.get(le).currentProgram.getUniforms();for(let vn=0;vn<Tt;vn++)Hi.setValue(P,"_gl_DrawID",vn),mt.render(Xe[vn]/bn,qt[vn])}else if(K.isInstancedMesh)mt.renderInstances(pt,jt,K.count);else if(oe.isInstancedBufferGeometry){const Xe=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,qt=Math.min(oe.instanceCount,Xe);mt.renderInstances(pt,jt,qt)}else mt.render(pt,jt)};function Pt(D,Y,oe){D.transparent===!0&&D.side===ua&&D.forceSinglePass===!1?(D.side=Fn,D.needsUpdate=!0,qn(D,Y,oe),D.side=Wa,D.needsUpdate=!0,qn(D,Y,oe),D.side=ua):qn(D,Y,oe)}this.compile=function(D,Y,oe=null){oe===null&&(oe=D),g=Ze.get(oe),g.init(Y),U.push(g),oe.traverseVisible(function(K){K.isLight&&K.layers.test(Y.layers)&&(g.pushLight(K),K.castShadow&&g.pushShadow(K))}),D!==oe&&D.traverseVisible(function(K){K.isLight&&K.layers.test(Y.layers)&&(g.pushLight(K),K.castShadow&&g.pushShadow(K))}),g.setupLights();const le=new Set;return D.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const xe=K.material;if(xe)if(Array.isArray(xe))for(let Le=0;Le<xe.length;Le++){const je=xe[Le];Pt(je,oe,K),le.add(je)}else Pt(xe,oe,K),le.add(xe)}),g=U.pop(),le},this.compileAsync=function(D,Y,oe=null){const le=this.compile(D,Y,oe);return new Promise(K=>{function xe(){if(le.forEach(function(Le){Ge.get(Le).currentProgram.isReady()&&le.delete(Le)}),le.size===0){K(D);return}setTimeout(xe,10)}et.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let Et=null;function On(D){Et&&Et(D)}function ai(){Ri.stop()}function Hr(){Ri.start()}const Ri=new Ev;Ri.setAnimationLoop(On),typeof self<"u"&&Ri.setContext(self),this.setAnimationLoop=function(D){Et=D,Te.setAnimationLoop(D),D===null?Ri.stop():Ri.start()},Te.addEventListener("sessionstart",ai),Te.addEventListener("sessionend",Hr),this.render=function(D,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),Te.enabled===!0&&Te.isPresenting===!0&&(Te.cameraAutoUpdate===!0&&Te.updateCamera(Y),Y=Te.getCamera()),D.isScene===!0&&D.onBeforeRender(N,D,Y,X),g=Ze.get(D,U.length),g.init(Y),U.push(g),fe.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Ae.setFromProjectionMatrix(fe,Bi,Y.reversedDepth),ie=this.localClippingEnabled,Ne=we.init(this.clippingPlanes,ie),b=de.get(D,I.length),b.init(),I.push(b),Te.enabled===!0&&Te.isPresenting===!0){const xe=N.xr.getDepthSensingMesh();xe!==null&&ws(xe,Y,-1/0,N.sortObjects)}ws(D,Y,0,N.sortObjects),b.finish(),N.sortObjects===!0&&b.sort(ve,Me),ct=Te.enabled===!1||Te.isPresenting===!1||Te.hasDepthSensing()===!1,ct&&Ye.addToRenderList(b,D),this.info.render.frame++,Ne===!0&&we.beginShadows();const oe=g.state.shadowsArray;qe.render(oe,D,Y),Ne===!0&&we.endShadows(),this.info.autoReset===!0&&this.info.reset();const le=b.opaque,K=b.transmissive;if(g.setupLights(),Y.isArrayCamera){const xe=Y.cameras;if(K.length>0)for(let Le=0,je=xe.length;Le<je;Le++){const Pe=xe[Le];Ds(le,K,D,Pe)}ct&&Ye.render(D);for(let Le=0,je=xe.length;Le<je;Le++){const Pe=xe[Le];Cs(b,D,Pe,Pe.viewport)}}else K.length>0&&Ds(le,K,D,Y),ct&&Ye.render(D),Cs(b,D,Y);X!==null&&B===0&&(st.updateMultisampleRenderTarget(X),st.updateRenderTargetMipmap(X)),D.isScene===!0&&D.onAfterRender(N,D,Y),Ue.resetDefaultState(),S=-1,E=null,U.pop(),U.length>0?(g=U[U.length-1],Ne===!0&&we.setGlobalState(N.clippingPlanes,g.state.camera)):g=null,I.pop(),I.length>0?b=I[I.length-1]:b=null};function ws(D,Y,oe,le){if(D.visible===!1)return;if(D.layers.test(Y.layers)){if(D.isGroup)oe=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(Y);else if(D.isLight)g.pushLight(D),D.castShadow&&g.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||Ae.intersectsSprite(D)){le&&Be.setFromMatrixPosition(D.matrixWorld).applyMatrix4(fe);const Le=ae.update(D),je=D.material;je.visible&&b.push(D,Le,je,oe,Be.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||Ae.intersectsObject(D))){const Le=ae.update(D),je=D.material;if(le&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Be.copy(D.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),Be.copy(Le.boundingSphere.center)),Be.applyMatrix4(D.matrixWorld).applyMatrix4(fe)),Array.isArray(je)){const Pe=Le.groups;for(let Je=0,it=Pe.length;Je<it;Je++){const $e=Pe[Je],pt=je[$e.materialIndex];pt&&pt.visible&&b.push(D,Le,pt,oe,Be.z,$e)}}else je.visible&&b.push(D,Le,je,oe,Be.z,null)}}const xe=D.children;for(let Le=0,je=xe.length;Le<je;Le++)ws(xe[Le],Y,oe,le)}function Cs(D,Y,oe,le){const K=D.opaque,xe=D.transmissive,Le=D.transparent;g.setupLightsView(oe),Ne===!0&&we.setGlobalState(N.clippingPlanes,oe),le&&Fe.viewport(F.copy(le)),K.length>0&&Za(K,Y,oe),xe.length>0&&Za(xe,Y,oe),Le.length>0&&Za(Le,Y,oe),Fe.buffers.depth.setTest(!0),Fe.buffers.depth.setMask(!0),Fe.buffers.color.setMask(!0),Fe.setPolygonOffset(!1)}function Ds(D,Y,oe,le){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[le.id]===void 0&&(g.state.transmissionRenderTarget[le.id]=new Rs(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?Qo:Ii,minFilter:Ts,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Nt.workingColorSpace}));const xe=g.state.transmissionRenderTarget[le.id],Le=le.viewport||F;xe.setSize(Le.z*N.transmissionResolutionScale,Le.w*N.transmissionResolutionScale);const je=N.getRenderTarget(),Pe=N.getActiveCubeFace(),Je=N.getActiveMipmapLevel();N.setRenderTarget(xe),N.getClearColor(ee),ce=N.getClearAlpha(),ce<1&&N.setClearColor(16777215,.5),N.clear(),ct&&Ye.render(oe);const it=N.toneMapping;N.toneMapping=Xa;const $e=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),g.setupLightsView(le),Ne===!0&&we.setGlobalState(N.clippingPlanes,le),Za(D,oe,le),st.updateMultisampleRenderTarget(xe),st.updateRenderTargetMipmap(xe),et.has("WEBGL_multisampled_render_to_texture")===!1){let pt=!1;for(let Lt=0,jt=Y.length;Lt<jt;Lt++){const Ot=Y[Lt],mt=Ot.object,Xe=Ot.geometry,qt=Ot.material,Tt=Ot.group;if(qt.side===ua&&mt.layers.test(le.layers)){const bn=qt.side;qt.side=Fn,qt.needsUpdate=!0,Gr(mt,oe,le,Xe,qt,Tt),qt.side=bn,qt.needsUpdate=!0,pt=!0}}pt===!0&&(st.updateMultisampleRenderTarget(xe),st.updateRenderTargetMipmap(xe))}N.setRenderTarget(je,Pe,Je),N.setClearColor(ee,ce),$e!==void 0&&(le.viewport=$e),N.toneMapping=it}function Za(D,Y,oe){const le=Y.isScene===!0?Y.overrideMaterial:null;for(let K=0,xe=D.length;K<xe;K++){const Le=D[K],je=Le.object,Pe=Le.geometry,Je=Le.group;let it=Le.material;it.allowOverride===!0&&le!==null&&(it=le),je.layers.test(oe.layers)&&Gr(je,Y,oe,Pe,it,Je)}}function Gr(D,Y,oe,le,K,xe){D.onBeforeRender(N,Y,oe,le,K,xe),D.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),K.onBeforeRender(N,Y,oe,le,D,xe),K.transparent===!0&&K.side===ua&&K.forceSinglePass===!1?(K.side=Fn,K.needsUpdate=!0,N.renderBufferDirect(oe,Y,le,K,D,xe),K.side=Wa,K.needsUpdate=!0,N.renderBufferDirect(oe,Y,le,K,D,xe),K.side=ua):N.renderBufferDirect(oe,Y,le,K,D,xe),D.onAfterRender(N,Y,oe,le,K,xe)}function qn(D,Y,oe){Y.isScene!==!0&&(Y=ke);const le=Ge.get(D),K=g.state.lights,xe=g.state.shadowsArray,Le=K.state.version,je=pe.getParameters(D,K.state,xe,Y,oe),Pe=pe.getProgramCacheKey(je);let Je=le.programs;le.environment=D.isMeshStandardMaterial?Y.environment:null,le.fog=Y.fog,le.envMap=(D.isMeshStandardMaterial?$t:en).get(D.envMap||le.environment),le.envMapRotation=le.environment!==null&&D.envMap===null?Y.environmentRotation:D.envMapRotation,Je===void 0&&(D.addEventListener("dispose",_e),Je=new Map,le.programs=Je);let it=Je.get(Pe);if(it!==void 0){if(le.currentProgram===it&&le.lightsStateVersion===Le)return Mn(D,je),it}else je.uniforms=pe.getUniforms(D),D.onBeforeCompile(je,N),it=pe.acquireProgram(je,Pe),Je.set(Pe,it),le.uniforms=je.uniforms;const $e=le.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&($e.clippingPlanes=we.uniform),Mn(D,je),le.needsLights=kc(D),le.lightsStateVersion=Le,le.needsLights&&($e.ambientLightColor.value=K.state.ambient,$e.lightProbe.value=K.state.probe,$e.directionalLights.value=K.state.directional,$e.directionalLightShadows.value=K.state.directionalShadow,$e.spotLights.value=K.state.spot,$e.spotLightShadows.value=K.state.spotShadow,$e.rectAreaLights.value=K.state.rectArea,$e.ltc_1.value=K.state.rectAreaLTC1,$e.ltc_2.value=K.state.rectAreaLTC2,$e.pointLights.value=K.state.point,$e.pointLightShadows.value=K.state.pointShadow,$e.hemisphereLights.value=K.state.hemi,$e.directionalShadowMap.value=K.state.directionalShadowMap,$e.directionalShadowMatrix.value=K.state.directionalShadowMatrix,$e.spotShadowMap.value=K.state.spotShadowMap,$e.spotLightMatrix.value=K.state.spotLightMatrix,$e.spotLightMap.value=K.state.spotLightMap,$e.pointShadowMap.value=K.state.pointShadowMap,$e.pointShadowMatrix.value=K.state.pointShadowMatrix),le.currentProgram=it,le.uniformsList=null,it}function on(D){if(D.uniformsList===null){const Y=D.currentProgram.getUniforms();D.uniformsList=zc.seqWithValue(Y.seq,D.uniforms)}return D.uniformsList}function Mn(D,Y){const oe=Ge.get(D);oe.outputColorSpace=Y.outputColorSpace,oe.batching=Y.batching,oe.batchingColor=Y.batchingColor,oe.instancing=Y.instancing,oe.instancingColor=Y.instancingColor,oe.instancingMorph=Y.instancingMorph,oe.skinning=Y.skinning,oe.morphTargets=Y.morphTargets,oe.morphNormals=Y.morphNormals,oe.morphColors=Y.morphColors,oe.morphTargetsCount=Y.morphTargetsCount,oe.numClippingPlanes=Y.numClippingPlanes,oe.numIntersection=Y.numClipIntersection,oe.vertexAlphas=Y.vertexAlphas,oe.vertexTangents=Y.vertexTangents,oe.toneMapping=Y.toneMapping}function ha(D,Y,oe,le,K){Y.isScene!==!0&&(Y=ke),st.resetTextureUnits();const xe=Y.fog,Le=le.isMeshStandardMaterial?Y.environment:null,je=X===null?N.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Or,Pe=(le.isMeshStandardMaterial?$t:en).get(le.envMap||Le),Je=le.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,it=!!oe.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),$e=!!oe.morphAttributes.position,pt=!!oe.morphAttributes.normal,Lt=!!oe.morphAttributes.color;let jt=Xa;le.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(jt=N.toneMapping);const Ot=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,mt=Ot!==void 0?Ot.length:0,Xe=Ge.get(le),qt=g.state.lights;if(Ne===!0&&(ie===!0||D!==E)){const hn=D===E&&le.id===S;we.setState(le,D,hn)}let Tt=!1;le.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==qt.state.version||Xe.outputColorSpace!==je||K.isBatchedMesh&&Xe.batching===!1||!K.isBatchedMesh&&Xe.batching===!0||K.isBatchedMesh&&Xe.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Xe.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Xe.instancing===!1||!K.isInstancedMesh&&Xe.instancing===!0||K.isSkinnedMesh&&Xe.skinning===!1||!K.isSkinnedMesh&&Xe.skinning===!0||K.isInstancedMesh&&Xe.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Xe.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Xe.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Xe.instancingMorph===!1&&K.morphTexture!==null||Xe.envMap!==Pe||le.fog===!0&&Xe.fog!==xe||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==we.numPlanes||Xe.numIntersection!==we.numIntersection)||Xe.vertexAlphas!==Je||Xe.vertexTangents!==it||Xe.morphTargets!==$e||Xe.morphNormals!==pt||Xe.morphColors!==Lt||Xe.toneMapping!==jt||Xe.morphTargetsCount!==mt)&&(Tt=!0):(Tt=!0,Xe.__version=le.version);let bn=Xe.currentProgram;Tt===!0&&(bn=qn(le,Y,K));let Hi=!1,vn=!1,Qa=!1;const vt=bn.getUniforms(),wn=Xe.uniforms;if(Fe.useProgram(bn.program)&&(Hi=!0,vn=!0,Qa=!0),le.id!==S&&(S=le.id,vn=!0),Hi||E!==D){Fe.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),vt.setValue(P,"projectionMatrix",D.projectionMatrix),vt.setValue(P,"viewMatrix",D.matrixWorldInverse);const an=vt.map.cameraPosition;an!==void 0&&an.setValue(P,Re.setFromMatrixPosition(D.matrixWorld)),Qe.logarithmicDepthBuffer&&vt.setValue(P,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&vt.setValue(P,"isOrthographic",D.isOrthographicCamera===!0),E!==D&&(E=D,vn=!0,Qa=!0)}if(K.isSkinnedMesh){vt.setOptional(P,K,"bindMatrix"),vt.setOptional(P,K,"bindMatrixInverse");const hn=K.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),vt.setValue(P,"boneTexture",hn.boneTexture,st))}K.isBatchedMesh&&(vt.setOptional(P,K,"batchingTexture"),vt.setValue(P,"batchingTexture",K._matricesTexture,st),vt.setOptional(P,K,"batchingIdTexture"),vt.setValue(P,"batchingIdTexture",K._indirectTexture,st),vt.setOptional(P,K,"batchingColorTexture"),K._colorsTexture!==null&&vt.setValue(P,"batchingColorTexture",K._colorsTexture,st));const Pn=oe.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&Ee.update(K,oe,bn),(vn||Xe.receiveShadow!==K.receiveShadow)&&(Xe.receiveShadow=K.receiveShadow,vt.setValue(P,"receiveShadow",K.receiveShadow)),le.isMeshGouraudMaterial&&le.envMap!==null&&(wn.envMap.value=Pe,wn.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),le.isMeshStandardMaterial&&le.envMap===null&&Y.environment!==null&&(wn.envMapIntensity.value=Y.environmentIntensity),vn&&(vt.setValue(P,"toneMappingExposure",N.toneMappingExposure),Xe.needsLights&&Vr(wn,Qa),xe&&le.fog===!0&&Se.refreshFogUniforms(wn,xe),Se.refreshMaterialUniforms(wn,le,q,$,g.state.transmissionRenderTarget[D.id]),zc.upload(P,on(Xe),wn,st)),le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(zc.upload(P,on(Xe),wn,st),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&vt.setValue(P,"center",K.center),vt.setValue(P,"modelViewMatrix",K.modelViewMatrix),vt.setValue(P,"normalMatrix",K.normalMatrix),vt.setValue(P,"modelMatrix",K.matrixWorld),le.isShaderMaterial||le.isRawShaderMaterial){const hn=le.uniformsGroups;for(let an=0,Ns=hn.length;an<Ns;an++){const wi=hn[an];lt.update(wi,bn),lt.bind(wi,bn)}}return bn}function Vr(D,Y){D.ambientLightColor.needsUpdate=Y,D.lightProbe.needsUpdate=Y,D.directionalLights.needsUpdate=Y,D.directionalLightShadows.needsUpdate=Y,D.pointLights.needsUpdate=Y,D.pointLightShadows.needsUpdate=Y,D.spotLights.needsUpdate=Y,D.spotLightShadows.needsUpdate=Y,D.rectAreaLights.needsUpdate=Y,D.hemisphereLights.needsUpdate=Y}function kc(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(D,Y,oe){const le=Ge.get(D);le.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,le.__autoAllocateDepthBuffer===!1&&(le.__useRenderToTexture=!1),Ge.get(D.texture).__webglTexture=Y,Ge.get(D.depthTexture).__webglTexture=le.__autoAllocateDepthBuffer?void 0:oe,le.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,Y){const oe=Ge.get(D);oe.__webglFramebuffer=Y,oe.__useDefaultFramebuffer=Y===void 0};const jc=P.createFramebuffer();this.setRenderTarget=function(D,Y=0,oe=0){X=D,H=Y,B=oe;let le=!0,K=null,xe=!1,Le=!1;if(D){const Pe=Ge.get(D);if(Pe.__useDefaultFramebuffer!==void 0)Fe.bindFramebuffer(P.FRAMEBUFFER,null),le=!1;else if(Pe.__webglFramebuffer===void 0)st.setupRenderTarget(D);else if(Pe.__hasExternalTextures)st.rebindTextures(D,Ge.get(D.texture).__webglTexture,Ge.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const $e=D.depthTexture;if(Pe.__boundDepthTexture!==$e){if($e!==null&&Ge.has($e)&&(D.width!==$e.image.width||D.height!==$e.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");st.setupDepthRenderbuffer(D)}}const Je=D.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(Le=!0);const it=Ge.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(it[Y])?K=it[Y][oe]:K=it[Y],xe=!0):D.samples>0&&st.useMultisampledRTT(D)===!1?K=Ge.get(D).__webglMultisampledFramebuffer:Array.isArray(it)?K=it[oe]:K=it,F.copy(D.viewport),V.copy(D.scissor),J=D.scissorTest}else F.copy(z).multiplyScalar(q).floor(),V.copy(se).multiplyScalar(q).floor(),J=ye;if(oe!==0&&(K=jc),Fe.bindFramebuffer(P.FRAMEBUFFER,K)&&le&&Fe.drawBuffers(D,K),Fe.viewport(F),Fe.scissor(V),Fe.setScissorTest(J),xe){const Pe=Ge.get(D.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Pe.__webglTexture,oe)}else if(Le){const Pe=Y;for(let Je=0;Je<D.textures.length;Je++){const it=Ge.get(D.textures[Je]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Je,it.__webglTexture,oe,Pe)}}else if(D!==null&&oe!==0){const Pe=Ge.get(D.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Pe.__webglTexture,oe)}S=-1},this.readRenderTargetPixels=function(D,Y,oe,le,K,xe,Le,je=0){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=Ge.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Le!==void 0&&(Pe=Pe[Le]),Pe){Fe.bindFramebuffer(P.FRAMEBUFFER,Pe);try{const Je=D.textures[je],it=Je.format,$e=Je.type;if(!Qe.textureFormatReadable(it)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Qe.textureTypeReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=D.width-le&&oe>=0&&oe<=D.height-K&&(D.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+je),P.readPixels(Y,oe,le,K,ze.convert(it),ze.convert($e),xe))}finally{const Je=X!==null?Ge.get(X).__webglFramebuffer:null;Fe.bindFramebuffer(P.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(D,Y,oe,le,K,xe,Le,je=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=Ge.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Le!==void 0&&(Pe=Pe[Le]),Pe)if(Y>=0&&Y<=D.width-le&&oe>=0&&oe<=D.height-K){Fe.bindFramebuffer(P.FRAMEBUFFER,Pe);const Je=D.textures[je],it=Je.format,$e=Je.type;if(!Qe.textureFormatReadable(it))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Qe.textureTypeReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const pt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,pt),P.bufferData(P.PIXEL_PACK_BUFFER,xe.byteLength,P.STREAM_READ),D.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+je),P.readPixels(Y,oe,le,K,ze.convert(it),ze.convert($e),0);const Lt=X!==null?Ge.get(X).__webglFramebuffer:null;Fe.bindFramebuffer(P.FRAMEBUFFER,Lt);const jt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await J1(P,jt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,pt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,xe),P.deleteBuffer(pt),P.deleteSync(jt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,Y=null,oe=0){const le=Math.pow(2,-oe),K=Math.floor(D.image.width*le),xe=Math.floor(D.image.height*le),Le=Y!==null?Y.x:0,je=Y!==null?Y.y:0;st.setTexture2D(D,0),P.copyTexSubImage2D(P.TEXTURE_2D,oe,0,0,Le,je,K,xe),Fe.unbindTexture()};const el=P.createFramebuffer(),Ka=P.createFramebuffer();this.copyTextureToTexture=function(D,Y,oe=null,le=null,K=0,xe=null){xe===null&&(K!==0?(Ko("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),xe=K,K=0):xe=0);let Le,je,Pe,Je,it,$e,pt,Lt,jt;const Ot=D.isCompressedTexture?D.mipmaps[xe]:D.image;if(oe!==null)Le=oe.max.x-oe.min.x,je=oe.max.y-oe.min.y,Pe=oe.isBox3?oe.max.z-oe.min.z:1,Je=oe.min.x,it=oe.min.y,$e=oe.isBox3?oe.min.z:0;else{const Pn=Math.pow(2,-K);Le=Math.floor(Ot.width*Pn),je=Math.floor(Ot.height*Pn),D.isDataArrayTexture?Pe=Ot.depth:D.isData3DTexture?Pe=Math.floor(Ot.depth*Pn):Pe=1,Je=0,it=0,$e=0}le!==null?(pt=le.x,Lt=le.y,jt=le.z):(pt=0,Lt=0,jt=0);const mt=ze.convert(Y.format),Xe=ze.convert(Y.type);let qt;Y.isData3DTexture?(st.setTexture3D(Y,0),qt=P.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(st.setTexture2DArray(Y,0),qt=P.TEXTURE_2D_ARRAY):(st.setTexture2D(Y,0),qt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,Y.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,Y.unpackAlignment);const Tt=P.getParameter(P.UNPACK_ROW_LENGTH),bn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Hi=P.getParameter(P.UNPACK_SKIP_PIXELS),vn=P.getParameter(P.UNPACK_SKIP_ROWS),Qa=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Ot.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ot.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Je),P.pixelStorei(P.UNPACK_SKIP_ROWS,it),P.pixelStorei(P.UNPACK_SKIP_IMAGES,$e);const vt=D.isDataArrayTexture||D.isData3DTexture,wn=Y.isDataArrayTexture||Y.isData3DTexture;if(D.isDepthTexture){const Pn=Ge.get(D),hn=Ge.get(Y),an=Ge.get(Pn.__renderTarget),Ns=Ge.get(hn.__renderTarget);Fe.bindFramebuffer(P.READ_FRAMEBUFFER,an.__webglFramebuffer),Fe.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ns.__webglFramebuffer);for(let wi=0;wi<Pe;wi++)vt&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ge.get(D).__webglTexture,K,$e+wi),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ge.get(Y).__webglTexture,xe,jt+wi)),P.blitFramebuffer(Je,it,Le,je,pt,Lt,Le,je,P.DEPTH_BUFFER_BIT,P.NEAREST);Fe.bindFramebuffer(P.READ_FRAMEBUFFER,null),Fe.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(K!==0||D.isRenderTargetTexture||Ge.has(D)){const Pn=Ge.get(D),hn=Ge.get(Y);Fe.bindFramebuffer(P.READ_FRAMEBUFFER,el),Fe.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ka);for(let an=0;an<Pe;an++)vt?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Pn.__webglTexture,K,$e+an):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Pn.__webglTexture,K),wn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,hn.__webglTexture,xe,jt+an):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,hn.__webglTexture,xe),K!==0?P.blitFramebuffer(Je,it,Le,je,pt,Lt,Le,je,P.COLOR_BUFFER_BIT,P.NEAREST):wn?P.copyTexSubImage3D(qt,xe,pt,Lt,jt+an,Je,it,Le,je):P.copyTexSubImage2D(qt,xe,pt,Lt,Je,it,Le,je);Fe.bindFramebuffer(P.READ_FRAMEBUFFER,null),Fe.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else wn?D.isDataTexture||D.isData3DTexture?P.texSubImage3D(qt,xe,pt,Lt,jt,Le,je,Pe,mt,Xe,Ot.data):Y.isCompressedArrayTexture?P.compressedTexSubImage3D(qt,xe,pt,Lt,jt,Le,je,Pe,mt,Ot.data):P.texSubImage3D(qt,xe,pt,Lt,jt,Le,je,Pe,mt,Xe,Ot):D.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,xe,pt,Lt,Le,je,mt,Xe,Ot.data):D.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,xe,pt,Lt,Ot.width,Ot.height,mt,Ot.data):P.texSubImage2D(P.TEXTURE_2D,xe,pt,Lt,Le,je,mt,Xe,Ot);P.pixelStorei(P.UNPACK_ROW_LENGTH,Tt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,bn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Hi),P.pixelStorei(P.UNPACK_SKIP_ROWS,vn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Qa),xe===0&&Y.generateMipmaps&&P.generateMipmap(qt),Fe.unbindTexture()},this.initRenderTarget=function(D){Ge.get(D).__webglFramebuffer===void 0&&st.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?st.setTextureCube(D,0):D.isData3DTexture?st.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?st.setTexture2DArray(D,0):st.setTexture2D(D,0),Fe.unbindTexture()},this.resetState=function(){H=0,B=0,X=null,Fe.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Nt._getDrawingBufferColorSpace(e),i.unpackColorSpace=Nt._getUnpackColorSpace()}}class D2 extends yv{constructor(){super();const e=new Ya;e.deleteAttribute("uv");const i=new bh({side:Fn}),s=new bh,l=new PM(16777215,900,28,2);l.position.set(.418,16.199,.3),this.add(l);const c=new mn(e,i);c.position.set(-.757,13.219,.717),c.scale.set(31.713,28.305,28.591),this.add(c);const d=new AM(e,s,6),h=new Sn;h.position.set(-10.906,2.009,1.846),h.rotation.set(0,-.195,0),h.scale.set(2.328,7.905,4.651),h.updateMatrix(),d.setMatrixAt(0,h.matrix),h.position.set(-5.607,-.754,-.758),h.rotation.set(0,.994,0),h.scale.set(1.97,1.534,3.955),h.updateMatrix(),d.setMatrixAt(1,h.matrix),h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),h.updateMatrix(),d.setMatrixAt(2,h.matrix),h.position.set(-2.017,.018,6.124),h.rotation.set(0,.333,0),h.scale.set(2.002,4.566,2.064),h.updateMatrix(),d.setMatrixAt(3,h.matrix),h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),h.updateMatrix(),d.setMatrixAt(4,h.matrix),h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),h.updateMatrix(),d.setMatrixAt(5,h.matrix),this.add(d);const m=new mn(e,Tr(50));m.position.set(-16.116,14.37,8.208),m.scale.set(.1,2.428,2.739),this.add(m);const p=new mn(e,Tr(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);const v=new mn(e,Tr(17));v.position.set(14.904,12.198,-1.832),v.scale.set(.15,4.265,6.331),this.add(v);const _=new mn(e,Tr(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);const y=new mn(e,Tr(20));y.position.set(3.235,11.486,-12.541),y.scale.set(2.5,2,.1),this.add(y);const M=new mn(e,Tr(100));M.position.set(0,20,0),M.scale.set(1,.1,1),this.add(M)}dispose(){const e=new Set;this.traverse(i=>{i.isMesh&&(e.add(i.geometry),e.add(i.material))});for(const i of e)i.dispose()}}function Tr(o){return new DM({color:0,emissive:16777215,emissiveIntensity:o})}const Ho=new Q;function pi(o,e,i,s,l,c){const d=2*Math.PI*l/4,h=Math.max(c-2*l,0),m=Math.PI/4;Ho.copy(e),Ho[s]=0,Ho.normalize();const p=.5*d/(d+h),v=1-Ho.angleTo(o)/m;return Math.sign(Ho[i])===1?v*p:h/(d+h)+p+p*(1-v)}class $h extends Ya{constructor(e=1,i=1,s=1,l=2,c=.1){const d=l*2+1;if(c=Math.min(e/2,i/2,s/2,c),super(1,1,1,d,d,d),this.type="RoundedBoxGeometry",this.parameters={width:e,height:i,depth:s,segments:l,radius:c},d===1)return;const h=this.toNonIndexed();this.index=null,this.attributes.position=h.attributes.position,this.attributes.normal=h.attributes.normal,this.attributes.uv=h.attributes.uv;const m=new Q,p=new Q,v=new Q(e,i,s).divideScalar(2).subScalar(c),_=this.attributes.position.array,y=this.attributes.normal.array,M=this.attributes.uv.array,A=_.length/6,C=new Q,b=.5/d;for(let g=0,I=0;g<_.length;g+=3,I+=2)switch(m.fromArray(_,g),p.copy(m),p.x-=Math.sign(p.x)*b,p.y-=Math.sign(p.y)*b,p.z-=Math.sign(p.z)*b,p.normalize(),_[g+0]=v.x*Math.sign(m.x)+p.x*c,_[g+1]=v.y*Math.sign(m.y)+p.y*c,_[g+2]=v.z*Math.sign(m.z)+p.z*c,y[g+0]=p.x,y[g+1]=p.y,y[g+2]=p.z,Math.floor(g/A)){case 0:C.set(1,0,0),M[I+0]=pi(C,p,"z","y",c,s),M[I+1]=1-pi(C,p,"y","z",c,i);break;case 1:C.set(-1,0,0),M[I+0]=1-pi(C,p,"z","y",c,s),M[I+1]=1-pi(C,p,"y","z",c,i);break;case 2:C.set(0,1,0),M[I+0]=1-pi(C,p,"x","z",c,e),M[I+1]=pi(C,p,"z","x",c,s);break;case 3:C.set(0,-1,0),M[I+0]=1-pi(C,p,"x","z",c,e),M[I+1]=1-pi(C,p,"z","x",c,s);break;case 4:C.set(0,0,1),M[I+0]=1-pi(C,p,"x","y",c,e),M[I+1]=1-pi(C,p,"y","x",c,i);break;case 5:C.set(0,0,-1),M[I+0]=pi(C,p,"x","y",c,e),M[I+1]=1-pi(C,p,"y","x",c,i);break}}static fromJSON(e){return new $h(e.width,e.height,e.depth,e.segments,e.radius)}}const Ar=Math.PI,Wn=[-1,1];function N2(o,e=2){const i=new Go,s=e*8+12;function l(S,E=.5,F=.32){return new bh({color:S,metalness:E,roughness:F})}const c=l(14280430),d=l(2239810,.68),h=l(659488,.23,.55),m=l(1063505,.68,.1),p=l(16738084,.4),v=l(7440280,.84),_=l(143159),y=new kh({color:15400959}),M={shell:c,carbon:d,black:h,glass:m,trim:p,steel:v,light:_,white:y},A=new Map;function C(S,E,F,V,J,ee=0,ce=0,O=0){const $=new mn(S,E);return $.position.set(F,V,J),$.rotation.set(ee,ce,O),i.add($),$}function b(S,E){return A.has(S)||A.set(S,E()),A.get(S)}function g(S,E,F,V,J,ee,ce,O=.045,...$){return C(b([J,ee,ce,O].join(),()=>O?new $h(J,ee,ce,e-1,O):new Ya(J,ee,ce)),S,E,F,V,...$)}function I(S,E,F,V,J,ee,ce){const O=C(b("sphere",()=>new Wh(1,s,s/2)),S,E,F,V);return O.scale.set(J,ee,ce),O}function U(S,E,F,V,J,ee,ce="y",O=J){return C(b("c"+[J,ee,O].join(),()=>new Xh(O,J,ee,s)),S,E,F,V,ce==="z"?Ar/2:0,0,ce==="x"?Ar/2:0)}function N(S,E,F,V,J,ee,ce="z"){return C(b("t"+[J,ee].join(),()=>new qh(J,ee,8,s+12)),S,E,F,V,ce==="y"?Ar/2:0,ce==="x"?Ar/2:0)}function k(S,E,F,V){const J=new Q(...E),ee=new Q(...F),ce=J.clone().lerp(ee,.5);U(S,...ce.toArray(),V,J.distanceTo(ee)).quaternion.setFromUnitVectors(new Q(0,1,0),ee.sub(J).normalize())}function H(S,E){const V=1.04*E;U(h,S,.53,V,.5,.43,"z");for(let J=0;J<22;J++){const ee=J*Ar/11;g(h,S+.498*Math.cos(ee),.53+.498*Math.sin(ee),V,.068,.114,.46,0,0,0,ee)}U(d,S,.53,1.27*E,.38,.06,"z"),N(v,S,.53,1.305*E,.338,.025),N(_,S,.53,1.31*E,.29,.014),U(v,S,.53,1.32*E,.16,.1,"z"),U(p,S,.53,1.38*E,.111,.035,"z");for(let J=0;J<6;J++){const ee=J*Ar/3;g(v,S+.22*Math.cos(ee),.53+.22*Math.sin(ee),E*1.312,.119,.052,.025,0,0,0,ee)}}function B(S){I(c,0,S,0,.92,1,.95),g(d,0,S-.34,.15,1.52,1.11,1.62,.42),g(h,0,S+.08,.52,1.67,.78,1.02,.33),g(m,0,S+.09,.58,1.62,.64,.98,.3),g(_,0,S+.14,1.075,1.11,.058,.035,.016),g(c,0,S-.69,.66,.98,.43,.65,.16);for(let E=-2;E<=2;E++)g(h,E*.12,S-.68,.985,.065,.18,.025,.009);for(const E of Wn)U(d,E*.888,S,0,.413,.22,"x"),U(v,E*1.01,S,0,.305,.045,"x"),N(_,E*1.046,S,0,.225,.026,"x"),g(p,E*.62,S-.49,.81,.26,.65,.29,.065,0,0,-E*.47),g(d,E*.35,S+.89,-.04,.115,.16,.85,.05,-.04)}if(o==="rover"){g(d,0,.81,0,3.86,.55,1.83,.18),g(c,0,1.16,0,4.05,.48,1.94,.14),g(d,0,1.41,0,3.74,.105,1.78),g(c,.48,1.66,0,2.09,.64,1.66,.21),g(m,.65,1.68,0,1.98,.46,1.72,.16),g(c,.54,1.95,0,1.9,.15,1.74,.07),g(d,1.994,1.17,0,.11,.32,1.69),g(v,2.01,.85,0,.17,.135,2.05);for(const S of Wn){for(const E of[-1.41,0,1.41])k(v,[E-.25,1.01,S*.71],[E,.5,1.04*S],.1),H(E,S),g(d,E,1.16,S*1.092,1.23,.126,.56),g(c,E,1.24,S*1.09,1.22,.105,.565),g(p,E+.31,1.245,S*1.376,.34,.055,.015,.004);g(y,2.06,1.19,S*.576,.04,.09,.42),g(_,1.645,1.67,S*.38,.04,.054,.65),g(v,.57,1.67,S*.865,.09,.46,.024),g(p,-.9,1.65,S*.67,.71,.42,.355);for(let E=0;E<5;E++)g(h,-1.77+E*.073,1.17,S*.984,.034,.24,.02,0);g(d,1.38,1.43,S*.94,.91,.09,.08),U(d,-1.68,1.78,S*.65,.035,.83),U(_,-1.68,2.19,S*.65,.05,.06)}g(v,-1.15,1.48,0,1.25,.22,1.17);for(let S=0;S<7;S++)g(d,-1.67+S*.17,1.61,0,.095,.052,1.09,.01);U(h,.16,2.08,0,.37,.14),U(v,.16,2.32,0,.1,.45),g(c,.16,2.58,0,.54,.37,1.06,.11);for(const S of Wn)U(h,.43,2.58,S*.29,.151,.13,"x"),U(_,.51,2.58,S*.29,.098,.035,"x")}else if(o==="bike"){for(const S of Wn){const E=S*1.49;N(h,E,.71,0,.54,.157);for(const F of Wn)N(v,E,.71,F*.117,.487,.046),N(_,E,.71,F*.16,.441,.028),k(d,[S*.63,1.18,F*.22],[E,.71,F*.21],.079),k(p,[S*.76,1.26,F*.23],[S*1.22,.86,F*.23],.043);g(c,.17,.86,S*.24,1.84,.34,.26,.117,0,0,.23),g(_,.13,.85,S*.38,1.48,.051,.02,.01,0,0,.23),U(v,-.24,.71,S*.33,.277,.09,"z"),N(_,-.24,.71,S*.39,.18,.028),g(d,-1.14,1.26,S*.23,1.35,.105,.15,.04,0,0,-.25),k(v,[.7,1.44,0],[.57,1.76,.49*S],.033),U(h,.57,1.76,.5*S,.066,.25,"z")}g(d,.05,.71,0,1.67,.55,.57,.2),g(h,-.55,1.124,0,1.29,.19,.64,.09,0,0,-.175),I(c,.52,1.22,0,.683,.368,.373),g(c,1.22,1.378,0,1.24,.23,.61,.1,0,0,-.127),g(y,1.82,1.3,0,.07,.095,.45),g(m,1.14,1.6,0,.817,.18,.52,.075,0,0,-.39)}else if(o==="helmet"||o==="android"){if(B(0),o==="android"){U(v,0,-1,0,.47,.65);for(let S=0;S<5;S++)N(S===2?_:h,0,-.94-.086*S,0,.47,.038,"y");g(d,0,-1.59,0,2.44,.51,1.13,.23);for(const S of Wn)g(c,S*.93,-1.62,0,1.47,.59,1.24,.23,0,0,-.28*S),g(_,S*.71,-1.57,.63,.87,.07,.035,.02,0,0,-.28*S);U(h,0,-1.99,0,.88,.24)}}else if(o==="mech"){for(let S=0;S<4;S++)g(v,0,1.09+S*.108,.389,.74,.065,.09,.015);for(const S of Wn){for(let E=0;E<3;E++)g(h,.85*S,2.03+E*.067,.462,.286,.035,.025,0);g(_,.85*S,1.894,.46,.28,.061,.045),g(d,S*1.016,1.135,.471,.26,.477,.095);for(let E=0;E<3;E++)g(v,1.016*S+(E-1)*.133,.712,.464,.116,.22,.166);U(v,S*.41,.776,.481,.128,.079,"z"),g(p,S*.464,.17,.581,.387,.073,.048)}g(d,0,1.48,0,.97,1.29,.72,.16),g(c,0,1.85,.03,1.36,.61,.88,.165),g(h,0,2.37,.05,.69,.55,.68,.15),g(_,0,2.4,.399,.54,.09,.03),U(d,0,1.85,.469,.235,.14,"z"),N(_,0,1.85,.548,.159,.039);for(const S of Wn)g(p,S*.85,1.99,0,.53,.55,.91,.125,0,0,-S*.22),g(v,S*.88,1.52,0,.37,.67,.41,.11),g(c,S*1.016,1.12,.16,.47,.68,.56,.089,-.33),g(h,S,.788,.29,.42,.32,.43,.06),g(v,S*.357,.91,0,.46,.67,.51,.07,0,0,S*.13),g(d,S*.428,.575,0,.52,.66,.624,.09),g(c,S*.426,.54,.255,.46,.56,.31,.1),g(_,S*.426,.616,.418,.28,.052,.022),g(h,S*.45,.163,.12,.65,.296,.94,.09)}else if(o==="chair"){U(d,0,.095,0,.95,.15,"y",.83),N(_,0,.086,0,.934,.03,"y"),U(v,0,.5,0,.185,.79),g(c,0,.934,0,2,.289,1.79,.14),g(d,0,1.146,.12,1.77,.317,1.611,.147),g(c,0,1.945,-.861,1.91,2.13,.32,.15,-.239);for(let S=0;S<5;S++)g(d,0,1.463+.322*S,-.47-.08*S,1.69,.303,.32,.13,-.239);for(const S of Wn)g(c,S*.989,1.32,.032,.179,.81,1.55,.085),g(_,S*1.083,1.601,.032,.021,.043,1.31)}else if(o==="drone"){g(c,0,0,0,1.45,.541,1.8,.24),g(d,0,-.4,0,1.27,.43,1.32,.08);for(const S of Wn){g(p,S*.397,-.41,0,.126,.47,1.346);for(const E of Wn){k(v,[0,0,0],[S*1.33,.13,E*1.1],.105),N(d,S*1.33,.22,E*1.1,.694,.073,"y"),N(_,S*1.33,.26,E*1.1,.733,.017,"y"),U(h,S*1.33,.19,E*1.1,.153,.31);for(const F of[.7,2.27])g(v,1.33*S,.26,1.1*E,1.267,.048,.11,.02,0,F)}}g(_,0,0,.914,.78,.077,.05)}else if(o==="lounge"){g(d,0,0,0,4,.27,3,.07);for(let S=0;S<5;S++)g(v,0,.148,S*.578-1.16,3.92,.042,.559,0);g(m,0,1.24,-1.39,3.98,2.36,.101);for(let S=-3;S<=3;S++){const E=1.05+.54*Math.cos(S*2);g(d,S*.55,E/2+.14,-1.28,.513,E,.093);for(let F=0;F<5;F++)g(_,S*.55,E-.116*F,-1.217,.35,.035,.016,0)}for(const S of Wn)g(c,S*1.933,1.3,-.05,.095,2.42,2.9);g(d,0,2.52,-.56,4.22,.18,2),g(_,0,2.47,.45,4.07,.04,.035),g(c,0,.67,-.77,3.3,.99,.31,.13),g(c,0,.413,-.513,3.31,.46,.922,.14);for(const S of Wn){g(d,S*1.74,1.26,-.07,.19,2.47,2.75);for(let E=0;E<6;E++)g(_,S*1.63,1.28,E*.38-1.08,.047,2.18,.043);g(m,.805*S,.928,-.617,1.5,.48,.21,.092),g(c,1.47*S,.67,-.371,.26,.4,1.15,.119),g(_,S*1.927,1.229,1.414,.049,2.43,.058),U(d,1.32*S,2.18,-.12,.027,.67),I(_,1.32*S,1.86,-.12,.161,.161,.161)}g(d,0,.526,.086,2.65,.155,.18),g(_,0,.374,.039,2.65,.05,.127),U(h,0,.38,.652,.63,.427),N(_,0,.59,.652,.611,.03,"y")}else{g(d,0,0,0,1.85,.91,.643,.12),g(c,-.61,.16,0,1.7,.67,.777,.113),g(h,-.54,-.72,0,.504,1.26,.474,.08,0,0,-.304),U(v,1.348,.15,0,.374,1.53,"x");for(let S=0;S<6;S++)N(S%2?_:h,.935+.178*S,.15,0,.383,.061,"x");U(h,2.119,.15,0,.446,.338,"x"),U(_,2.3,.15,0,.3,.035,"x");for(const S of Wn)g(_,-.61,.151,S*.39,1.315,.072,.03);g(p,-1.409,.15,0,.221,.739,.824)}const X=new da().setFromObject(i);return i.position.sub(X.getCenter(new Q)),{group:i,palette:M,cache:A}}let Oi,Cv;function U2(){if(Oi)return;Oi=new C2({alpha:!0,antialias:!0}),Oi.toneMapping=tv,Oi.toneMappingExposure=.96;const o=new Eh(Oi),e=new D2;Cv=o.fromScene(e,.035).texture,e.dispose(),o.dispose()}const Od={emerald:65452,cyan:54783,purple:11955199},K_={rover:[.96,.37],bike:[.48,.24],helmet:[.48,.12],mech:[.48,.21],lounge:[.46,.38],drone:[.57,.61],chair:[.61,.26],android:[-.42,.19],blaster:[.56,.23]};function ep({kind:o,mini:e=!1,spin:i=!1,detail:s=2,wire:l=!1,finish:c="",metal:d=.65,rough:h=.29,hue:m="emerald",power:p=.6,onStats:v}){const _=At.useRef(),y=At.useRef({}),[M,A]=At.useState(()=>i&&!matchMedia("(prefers-reduced-motion: reduce)").matches),[C,b]=At.useState(!1),[g,I]=At.useState(!1),[U,N]=At.useState(!1);async function k(){I(!0),N(!1);try{const{GLTFExporter:B}=await YS(async()=>{const{GLTFExporter:E}=await import("./GLTFExporter-CfllwhZ_.js");return{GLTFExporter:E}},[],import.meta.url),X=await new B().parseAsync(y.current.model,{binary:!0}),S=document.createElement("a");S.href=URL.createObjectURL(new Blob([X],{type:"model/gltf-binary"})),S.download=o+".glb",S.click(),setTimeout(()=>URL.revokeObjectURL(S.href),3e3)}catch{N(!0)}finally{I(!1)}}if(At.useEffect(()=>{try{U2()}catch{b(!0);return}const B=_.current,X=B.getContext("2d"),S=new yv,E=new Zh(-1,1,1,-1,.1,100);S.environment=Cv;const{group:F,palette:V,cache:J}=N2(o,s);S.add(F);const ee=new T_(16773596,2.25);ee.position.set(3,6,4);const ce=new T_(6933247,4);ce.position.set(-4,3,-3),S.add(ee,ce,new LM(14808063,4738177,.92));const $=new da().setFromObject(F).getSize(new Q);let[q,ve]=K_[o],Me=1,z=!1,se=!1,ye=0,Ae=0,Ne=!0,ie;const fe=()=>{z&&!ye&&(ye=requestAnimationFrame(Be))},Re=()=>{Ne=!0,fe()};function Be(P){if(ye=0,!z)return;if(se&&!Ne&&P-Ae<32){fe();return}se&&!ie&&(q+=Math.min(P-Ae,65)*28e-5),Ae=P,Ne=!1;const at=B.width,et=B.height,Qe=Math.hypot($.x,$.z),Fe=Math.abs(Math.cos(ve))*$.y+Math.abs(Math.sin(ve))*Qe,bt=Math.max(Fe*.87,$.y,Qe*et/at)*.596/Me;Object.assign(E,{left:-bt*at/et,right:bt*at/et,top:bt,bottom:-bt}),E.position.set(10*Math.sin(q)*Math.cos(ve),10*Math.sin(ve),10*Math.cos(q)*Math.cos(ve)),E.lookAt(0,0,0),E.updateProjectionMatrix(),(Oi.domElement.width!==at||Oi.domElement.height!==et)&&Oi.setSize(at,et,!1),Oi.render(S,E),X.clearRect(0,0,at,et),X.drawImage(Oi.domElement,0,0),se&&fe()}const ke=new IntersectionObserver(P=>{z=P[0].isIntersecting,z&&Re()});ke.observe(B);const ct=new ResizeObserver(()=>{const P=Math.min(devicePixelRatio,e?1.4:2);B.width=Math.max(1,Math.round(B.clientWidth*P)),B.height=Math.max(1,Math.round(B.clientHeight*P)),Re()});ct.observe(B);function Jt(P,at){q+=P,ve=t_.clamp(ve+at,-1.35,1.35),Re()}return y.current={model:F,play(P){se=P,Re()},reset(){[q,ve]=K_[o],Me=1,Re()},zoom(P){Me=t_.clamp(Me*P,.65,2.5),Re()},start(P){ie=[P.clientX,P.clientY],B.setPointerCapture(P.pointerId),A(!1)},move(P){ie&&(Jt((ie[0]-P.clientX)*.012,(P.clientY-ie[1])*.009),ie=[P.clientX,P.clientY])},end(){ie=null},rotate:Jt,update({finish:P,metal:at,rough:et,power:Qe,hue:Fe,wire:bt}){const Ge=P==="Holographic Neon";V.shell.color.set({"Carbon Fiber":3753562,"Organic Obsidian":3943253,"Holographic Neon":3189434}[P]??14477037),V.shell.metalness=at,V.shell.roughness=Math.max(.055,et),V.shell.emissive.set(Ge?Od[Fe]:0),V.shell.emissiveIntensity=.24,V.light.emissive.set(Od[Fe]),V.light.emissiveIntensity=Qe*3.5,ce.color.set(Od[Fe]),Object.values(V).forEach(st=>{st.wireframe=bt}),Re()}},v&&v({parts:F.children.length,triangles:F.children.reduce((P,{geometry:at})=>P+(at.index??at.attributes.position).count/3,0)}),()=>{cancelAnimationFrame(ye),ke.disconnect(),ct.disconnect(),J.forEach(P=>P.dispose()),Object.values(V).forEach(P=>P.dispose())}},[o,s,v]),At.useEffect(()=>{var B,X;return(X=(B=y.current).play)==null?void 0:X.call(B,M)},[M,o,s]),At.useEffect(()=>{var B,X;return(X=(B=y.current).update)==null?void 0:X.call(B,{finish:c,metal:d,rough:h,power:p,hue:m,wire:l})},[c,d,h,p,m,l,o,s]),C)return R.jsxs("div",{className:"relative h-full w-full",children:[R.jsx("img",{src:"./models/"+o+".webp",alt:o+" preview",className:"object-contain w-full h-full"}),R.jsx("small",{className:"absolute bottom-1 left-2 text-slate-400",children:"Static preview · WebGL unavailable"})]});function H(B){const X={ArrowLeft:[.2,0],ArrowRight:[-.2,0],ArrowUp:[0,.14],ArrowDown:[0,-.14]}[B.key];X&&(B.preventDefault(),A(!1),y.current.rotate(...X))}return R.jsxs("div",{className:"model-window "+(e?"mini":""),children:[R.jsx("canvas",{ref:_,tabIndex:0,"aria-label":o+" 3D model. Drag or use arrow keys to rotate.",onPointerDown:B=>y.current.start(B),onPointerMove:B=>y.current.move(B),onLostPointerCapture:()=>y.current.end(),onKeyDown:H}),U&&R.jsx("span",{className:"absolute top-10 left-3 text-xs text-red-300",children:"Export failed. Try again."}),R.jsxs("div",{className:"model-tools",children:[R.jsx("button",{"aria-label":M?"Pause rotation":"Rotate model",onClick:()=>A(!M),children:M?R.jsx(TS,{}):R.jsx(RS,{})}),!e&&R.jsxs(R.Fragment,{children:[R.jsx("button",{"aria-label":"Zoom out",onClick:()=>y.current.zoom(.83),children:R.jsx(bS,{})}),R.jsx("button",{"aria-label":"Zoom in",onClick:()=>y.current.zoom(1.2),children:R.jsx(CS,{})})]}),R.jsx("button",{title:"Download GLB","aria-label":"Download "+o+" GLB",disabled:g,onClick:k,children:R.jsx(Ch,{})}),R.jsx("button",{"aria-label":"Reset view",onClick:()=>y.current.reset(),children:R.jsx(LS,{})})]})]})}function L2(){return R.jsxs("section",{className:"relative overflow-hidden pt-12 pb-24 lg:pt-20 lg:pb-32",children:[R.jsx("div",{className:"absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[140px] pointer-events-none animate-pulse-emerald"}),R.jsx("div",{className:"absolute top-1/3 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none"}),R.jsx("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10",children:R.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-12 items-center",children:[R.jsxs("div",{className:"lg:col-span-7 text-center lg:text-left",children:[R.jsxs("div",{className:"inline-flex items-center space-x-2 px-4 py-2 rounded-full glass-cyber border border-emerald-500/30 text-emerald-400 text-xs font-semibold tracking-wide uppercase shadow-lg shadow-emerald-500/10 mb-6",children:[R.jsx("span",{className:"w-2 h-2 rounded-full bg-emerald-400 animate-ping"}),R.jsx("span",{children:"Interactive 3D studio"})]}),R.jsxs("h1",{className:"text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.1] font-heading",children:["Explore 3D models ",R.jsx("br",{}),R.jsx("span",{className:"bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent",children:"from every angle."})]}),R.jsx("p",{className:"mt-6 text-slate-300 text-base sm:text-xl max-w-2xl mx-auto lg:mx-0 font-light leading-relaxed",children:"Explore interactive 3D models, switch materials and fine-tune lighting in a real-time browser studio."}),R.jsxs("div",{className:"mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4",children:[R.jsxs("a",{href:"#playground",className:"w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 rounded-2xl shadow-xl shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all",children:[R.jsx(Dh,{className:"w-5 h-5 mr-2"}),R.jsx("span",{children:"Open 3D studio"})]}),R.jsxs("a",{href:"#gallery",className:"w-full sm:w-auto inline-flex items-center justify-center px-7 py-4 text-base font-semibold text-slate-300 hover:text-white glass-cyber rounded-2xl hover:border-emerald-500/40 transition-all",children:[R.jsx($_,{className:"w-5 h-5 mr-2 text-emerald-400"}),R.jsx("span",{children:"Explore Asset Library"})]})]}),R.jsxs("div",{className:"mt-12 pt-8 border-t border-slate-800/80 grid grid-cols-3 gap-6 max-w-lg mx-auto lg:mx-0",children:[R.jsxs("div",{children:[R.jsx("div",{className:"text-2xl sm:text-3xl font-extrabold text-white font-heading",children:"09"}),R.jsx("div",{className:"text-xs text-slate-400 mt-1",children:"Original models"})]}),R.jsxs("div",{children:[R.jsx("div",{className:"text-2xl sm:text-3xl font-extrabold text-emerald-400 font-heading",children:"04"}),R.jsx("div",{className:"text-xs text-slate-400 mt-1",children:"Studio presets"})]}),R.jsxs("div",{children:[R.jsx("div",{className:"text-2xl sm:text-3xl font-extrabold text-cyan-400 font-heading",children:"GLB"}),R.jsx("div",{className:"text-xs text-slate-400 mt-1",children:"3D export"})]})]})]}),R.jsx("div",{className:"lg:col-span-5",children:R.jsxs("div",{className:"glass-cyber rounded-3xl p-6 border border-emerald-500/20 shadow-2xl relative group overflow-hidden",children:[R.jsxs("div",{className:"flex items-center justify-between pb-4 border-b border-slate-800 text-xs text-slate-400",children:[R.jsxs("div",{className:"flex items-center space-x-2",children:[R.jsx("span",{className:"w-3 h-3 rounded-full bg-emerald-500"}),R.jsx("span",{className:"w-3 h-3 rounded-full bg-teal-500"}),R.jsx("span",{className:"w-3 h-3 rounded-full bg-cyan-500"}),R.jsx("span",{className:"ml-2 font-mono text-slate-300",children:"Cyber Rover"})]}),R.jsx("span",{className:"px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-mono text-[10px]",children:"LIVE 3D"})]}),R.jsxs("div",{className:"mt-4 relative h-72 sm:h-80 rounded-2xl bg-gradient-to-b from-[#080d1a] to-[#04060d] border border-slate-800/80 flex items-center justify-center overflow-hidden",children:[R.jsx("div",{className:"absolute inset-0 bg-[linear-gradient(to_right,#10b98110_1px,transparent_1px),linear-gradient(to_bottom,#10b98110_1px,transparent_1px)] bg-[size:24px_24px]"}),R.jsx(ep,{kind:"rover",spin:!0})]}),R.jsxs("div",{className:"mt-5 grid grid-cols-2 gap-3 text-xs",children:[R.jsxs("div",{className:"p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-center space-x-2 text-slate-300",children:[R.jsx(Pd,{className:"w-4 h-4 text-emerald-400 shrink-0"}),R.jsx("span",{children:"Drag to rotate"})]}),R.jsxs("div",{className:"p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-center space-x-2 text-slate-300",children:[R.jsx(Pd,{className:"w-4 h-4 text-teal-400 shrink-0"}),R.jsx("span",{children:"WebGL preview"})]})]})]})})]})})]})}function Dv(o,e,i){const s=i==="JSON",l=s?JSON.stringify(e,null,2):Object.entries(e).map(([d,h])=>d+" = "+h).join(`
`),c=document.createElement("a");c.download=o+"."+i.toLowerCase(),c.href=URL.createObjectURL(new Blob([l],{type:s?"application/json":"text/plain"})),c.click(),setTimeout(()=>URL.revokeObjectURL(c.href),3e3)}function O2(){var E,F;const[o,e]=At.useState("generator"),[i,s]=At.useState("Cyberpunk Hoverbike"),[l,c]=At.useState(2),[d,h]=At.useState({}),[m,p]=At.useState("Metallic Chrome"),[v,_]=At.useState(!1),[y,M]=At.useState(null),[A,C]=At.useState(.85),[b,g]=At.useState(.15),[I,U]=At.useState(.6),[N,k]=At.useState("emerald"),H=["Cyberpunk Hoverbike","Bio-Luminescent Mech","Luxury Futuristic Chair","Sci-Fi Quantum Helmet"],B=["bike","mech","chair","helmet"][H.indexOf(i)],X=R.jsx(ep,{kind:B,detail:l,finish:m,wire:v,metal:A,rough:b,hue:N,power:I,onStats:h}),S=V=>{const J={selectedPrompt:i,detail:l,...d,shaderPreset:m,wireframeMode:v,metallic:A,roughness:b,emissive:I,glowColor:N};Dv("studio-preset",J,V),M(V),setTimeout(()=>M(null),2500)};return R.jsx("section",{id:"playground",className:"py-20 relative bg-[#050811]",children:R.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",children:[R.jsxs("div",{className:"text-center max-w-3xl mx-auto",children:[R.jsx("span",{className:"text-xs font-bold tracking-widest text-emerald-400 uppercase px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30",children:"Interactive Studio Playground"}),R.jsx("h2",{className:"mt-4 text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-heading",children:"Explore the 3D studio"}),R.jsx("p",{className:"mt-4 text-slate-400 text-base sm:text-lg",children:"Choose a sample scene, adjust the shader and save your settings as a preset."})]}),R.jsxs("div",{className:"mt-12 glass-cyber rounded-3xl border border-emerald-500/20 shadow-2xl overflow-hidden",children:[R.jsxs("div",{className:"bg-slate-950/90 px-6 py-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4",children:[R.jsxs("div",{className:"flex items-center space-x-2 bg-slate-900 p-1.5 rounded-2xl border border-slate-800",children:[R.jsxs("button",{onClick:()=>e("generator"),className:`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${o==="generator"?"bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-500/20":"text-slate-400 hover:text-white"}`,children:[R.jsx(Rh,{className:"w-4 h-4"}),R.jsx("span",{children:"Model studio"})]}),R.jsxs("button",{onClick:()=>e("materials"),className:`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${o==="materials"?"bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-500/20":"text-slate-400 hover:text-white"}`,children:[R.jsx(BS,{className:"w-4 h-4"}),R.jsx("span",{children:"PBR Shader & Lighting"})]}),R.jsxs("button",{onClick:()=>e("telemetry"),className:`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${o==="telemetry"?"bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-500/20":"text-slate-400 hover:text-white"}`,children:[R.jsx($y,{className:"w-4 h-4"}),R.jsx("span",{children:"Mesh details"})]})]}),R.jsxs("button",{onClick:()=>_(!v),className:`inline-flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all border ${v?"bg-cyan-500/20 text-cyan-300 border-cyan-500/40":"bg-slate-900 text-slate-400 border-slate-800 hover:text-white"}`,children:[R.jsx($_,{className:"w-4 h-4"}),R.jsxs("span",{children:["Wireframe: ",v?"ON":"OFF"]})]})]}),o==="generator"&&R.jsxs("div",{className:"p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8",children:[R.jsxs("div",{className:"lg:col-span-5 space-y-6",children:[R.jsxs("div",{children:[R.jsx("label",{className:"block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2",children:"Select a model"}),R.jsx("div",{className:"grid grid-cols-2 gap-2",children:H.map(V=>R.jsx("button",{onClick:()=>s(V),className:`px-3.5 py-2.5 rounded-xl text-xs font-semibold text-left transition-all border ${i===V?"bg-emerald-500/10 text-emerald-300 border-emerald-500/50 shadow-sm":"bg-slate-950/60 text-slate-400 border-slate-800 hover:text-white"}`,children:V},V))})]}),R.jsxs("div",{children:[R.jsxs("label",{className:"flex justify-between text-xs text-slate-300",htmlFor:"mesh-detail",children:["Geometry detail ",R.jsxs("span",{className:"text-emerald-300",children:[(E=d.triangles)==null?void 0:E.toLocaleString()," triangles"]})]}),R.jsx("input",{id:"mesh-detail",className:"w-full accent-emerald-400",type:"range",min:"1",max:"4",value:l,onChange:V=>c(+V.target.value)}),R.jsxs("div",{className:"flex justify-between text-xs text-slate-400",children:[R.jsx("span",{children:"Low poly"}),R.jsx("span",{children:"High detail"})]})]}),R.jsxs("div",{children:[R.jsx("label",{className:"block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2",children:"Surface Material Finish:"}),R.jsx("div",{className:"grid grid-cols-2 gap-2",children:["Metallic Chrome","Carbon Fiber","Holographic Neon","Organic Obsidian"].map(V=>R.jsx("button",{onClick:()=>{p(V)},className:`py-2 px-3 rounded-xl text-xs font-semibold text-left border ${m===V?"bg-cyan-500/20 text-cyan-300 border-cyan-500/50":"bg-slate-950/60 text-slate-400 border-slate-800 hover:text-white"}`,children:V},V))})]})]}),R.jsx("div",{className:"lg:col-span-7 flex flex-col",children:R.jsxs("div",{className:"relative flex-1 min-h-[320px] rounded-2xl bg-gradient-to-b from-[#090e1f] to-[#04060d] border border-slate-800 p-6 flex flex-col justify-between overflow-hidden",children:[R.jsx("div",{className:"absolute inset-0 bg-[linear-gradient(to_right,#10b98115_1px,transparent_1px),linear-gradient(to_bottom,#10b98115_1px,transparent_1px)] bg-[size:32px_32px]"}),R.jsxs("div",{className:"relative z-10 flex items-center justify-between text-xs",children:[R.jsx("span",{className:"font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-md border border-emerald-500/20",children:i}),R.jsx("span",{className:"text-slate-400 font-mono",children:m})]}),R.jsx("div",{className:"relative h-80 my-3",children:X}),R.jsxs("div",{className:"relative z-10 pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3",children:[R.jsx("span",{className:"text-xs text-slate-400",children:"Save studio settings"}),R.jsx("div",{className:"flex items-center space-x-2",children:["JSON","TXT"].map(V=>R.jsxs("button",{onClick:()=>S(V),className:"px-3 py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-mono font-bold transition-all",children:[R.jsx(Ch,{className:"w-3.5 h-3.5 inline mr-1"}),R.jsx("span",{children:V})]},V))})]}),y&&R.jsxs("div",{className:"absolute bottom-16 left-1/2 -translate-x-1/2 bg-emerald-500 text-slate-950 font-bold px-4 py-2 rounded-xl text-xs shadow-xl flex items-center space-x-2 animate-bounce",children:[R.jsx(wh,{className:"w-4 h-4"}),R.jsxs("span",{children:["Studio settings saved as ",y]})]})]})})]}),o==="materials"&&R.jsxs("div",{className:"p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-3 gap-8",children:[R.jsx("div",{className:"lg:col-span-3 h-72",children:X}),R.jsxs("div",{className:"glass-cyber p-6 rounded-2xl border border-slate-800",children:[R.jsxs("div",{className:"flex justify-between items-center text-xs text-slate-400 mb-2",children:[R.jsx("span",{children:"METALLIC REFLECTIVITY"}),R.jsxs("span",{className:"text-emerald-400 font-mono font-bold",children:[(A*100).toFixed(0),"%"]})]}),R.jsx("input",{type:"range",min:"0",max:"1",step:"0.05",value:A,onChange:V=>C(Number(V.target.value)),className:"w-full h-2 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-emerald-500"}),R.jsx("p",{className:"text-xs text-slate-400 mt-4",children:"Controls specular reflectivity and metallic conductor response for specular highlights."})]}),R.jsxs("div",{className:"glass-cyber p-6 rounded-2xl border border-slate-800",children:[R.jsxs("div",{className:"flex justify-between items-center text-xs text-slate-400 mb-2",children:[R.jsx("span",{children:"SURFACE ROUGHNESS"}),R.jsxs("span",{className:"text-teal-400 font-mono font-bold",children:[(b*100).toFixed(0),"%"]})]}),R.jsx("input",{type:"range",min:"0",max:"1",step:"0.05",value:b,onChange:V=>g(Number(V.target.value)),className:"w-full h-2 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-teal-500"}),R.jsx("p",{className:"text-xs text-slate-400 mt-4",children:"Micro-facet scatter density. Lower values yield mirror-smooth reflections."})]}),R.jsxs("div",{className:"glass-cyber p-6 rounded-2xl border border-slate-800",children:[R.jsxs("div",{className:"flex justify-between items-center text-xs text-slate-400 mb-2",children:[R.jsx("span",{children:"NEON EMISSIVE INTENSITY"}),R.jsxs("span",{className:"text-cyan-400 font-mono font-bold",children:[(I*100).toFixed(0),"%"]})]}),R.jsx("input",{type:"range",min:"0",max:"1",step:"0.05",value:I,onChange:V=>U(Number(V.target.value)),className:"w-full h-2 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-cyan-500"}),R.jsxs("div",{className:"mt-4 flex items-center space-x-3",children:[R.jsx("span",{className:"text-xs text-slate-400",children:"Glow Hue:"}),["emerald","cyan","purple"].map(V=>R.jsx("button",{"aria-label":V,"aria-pressed":N===V,onClick:()=>k(V),className:`w-6 h-6 rounded-full border-2 ${V==="emerald"?"bg-emerald-500":V==="cyan"?"bg-cyan-500":"bg-purple-500"} ${N===V?"border-white scale-110":"border-transparent"}`},V))]})]})]}),o==="telemetry"&&R.jsxs("div",{className:"p-6 grid gap-4 sm:grid-cols-2",children:[R.jsx("div",{className:"h-72",children:X}),R.jsx("dl",{className:"self-center",children:Object.entries({Model:i,Parts:d.parts,Triangles:(F=d.triangles)==null?void 0:F.toLocaleString(),Finish:m,Mode:v?"Wireframe":"Solid"}).map(([V,J])=>R.jsxs("div",{className:"flex justify-between gap-3 py-3 border-b border-slate-800 text-sm",children:[R.jsx("dt",{children:V}),R.jsx("dd",{className:"text-emerald-300",children:J})]},V))})]})]})]})})}function P2(){const o=[{icon:fS,title:"Neural Mesh Topology",desc:"Generates clean quad-dominant meshes with zero non-manifold edges. Optimized instantly for real-time physics and subdivision deformation.",badge:"AI Geometry"},{icon:xS,title:"Auto 8K PBR Shader Synthesis",desc:"Simultaneously bakes Normal, Metallic, Roughness, Ambient Occlusion, and Height maps using neural material diffusion models.",badge:"8K Materials"},{icon:mS,title:"WebXR & Apple Vision Pro USDZ",desc:"Export spatial computing objects in one click. Fully compatible with Safari QuickLook, WebXR, Meta Quest 3, and VisionOS.",badge:"Spatial Computing"},{icon:jS,title:"Unreal Engine 5 & Unity Bridge",desc:"Direct live-link plugin imports generated assets directly into your UE5 content browser with Nanite and Lumen configuration.",badge:"Game Engine Ready"},{icon:PS,title:"Enterprise IP & Commercial License",desc:"100% full commercial copyright ownership. Zero training data leaks with private enterprise tenant cloud encryption.",badge:"100% IP Secure"},{icon:_S,title:"Multi-User Collaborative Canvas",desc:"Invite team 3D artists, game directors, and clients to inspect, review, and tweak 3D spatial prompts in real time.",badge:"Real-time Cloud"}];return R.jsx("section",{id:"features",className:"py-20 relative",children:R.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",children:[R.jsxs("div",{className:"text-center max-w-3xl mx-auto",children:[R.jsx("span",{className:"text-xs font-bold tracking-widest text-emerald-400 uppercase px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30",children:"Enterprise Architecture"}),R.jsx("h2",{className:"mt-4 text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-heading",children:"Built for Game Studios, VFX & Spatial AR"}),R.jsx("p",{className:"mt-4 text-slate-400 text-base sm:text-lg",children:"Empower your creative pipeline with industrial-grade generative 3D tools engineered for maximum fidelity and performance."})]}),R.jsx("div",{className:"mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8",children:o.map((e,i)=>{const s=e.icon;return R.jsxs("div",{className:"glass-cyber glass-cyber-hover rounded-3xl p-8 border border-emerald-500/15 relative flex flex-col justify-between group",children:[R.jsxs("div",{children:[R.jsxs("div",{className:"flex items-center justify-between mb-6",children:[R.jsx("div",{className:"w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-500/20 to-cyan-500/20 border border-emerald-500/30 flex items-center justify-center group-hover:scale-110 transition-transform",children:R.jsx(s,{className:"w-6 h-6 text-emerald-400"})}),R.jsx("span",{className:"text-[11px] font-mono font-bold text-emerald-400 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20",children:e.badge})]}),R.jsx("h3",{className:"text-xl font-bold text-white font-heading group-hover:text-emerald-300 transition-colors",children:e.title}),R.jsx("p",{className:"mt-3 text-slate-400 text-sm leading-relaxed font-light",children:e.desc})]}),R.jsxs("div",{className:"mt-6 pt-4 border-t border-slate-800/80 flex items-center space-x-2 text-xs font-semibold text-emerald-400",children:[R.jsx(Pd,{className:"w-4 h-4"}),R.jsx("span",{children:"Production Ready Spec"})]})]},i)})})]})})}function z2(){const[o,e]=At.useState("all"),[i,s]=At.useState(null),l=[{id:1,kind:"bike",title:"Cyberpunk Hover-Bike X1",category:"vehicles",glow:"emerald"},{id:2,kind:"mech",title:"Quantum Exo-Suit Mech",category:"characters",glow:"cyan"},{id:3,kind:"lounge",title:"Neo-Tokyo Skylight Lounge",category:"architecture",glow:"purple"},{id:4,kind:"blaster",title:"Plasma Particle Blaster",category:"sci-fi",glow:"emerald"},{id:5,kind:"drone",title:"Autonomous Cargo Drone",category:"vehicles",glow:"cyan"},{id:6,kind:"android",title:"Cybernetic Android Sculpt",category:"characters",glow:"purple"}],c=o==="all"?l:l.filter(h=>h.category===o),d=h=>{Dv("asset-"+h,l.find(m=>m.id===h),"JSON"),s(h),setTimeout(()=>s(null),2e3)};return R.jsx("section",{id:"gallery",className:"py-20 relative bg-[#050811]/60",children:R.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",children:[R.jsxs("div",{className:"flex flex-col md:flex-row md:items-end justify-between gap-6",children:[R.jsxs("div",{children:[R.jsx("span",{className:"text-xs font-bold tracking-widest text-cyan-400 uppercase px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30",children:"Community & Studio Library"}),R.jsx("h2",{className:"mt-4 text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-heading",children:"Explore the model library"})]}),R.jsx("div",{className:"flex flex-wrap items-center gap-2 bg-slate-950 p-1.5 rounded-2xl border border-slate-800",children:["all","vehicles","characters","architecture","sci-fi"].map(h=>R.jsx("button",{onClick:()=>e(h),className:`px-4 py-2 rounded-xl text-xs font-bold capitalize transition-all ${o===h?"bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-md":"text-slate-400 hover:text-white"}`,children:h},h))})]}),R.jsx("div",{className:"mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8",children:c.map(h=>R.jsxs("div",{className:"glass-cyber rounded-3xl overflow-hidden border border-slate-800 hover:border-emerald-500/40 transition-all duration-300 group",children:[R.jsxs("div",{className:"relative h-56 bg-gradient-to-b from-[#0a1122] to-[#050811] flex items-center justify-center border-b border-slate-800",children:[R.jsx("div",{className:"absolute inset-0 bg-[linear-gradient(to_right,#10b98110_1px,transparent_1px),linear-gradient(to_bottom,#10b98110_1px,transparent_1px)] bg-[size:20px_20px]"}),R.jsx(ep,{kind:h.kind,mini:!0,hue:h.glow}),R.jsx("span",{className:"pointer-events-none absolute top-4 left-4 text-[10px] font-mono font-bold uppercase px-2.5 py-1 rounded-full bg-slate-900/90 text-slate-300 border border-slate-800",children:h.category}),R.jsx("span",{className:"pointer-events-none absolute top-4 right-4 text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded border border-emerald-500/20",children:"3D"})]}),R.jsxs("div",{className:"p-6",children:[R.jsx("h3",{className:"font-bold text-lg text-white font-heading group-hover:text-emerald-300 transition-colors",children:h.title}),R.jsx("p",{className:"mt-2 text-xs text-slate-400",children:"Drag to rotate · Play for a turntable view"}),R.jsx("div",{className:"mt-6 flex items-center space-x-3",children:R.jsx("button",{onClick:()=>d(h.id),className:"flex-1 inline-flex items-center justify-center space-x-2 py-2.5 px-4 rounded-xl text-xs font-bold text-white bg-slate-900 border border-slate-800 hover:bg-emerald-500 hover:border-emerald-500 hover:text-slate-950 transition-all",children:i===h.id?R.jsxs(R.Fragment,{children:[R.jsx(wh,{className:"w-4 h-4 text-emerald-950"}),R.jsx("span",{children:"Specs saved"})]}):R.jsxs(R.Fragment,{children:[R.jsx(Ch,{className:"w-4 h-4"}),R.jsx("span",{children:"Save specs · JSON"})]})})})]})]},h.id))})]})})}function B2(){const[o,e]=At.useState(!0),[i,s]=At.useState(null),l=[{name:"Creator Starter",desc:"Ideal for indie game developers & hobbyists exploring generative 3D.",monthlyPrice:0,annualPrice:0,badge:"Free Forever",popular:!1,features:["50 Generative 3D Meshes / Month","2K PBR Material Shader Export","Standard OBJ & GLTF Formats","WebXR & Browser Viewport Preview","Community Discord Support"]},{name:"Pro Studio",desc:"For professional 3D artists, game studios & AR spatial creators.",monthlyPrice:39,annualPrice:29,badge:"Most Popular",popular:!0,features:["Unlimited Generative 3D Meshes","8K Ultra PBR Texture Maps (All Layers)","Apple Vision Pro USDZ & Unreal Engine 5 Nanite","Quad Topology Optimization Engine","Direct Live-Link Unity & UE5 Plugins","Priority GPU Inference Pipeline (18ms)"]},{name:"Enterprise Studio",desc:"Dedicated cloud clusters & private custom model training.",monthlyPrice:129,annualPrice:99,badge:"Custom Cloud",popular:!1,features:["Everything in Pro Studio","Private Tenant Dedicated GPU Nodes","Custom Fine-Tuned 3D Diffusion Weights","Zero Training Data Leaks & SSO SAML","SLA 99.99% Uptime Guarantee","24/7 Dedicated Technical Account Manager"]}];return R.jsxs("section",{id:"pricing",className:"py-20 relative",children:[R.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",children:[R.jsxs("div",{className:"text-center max-w-3xl mx-auto",children:[R.jsx("span",{className:"text-xs font-bold tracking-widest text-emerald-400 uppercase px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30",children:"Transparent Pricing"}),R.jsx("h2",{className:"mt-4 text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-heading",children:"Choose Your Spatial 3D Engine Plan"}),R.jsx("p",{className:"mt-4 text-slate-400 text-base sm:text-lg",children:"Start creating photorealistic 3D assets for free. Upgrade anytime for 8K PBR textures and Unreal Engine live-link export."}),R.jsxs("div",{className:"mt-10 inline-flex items-center space-x-4 bg-slate-950 p-1.5 rounded-2xl border border-slate-800",children:[R.jsx("button",{onClick:()=>e(!1),className:`px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${o?"text-slate-400 hover:text-white":"bg-emerald-500 text-slate-950 shadow-md"}`,children:"Monthly Billing"}),R.jsxs("button",{onClick:()=>e(!0),className:`flex items-center space-x-2 px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${o?"bg-emerald-500 text-slate-950 shadow-md":"text-slate-400 hover:text-white"}`,children:[R.jsx("span",{children:"Annual Billing"}),R.jsx("span",{className:"text-[10px] uppercase tracking-wider font-extrabold bg-slate-950 text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-500/30",children:"Save 25%"})]})]})]}),R.jsx("div",{className:"mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch",children:l.map((c,d)=>{const h=o?c.annualPrice:c.monthlyPrice;return R.jsxs("div",{className:`glass-cyber rounded-3xl p-8 border relative flex flex-col justify-between transition-all duration-300 ${c.popular?"border-emerald-500 ring-2 ring-emerald-500/30 bg-emerald-950/20 shadow-[0_0_50px_rgba(16,185,129,0.25)]":"border-slate-800 hover:border-slate-700"}`,children:[R.jsxs("div",{children:[R.jsxs("div",{className:"flex justify-between items-center mb-6",children:[R.jsx("span",{className:`text-xs font-mono font-bold px-3 py-1 rounded-full border ${c.popular?"bg-emerald-500 text-slate-950 border-emerald-400 font-extrabold":"bg-slate-900 text-slate-300 border-slate-800"}`,children:c.badge}),o&&h>0&&R.jsx("span",{className:"text-[11px] text-emerald-400 font-mono",children:"Billed annually"})]}),R.jsx("h3",{className:"text-2xl font-extrabold text-white font-heading",children:c.name}),R.jsx("p",{className:"mt-2 text-xs text-slate-400 leading-relaxed font-light",children:c.desc}),R.jsxs("div",{className:"mt-6 flex items-baseline",children:[R.jsxs("span",{className:"text-5xl font-extrabold text-white font-heading",children:["$",h]}),R.jsx("span",{className:"text-slate-400 text-sm font-medium ml-2",children:"/ month"})]}),R.jsx("ul",{className:"mt-8 space-y-3.5 border-t border-slate-800/80 pt-6",children:c.features.map((m,p)=>R.jsxs("li",{className:"flex items-start text-xs text-slate-300",children:[R.jsx(wh,{className:"w-4 h-4 text-emerald-400 mr-2.5 shrink-0 mt-0.5"}),R.jsx("span",{children:m})]},p))})]}),R.jsx("div",{className:"mt-10",children:R.jsxs("button",{onClick:()=>s(c.name),className:`w-full py-4 px-6 rounded-2xl font-bold text-sm transition-all ${c.popular?"bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/30 hover:scale-[1.02] active:scale-[0.98]":"bg-slate-900 text-slate-200 border border-slate-800 hover:bg-emerald-500 hover:text-slate-950 hover:border-emerald-500"}`,children:["Select ",c.name]})})]},d)})})]}),i&&R.jsx("dialog",{"aria-label":"Selected plan",ref:n=>{if(n&&!n.open)n.showModal()},onClose:()=>s(null),onClick:e=>{if(e.target===e.currentTarget)e.currentTarget.close()},className:"plan-confirmation fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md",children:R.jsxs("div",{className:"glass-cyber rounded-3xl p-8 max-w-md w-full border border-emerald-500/40 text-center shadow-2xl animate-in fade-in zoom-in duration-200",children:[R.jsx("div",{className:"w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center border border-emerald-500/30 mb-4",children:R.jsx(Dh,{className:"w-8 h-8"})}),R.jsx("h3",{className:"text-2xl font-bold text-white font-heading",children:"Plan Selected!"}),R.jsxs("p",{className:"mt-2 text-sm text-slate-300",children:["You have chosen the ",R.jsx("strong",{className:"text-emerald-400",children:i})," plan with ",o?"annual":"monthly"," billing."]}),R.jsx("p",{className:"mt-3 text-xs text-slate-400",children:"Free trial activated. No credit card required to start generating 3D models."}),R.jsx("button",{onClick:e=>{e.currentTarget.closest("dialog").close();document.getElementById("playground")?.scrollIntoView()},className:"mt-6 w-full py-3 rounded-xl bg-emerald-500 text-slate-950 font-bold text-sm hover:bg-emerald-400 transition-colors",children:"Continue to 3D Dashboard"})]})})]})}function I2(){const o=[{quote:"HyperRender 3D completely transformed our indie game pipeline. What used to take our 3D modeling team 3 days now takes 15 seconds. The quad topology output in Unreal Engine 5 is spotless.",name:"Marcus Vance",role:"Lead 3D Tech Artist at CyberForge Games",rating:5},{quote:"The 8K PBR shader diffusion quality is unbelievable. Having normal maps and roughness pre-baked for Apple Vision Pro USDZ format saved us hundreds of production hours.",name:"Elena Rostova",role:"Spatial AR Architect at Lumina VR",rating:5},{quote:"Private tenant cloud deployment was essential for our enterprise studio. Zero IP leakage, lightning fast 18ms GPU inference, and native Unity Nanite integration.",name:"David K. Chen",role:"VP of Interactive Media at Nexon Spatial Labs",rating:5}];return R.jsx("section",{className:"py-20 relative bg-[#050811]",children:R.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",children:[R.jsxs("div",{className:"text-center max-w-3xl mx-auto",children:[R.jsx("span",{className:"text-xs font-bold tracking-widest text-teal-400 uppercase px-3.5 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/30",children:"Validated by Game Creators"}),R.jsx("h2",{className:"mt-4 text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-heading",children:"Trusted by 500+ Game & VFX Studios"})]}),R.jsx("div",{className:"mt-16 grid grid-cols-1 md:grid-cols-3 gap-8",children:o.map((e,i)=>R.jsxs("div",{className:"glass-cyber rounded-3xl p-8 border border-slate-800 relative flex flex-col justify-between",children:[R.jsxs("div",{children:[R.jsx("div",{className:"flex items-center space-x-1 text-amber-400 mb-6",children:[...Array(e.rating)].map((s,l)=>R.jsx(HS,{className:"w-4 h-4 fill-amber-400"},l))}),R.jsx(NS,{className:"w-8 h-8 text-emerald-500/20 mb-4"}),R.jsxs("p",{className:"text-slate-300 text-sm leading-relaxed font-light italic",children:['"',e.quote,'"']})]}),R.jsxs("div",{className:"mt-8 pt-6 border-t border-slate-800 flex items-center space-x-3",children:[R.jsx("div",{className:"w-10 h-10 rounded-full bg-gradient-to-tr from-emerald-500 to-cyan-500 flex items-center justify-center text-slate-950 font-bold font-mono text-sm",children:e.name.charAt(0)}),R.jsxs("div",{children:[R.jsx("h4",{className:"text-sm font-bold text-white",children:e.name}),R.jsx("p",{className:"text-xs text-slate-400",children:e.role})]})]})]},i))})]})})}function F2(){const[o,e]=At.useState(0),i=[{q:"What file formats can I export from HyperRender 3D?",a:"HyperRender 3D supports OBJ, GLTF 2.0, GLB, Apple Vision Pro USDZ, FBX, and Unreal Engine 5 uasset formats with baked 8K PBR texture maps (Albedo, Normal, Roughness, Metallic, AO)."},{q:"Do I own 100% commercial rights to the generated 3D meshes?",a:"Yes. All 3D assets generated on Pro and Enterprise plans belong 100% to you or your studio with full commercial copyright ownership. You can use them in published games, films, AR apps, or commercial merchandise."},{q:"How clean is the generated mesh topology for game engines?",a:"Our neural inference pipeline generates quad-dominant topology with uniform poly-density and zero non-manifold geometry. It is fully pre-rigged for subdivision surfaces and physics deformation."},{q:"Do I need a powerful GPU on my local PC to use this?",a:"No! All heavy neural inference, diffusion mesh processing, and raytraced PBR texture baking happen on our dedicated cloud NVIDIA H100 GPU clusters. All you need is a modern web browser."},{q:"Is there a direct plugin for Unreal Engine 5 and Unity?",a:"Yes! Pro and Enterprise plans include access to our Live-Link UE5 and Unity C# plugins. You can search, generate, and import 3D meshes directly into your game project viewport without leaving the engine."}];return R.jsx("section",{id:"faq",className:"py-20 relative bg-[#050811]",children:R.jsxs("div",{className:"max-w-4xl mx-auto px-4 sm:px-6 lg:px-8",children:[R.jsxs("div",{className:"text-center",children:[R.jsx("span",{className:"text-xs font-bold tracking-widest text-emerald-400 uppercase px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30",children:"Frequently Asked Questions"}),R.jsx("h2",{className:"mt-4 text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-heading",children:"Got Questions? We Have Answers."})]}),R.jsx("div",{className:"mt-12 space-y-4",children:i.map((s,l)=>{const c=o===l;return R.jsxs("div",{className:"glass-cyber rounded-2xl border border-slate-800 overflow-hidden transition-all duration-200",children:[R.jsxs("button",{onClick:()=>e(c?null:l),className:"w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none",children:[R.jsxs("span",{className:"font-bold text-base text-white font-heading flex items-center space-x-3",children:[R.jsx(cS,{className:"w-5 h-5 text-emerald-400 shrink-0"}),R.jsx("span",{children:s.q})]}),R.jsx(aS,{className:`w-5 h-5 text-slate-400 transition-transform duration-300 ${c?"rotate-180 text-emerald-400":""}`})]}),c&&R.jsx("div",{className:"px-6 pb-6 pt-1 text-sm text-slate-300 leading-relaxed border-t border-slate-800/80 font-light",children:s.a})]},l)})})]})})}function H2(){return R.jsx("footer",{className:"bg-[#03050b] border-t border-slate-800/80 pt-16 pb-12 relative",children:R.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",children:[R.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-slate-800/80",children:[R.jsxs("div",{className:"md:col-span-5 space-y-4",children:[R.jsxs("div",{className:"flex items-center space-x-3",children:[R.jsx("div",{className:"w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-cyan-500 p-0.5",children:R.jsx("div",{className:"w-full h-full bg-[#050811] rounded-[10px] flex items-center justify-center",children:R.jsx(Rh,{className:"w-4 h-4 text-emerald-400"})})}),R.jsxs("span",{className:"font-bold text-xl text-white font-heading",children:["Hyper",R.jsx("span",{className:"text-emerald-400",children:"Render"})," 3D"]})]}),R.jsx("p",{className:"text-xs text-slate-400 max-w-sm leading-relaxed",children:"Industrial generative AI platform for 3D spatial mesh synthesis, PBR materials, and real-time WebXR graphics."}),R.jsxs("div",{className:"inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono",children:[R.jsx("span",{className:"w-2 h-2 rounded-full bg-emerald-400 animate-pulse"}),R.jsx("span",{children:"All Systems Operational (99.99%)"})]})]}),R.jsxs("div",{className:"md:col-span-3 space-y-3 text-xs",children:[R.jsx("h4",{className:"font-bold text-white uppercase tracking-wider font-heading mb-4",children:"Platform"}),R.jsx("a",{href:"#playground",className:"block text-slate-400 hover:text-emerald-400 transition-colors",children:"3D Mesh Studio"}),R.jsx("a",{href:"#features",className:"block text-slate-400 hover:text-emerald-400 transition-colors",children:"Neural Features"}),R.jsx("a",{href:"#gallery",className:"block text-slate-400 hover:text-emerald-400 transition-colors",children:"Asset Library"}),R.jsx("a",{href:"#pricing",className:"block text-slate-400 hover:text-emerald-400 transition-colors",children:"Pricing & Plans"})]}),R.jsxs("div",{className:"md:col-span-4 space-y-4",children:[R.jsx("h4",{className:"font-bold text-white uppercase tracking-wider font-heading",children:"Developer Portfolio"}),R.jsx("p",{className:"text-xs text-slate-400",children:"Built as a flagship showcase for modern React 19 + Tailwind CSS v4 spatial web applications."}),R.jsxs("a",{href:"../index.html",className:"inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/20 text-xs font-bold transition-all",children:[R.jsx(J_,{className:"w-4 h-4"}),R.jsx("span",{children:"Return to Portfolio Hub"})]})]})]}),R.jsxs("div",{className:"mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500",children:[R.jsx("div",{children:"© 2026 HyperRender 3D AI. Built with React 19 & Tailwind CSS v4."}),R.jsxs("div",{className:"flex items-center space-x-4",children:[R.jsx("a",{href:"#faq",children:"FAQ"}),R.jsx("span",{children:"•"}),R.jsx("a",{href:"#root",children:"Back to top ↑"})]})]})]})})}function G2(){return R.jsxs("div",{className:"min-h-screen bg-[#050811] text-slate-100 font-sans selection:bg-emerald-500/30 selection:text-emerald-200",children:[R.jsx(XS,{}),R.jsxs("main",{children:[R.jsx(L2,{}),R.jsx(O2,{}),R.jsx(P2,{}),R.jsx(z2,{}),R.jsx(B2,{}),R.jsx(I2,{}),R.jsx(F2,{})]}),R.jsx(H2,{})]})}Xy.createRoot(document.getElementById("root")).render(R.jsx(At.StrictMode,{children:R.jsx(G2,{})}));export{Ti as B,Rt as C,ua as D,eM as I,Pi as L,Kt as M,ka as N,Vt as P,Jo as Q,Nh as R,Vh as S,Q as V,j2 as a,t_ as b,Ei as c,V2 as d,yv as e,mi as f,ii as g,E1 as h,uc as i,id as j,Ts as k,Es as l,qd as m,Yd as n,k2 as o};
