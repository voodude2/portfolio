var Sh={exports:{}},Vo={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var d_;function PS(){if(d_)return Vo;d_=1;var r=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(a,l,c){var f=null;if(c!==void 0&&(f=""+c),l.key!==void 0&&(f=""+l.key),"key"in l){c={};for(var h in l)h!=="key"&&(c[h]=l[h])}else c=l;return l=c.ref,{$$typeof:r,type:a,key:f,ref:l!==void 0?l:null,props:c}}return Vo.Fragment=e,Vo.jsx=i,Vo.jsxs=i,Vo}var p_;function zS(){return p_||(p_=1,Sh.exports=PS()),Sh.exports}var R=zS(),Mh={exports:{}},ot={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var m_;function BS(){if(m_)return ot;m_=1;var r=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),a=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),f=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),_=Symbol.for("react.activity"),x=Symbol.iterator;function y(I){return I===null||typeof I!="object"?null:(I=x&&I[x]||I["@@iterator"],typeof I=="function"?I:null)}var E={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},T=Object.assign,M={};function g(I,se,ye){this.props=I,this.context=se,this.refs=M,this.updater=ye||E}g.prototype.isReactComponent={},g.prototype.setState=function(I,se){if(typeof I!="object"&&typeof I!="function"&&I!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,I,se,"setState")},g.prototype.forceUpdate=function(I){this.updater.enqueueForceUpdate(this,I,"forceUpdate")};function O(){}O.prototype=g.prototype;function U(I,se,ye){this.props=I,this.context=se,this.refs=M,this.updater=ye||E}var N=U.prototype=new O;N.constructor=U,T(N,g.prototype),N.isPureReactComponent=!0;var V=Array.isArray;function H(){}var L={H:null,A:null,T:null,S:null},j=Object.prototype.hasOwnProperty;function b(I,se,ye){var Ae=ye.ref;return{$$typeof:r,type:I,key:se,ref:Ae!==void 0?Ae:null,props:ye}}function A(I,se){return b(I.type,se,I.props)}function F(I){return typeof I=="object"&&I!==null&&I.$$typeof===r}function G(I){var se={"=":"=0",":":"=2"};return"$"+I.replace(/[=:]/g,function(ye){return se[ye]})}var J=/\/+/g;function ee(I,se){return typeof I=="object"&&I!==null&&I.key!=null?G(""+I.key):se.toString(36)}function ce(I){switch(I.status){case"fulfilled":return I.value;case"rejected":throw I.reason;default:switch(typeof I.status=="string"?I.then(H,H):(I.status="pending",I.then(function(se){I.status==="pending"&&(I.status="fulfilled",I.value=se)},function(se){I.status==="pending"&&(I.status="rejected",I.reason=se)})),I.status){case"fulfilled":return I.value;case"rejected":throw I.reason}}throw I}function z(I,se,ye,Ae,Ne){var ie=typeof I;(ie==="undefined"||ie==="boolean")&&(I=null);var fe=!1;if(I===null)fe=!0;else switch(ie){case"bigint":case"string":case"number":fe=!0;break;case"object":switch(I.$$typeof){case r:case e:fe=!0;break;case v:return fe=I._init,z(fe(I._payload),se,ye,Ae,Ne)}}if(fe)return Ne=Ne(I),fe=Ae===""?"."+ee(I,0):Ae,V(Ne)?(ye="",fe!=null&&(ye=fe.replace(J,"$&/")+"/"),z(Ne,se,ye,"",function(ke){return ke})):Ne!=null&&(F(Ne)&&(Ne=A(Ne,ye+(Ne.key==null||I&&I.key===Ne.key?"":(""+Ne.key).replace(J,"$&/")+"/")+fe)),se.push(Ne)),1;fe=0;var we=Ae===""?".":Ae+":";if(V(I))for(var Be=0;Be<I.length;Be++)Ae=I[Be],ie=we+ee(Ae,Be),fe+=z(Ae,se,ye,ie,Ne);else if(Be=y(I),typeof Be=="function")for(I=Be.call(I),Be=0;!(Ae=I.next()).done;)Ae=Ae.value,ie=we+ee(Ae,Be++),fe+=z(Ae,se,ye,ie,Ne);else if(ie==="object"){if(typeof I.then=="function")return z(ce(I),se,ye,Ae,Ne);throw se=String(I),Error("Objects are not valid as a React child (found: "+(se==="[object Object]"?"object with keys {"+Object.keys(I).join(", ")+"}":se)+"). If you meant to render a collection of children, use an array instead.")}return fe}function $(I,se,ye){if(I==null)return I;var Ae=[],Ne=0;return z(I,Ae,"","",function(ie){return se.call(ye,ie,Ne++)}),Ae}function Y(I){if(I._status===-1){var se=I._result;se=se(),se.then(function(ye){(I._status===0||I._status===-1)&&(I._status=1,I._result=ye)},function(ye){(I._status===0||I._status===-1)&&(I._status=2,I._result=ye)}),I._status===-1&&(I._status=0,I._result=se)}if(I._status===1)return I._result.default;throw I._result}var ve=typeof reportError=="function"?reportError:function(I){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var se=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof I=="object"&&I!==null&&typeof I.message=="string"?String(I.message):String(I),error:I});if(!window.dispatchEvent(se))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",I);return}console.error(I)},Me={map:$,forEach:function(I,se,ye){$(I,function(){se.apply(this,arguments)},ye)},count:function(I){var se=0;return $(I,function(){se++}),se},toArray:function(I){return $(I,function(se){return se})||[]},only:function(I){if(!F(I))throw Error("React.Children.only expected to receive a single React element child.");return I}};return ot.Activity=_,ot.Children=Me,ot.Component=g,ot.Fragment=i,ot.Profiler=l,ot.PureComponent=U,ot.StrictMode=a,ot.Suspense=m,ot.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=L,ot.__COMPILER_RUNTIME={__proto__:null,c:function(I){return L.H.useMemoCache(I)}},ot.cache=function(I){return function(){return I.apply(null,arguments)}},ot.cacheSignal=function(){return null},ot.cloneElement=function(I,se,ye){if(I==null)throw Error("The argument must be a React element, but you passed "+I+".");var Ae=T({},I.props),Ne=I.key;if(se!=null)for(ie in se.key!==void 0&&(Ne=""+se.key),se)!j.call(se,ie)||ie==="key"||ie==="__self"||ie==="__source"||ie==="ref"&&se.ref===void 0||(Ae[ie]=se[ie]);var ie=arguments.length-2;if(ie===1)Ae.children=ye;else if(1<ie){for(var fe=Array(ie),we=0;we<ie;we++)fe[we]=arguments[we+2];Ae.children=fe}return b(I.type,Ne,Ae)},ot.createContext=function(I){return I={$$typeof:f,_currentValue:I,_currentValue2:I,_threadCount:0,Provider:null,Consumer:null},I.Provider=I,I.Consumer={$$typeof:c,_context:I},I},ot.createElement=function(I,se,ye){var Ae,Ne={},ie=null;if(se!=null)for(Ae in se.key!==void 0&&(ie=""+se.key),se)j.call(se,Ae)&&Ae!=="key"&&Ae!=="__self"&&Ae!=="__source"&&(Ne[Ae]=se[Ae]);var fe=arguments.length-2;if(fe===1)Ne.children=ye;else if(1<fe){for(var we=Array(fe),Be=0;Be<fe;Be++)we[Be]=arguments[Be+2];Ne.children=we}if(I&&I.defaultProps)for(Ae in fe=I.defaultProps,fe)Ne[Ae]===void 0&&(Ne[Ae]=fe[Ae]);return b(I,ie,Ne)},ot.createRef=function(){return{current:null}},ot.forwardRef=function(I){return{$$typeof:h,render:I}},ot.isValidElement=F,ot.lazy=function(I){return{$$typeof:v,_payload:{_status:-1,_result:I},_init:Y}},ot.memo=function(I,se){return{$$typeof:p,type:I,compare:se===void 0?null:se}},ot.startTransition=function(I){var se=L.T,ye={};L.T=ye;try{var Ae=I(),Ne=L.S;Ne!==null&&Ne(ye,Ae),typeof Ae=="object"&&Ae!==null&&typeof Ae.then=="function"&&Ae.then(H,ve)}catch(ie){ve(ie)}finally{se!==null&&ye.types!==null&&(se.types=ye.types),L.T=se}},ot.unstable_useCacheRefresh=function(){return L.H.useCacheRefresh()},ot.use=function(I){return L.H.use(I)},ot.useActionState=function(I,se,ye){return L.H.useActionState(I,se,ye)},ot.useCallback=function(I,se){return L.H.useCallback(I,se)},ot.useContext=function(I){return L.H.useContext(I)},ot.useDebugValue=function(){},ot.useDeferredValue=function(I,se){return L.H.useDeferredValue(I,se)},ot.useEffect=function(I,se){return L.H.useEffect(I,se)},ot.useEffectEvent=function(I){return L.H.useEffectEvent(I)},ot.useId=function(){return L.H.useId()},ot.useImperativeHandle=function(I,se,ye){return L.H.useImperativeHandle(I,se,ye)},ot.useInsertionEffect=function(I,se){return L.H.useInsertionEffect(I,se)},ot.useLayoutEffect=function(I,se){return L.H.useLayoutEffect(I,se)},ot.useMemo=function(I,se){return L.H.useMemo(I,se)},ot.useOptimistic=function(I,se){return L.H.useOptimistic(I,se)},ot.useReducer=function(I,se,ye){return L.H.useReducer(I,se,ye)},ot.useRef=function(I){return L.H.useRef(I)},ot.useState=function(I){return L.H.useState(I)},ot.useSyncExternalStore=function(I,se,ye){return L.H.useSyncExternalStore(I,se,ye)},ot.useTransition=function(){return L.H.useTransition()},ot.version="19.2.8",ot}var g_;function ap(){return g_||(g_=1,Mh.exports=BS()),Mh.exports}var bt=ap(),bh={exports:{}},Go={},Eh={exports:{}},Th={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var __;function IS(){return __||(__=1,(function(r){function e(z,$){var Y=z.length;z.push($);e:for(;0<Y;){var ve=Y-1>>>1,Me=z[ve];if(0<l(Me,$))z[ve]=$,z[Y]=Me,Y=ve;else break e}}function i(z){return z.length===0?null:z[0]}function a(z){if(z.length===0)return null;var $=z[0],Y=z.pop();if(Y!==$){z[0]=Y;e:for(var ve=0,Me=z.length,I=Me>>>1;ve<I;){var se=2*(ve+1)-1,ye=z[se],Ae=se+1,Ne=z[Ae];if(0>l(ye,Y))Ae<Me&&0>l(Ne,ye)?(z[ve]=Ne,z[Ae]=Y,ve=Ae):(z[ve]=ye,z[se]=Y,ve=se);else if(Ae<Me&&0>l(Ne,Y))z[ve]=Ne,z[Ae]=Y,ve=Ae;else break e}}return $}function l(z,$){var Y=z.sortIndex-$.sortIndex;return Y!==0?Y:z.id-$.id}if(r.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;r.unstable_now=function(){return c.now()}}else{var f=Date,h=f.now();r.unstable_now=function(){return f.now()-h}}var m=[],p=[],v=1,_=null,x=3,y=!1,E=!1,T=!1,M=!1,g=typeof setTimeout=="function"?setTimeout:null,O=typeof clearTimeout=="function"?clearTimeout:null,U=typeof setImmediate<"u"?setImmediate:null;function N(z){for(var $=i(p);$!==null;){if($.callback===null)a(p);else if($.startTime<=z)a(p),$.sortIndex=$.expirationTime,e(m,$);else break;$=i(p)}}function V(z){if(T=!1,N(z),!E)if(i(m)!==null)E=!0,H||(H=!0,G());else{var $=i(p);$!==null&&ce(V,$.startTime-z)}}var H=!1,L=-1,j=5,b=-1;function A(){return M?!0:!(r.unstable_now()-b<j)}function F(){if(M=!1,H){var z=r.unstable_now();b=z;var $=!0;try{e:{E=!1,T&&(T=!1,O(L),L=-1),y=!0;var Y=x;try{t:{for(N(z),_=i(m);_!==null&&!(_.expirationTime>z&&A());){var ve=_.callback;if(typeof ve=="function"){_.callback=null,x=_.priorityLevel;var Me=ve(_.expirationTime<=z);if(z=r.unstable_now(),typeof Me=="function"){_.callback=Me,N(z),$=!0;break t}_===i(m)&&a(m),N(z)}else a(m);_=i(m)}if(_!==null)$=!0;else{var I=i(p);I!==null&&ce(V,I.startTime-z),$=!1}}break e}finally{_=null,x=Y,y=!1}$=void 0}}finally{$?G():H=!1}}}var G;if(typeof U=="function")G=function(){U(F)};else if(typeof MessageChannel<"u"){var J=new MessageChannel,ee=J.port2;J.port1.onmessage=F,G=function(){ee.postMessage(null)}}else G=function(){g(F,0)};function ce(z,$){L=g(function(){z(r.unstable_now())},$)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(z){z.callback=null},r.unstable_forceFrameRate=function(z){0>z||125<z?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):j=0<z?Math.floor(1e3/z):5},r.unstable_getCurrentPriorityLevel=function(){return x},r.unstable_next=function(z){switch(x){case 1:case 2:case 3:var $=3;break;default:$=x}var Y=x;x=$;try{return z()}finally{x=Y}},r.unstable_requestPaint=function(){M=!0},r.unstable_runWithPriority=function(z,$){switch(z){case 1:case 2:case 3:case 4:case 5:break;default:z=3}var Y=x;x=z;try{return $()}finally{x=Y}},r.unstable_scheduleCallback=function(z,$,Y){var ve=r.unstable_now();switch(typeof Y=="object"&&Y!==null?(Y=Y.delay,Y=typeof Y=="number"&&0<Y?ve+Y:ve):Y=ve,z){case 1:var Me=-1;break;case 2:Me=250;break;case 5:Me=1073741823;break;case 4:Me=1e4;break;default:Me=5e3}return Me=Y+Me,z={id:v++,callback:$,priorityLevel:z,startTime:Y,expirationTime:Me,sortIndex:-1},Y>ve?(z.sortIndex=Y,e(p,z),i(m)===null&&z===i(p)&&(T?(O(L),L=-1):T=!0,ce(V,Y-ve))):(z.sortIndex=Me,e(m,z),E||y||(E=!0,H||(H=!0,G()))),z},r.unstable_shouldYield=A,r.unstable_wrapCallback=function(z){var $=x;return function(){var Y=x;x=$;try{return z.apply(this,arguments)}finally{x=Y}}}})(Th)),Th}var v_;function FS(){return v_||(v_=1,Eh.exports=IS()),Eh.exports}var Ah={exports:{}},Un={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var x_;function HS(){if(x_)return Un;x_=1;var r=ap();function e(m){var p="https://react.dev/errors/"+m;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)p+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+m+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var a={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal");function c(m,p,v){var _=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:_==null?null:""+_,children:m,containerInfo:p,implementation:v}}var f=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function h(m,p){if(m==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return Un.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=a,Un.createPortal=function(m,p){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(e(299));return c(m,p,null,v)},Un.flushSync=function(m){var p=f.T,v=a.p;try{if(f.T=null,a.p=2,m)return m()}finally{f.T=p,a.p=v,a.d.f()}},Un.preconnect=function(m,p){typeof m=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,a.d.C(m,p))},Un.prefetchDNS=function(m){typeof m=="string"&&a.d.D(m)},Un.preinit=function(m,p){if(typeof m=="string"&&p&&typeof p.as=="string"){var v=p.as,_=h(v,p.crossOrigin),x=typeof p.integrity=="string"?p.integrity:void 0,y=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;v==="style"?a.d.S(m,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:_,integrity:x,fetchPriority:y}):v==="script"&&a.d.X(m,{crossOrigin:_,integrity:x,fetchPriority:y,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},Un.preinitModule=function(m,p){if(typeof m=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var v=h(p.as,p.crossOrigin);a.d.M(m,{crossOrigin:v,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0})}}else p==null&&a.d.M(m)},Un.preload=function(m,p){if(typeof m=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var v=p.as,_=h(v,p.crossOrigin);a.d.L(m,v,{crossOrigin:_,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},Un.preloadModule=function(m,p){if(typeof m=="string")if(p){var v=h(p.as,p.crossOrigin);a.d.m(m,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:v,integrity:typeof p.integrity=="string"?p.integrity:void 0})}else a.d.m(m)},Un.requestFormReset=function(m){a.d.r(m)},Un.unstable_batchedUpdates=function(m,p){return m(p)},Un.useFormState=function(m,p,v){return f.H.useFormState(m,p,v)},Un.useFormStatus=function(){return f.H.useHostTransitionStatus()},Un.version="19.2.8",Un}var y_;function VS(){if(y_)return Ah.exports;y_=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(e){console.error(e)}}return r(),Ah.exports=HS(),Ah.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var S_;function GS(){if(S_)return Go;S_=1;var r=FS(),e=ap(),i=VS();function a(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var s=2;s<arguments.length;s++)n+="&args[]="+encodeURIComponent(arguments[s])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function c(t){var n=t,s=t;if(t.alternate)for(;n.return;)n=n.return;else{t=n;do n=t,(n.flags&4098)!==0&&(s=n.return),t=n.return;while(t)}return n.tag===3?s:null}function f(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function h(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function m(t){if(c(t)!==t)throw Error(a(188))}function p(t){var n=t.alternate;if(!n){if(n=c(t),n===null)throw Error(a(188));return n!==t?null:t}for(var s=t,o=n;;){var u=s.return;if(u===null)break;var d=u.alternate;if(d===null){if(o=u.return,o!==null){s=o;continue}break}if(u.child===d.child){for(d=u.child;d;){if(d===s)return m(u),t;if(d===o)return m(u),n;d=d.sibling}throw Error(a(188))}if(s.return!==o.return)s=u,o=d;else{for(var S=!1,C=u.child;C;){if(C===s){S=!0,s=u,o=d;break}if(C===o){S=!0,o=u,s=d;break}C=C.sibling}if(!S){for(C=d.child;C;){if(C===s){S=!0,s=d,o=u;break}if(C===o){S=!0,o=d,s=u;break}C=C.sibling}if(!S)throw Error(a(189))}}if(s.alternate!==o)throw Error(a(190))}if(s.tag!==3)throw Error(a(188));return s.stateNode.current===s?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}var _=Object.assign,x=Symbol.for("react.element"),y=Symbol.for("react.transitional.element"),E=Symbol.for("react.portal"),T=Symbol.for("react.fragment"),M=Symbol.for("react.strict_mode"),g=Symbol.for("react.profiler"),O=Symbol.for("react.consumer"),U=Symbol.for("react.context"),N=Symbol.for("react.forward_ref"),V=Symbol.for("react.suspense"),H=Symbol.for("react.suspense_list"),L=Symbol.for("react.memo"),j=Symbol.for("react.lazy"),b=Symbol.for("react.activity"),A=Symbol.for("react.memo_cache_sentinel"),F=Symbol.iterator;function G(t){return t===null||typeof t!="object"?null:(t=F&&t[F]||t["@@iterator"],typeof t=="function"?t:null)}var J=Symbol.for("react.client.reference");function ee(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===J?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case T:return"Fragment";case g:return"Profiler";case M:return"StrictMode";case V:return"Suspense";case H:return"SuspenseList";case b:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case E:return"Portal";case U:return t.displayName||"Context";case O:return(t._context.displayName||"Context")+".Consumer";case N:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case L:return n=t.displayName||null,n!==null?n:ee(t.type)||"Memo";case j:n=t._payload,t=t._init;try{return ee(t(n))}catch{}}return null}var ce=Array.isArray,z=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,$=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Y={pending:!1,data:null,method:null,action:null},ve=[],Me=-1;function I(t){return{current:t}}function se(t){0>Me||(t.current=ve[Me],ve[Me]=null,Me--)}function ye(t,n){Me++,ve[Me]=t.current,t.current=n}var Ae=I(null),Ne=I(null),ie=I(null),fe=I(null);function we(t,n){switch(ye(ie,n),ye(Ne,t),ye(Ae,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?zg(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=zg(n),t=Bg(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}se(Ae),ye(Ae,t)}function Be(){se(Ae),se(Ne),se(ie)}function ke(t){t.memoizedState!==null&&ye(fe,t);var n=Ae.current,s=Bg(n,t.type);n!==s&&(ye(Ne,t),ye(Ae,s))}function ct(t){Ne.current===t&&(se(Ae),se(Ne)),fe.current===t&&(se(fe),Bo._currentValue=Y)}var $t,B;function at(t){if($t===void 0)try{throw Error()}catch(s){var n=s.stack.trim().match(/\n( *(at )?)/);$t=n&&n[1]||"",B=-1<s.stack.indexOf(`
    at`)?" (<anonymous>)":-1<s.stack.indexOf("@")?"@unknown:0:0":""}return`
`+$t+t+B}var et=!1;function Qe(t,n){if(!t||et)return"";et=!0;var s=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(n){var ge=function(){throw Error()};if(Object.defineProperty(ge.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(ge,[])}catch(ue){var re=ue}Reflect.construct(t,[],ge)}else{try{ge.call()}catch(ue){re=ue}t.call(ge.prototype)}}else{try{throw Error()}catch(ue){re=ue}(ge=t())&&typeof ge.catch=="function"&&ge.catch(function(){})}}catch(ue){if(ue&&re&&typeof ue.stack=="string")return[ue.stack,re.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var d=o.DetermineComponentFrameRoot(),S=d[0],C=d[1];if(S&&C){var k=S.split(`
`),ne=C.split(`
`);for(u=o=0;o<k.length&&!k[o].includes("DetermineComponentFrameRoot");)o++;for(;u<ne.length&&!ne[u].includes("DetermineComponentFrameRoot");)u++;if(o===k.length||u===ne.length)for(o=k.length-1,u=ne.length-1;1<=o&&0<=u&&k[o]!==ne[u];)u--;for(;1<=o&&0<=u;o--,u--)if(k[o]!==ne[u]){if(o!==1||u!==1)do if(o--,u--,0>u||k[o]!==ne[u]){var de=`
`+k[o].replace(" at new "," at ");return t.displayName&&de.includes("<anonymous>")&&(de=de.replace("<anonymous>",t.displayName)),de}while(1<=o&&0<=u);break}}}finally{et=!1,Error.prepareStackTrace=s}return(s=t?t.displayName||t.name:"")?at(s):""}function Fe(t,n){switch(t.tag){case 26:case 27:case 5:return at(t.type);case 16:return at("Lazy");case 13:return t.child!==n&&n!==null?at("Suspense Fallback"):at("Suspense");case 19:return at("SuspenseList");case 0:case 15:return Qe(t.type,!1);case 11:return Qe(t.type.render,!1);case 1:return Qe(t.type,!0);case 31:return at("Activity");default:return""}}function wt(t){try{var n="",s=null;do n+=Fe(t,s),s=t,t=t.return;while(t);return n}catch(o){return`
Error generating stack: `+o.message+`
`+o.stack}}var Ve=Object.prototype.hasOwnProperty,st=r.unstable_scheduleCallback,nn=r.unstable_cancelCallback,en=r.unstable_shouldYield,P=r.unstable_requestPaint,w=r.unstable_now,ae=r.unstable_getCurrentPriorityLevel,pe=r.unstable_ImmediatePriority,Se=r.unstable_UserBlockingPriority,he=r.unstable_NormalPriority,Ze=r.unstable_LowPriority,Re=r.unstable_IdlePriority,qe=r.log,Ye=r.unstable_setDisableYieldValue,Ee=null,Ce=null;function Ke(t){if(typeof qe=="function"&&Ye(t),Ce&&typeof Ce.setStrictMode=="function")try{Ce.setStrictMode(Ee,t)}catch{}}var ze=Math.clz32?Math.clz32:W,Ue=Math.log,lt=Math.LN2;function W(t){return t>>>=0,t===0?32:31-(Ue(t)/lt|0)|0}var Te=256,De=262144,Ie=4194304;function be(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function _e(t,n,s){var o=t.pendingLanes;if(o===0)return 0;var u=0,d=t.suspendedLanes,S=t.pingedLanes;t=t.warmLanes;var C=o&134217727;return C!==0?(o=C&~d,o!==0?u=be(o):(S&=C,S!==0?u=be(S):s||(s=C&~t,s!==0&&(u=be(s))))):(C=o&~d,C!==0?u=be(C):S!==0?u=be(S):s||(s=o&~t,s!==0&&(u=be(s)))),u===0?0:n!==0&&n!==u&&(n&d)===0&&(d=u&-u,s=n&-n,d>=s||d===32&&(s&4194048)!==0)?n:u}function He(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function rt(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Bt(){var t=Ie;return Ie<<=1,(Ie&62914560)===0&&(Ie=4194304),t}function Rt(t){for(var n=[],s=0;31>s;s++)n.push(t);return n}function Pn(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function ri(t,n,s,o,u,d){var S=t.pendingLanes;t.pendingLanes=s,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=s,t.entangledLanes&=s,t.errorRecoveryDisabledLanes&=s,t.shellSuspendCounter=0;var C=t.entanglements,k=t.expirationTimes,ne=t.hiddenUpdates;for(s=S&~s;0<s;){var de=31-ze(s),ge=1<<de;C[de]=0,k[de]=-1;var re=ne[de];if(re!==null)for(ne[de]=null,de=0;de<re.length;de++){var ue=re[de];ue!==null&&(ue.lane&=-536870913)}s&=~ge}o!==0&&Kr(t,o,0),d!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=d&~(S&~n))}function Kr(t,n,s){t.pendingLanes|=n,t.suspendedLanes&=~n;var o=31-ze(n);t.entangledLanes|=n,t.entanglements[o]=t.entanglements[o]|1073741824|s&261930}function Li(t,n){var s=t.entangledLanes|=n;for(t=t.entanglements;s;){var o=31-ze(s),u=1<<o;u&n|t[o]&n&&(t[o]|=n),s&=~u}}function zs(t,n){var s=n&-n;return s=(s&42)!==0?1:Bs(s),(s&(t.suspendedLanes|n))!==0?0:s}function Bs(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Is(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function is(){var t=$.p;return t!==0?t:(t=window.event,t===void 0?32:r_(t.type))}function Qr(t,n){var s=$.p;try{return $.p=t,n()}finally{$.p=s}}var Yn=Math.random().toString(36).slice(2),cn="__reactFiber$"+Yn,En="__reactProps$"+Yn,ya="__reactContainer$"+Yn,Jr="__reactEvents$"+Yn,pu="__reactListeners$"+Yn,mu="__reactHandles$"+Yn,ul="__reactResources$"+Yn,as="__reactMarker$"+Yn;function D(t){delete t[cn],delete t[En],delete t[Jr],delete t[pu],delete t[mu]}function Z(t){var n=t[cn];if(n)return n;for(var s=t.parentNode;s;){if(n=s[ya]||s[cn]){if(s=n.alternate,n.child!==null||s!==null&&s.child!==null)for(t=jg(t);t!==null;){if(s=t[cn])return s;t=jg(t)}return n}t=s,s=t.parentNode}return null}function oe(t){if(t=t[cn]||t[ya]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function le(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(a(33))}function Q(t){var n=t[ul];return n||(n=t[ul]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function xe(t){t[as]=!0}var Le=new Set,je={};function Pe(t,n){Je(t,n),Je(t+"Capture",n)}function Je(t,n){for(je[t]=n,t=0;t<n.length;t++)Le.add(n[t])}var it=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),$e={},pt={};function Pt(t){return Ve.call(pt,t)?!0:Ve.call($e,t)?!1:it.test(t)?pt[t]=!0:($e[t]=!0,!1)}function Wt(t,n,s){if(Pt(n))if(s===null)t.removeAttribute(n);else{switch(typeof s){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var o=n.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,""+s)}}function zt(t,n,s){if(s===null)t.removeAttribute(n);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,""+s)}}function gt(t,n,s,o){if(o===null)t.removeAttribute(s);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(s);return}t.setAttributeNS(n,s,""+o)}}function Xe(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Zt(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Ct(t,n,s){var o=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var u=o.get,d=o.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(S){s=""+S,d.call(this,S)}}),Object.defineProperty(t,n,{enumerable:o.enumerable}),{getValue:function(){return s},setValue:function(S){s=""+S},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Tn(t){if(!t._valueTracker){var n=Zt(t)?"checked":"value";t._valueTracker=Ct(t,n,""+t[n])}}function Xi(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var s=n.getValue(),o="";return t&&(o=Zt(t)?t.checked?"true":"false":t.value),t=o,t!==s?(n.setValue(t),!0):!1}function yn(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}var ss=/[\n"\\]/g;function yt(t){return t.replace(ss,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Nn(t,n,s,o,u,d,S,C){t.name="",S!=null&&typeof S!="function"&&typeof S!="symbol"&&typeof S!="boolean"?t.type=S:t.removeAttribute("type"),n!=null?S==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+Xe(n)):t.value!==""+Xe(n)&&(t.value=""+Xe(n)):S!=="submit"&&S!=="reset"||t.removeAttribute("value"),n!=null?gn(t,S,Xe(n)):s!=null?gn(t,S,Xe(s)):o!=null&&t.removeAttribute("value"),u==null&&d!=null&&(t.defaultChecked=!!d),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),C!=null&&typeof C!="function"&&typeof C!="symbol"&&typeof C!="boolean"?t.name=""+Xe(C):t.removeAttribute("name")}function zn(t,n,s,o,u,d,S,C){if(d!=null&&typeof d!="function"&&typeof d!="symbol"&&typeof d!="boolean"&&(t.type=d),n!=null||s!=null){if(!(d!=="submit"&&d!=="reset"||n!=null)){Tn(t);return}s=s!=null?""+Xe(s):"",n=n!=null?""+Xe(n):s,C||n===t.value||(t.value=n),t.defaultValue=n}o=o??u,o=typeof o!="function"&&typeof o!="symbol"&&!!o,t.checked=C?t.checked:!!o,t.defaultChecked=!!o,S!=null&&typeof S!="function"&&typeof S!="symbol"&&typeof S!="boolean"&&(t.name=S),Tn(t)}function gn(t,n,s){n==="number"&&yn(t.ownerDocument)===t||t.defaultValue===""+s||(t.defaultValue=""+s)}function rn(t,n,s,o){if(t=t.options,n){n={};for(var u=0;u<s.length;u++)n["$"+s[u]]=!0;for(s=0;s<t.length;s++)u=n.hasOwnProperty("$"+t[s].value),t[s].selected!==u&&(t[s].selected=u),u&&o&&(t[s].defaultSelected=!0)}else{for(s=""+Xe(s),n=null,u=0;u<t.length;u++){if(t[u].value===s){t[u].selected=!0,o&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function Fs(t,n,s){if(n!=null&&(n=""+Xe(n),n!==t.value&&(t.value=n),s==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=s!=null?""+Xe(s):""}function Oi(t,n,s,o){if(n==null){if(o!=null){if(s!=null)throw Error(a(92));if(ce(o)){if(1<o.length)throw Error(a(93));o=o[0]}s=o}s==null&&(s=""),n=s}s=Xe(n),t.defaultValue=s,o=t.textContent,o===s&&o!==""&&o!==null&&(t.value=o),Tn(t)}function Hs(t,n){if(n){var s=t.firstChild;if(s&&s===t.lastChild&&s.nodeType===3){s.nodeValue=n;return}}t.textContent=n}var Dx=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Lp(t,n,s){var o=n.indexOf("--")===0;s==null||typeof s=="boolean"||s===""?o?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":o?t.setProperty(n,s):typeof s!="number"||s===0||Dx.has(n)?n==="float"?t.cssFloat=s:t[n]=(""+s).trim():t[n]=s+"px"}function Op(t,n,s){if(n!=null&&typeof n!="object")throw Error(a(62));if(t=t.style,s!=null){for(var o in s)!s.hasOwnProperty(o)||n!=null&&n.hasOwnProperty(o)||(o.indexOf("--")===0?t.setProperty(o,""):o==="float"?t.cssFloat="":t[o]="");for(var u in n)o=n[u],n.hasOwnProperty(u)&&s[u]!==o&&Lp(t,u,o)}else for(var d in n)n.hasOwnProperty(d)&&Lp(t,d,n[d])}function gu(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Nx=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Ux=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function fl(t){return Ux.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Wi(){}var _u=null;function vu(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Vs=null,Gs=null;function Pp(t){var n=oe(t);if(n&&(t=n.stateNode)){var s=t[En]||null;e:switch(t=n.stateNode,n.type){case"input":if(Nn(t,s.value,s.defaultValue,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name),n=s.name,s.type==="radio"&&n!=null){for(s=t;s.parentNode;)s=s.parentNode;for(s=s.querySelectorAll('input[name="'+yt(""+n)+'"][type="radio"]'),n=0;n<s.length;n++){var o=s[n];if(o!==t&&o.form===t.form){var u=o[En]||null;if(!u)throw Error(a(90));Nn(o,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<s.length;n++)o=s[n],o.form===t.form&&Xi(o)}break e;case"textarea":Fs(t,s.value,s.defaultValue);break e;case"select":n=s.value,n!=null&&rn(t,!!s.multiple,n,!1)}}}var xu=!1;function zp(t,n,s){if(xu)return t(n,s);xu=!0;try{var o=t(n);return o}finally{if(xu=!1,(Vs!==null||Gs!==null)&&(Jl(),Vs&&(n=Vs,t=Gs,Gs=Vs=null,Pp(n),t)))for(n=0;n<t.length;n++)Pp(t[n])}}function $r(t,n){var s=t.stateNode;if(s===null)return null;var o=s[En]||null;if(o===null)return null;s=o[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(t=t.type,o=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!o;break e;default:t=!1}if(t)return null;if(s&&typeof s!="function")throw Error(a(231,n,typeof s));return s}var qi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),yu=!1;if(qi)try{var eo={};Object.defineProperty(eo,"passive",{get:function(){yu=!0}}),window.addEventListener("test",eo,eo),window.removeEventListener("test",eo,eo)}catch{yu=!1}var Sa=null,Su=null,hl=null;function Bp(){if(hl)return hl;var t,n=Su,s=n.length,o,u="value"in Sa?Sa.value:Sa.textContent,d=u.length;for(t=0;t<s&&n[t]===u[t];t++);var S=s-t;for(o=1;o<=S&&n[s-o]===u[d-o];o++);return hl=u.slice(t,1<o?1-o:void 0)}function dl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function pl(){return!0}function Ip(){return!1}function Vn(t){function n(s,o,u,d,S){this._reactName=s,this._targetInst=u,this.type=o,this.nativeEvent=d,this.target=S,this.currentTarget=null;for(var C in t)t.hasOwnProperty(C)&&(s=t[C],this[C]=s?s(d):d[C]);return this.isDefaultPrevented=(d.defaultPrevented!=null?d.defaultPrevented:d.returnValue===!1)?pl:Ip,this.isPropagationStopped=Ip,this}return _(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var s=this.nativeEvent;s&&(s.preventDefault?s.preventDefault():typeof s.returnValue!="unknown"&&(s.returnValue=!1),this.isDefaultPrevented=pl)},stopPropagation:function(){var s=this.nativeEvent;s&&(s.stopPropagation?s.stopPropagation():typeof s.cancelBubble!="unknown"&&(s.cancelBubble=!0),this.isPropagationStopped=pl)},persist:function(){},isPersistent:pl}),n}var rs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ml=Vn(rs),to=_({},rs,{view:0,detail:0}),Lx=Vn(to),Mu,bu,no,gl=_({},to,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Tu,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==no&&(no&&t.type==="mousemove"?(Mu=t.screenX-no.screenX,bu=t.screenY-no.screenY):bu=Mu=0,no=t),Mu)},movementY:function(t){return"movementY"in t?t.movementY:bu}}),Fp=Vn(gl),Ox=_({},gl,{dataTransfer:0}),Px=Vn(Ox),zx=_({},to,{relatedTarget:0}),Eu=Vn(zx),Bx=_({},rs,{animationName:0,elapsedTime:0,pseudoElement:0}),Ix=Vn(Bx),Fx=_({},rs,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Hx=Vn(Fx),Vx=_({},rs,{data:0}),Hp=Vn(Vx),Gx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},kx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},jx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Xx(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=jx[t])?!!n[t]:!1}function Tu(){return Xx}var Wx=_({},to,{key:function(t){if(t.key){var n=Gx[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=dl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?kx[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Tu,charCode:function(t){return t.type==="keypress"?dl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?dl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),qx=Vn(Wx),Yx=_({},gl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Vp=Vn(Yx),Zx=_({},to,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Tu}),Kx=Vn(Zx),Qx=_({},rs,{propertyName:0,elapsedTime:0,pseudoElement:0}),Jx=Vn(Qx),$x=_({},gl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),ey=Vn($x),ty=_({},rs,{newState:0,oldState:0}),ny=Vn(ty),iy=[9,13,27,32],Au=qi&&"CompositionEvent"in window,io=null;qi&&"documentMode"in document&&(io=document.documentMode);var ay=qi&&"TextEvent"in window&&!io,Gp=qi&&(!Au||io&&8<io&&11>=io),kp=" ",jp=!1;function Xp(t,n){switch(t){case"keyup":return iy.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Wp(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ks=!1;function sy(t,n){switch(t){case"compositionend":return Wp(n);case"keypress":return n.which!==32?null:(jp=!0,kp);case"textInput":return t=n.data,t===kp&&jp?null:t;default:return null}}function ry(t,n){if(ks)return t==="compositionend"||!Au&&Xp(t,n)?(t=Bp(),hl=Su=Sa=null,ks=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Gp&&n.locale!=="ko"?null:n.data;default:return null}}var oy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function qp(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!oy[t.type]:n==="textarea"}function Yp(t,n,s,o){Vs?Gs?Gs.push(o):Gs=[o]:Vs=o,n=sc(n,"onChange"),0<n.length&&(s=new ml("onChange","change",null,s,o),t.push({event:s,listeners:n}))}var ao=null,so=null;function ly(t){Dg(t,0)}function _l(t){var n=le(t);if(Xi(n))return t}function Zp(t,n){if(t==="change")return n}var Kp=!1;if(qi){var wu;if(qi){var Ru="oninput"in document;if(!Ru){var Qp=document.createElement("div");Qp.setAttribute("oninput","return;"),Ru=typeof Qp.oninput=="function"}wu=Ru}else wu=!1;Kp=wu&&(!document.documentMode||9<document.documentMode)}function Jp(){ao&&(ao.detachEvent("onpropertychange",$p),so=ao=null)}function $p(t){if(t.propertyName==="value"&&_l(so)){var n=[];Yp(n,so,t,vu(t)),zp(ly,n)}}function cy(t,n,s){t==="focusin"?(Jp(),ao=n,so=s,ao.attachEvent("onpropertychange",$p)):t==="focusout"&&Jp()}function uy(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return _l(so)}function fy(t,n){if(t==="click")return _l(n)}function hy(t,n){if(t==="input"||t==="change")return _l(n)}function dy(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var Zn=typeof Object.is=="function"?Object.is:dy;function ro(t,n){if(Zn(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var s=Object.keys(t),o=Object.keys(n);if(s.length!==o.length)return!1;for(o=0;o<s.length;o++){var u=s[o];if(!Ve.call(n,u)||!Zn(t[u],n[u]))return!1}return!0}function em(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function tm(t,n){var s=em(t);t=0;for(var o;s;){if(s.nodeType===3){if(o=t+s.textContent.length,t<=n&&o>=n)return{node:s,offset:n-t};t=o}e:{for(;s;){if(s.nextSibling){s=s.nextSibling;break e}s=s.parentNode}s=void 0}s=em(s)}}function nm(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?nm(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function im(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=yn(t.document);n instanceof t.HTMLIFrameElement;){try{var s=typeof n.contentWindow.location.href=="string"}catch{s=!1}if(s)t=n.contentWindow;else break;n=yn(t.document)}return n}function Cu(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var py=qi&&"documentMode"in document&&11>=document.documentMode,js=null,Du=null,oo=null,Nu=!1;function am(t,n,s){var o=s.window===s?s.document:s.nodeType===9?s:s.ownerDocument;Nu||js==null||js!==yn(o)||(o=js,"selectionStart"in o&&Cu(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),oo&&ro(oo,o)||(oo=o,o=sc(Du,"onSelect"),0<o.length&&(n=new ml("onSelect","select",null,n,s),t.push({event:n,listeners:o}),n.target=js)))}function os(t,n){var s={};return s[t.toLowerCase()]=n.toLowerCase(),s["Webkit"+t]="webkit"+n,s["Moz"+t]="moz"+n,s}var Xs={animationend:os("Animation","AnimationEnd"),animationiteration:os("Animation","AnimationIteration"),animationstart:os("Animation","AnimationStart"),transitionrun:os("Transition","TransitionRun"),transitionstart:os("Transition","TransitionStart"),transitioncancel:os("Transition","TransitionCancel"),transitionend:os("Transition","TransitionEnd")},Uu={},sm={};qi&&(sm=document.createElement("div").style,"AnimationEvent"in window||(delete Xs.animationend.animation,delete Xs.animationiteration.animation,delete Xs.animationstart.animation),"TransitionEvent"in window||delete Xs.transitionend.transition);function ls(t){if(Uu[t])return Uu[t];if(!Xs[t])return t;var n=Xs[t],s;for(s in n)if(n.hasOwnProperty(s)&&s in sm)return Uu[t]=n[s];return t}var rm=ls("animationend"),om=ls("animationiteration"),lm=ls("animationstart"),my=ls("transitionrun"),gy=ls("transitionstart"),_y=ls("transitioncancel"),cm=ls("transitionend"),um=new Map,Lu="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Lu.push("scrollEnd");function Si(t,n){um.set(t,n),Pe(n,[t])}var vl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},oi=[],Ws=0,Ou=0;function xl(){for(var t=Ws,n=Ou=Ws=0;n<t;){var s=oi[n];oi[n++]=null;var o=oi[n];oi[n++]=null;var u=oi[n];oi[n++]=null;var d=oi[n];if(oi[n++]=null,o!==null&&u!==null){var S=o.pending;S===null?u.next=u:(u.next=S.next,S.next=u),o.pending=u}d!==0&&fm(s,u,d)}}function yl(t,n,s,o){oi[Ws++]=t,oi[Ws++]=n,oi[Ws++]=s,oi[Ws++]=o,Ou|=o,t.lanes|=o,t=t.alternate,t!==null&&(t.lanes|=o)}function Pu(t,n,s,o){return yl(t,n,s,o),Sl(t)}function cs(t,n){return yl(t,null,null,n),Sl(t)}function fm(t,n,s){t.lanes|=s;var o=t.alternate;o!==null&&(o.lanes|=s);for(var u=!1,d=t.return;d!==null;)d.childLanes|=s,o=d.alternate,o!==null&&(o.childLanes|=s),d.tag===22&&(t=d.stateNode,t===null||t._visibility&1||(u=!0)),t=d,d=d.return;return t.tag===3?(d=t.stateNode,u&&n!==null&&(u=31-ze(s),t=d.hiddenUpdates,o=t[u],o===null?t[u]=[n]:o.push(n),n.lane=s|536870912),d):null}function Sl(t){if(50<Do)throw Do=0,Xf=null,Error(a(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var qs={};function vy(t,n,s,o){this.tag=t,this.key=s,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Kn(t,n,s,o){return new vy(t,n,s,o)}function zu(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Yi(t,n){var s=t.alternate;return s===null?(s=Kn(t.tag,n,t.key,t.mode),s.elementType=t.elementType,s.type=t.type,s.stateNode=t.stateNode,s.alternate=t,t.alternate=s):(s.pendingProps=n,s.type=t.type,s.flags=0,s.subtreeFlags=0,s.deletions=null),s.flags=t.flags&65011712,s.childLanes=t.childLanes,s.lanes=t.lanes,s.child=t.child,s.memoizedProps=t.memoizedProps,s.memoizedState=t.memoizedState,s.updateQueue=t.updateQueue,n=t.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},s.sibling=t.sibling,s.index=t.index,s.ref=t.ref,s.refCleanup=t.refCleanup,s}function hm(t,n){t.flags&=65011714;var s=t.alternate;return s===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=s.childLanes,t.lanes=s.lanes,t.child=s.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=s.memoizedProps,t.memoizedState=s.memoizedState,t.updateQueue=s.updateQueue,t.type=s.type,n=s.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Ml(t,n,s,o,u,d){var S=0;if(o=t,typeof t=="function")zu(t)&&(S=1);else if(typeof t=="string")S=bS(t,s,Ae.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(t){case b:return t=Kn(31,s,n,u),t.elementType=b,t.lanes=d,t;case T:return us(s.children,u,d,n);case M:S=8,u|=24;break;case g:return t=Kn(12,s,n,u|2),t.elementType=g,t.lanes=d,t;case V:return t=Kn(13,s,n,u),t.elementType=V,t.lanes=d,t;case H:return t=Kn(19,s,n,u),t.elementType=H,t.lanes=d,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case U:S=10;break e;case O:S=9;break e;case N:S=11;break e;case L:S=14;break e;case j:S=16,o=null;break e}S=29,s=Error(a(130,t===null?"null":typeof t,"")),o=null}return n=Kn(S,s,n,u),n.elementType=t,n.type=o,n.lanes=d,n}function us(t,n,s,o){return t=Kn(7,t,o,n),t.lanes=s,t}function Bu(t,n,s){return t=Kn(6,t,null,n),t.lanes=s,t}function dm(t){var n=Kn(18,null,null,0);return n.stateNode=t,n}function Iu(t,n,s){return n=Kn(4,t.children!==null?t.children:[],t.key,n),n.lanes=s,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var pm=new WeakMap;function li(t,n){if(typeof t=="object"&&t!==null){var s=pm.get(t);return s!==void 0?s:(n={value:t,source:n,stack:wt(n)},pm.set(t,n),n)}return{value:t,source:n,stack:wt(n)}}var Ys=[],Zs=0,bl=null,lo=0,ci=[],ui=0,Ma=null,Pi=1,zi="";function Zi(t,n){Ys[Zs++]=lo,Ys[Zs++]=bl,bl=t,lo=n}function mm(t,n,s){ci[ui++]=Pi,ci[ui++]=zi,ci[ui++]=Ma,Ma=t;var o=Pi;t=zi;var u=32-ze(o)-1;o&=~(1<<u),s+=1;var d=32-ze(n)+u;if(30<d){var S=u-u%5;d=(o&(1<<S)-1).toString(32),o>>=S,u-=S,Pi=1<<32-ze(n)+u|s<<u|o,zi=d+t}else Pi=1<<d|s<<u|o,zi=t}function Fu(t){t.return!==null&&(Zi(t,1),mm(t,1,0))}function Hu(t){for(;t===bl;)bl=Ys[--Zs],Ys[Zs]=null,lo=Ys[--Zs],Ys[Zs]=null;for(;t===Ma;)Ma=ci[--ui],ci[ui]=null,zi=ci[--ui],ci[ui]=null,Pi=ci[--ui],ci[ui]=null}function gm(t,n){ci[ui++]=Pi,ci[ui++]=zi,ci[ui++]=Ma,Pi=n.id,zi=n.overflow,Ma=t}var An=null,Kt=null,Tt=!1,ba=null,fi=!1,Vu=Error(a(519));function Ea(t){var n=Error(a(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw co(li(n,t)),Vu}function _m(t){var n=t.stateNode,s=t.type,o=t.memoizedProps;switch(n[cn]=t,n[En]=o,s){case"dialog":vt("cancel",n),vt("close",n);break;case"iframe":case"object":case"embed":vt("load",n);break;case"video":case"audio":for(s=0;s<Uo.length;s++)vt(Uo[s],n);break;case"source":vt("error",n);break;case"img":case"image":case"link":vt("error",n),vt("load",n);break;case"details":vt("toggle",n);break;case"input":vt("invalid",n),zn(n,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0);break;case"select":vt("invalid",n);break;case"textarea":vt("invalid",n),Oi(n,o.value,o.defaultValue,o.children)}s=o.children,typeof s!="string"&&typeof s!="number"&&typeof s!="bigint"||n.textContent===""+s||o.suppressHydrationWarning===!0||Og(n.textContent,s)?(o.popover!=null&&(vt("beforetoggle",n),vt("toggle",n)),o.onScroll!=null&&vt("scroll",n),o.onScrollEnd!=null&&vt("scrollend",n),o.onClick!=null&&(n.onclick=Wi),n=!0):n=!1,n||Ea(t,!0)}function vm(t){for(An=t.return;An;)switch(An.tag){case 5:case 31:case 13:fi=!1;return;case 27:case 3:fi=!0;return;default:An=An.return}}function Ks(t){if(t!==An)return!1;if(!Tt)return vm(t),Tt=!0,!1;var n=t.tag,s;if((s=n!==3&&n!==27)&&((s=n===5)&&(s=t.type,s=!(s!=="form"&&s!=="button")||rh(t.type,t.memoizedProps)),s=!s),s&&Kt&&Ea(t),vm(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(a(317));Kt=kg(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(a(317));Kt=kg(t)}else n===27?(n=Kt,Ia(t.type)?(t=fh,fh=null,Kt=t):Kt=n):Kt=An?di(t.stateNode.nextSibling):null;return!0}function fs(){Kt=An=null,Tt=!1}function Gu(){var t=ba;return t!==null&&(Xn===null?Xn=t:Xn.push.apply(Xn,t),ba=null),t}function co(t){ba===null?ba=[t]:ba.push(t)}var ku=I(null),hs=null,Ki=null;function Ta(t,n,s){ye(ku,n._currentValue),n._currentValue=s}function Qi(t){t._currentValue=ku.current,se(ku)}function ju(t,n,s){for(;t!==null;){var o=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,o!==null&&(o.childLanes|=n)):o!==null&&(o.childLanes&n)!==n&&(o.childLanes|=n),t===s)break;t=t.return}}function Xu(t,n,s,o){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var d=u.dependencies;if(d!==null){var S=u.child;d=d.firstContext;e:for(;d!==null;){var C=d;d=u;for(var k=0;k<n.length;k++)if(C.context===n[k]){d.lanes|=s,C=d.alternate,C!==null&&(C.lanes|=s),ju(d.return,s,t),o||(S=null);break e}d=C.next}}else if(u.tag===18){if(S=u.return,S===null)throw Error(a(341));S.lanes|=s,d=S.alternate,d!==null&&(d.lanes|=s),ju(S,s,t),S=null}else S=u.child;if(S!==null)S.return=u;else for(S=u;S!==null;){if(S===t){S=null;break}if(u=S.sibling,u!==null){u.return=S.return,S=u;break}S=S.return}u=S}}function Qs(t,n,s,o){t=null;for(var u=n,d=!1;u!==null;){if(!d){if((u.flags&524288)!==0)d=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var S=u.alternate;if(S===null)throw Error(a(387));if(S=S.memoizedProps,S!==null){var C=u.type;Zn(u.pendingProps.value,S.value)||(t!==null?t.push(C):t=[C])}}else if(u===fe.current){if(S=u.alternate,S===null)throw Error(a(387));S.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(Bo):t=[Bo])}u=u.return}t!==null&&Xu(n,t,s,o),n.flags|=262144}function El(t){for(t=t.firstContext;t!==null;){if(!Zn(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function ds(t){hs=t,Ki=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function wn(t){return xm(hs,t)}function Tl(t,n){return hs===null&&ds(t),xm(t,n)}function xm(t,n){var s=n._currentValue;if(n={context:n,memoizedValue:s,next:null},Ki===null){if(t===null)throw Error(a(308));Ki=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else Ki=Ki.next=n;return s}var xy=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(s,o){t.push(o)}};this.abort=function(){n.aborted=!0,t.forEach(function(s){return s()})}},yy=r.unstable_scheduleCallback,Sy=r.unstable_NormalPriority,un={$$typeof:U,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Wu(){return{controller:new xy,data:new Map,refCount:0}}function uo(t){t.refCount--,t.refCount===0&&yy(Sy,function(){t.controller.abort()})}var fo=null,qu=0,Js=0,$s=null;function My(t,n){if(fo===null){var s=fo=[];qu=0,Js=Qf(),$s={status:"pending",value:void 0,then:function(o){s.push(o)}}}return qu++,n.then(ym,ym),n}function ym(){if(--qu===0&&fo!==null){$s!==null&&($s.status="fulfilled");var t=fo;fo=null,Js=0,$s=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function by(t,n){var s=[],o={status:"pending",value:null,reason:null,then:function(u){s.push(u)}};return t.then(function(){o.status="fulfilled",o.value=n;for(var u=0;u<s.length;u++)(0,s[u])(n)},function(u){for(o.status="rejected",o.reason=u,u=0;u<s.length;u++)(0,s[u])(void 0)}),o}var Sm=z.S;z.S=function(t,n){ag=w(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&My(t,n),Sm!==null&&Sm(t,n)};var ps=I(null);function Yu(){var t=ps.current;return t!==null?t:qt.pooledCache}function Al(t,n){n===null?ye(ps,ps.current):ye(ps,n.pool)}function Mm(){var t=Yu();return t===null?null:{parent:un._currentValue,pool:t}}var er=Error(a(460)),Zu=Error(a(474)),wl=Error(a(542)),Rl={then:function(){}};function bm(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Em(t,n,s){switch(s=t[s],s===void 0?t.push(n):s!==n&&(n.then(Wi,Wi),n=s),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Am(t),t;default:if(typeof n.status=="string")n.then(Wi,Wi);else{if(t=qt,t!==null&&100<t.shellSuspendCounter)throw Error(a(482));t=n,t.status="pending",t.then(function(o){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=o}},function(o){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=o}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Am(t),t}throw gs=n,er}}function ms(t){try{var n=t._init;return n(t._payload)}catch(s){throw s!==null&&typeof s=="object"&&typeof s.then=="function"?(gs=s,er):s}}var gs=null;function Tm(){if(gs===null)throw Error(a(459));var t=gs;return gs=null,t}function Am(t){if(t===er||t===wl)throw Error(a(483))}var tr=null,ho=0;function Cl(t){var n=ho;return ho+=1,tr===null&&(tr=[]),Em(tr,t,n)}function po(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function Dl(t,n){throw n.$$typeof===x?Error(a(525)):(t=Object.prototype.toString.call(n),Error(a(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function wm(t){function n(K,X){if(t){var te=K.deletions;te===null?(K.deletions=[X],K.flags|=16):te.push(X)}}function s(K,X){if(!t)return null;for(;X!==null;)n(K,X),X=X.sibling;return null}function o(K){for(var X=new Map;K!==null;)K.key!==null?X.set(K.key,K):X.set(K.index,K),K=K.sibling;return X}function u(K,X){return K=Yi(K,X),K.index=0,K.sibling=null,K}function d(K,X,te){return K.index=te,t?(te=K.alternate,te!==null?(te=te.index,te<X?(K.flags|=67108866,X):te):(K.flags|=67108866,X)):(K.flags|=1048576,X)}function S(K){return t&&K.alternate===null&&(K.flags|=67108866),K}function C(K,X,te,me){return X===null||X.tag!==6?(X=Bu(te,K.mode,me),X.return=K,X):(X=u(X,te),X.return=K,X)}function k(K,X,te,me){var tt=te.type;return tt===T?de(K,X,te.props.children,me,te.key):X!==null&&(X.elementType===tt||typeof tt=="object"&&tt!==null&&tt.$$typeof===j&&ms(tt)===X.type)?(X=u(X,te.props),po(X,te),X.return=K,X):(X=Ml(te.type,te.key,te.props,null,K.mode,me),po(X,te),X.return=K,X)}function ne(K,X,te,me){return X===null||X.tag!==4||X.stateNode.containerInfo!==te.containerInfo||X.stateNode.implementation!==te.implementation?(X=Iu(te,K.mode,me),X.return=K,X):(X=u(X,te.children||[]),X.return=K,X)}function de(K,X,te,me,tt){return X===null||X.tag!==7?(X=us(te,K.mode,me,tt),X.return=K,X):(X=u(X,te),X.return=K,X)}function ge(K,X,te){if(typeof X=="string"&&X!==""||typeof X=="number"||typeof X=="bigint")return X=Bu(""+X,K.mode,te),X.return=K,X;if(typeof X=="object"&&X!==null){switch(X.$$typeof){case y:return te=Ml(X.type,X.key,X.props,null,K.mode,te),po(te,X),te.return=K,te;case E:return X=Iu(X,K.mode,te),X.return=K,X;case j:return X=ms(X),ge(K,X,te)}if(ce(X)||G(X))return X=us(X,K.mode,te,null),X.return=K,X;if(typeof X.then=="function")return ge(K,Cl(X),te);if(X.$$typeof===U)return ge(K,Tl(K,X),te);Dl(K,X)}return null}function re(K,X,te,me){var tt=X!==null?X.key:null;if(typeof te=="string"&&te!==""||typeof te=="number"||typeof te=="bigint")return tt!==null?null:C(K,X,""+te,me);if(typeof te=="object"&&te!==null){switch(te.$$typeof){case y:return te.key===tt?k(K,X,te,me):null;case E:return te.key===tt?ne(K,X,te,me):null;case j:return te=ms(te),re(K,X,te,me)}if(ce(te)||G(te))return tt!==null?null:de(K,X,te,me,null);if(typeof te.then=="function")return re(K,X,Cl(te),me);if(te.$$typeof===U)return re(K,X,Tl(K,te),me);Dl(K,te)}return null}function ue(K,X,te,me,tt){if(typeof me=="string"&&me!==""||typeof me=="number"||typeof me=="bigint")return K=K.get(te)||null,C(X,K,""+me,tt);if(typeof me=="object"&&me!==null){switch(me.$$typeof){case y:return K=K.get(me.key===null?te:me.key)||null,k(X,K,me,tt);case E:return K=K.get(me.key===null?te:me.key)||null,ne(X,K,me,tt);case j:return me=ms(me),ue(K,X,te,me,tt)}if(ce(me)||G(me))return K=K.get(te)||null,de(X,K,me,tt,null);if(typeof me.then=="function")return ue(K,X,te,Cl(me),tt);if(me.$$typeof===U)return ue(K,X,te,Tl(X,me),tt);Dl(X,me)}return null}function Ge(K,X,te,me){for(var tt=null,Dt=null,We=X,ft=X=0,Mt=null;We!==null&&ft<te.length;ft++){We.index>ft?(Mt=We,We=null):Mt=We.sibling;var Nt=re(K,We,te[ft],me);if(Nt===null){We===null&&(We=Mt);break}t&&We&&Nt.alternate===null&&n(K,We),X=d(Nt,X,ft),Dt===null?tt=Nt:Dt.sibling=Nt,Dt=Nt,We=Mt}if(ft===te.length)return s(K,We),Tt&&Zi(K,ft),tt;if(We===null){for(;ft<te.length;ft++)We=ge(K,te[ft],me),We!==null&&(X=d(We,X,ft),Dt===null?tt=We:Dt.sibling=We,Dt=We);return Tt&&Zi(K,ft),tt}for(We=o(We);ft<te.length;ft++)Mt=ue(We,K,ft,te[ft],me),Mt!==null&&(t&&Mt.alternate!==null&&We.delete(Mt.key===null?ft:Mt.key),X=d(Mt,X,ft),Dt===null?tt=Mt:Dt.sibling=Mt,Dt=Mt);return t&&We.forEach(function(ka){return n(K,ka)}),Tt&&Zi(K,ft),tt}function nt(K,X,te,me){if(te==null)throw Error(a(151));for(var tt=null,Dt=null,We=X,ft=X=0,Mt=null,Nt=te.next();We!==null&&!Nt.done;ft++,Nt=te.next()){We.index>ft?(Mt=We,We=null):Mt=We.sibling;var ka=re(K,We,Nt.value,me);if(ka===null){We===null&&(We=Mt);break}t&&We&&ka.alternate===null&&n(K,We),X=d(ka,X,ft),Dt===null?tt=ka:Dt.sibling=ka,Dt=ka,We=Mt}if(Nt.done)return s(K,We),Tt&&Zi(K,ft),tt;if(We===null){for(;!Nt.done;ft++,Nt=te.next())Nt=ge(K,Nt.value,me),Nt!==null&&(X=d(Nt,X,ft),Dt===null?tt=Nt:Dt.sibling=Nt,Dt=Nt);return Tt&&Zi(K,ft),tt}for(We=o(We);!Nt.done;ft++,Nt=te.next())Nt=ue(We,K,ft,Nt.value,me),Nt!==null&&(t&&Nt.alternate!==null&&We.delete(Nt.key===null?ft:Nt.key),X=d(Nt,X,ft),Dt===null?tt=Nt:Dt.sibling=Nt,Dt=Nt);return t&&We.forEach(function(OS){return n(K,OS)}),Tt&&Zi(K,ft),tt}function kt(K,X,te,me){if(typeof te=="object"&&te!==null&&te.type===T&&te.key===null&&(te=te.props.children),typeof te=="object"&&te!==null){switch(te.$$typeof){case y:e:{for(var tt=te.key;X!==null;){if(X.key===tt){if(tt=te.type,tt===T){if(X.tag===7){s(K,X.sibling),me=u(X,te.props.children),me.return=K,K=me;break e}}else if(X.elementType===tt||typeof tt=="object"&&tt!==null&&tt.$$typeof===j&&ms(tt)===X.type){s(K,X.sibling),me=u(X,te.props),po(me,te),me.return=K,K=me;break e}s(K,X);break}else n(K,X);X=X.sibling}te.type===T?(me=us(te.props.children,K.mode,me,te.key),me.return=K,K=me):(me=Ml(te.type,te.key,te.props,null,K.mode,me),po(me,te),me.return=K,K=me)}return S(K);case E:e:{for(tt=te.key;X!==null;){if(X.key===tt)if(X.tag===4&&X.stateNode.containerInfo===te.containerInfo&&X.stateNode.implementation===te.implementation){s(K,X.sibling),me=u(X,te.children||[]),me.return=K,K=me;break e}else{s(K,X);break}else n(K,X);X=X.sibling}me=Iu(te,K.mode,me),me.return=K,K=me}return S(K);case j:return te=ms(te),kt(K,X,te,me)}if(ce(te))return Ge(K,X,te,me);if(G(te)){if(tt=G(te),typeof tt!="function")throw Error(a(150));return te=tt.call(te),nt(K,X,te,me)}if(typeof te.then=="function")return kt(K,X,Cl(te),me);if(te.$$typeof===U)return kt(K,X,Tl(K,te),me);Dl(K,te)}return typeof te=="string"&&te!==""||typeof te=="number"||typeof te=="bigint"?(te=""+te,X!==null&&X.tag===6?(s(K,X.sibling),me=u(X,te),me.return=K,K=me):(s(K,X),me=Bu(te,K.mode,me),me.return=K,K=me),S(K)):s(K,X)}return function(K,X,te,me){try{ho=0;var tt=kt(K,X,te,me);return tr=null,tt}catch(We){if(We===er||We===wl)throw We;var Dt=Kn(29,We,null,K.mode);return Dt.lanes=me,Dt.return=K,Dt}finally{}}}var _s=wm(!0),Rm=wm(!1),Aa=!1;function Ku(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Qu(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function wa(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ra(t,n,s){var o=t.updateQueue;if(o===null)return null;if(o=o.shared,(Lt&2)!==0){var u=o.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),o.pending=n,n=Sl(t),fm(t,null,s),n}return yl(t,o,n,s),Sl(t)}function mo(t,n,s){if(n=n.updateQueue,n!==null&&(n=n.shared,(s&4194048)!==0)){var o=n.lanes;o&=t.pendingLanes,s|=o,n.lanes=s,Li(t,s)}}function Ju(t,n){var s=t.updateQueue,o=t.alternate;if(o!==null&&(o=o.updateQueue,s===o)){var u=null,d=null;if(s=s.firstBaseUpdate,s!==null){do{var S={lane:s.lane,tag:s.tag,payload:s.payload,callback:null,next:null};d===null?u=d=S:d=d.next=S,s=s.next}while(s!==null);d===null?u=d=n:d=d.next=n}else u=d=n;s={baseState:o.baseState,firstBaseUpdate:u,lastBaseUpdate:d,shared:o.shared,callbacks:o.callbacks},t.updateQueue=s;return}t=s.lastBaseUpdate,t===null?s.firstBaseUpdate=n:t.next=n,s.lastBaseUpdate=n}var $u=!1;function go(){if($u){var t=$s;if(t!==null)throw t}}function _o(t,n,s,o){$u=!1;var u=t.updateQueue;Aa=!1;var d=u.firstBaseUpdate,S=u.lastBaseUpdate,C=u.shared.pending;if(C!==null){u.shared.pending=null;var k=C,ne=k.next;k.next=null,S===null?d=ne:S.next=ne,S=k;var de=t.alternate;de!==null&&(de=de.updateQueue,C=de.lastBaseUpdate,C!==S&&(C===null?de.firstBaseUpdate=ne:C.next=ne,de.lastBaseUpdate=k))}if(d!==null){var ge=u.baseState;S=0,de=ne=k=null,C=d;do{var re=C.lane&-536870913,ue=re!==C.lane;if(ue?(St&re)===re:(o&re)===re){re!==0&&re===Js&&($u=!0),de!==null&&(de=de.next={lane:0,tag:C.tag,payload:C.payload,callback:null,next:null});e:{var Ge=t,nt=C;re=n;var kt=s;switch(nt.tag){case 1:if(Ge=nt.payload,typeof Ge=="function"){ge=Ge.call(kt,ge,re);break e}ge=Ge;break e;case 3:Ge.flags=Ge.flags&-65537|128;case 0:if(Ge=nt.payload,re=typeof Ge=="function"?Ge.call(kt,ge,re):Ge,re==null)break e;ge=_({},ge,re);break e;case 2:Aa=!0}}re=C.callback,re!==null&&(t.flags|=64,ue&&(t.flags|=8192),ue=u.callbacks,ue===null?u.callbacks=[re]:ue.push(re))}else ue={lane:re,tag:C.tag,payload:C.payload,callback:C.callback,next:null},de===null?(ne=de=ue,k=ge):de=de.next=ue,S|=re;if(C=C.next,C===null){if(C=u.shared.pending,C===null)break;ue=C,C=ue.next,ue.next=null,u.lastBaseUpdate=ue,u.shared.pending=null}}while(!0);de===null&&(k=ge),u.baseState=k,u.firstBaseUpdate=ne,u.lastBaseUpdate=de,d===null&&(u.shared.lanes=0),La|=S,t.lanes=S,t.memoizedState=ge}}function Cm(t,n){if(typeof t!="function")throw Error(a(191,t));t.call(n)}function Dm(t,n){var s=t.callbacks;if(s!==null)for(t.callbacks=null,t=0;t<s.length;t++)Cm(s[t],n)}var nr=I(null),Nl=I(0);function Nm(t,n){t=ra,ye(Nl,t),ye(nr,n),ra=t|n.baseLanes}function ef(){ye(Nl,ra),ye(nr,nr.current)}function tf(){ra=Nl.current,se(nr),se(Nl)}var Qn=I(null),hi=null;function Ca(t){var n=t.alternate;ye(on,on.current&1),ye(Qn,t),hi===null&&(n===null||nr.current!==null||n.memoizedState!==null)&&(hi=t)}function nf(t){ye(on,on.current),ye(Qn,t),hi===null&&(hi=t)}function Um(t){t.tag===22?(ye(on,on.current),ye(Qn,t),hi===null&&(hi=t)):Da()}function Da(){ye(on,on.current),ye(Qn,Qn.current)}function Jn(t){se(Qn),hi===t&&(hi=null),se(on)}var on=I(0);function Ul(t){for(var n=t;n!==null;){if(n.tag===13){var s=n.memoizedState;if(s!==null&&(s=s.dehydrated,s===null||ch(s)||uh(s)))return n}else if(n.tag===19&&(n.memoizedProps.revealOrder==="forwards"||n.memoizedProps.revealOrder==="backwards"||n.memoizedProps.revealOrder==="unstable_legacy-backwards"||n.memoizedProps.revealOrder==="together")){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Ji=0,ut=null,Vt=null,fn=null,Ll=!1,ir=!1,vs=!1,Ol=0,vo=0,ar=null,Ey=0;function an(){throw Error(a(321))}function af(t,n){if(n===null)return!1;for(var s=0;s<n.length&&s<t.length;s++)if(!Zn(t[s],n[s]))return!1;return!0}function sf(t,n,s,o,u,d){return Ji=d,ut=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,z.H=t===null||t.memoizedState===null?m0:yf,vs=!1,d=s(o,u),vs=!1,ir&&(d=Om(n,s,o,u)),Lm(t),d}function Lm(t){z.H=So;var n=Vt!==null&&Vt.next!==null;if(Ji=0,fn=Vt=ut=null,Ll=!1,vo=0,ar=null,n)throw Error(a(300));t===null||hn||(t=t.dependencies,t!==null&&El(t)&&(hn=!0))}function Om(t,n,s,o){ut=t;var u=0;do{if(ir&&(ar=null),vo=0,ir=!1,25<=u)throw Error(a(301));if(u+=1,fn=Vt=null,t.updateQueue!=null){var d=t.updateQueue;d.lastEffect=null,d.events=null,d.stores=null,d.memoCache!=null&&(d.memoCache.index=0)}z.H=g0,d=n(s,o)}while(ir);return d}function Ty(){var t=z.H,n=t.useState()[0];return n=typeof n.then=="function"?xo(n):n,t=t.useState()[0],(Vt!==null?Vt.memoizedState:null)!==t&&(ut.flags|=1024),n}function rf(){var t=Ol!==0;return Ol=0,t}function of(t,n,s){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~s}function lf(t){if(Ll){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}Ll=!1}Ji=0,fn=Vt=ut=null,ir=!1,vo=Ol=0,ar=null}function Bn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return fn===null?ut.memoizedState=fn=t:fn=fn.next=t,fn}function ln(){if(Vt===null){var t=ut.alternate;t=t!==null?t.memoizedState:null}else t=Vt.next;var n=fn===null?ut.memoizedState:fn.next;if(n!==null)fn=n,Vt=t;else{if(t===null)throw ut.alternate===null?Error(a(467)):Error(a(310));Vt=t,t={memoizedState:Vt.memoizedState,baseState:Vt.baseState,baseQueue:Vt.baseQueue,queue:Vt.queue,next:null},fn===null?ut.memoizedState=fn=t:fn=fn.next=t}return fn}function Pl(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function xo(t){var n=vo;return vo+=1,ar===null&&(ar=[]),t=Em(ar,t,n),n=ut,(fn===null?n.memoizedState:fn.next)===null&&(n=n.alternate,z.H=n===null||n.memoizedState===null?m0:yf),t}function zl(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return xo(t);if(t.$$typeof===U)return wn(t)}throw Error(a(438,String(t)))}function cf(t){var n=null,s=ut.updateQueue;if(s!==null&&(n=s.memoCache),n==null){var o=ut.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(n={data:o.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),s===null&&(s=Pl(),ut.updateQueue=s),s.memoCache=n,s=n.data[n.index],s===void 0)for(s=n.data[n.index]=Array(t),o=0;o<t;o++)s[o]=A;return n.index++,s}function $i(t,n){return typeof n=="function"?n(t):n}function Bl(t){var n=ln();return uf(n,Vt,t)}function uf(t,n,s){var o=t.queue;if(o===null)throw Error(a(311));o.lastRenderedReducer=s;var u=t.baseQueue,d=o.pending;if(d!==null){if(u!==null){var S=u.next;u.next=d.next,d.next=S}n.baseQueue=u=d,o.pending=null}if(d=t.baseState,u===null)t.memoizedState=d;else{n=u.next;var C=S=null,k=null,ne=n,de=!1;do{var ge=ne.lane&-536870913;if(ge!==ne.lane?(St&ge)===ge:(Ji&ge)===ge){var re=ne.revertLane;if(re===0)k!==null&&(k=k.next={lane:0,revertLane:0,gesture:null,action:ne.action,hasEagerState:ne.hasEagerState,eagerState:ne.eagerState,next:null}),ge===Js&&(de=!0);else if((Ji&re)===re){ne=ne.next,re===Js&&(de=!0);continue}else ge={lane:0,revertLane:ne.revertLane,gesture:null,action:ne.action,hasEagerState:ne.hasEagerState,eagerState:ne.eagerState,next:null},k===null?(C=k=ge,S=d):k=k.next=ge,ut.lanes|=re,La|=re;ge=ne.action,vs&&s(d,ge),d=ne.hasEagerState?ne.eagerState:s(d,ge)}else re={lane:ge,revertLane:ne.revertLane,gesture:ne.gesture,action:ne.action,hasEagerState:ne.hasEagerState,eagerState:ne.eagerState,next:null},k===null?(C=k=re,S=d):k=k.next=re,ut.lanes|=ge,La|=ge;ne=ne.next}while(ne!==null&&ne!==n);if(k===null?S=d:k.next=C,!Zn(d,t.memoizedState)&&(hn=!0,de&&(s=$s,s!==null)))throw s;t.memoizedState=d,t.baseState=S,t.baseQueue=k,o.lastRenderedState=d}return u===null&&(o.lanes=0),[t.memoizedState,o.dispatch]}function ff(t){var n=ln(),s=n.queue;if(s===null)throw Error(a(311));s.lastRenderedReducer=t;var o=s.dispatch,u=s.pending,d=n.memoizedState;if(u!==null){s.pending=null;var S=u=u.next;do d=t(d,S.action),S=S.next;while(S!==u);Zn(d,n.memoizedState)||(hn=!0),n.memoizedState=d,n.baseQueue===null&&(n.baseState=d),s.lastRenderedState=d}return[d,o]}function Pm(t,n,s){var o=ut,u=ln(),d=Tt;if(d){if(s===void 0)throw Error(a(407));s=s()}else s=n();var S=!Zn((Vt||u).memoizedState,s);if(S&&(u.memoizedState=s,hn=!0),u=u.queue,pf(Im.bind(null,o,u,t),[t]),u.getSnapshot!==n||S||fn!==null&&fn.memoizedState.tag&1){if(o.flags|=2048,sr(9,{destroy:void 0},Bm.bind(null,o,u,s,n),null),qt===null)throw Error(a(349));d||(Ji&127)!==0||zm(o,n,s)}return s}function zm(t,n,s){t.flags|=16384,t={getSnapshot:n,value:s},n=ut.updateQueue,n===null?(n=Pl(),ut.updateQueue=n,n.stores=[t]):(s=n.stores,s===null?n.stores=[t]:s.push(t))}function Bm(t,n,s,o){n.value=s,n.getSnapshot=o,Fm(n)&&Hm(t)}function Im(t,n,s){return s(function(){Fm(n)&&Hm(t)})}function Fm(t){var n=t.getSnapshot;t=t.value;try{var s=n();return!Zn(t,s)}catch{return!0}}function Hm(t){var n=cs(t,2);n!==null&&Wn(n,t,2)}function hf(t){var n=Bn();if(typeof t=="function"){var s=t;if(t=s(),vs){Ke(!0);try{s()}finally{Ke(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:$i,lastRenderedState:t},n}function Vm(t,n,s,o){return t.baseState=s,uf(t,Vt,typeof o=="function"?o:$i)}function Ay(t,n,s,o,u){if(Hl(t))throw Error(a(485));if(t=n.action,t!==null){var d={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(S){d.listeners.push(S)}};z.T!==null?s(!0):d.isTransition=!1,o(d),s=n.pending,s===null?(d.next=n.pending=d,Gm(n,d)):(d.next=s.next,n.pending=s.next=d)}}function Gm(t,n){var s=n.action,o=n.payload,u=t.state;if(n.isTransition){var d=z.T,S={};z.T=S;try{var C=s(u,o),k=z.S;k!==null&&k(S,C),km(t,n,C)}catch(ne){df(t,n,ne)}finally{d!==null&&S.types!==null&&(d.types=S.types),z.T=d}}else try{d=s(u,o),km(t,n,d)}catch(ne){df(t,n,ne)}}function km(t,n,s){s!==null&&typeof s=="object"&&typeof s.then=="function"?s.then(function(o){jm(t,n,o)},function(o){return df(t,n,o)}):jm(t,n,s)}function jm(t,n,s){n.status="fulfilled",n.value=s,Xm(n),t.state=s,n=t.pending,n!==null&&(s=n.next,s===n?t.pending=null:(s=s.next,n.next=s,Gm(t,s)))}function df(t,n,s){var o=t.pending;if(t.pending=null,o!==null){o=o.next;do n.status="rejected",n.reason=s,Xm(n),n=n.next;while(n!==o)}t.action=null}function Xm(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function Wm(t,n){return n}function qm(t,n){if(Tt){var s=qt.formState;if(s!==null){e:{var o=ut;if(Tt){if(Kt){t:{for(var u=Kt,d=fi;u.nodeType!==8;){if(!d){u=null;break t}if(u=di(u.nextSibling),u===null){u=null;break t}}d=u.data,u=d==="F!"||d==="F"?u:null}if(u){Kt=di(u.nextSibling),o=u.data==="F!";break e}}Ea(o)}o=!1}o&&(n=s[0])}}return s=Bn(),s.memoizedState=s.baseState=n,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Wm,lastRenderedState:n},s.queue=o,s=h0.bind(null,ut,o),o.dispatch=s,o=hf(!1),d=xf.bind(null,ut,!1,o.queue),o=Bn(),u={state:n,dispatch:null,action:t,pending:null},o.queue=u,s=Ay.bind(null,ut,u,d,s),u.dispatch=s,o.memoizedState=t,[n,s,!1]}function Ym(t){var n=ln();return Zm(n,Vt,t)}function Zm(t,n,s){if(n=uf(t,n,Wm)[0],t=Bl($i)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var o=xo(n)}catch(S){throw S===er?wl:S}else o=n;n=ln();var u=n.queue,d=u.dispatch;return s!==n.memoizedState&&(ut.flags|=2048,sr(9,{destroy:void 0},wy.bind(null,u,s),null)),[o,d,t]}function wy(t,n){t.action=n}function Km(t){var n=ln(),s=Vt;if(s!==null)return Zm(n,s,t);ln(),n=n.memoizedState,s=ln();var o=s.queue.dispatch;return s.memoizedState=t,[n,o,!1]}function sr(t,n,s,o){return t={tag:t,create:s,deps:o,inst:n,next:null},n=ut.updateQueue,n===null&&(n=Pl(),ut.updateQueue=n),s=n.lastEffect,s===null?n.lastEffect=t.next=t:(o=s.next,s.next=t,t.next=o,n.lastEffect=t),t}function Qm(){return ln().memoizedState}function Il(t,n,s,o){var u=Bn();ut.flags|=t,u.memoizedState=sr(1|n,{destroy:void 0},s,o===void 0?null:o)}function Fl(t,n,s,o){var u=ln();o=o===void 0?null:o;var d=u.memoizedState.inst;Vt!==null&&o!==null&&af(o,Vt.memoizedState.deps)?u.memoizedState=sr(n,d,s,o):(ut.flags|=t,u.memoizedState=sr(1|n,d,s,o))}function Jm(t,n){Il(8390656,8,t,n)}function pf(t,n){Fl(2048,8,t,n)}function Ry(t){ut.flags|=4;var n=ut.updateQueue;if(n===null)n=Pl(),ut.updateQueue=n,n.events=[t];else{var s=n.events;s===null?n.events=[t]:s.push(t)}}function $m(t){var n=ln().memoizedState;return Ry({ref:n,nextImpl:t}),function(){if((Lt&2)!==0)throw Error(a(440));return n.impl.apply(void 0,arguments)}}function e0(t,n){return Fl(4,2,t,n)}function t0(t,n){return Fl(4,4,t,n)}function n0(t,n){if(typeof n=="function"){t=t();var s=n(t);return function(){typeof s=="function"?s():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function i0(t,n,s){s=s!=null?s.concat([t]):null,Fl(4,4,n0.bind(null,n,t),s)}function mf(){}function a0(t,n){var s=ln();n=n===void 0?null:n;var o=s.memoizedState;return n!==null&&af(n,o[1])?o[0]:(s.memoizedState=[t,n],t)}function s0(t,n){var s=ln();n=n===void 0?null:n;var o=s.memoizedState;if(n!==null&&af(n,o[1]))return o[0];if(o=t(),vs){Ke(!0);try{t()}finally{Ke(!1)}}return s.memoizedState=[o,n],o}function gf(t,n,s){return s===void 0||(Ji&1073741824)!==0&&(St&261930)===0?t.memoizedState=n:(t.memoizedState=s,t=rg(),ut.lanes|=t,La|=t,s)}function r0(t,n,s,o){return Zn(s,n)?s:nr.current!==null?(t=gf(t,s,o),Zn(t,n)||(hn=!0),t):(Ji&42)===0||(Ji&1073741824)!==0&&(St&261930)===0?(hn=!0,t.memoizedState=s):(t=rg(),ut.lanes|=t,La|=t,n)}function o0(t,n,s,o,u){var d=$.p;$.p=d!==0&&8>d?d:8;var S=z.T,C={};z.T=C,xf(t,!1,n,s);try{var k=u(),ne=z.S;if(ne!==null&&ne(C,k),k!==null&&typeof k=="object"&&typeof k.then=="function"){var de=by(k,o);yo(t,n,de,ti(t))}else yo(t,n,o,ti(t))}catch(ge){yo(t,n,{then:function(){},status:"rejected",reason:ge},ti())}finally{$.p=d,S!==null&&C.types!==null&&(S.types=C.types),z.T=S}}function Cy(){}function _f(t,n,s,o){if(t.tag!==5)throw Error(a(476));var u=l0(t).queue;o0(t,u,n,Y,s===null?Cy:function(){return c0(t),s(o)})}function l0(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:Y,baseState:Y,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:$i,lastRenderedState:Y},next:null};var s={};return n.next={memoizedState:s,baseState:s,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:$i,lastRenderedState:s},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function c0(t){var n=l0(t);n.next===null&&(n=t.alternate.memoizedState),yo(t,n.next.queue,{},ti())}function vf(){return wn(Bo)}function u0(){return ln().memoizedState}function f0(){return ln().memoizedState}function Dy(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var s=ti();t=wa(s);var o=Ra(n,t,s);o!==null&&(Wn(o,n,s),mo(o,n,s)),n={cache:Wu()},t.payload=n;return}n=n.return}}function Ny(t,n,s){var o=ti();s={lane:o,revertLane:0,gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},Hl(t)?d0(n,s):(s=Pu(t,n,s,o),s!==null&&(Wn(s,t,o),p0(s,n,o)))}function h0(t,n,s){var o=ti();yo(t,n,s,o)}function yo(t,n,s,o){var u={lane:o,revertLane:0,gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null};if(Hl(t))d0(n,u);else{var d=t.alternate;if(t.lanes===0&&(d===null||d.lanes===0)&&(d=n.lastRenderedReducer,d!==null))try{var S=n.lastRenderedState,C=d(S,s);if(u.hasEagerState=!0,u.eagerState=C,Zn(C,S))return yl(t,n,u,0),qt===null&&xl(),!1}catch{}finally{}if(s=Pu(t,n,u,o),s!==null)return Wn(s,t,o),p0(s,n,o),!0}return!1}function xf(t,n,s,o){if(o={lane:2,revertLane:Qf(),gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},Hl(t)){if(n)throw Error(a(479))}else n=Pu(t,s,o,2),n!==null&&Wn(n,t,2)}function Hl(t){var n=t.alternate;return t===ut||n!==null&&n===ut}function d0(t,n){ir=Ll=!0;var s=t.pending;s===null?n.next=n:(n.next=s.next,s.next=n),t.pending=n}function p0(t,n,s){if((s&4194048)!==0){var o=n.lanes;o&=t.pendingLanes,s|=o,n.lanes=s,Li(t,s)}}var So={readContext:wn,use:zl,useCallback:an,useContext:an,useEffect:an,useImperativeHandle:an,useLayoutEffect:an,useInsertionEffect:an,useMemo:an,useReducer:an,useRef:an,useState:an,useDebugValue:an,useDeferredValue:an,useTransition:an,useSyncExternalStore:an,useId:an,useHostTransitionStatus:an,useFormState:an,useActionState:an,useOptimistic:an,useMemoCache:an,useCacheRefresh:an};So.useEffectEvent=an;var m0={readContext:wn,use:zl,useCallback:function(t,n){return Bn().memoizedState=[t,n===void 0?null:n],t},useContext:wn,useEffect:Jm,useImperativeHandle:function(t,n,s){s=s!=null?s.concat([t]):null,Il(4194308,4,n0.bind(null,n,t),s)},useLayoutEffect:function(t,n){return Il(4194308,4,t,n)},useInsertionEffect:function(t,n){Il(4,2,t,n)},useMemo:function(t,n){var s=Bn();n=n===void 0?null:n;var o=t();if(vs){Ke(!0);try{t()}finally{Ke(!1)}}return s.memoizedState=[o,n],o},useReducer:function(t,n,s){var o=Bn();if(s!==void 0){var u=s(n);if(vs){Ke(!0);try{s(n)}finally{Ke(!1)}}}else u=n;return o.memoizedState=o.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},o.queue=t,t=t.dispatch=Ny.bind(null,ut,t),[o.memoizedState,t]},useRef:function(t){var n=Bn();return t={current:t},n.memoizedState=t},useState:function(t){t=hf(t);var n=t.queue,s=h0.bind(null,ut,n);return n.dispatch=s,[t.memoizedState,s]},useDebugValue:mf,useDeferredValue:function(t,n){var s=Bn();return gf(s,t,n)},useTransition:function(){var t=hf(!1);return t=o0.bind(null,ut,t.queue,!0,!1),Bn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,s){var o=ut,u=Bn();if(Tt){if(s===void 0)throw Error(a(407));s=s()}else{if(s=n(),qt===null)throw Error(a(349));(St&127)!==0||zm(o,n,s)}u.memoizedState=s;var d={value:s,getSnapshot:n};return u.queue=d,Jm(Im.bind(null,o,d,t),[t]),o.flags|=2048,sr(9,{destroy:void 0},Bm.bind(null,o,d,s,n),null),s},useId:function(){var t=Bn(),n=qt.identifierPrefix;if(Tt){var s=zi,o=Pi;s=(o&~(1<<32-ze(o)-1)).toString(32)+s,n="_"+n+"R_"+s,s=Ol++,0<s&&(n+="H"+s.toString(32)),n+="_"}else s=Ey++,n="_"+n+"r_"+s.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:vf,useFormState:qm,useActionState:qm,useOptimistic:function(t){var n=Bn();n.memoizedState=n.baseState=t;var s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=s,n=xf.bind(null,ut,!0,s),s.dispatch=n,[t,n]},useMemoCache:cf,useCacheRefresh:function(){return Bn().memoizedState=Dy.bind(null,ut)},useEffectEvent:function(t){var n=Bn(),s={impl:t};return n.memoizedState=s,function(){if((Lt&2)!==0)throw Error(a(440));return s.impl.apply(void 0,arguments)}}},yf={readContext:wn,use:zl,useCallback:a0,useContext:wn,useEffect:pf,useImperativeHandle:i0,useInsertionEffect:e0,useLayoutEffect:t0,useMemo:s0,useReducer:Bl,useRef:Qm,useState:function(){return Bl($i)},useDebugValue:mf,useDeferredValue:function(t,n){var s=ln();return r0(s,Vt.memoizedState,t,n)},useTransition:function(){var t=Bl($i)[0],n=ln().memoizedState;return[typeof t=="boolean"?t:xo(t),n]},useSyncExternalStore:Pm,useId:u0,useHostTransitionStatus:vf,useFormState:Ym,useActionState:Ym,useOptimistic:function(t,n){var s=ln();return Vm(s,Vt,t,n)},useMemoCache:cf,useCacheRefresh:f0};yf.useEffectEvent=$m;var g0={readContext:wn,use:zl,useCallback:a0,useContext:wn,useEffect:pf,useImperativeHandle:i0,useInsertionEffect:e0,useLayoutEffect:t0,useMemo:s0,useReducer:ff,useRef:Qm,useState:function(){return ff($i)},useDebugValue:mf,useDeferredValue:function(t,n){var s=ln();return Vt===null?gf(s,t,n):r0(s,Vt.memoizedState,t,n)},useTransition:function(){var t=ff($i)[0],n=ln().memoizedState;return[typeof t=="boolean"?t:xo(t),n]},useSyncExternalStore:Pm,useId:u0,useHostTransitionStatus:vf,useFormState:Km,useActionState:Km,useOptimistic:function(t,n){var s=ln();return Vt!==null?Vm(s,Vt,t,n):(s.baseState=t,[t,s.queue.dispatch])},useMemoCache:cf,useCacheRefresh:f0};g0.useEffectEvent=$m;function Sf(t,n,s,o){n=t.memoizedState,s=s(o,n),s=s==null?n:_({},n,s),t.memoizedState=s,t.lanes===0&&(t.updateQueue.baseState=s)}var Mf={enqueueSetState:function(t,n,s){t=t._reactInternals;var o=ti(),u=wa(o);u.payload=n,s!=null&&(u.callback=s),n=Ra(t,u,o),n!==null&&(Wn(n,t,o),mo(n,t,o))},enqueueReplaceState:function(t,n,s){t=t._reactInternals;var o=ti(),u=wa(o);u.tag=1,u.payload=n,s!=null&&(u.callback=s),n=Ra(t,u,o),n!==null&&(Wn(n,t,o),mo(n,t,o))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var s=ti(),o=wa(s);o.tag=2,n!=null&&(o.callback=n),n=Ra(t,o,s),n!==null&&(Wn(n,t,s),mo(n,t,s))}};function _0(t,n,s,o,u,d,S){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(o,d,S):n.prototype&&n.prototype.isPureReactComponent?!ro(s,o)||!ro(u,d):!0}function v0(t,n,s,o){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(s,o),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(s,o),n.state!==t&&Mf.enqueueReplaceState(n,n.state,null)}function xs(t,n){var s=n;if("ref"in n){s={};for(var o in n)o!=="ref"&&(s[o]=n[o])}if(t=t.defaultProps){s===n&&(s=_({},s));for(var u in t)s[u]===void 0&&(s[u]=t[u])}return s}function x0(t){vl(t)}function y0(t){console.error(t)}function S0(t){vl(t)}function Vl(t,n){try{var s=t.onUncaughtError;s(n.value,{componentStack:n.stack})}catch(o){setTimeout(function(){throw o})}}function M0(t,n,s){try{var o=t.onCaughtError;o(s.value,{componentStack:s.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function bf(t,n,s){return s=wa(s),s.tag=3,s.payload={element:null},s.callback=function(){Vl(t,n)},s}function b0(t){return t=wa(t),t.tag=3,t}function E0(t,n,s,o){var u=s.type.getDerivedStateFromError;if(typeof u=="function"){var d=o.value;t.payload=function(){return u(d)},t.callback=function(){M0(n,s,o)}}var S=s.stateNode;S!==null&&typeof S.componentDidCatch=="function"&&(t.callback=function(){M0(n,s,o),typeof u!="function"&&(Oa===null?Oa=new Set([this]):Oa.add(this));var C=o.stack;this.componentDidCatch(o.value,{componentStack:C!==null?C:""})})}function Uy(t,n,s,o,u){if(s.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(n=s.alternate,n!==null&&Qs(n,s,u,!0),s=Qn.current,s!==null){switch(s.tag){case 31:case 13:return hi===null?$l():s.alternate===null&&sn===0&&(sn=3),s.flags&=-257,s.flags|=65536,s.lanes=u,o===Rl?s.flags|=16384:(n=s.updateQueue,n===null?s.updateQueue=new Set([o]):n.add(o),Yf(t,o,u)),!1;case 22:return s.flags|=65536,o===Rl?s.flags|=16384:(n=s.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([o])},s.updateQueue=n):(s=n.retryQueue,s===null?n.retryQueue=new Set([o]):s.add(o)),Yf(t,o,u)),!1}throw Error(a(435,s.tag))}return Yf(t,o,u),$l(),!1}if(Tt)return n=Qn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,o!==Vu&&(t=Error(a(422),{cause:o}),co(li(t,s)))):(o!==Vu&&(n=Error(a(423),{cause:o}),co(li(n,s))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,o=li(o,s),u=bf(t.stateNode,o,u),Ju(t,u),sn!==4&&(sn=2)),!1;var d=Error(a(520),{cause:o});if(d=li(d,s),Co===null?Co=[d]:Co.push(d),sn!==4&&(sn=2),n===null)return!0;o=li(o,s),s=n;do{switch(s.tag){case 3:return s.flags|=65536,t=u&-u,s.lanes|=t,t=bf(s.stateNode,o,t),Ju(s,t),!1;case 1:if(n=s.type,d=s.stateNode,(s.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||d!==null&&typeof d.componentDidCatch=="function"&&(Oa===null||!Oa.has(d))))return s.flags|=65536,u&=-u,s.lanes|=u,u=b0(u),E0(u,t,s,o),Ju(s,u),!1}s=s.return}while(s!==null);return!1}var Ef=Error(a(461)),hn=!1;function Rn(t,n,s,o){n.child=t===null?Rm(n,null,s,o):_s(n,t.child,s,o)}function T0(t,n,s,o,u){s=s.render;var d=n.ref;if("ref"in o){var S={};for(var C in o)C!=="ref"&&(S[C]=o[C])}else S=o;return ds(n),o=sf(t,n,s,S,d,u),C=rf(),t!==null&&!hn?(of(t,n,u),ea(t,n,u)):(Tt&&C&&Fu(n),n.flags|=1,Rn(t,n,o,u),n.child)}function A0(t,n,s,o,u){if(t===null){var d=s.type;return typeof d=="function"&&!zu(d)&&d.defaultProps===void 0&&s.compare===null?(n.tag=15,n.type=d,w0(t,n,d,o,u)):(t=Ml(s.type,null,o,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(d=t.child,!Uf(t,u)){var S=d.memoizedProps;if(s=s.compare,s=s!==null?s:ro,s(S,o)&&t.ref===n.ref)return ea(t,n,u)}return n.flags|=1,t=Yi(d,o),t.ref=n.ref,t.return=n,n.child=t}function w0(t,n,s,o,u){if(t!==null){var d=t.memoizedProps;if(ro(d,o)&&t.ref===n.ref)if(hn=!1,n.pendingProps=o=d,Uf(t,u))(t.flags&131072)!==0&&(hn=!0);else return n.lanes=t.lanes,ea(t,n,u)}return Tf(t,n,s,o,u)}function R0(t,n,s,o){var u=o.children,d=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),o.mode==="hidden"){if((n.flags&128)!==0){if(d=d!==null?d.baseLanes|s:s,t!==null){for(o=n.child=t.child,u=0;o!==null;)u=u|o.lanes|o.childLanes,o=o.sibling;o=u&~d}else o=0,n.child=null;return C0(t,n,d,s,o)}if((s&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&Al(n,d!==null?d.cachePool:null),d!==null?Nm(n,d):ef(),Um(n);else return o=n.lanes=536870912,C0(t,n,d!==null?d.baseLanes|s:s,s,o)}else d!==null?(Al(n,d.cachePool),Nm(n,d),Da(),n.memoizedState=null):(t!==null&&Al(n,null),ef(),Da());return Rn(t,n,u,s),n.child}function Mo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function C0(t,n,s,o,u){var d=Yu();return d=d===null?null:{parent:un._currentValue,pool:d},n.memoizedState={baseLanes:s,cachePool:d},t!==null&&Al(n,null),ef(),Um(n),t!==null&&Qs(t,n,o,!0),n.childLanes=u,null}function Gl(t,n){return n=jl({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function D0(t,n,s){return _s(n,t.child,null,s),t=Gl(n,n.pendingProps),t.flags|=2,Jn(n),n.memoizedState=null,t}function Ly(t,n,s){var o=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(Tt){if(o.mode==="hidden")return t=Gl(n,o),n.lanes=536870912,Mo(null,t);if(nf(n),(t=Kt)?(t=Gg(t,fi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ma!==null?{id:Pi,overflow:zi}:null,retryLane:536870912,hydrationErrors:null},s=dm(t),s.return=n,n.child=s,An=n,Kt=null)):t=null,t===null)throw Ea(n);return n.lanes=536870912,null}return Gl(n,o)}var d=t.memoizedState;if(d!==null){var S=d.dehydrated;if(nf(n),u)if(n.flags&256)n.flags&=-257,n=D0(t,n,s);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(a(558));else if(hn||Qs(t,n,s,!1),u=(s&t.childLanes)!==0,hn||u){if(o=qt,o!==null&&(S=zs(o,s),S!==0&&S!==d.retryLane))throw d.retryLane=S,cs(t,S),Wn(o,t,S),Ef;$l(),n=D0(t,n,s)}else t=d.treeContext,Kt=di(S.nextSibling),An=n,Tt=!0,ba=null,fi=!1,t!==null&&gm(n,t),n=Gl(n,o),n.flags|=4096;return n}return t=Yi(t.child,{mode:o.mode,children:o.children}),t.ref=n.ref,n.child=t,t.return=n,t}function kl(t,n){var s=n.ref;if(s===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof s!="function"&&typeof s!="object")throw Error(a(284));(t===null||t.ref!==s)&&(n.flags|=4194816)}}function Tf(t,n,s,o,u){return ds(n),s=sf(t,n,s,o,void 0,u),o=rf(),t!==null&&!hn?(of(t,n,u),ea(t,n,u)):(Tt&&o&&Fu(n),n.flags|=1,Rn(t,n,s,u),n.child)}function N0(t,n,s,o,u,d){return ds(n),n.updateQueue=null,s=Om(n,o,s,u),Lm(t),o=rf(),t!==null&&!hn?(of(t,n,d),ea(t,n,d)):(Tt&&o&&Fu(n),n.flags|=1,Rn(t,n,s,d),n.child)}function U0(t,n,s,o,u){if(ds(n),n.stateNode===null){var d=qs,S=s.contextType;typeof S=="object"&&S!==null&&(d=wn(S)),d=new s(o,d),n.memoizedState=d.state!==null&&d.state!==void 0?d.state:null,d.updater=Mf,n.stateNode=d,d._reactInternals=n,d=n.stateNode,d.props=o,d.state=n.memoizedState,d.refs={},Ku(n),S=s.contextType,d.context=typeof S=="object"&&S!==null?wn(S):qs,d.state=n.memoizedState,S=s.getDerivedStateFromProps,typeof S=="function"&&(Sf(n,s,S,o),d.state=n.memoizedState),typeof s.getDerivedStateFromProps=="function"||typeof d.getSnapshotBeforeUpdate=="function"||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(S=d.state,typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount(),S!==d.state&&Mf.enqueueReplaceState(d,d.state,null),_o(n,o,d,u),go(),d.state=n.memoizedState),typeof d.componentDidMount=="function"&&(n.flags|=4194308),o=!0}else if(t===null){d=n.stateNode;var C=n.memoizedProps,k=xs(s,C);d.props=k;var ne=d.context,de=s.contextType;S=qs,typeof de=="object"&&de!==null&&(S=wn(de));var ge=s.getDerivedStateFromProps;de=typeof ge=="function"||typeof d.getSnapshotBeforeUpdate=="function",C=n.pendingProps!==C,de||typeof d.UNSAFE_componentWillReceiveProps!="function"&&typeof d.componentWillReceiveProps!="function"||(C||ne!==S)&&v0(n,d,o,S),Aa=!1;var re=n.memoizedState;d.state=re,_o(n,o,d,u),go(),ne=n.memoizedState,C||re!==ne||Aa?(typeof ge=="function"&&(Sf(n,s,ge,o),ne=n.memoizedState),(k=Aa||_0(n,s,k,o,re,ne,S))?(de||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount()),typeof d.componentDidMount=="function"&&(n.flags|=4194308)):(typeof d.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=o,n.memoizedState=ne),d.props=o,d.state=ne,d.context=S,o=k):(typeof d.componentDidMount=="function"&&(n.flags|=4194308),o=!1)}else{d=n.stateNode,Qu(t,n),S=n.memoizedProps,de=xs(s,S),d.props=de,ge=n.pendingProps,re=d.context,ne=s.contextType,k=qs,typeof ne=="object"&&ne!==null&&(k=wn(ne)),C=s.getDerivedStateFromProps,(ne=typeof C=="function"||typeof d.getSnapshotBeforeUpdate=="function")||typeof d.UNSAFE_componentWillReceiveProps!="function"&&typeof d.componentWillReceiveProps!="function"||(S!==ge||re!==k)&&v0(n,d,o,k),Aa=!1,re=n.memoizedState,d.state=re,_o(n,o,d,u),go();var ue=n.memoizedState;S!==ge||re!==ue||Aa||t!==null&&t.dependencies!==null&&El(t.dependencies)?(typeof C=="function"&&(Sf(n,s,C,o),ue=n.memoizedState),(de=Aa||_0(n,s,de,o,re,ue,k)||t!==null&&t.dependencies!==null&&El(t.dependencies))?(ne||typeof d.UNSAFE_componentWillUpdate!="function"&&typeof d.componentWillUpdate!="function"||(typeof d.componentWillUpdate=="function"&&d.componentWillUpdate(o,ue,k),typeof d.UNSAFE_componentWillUpdate=="function"&&d.UNSAFE_componentWillUpdate(o,ue,k)),typeof d.componentDidUpdate=="function"&&(n.flags|=4),typeof d.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof d.componentDidUpdate!="function"||S===t.memoizedProps&&re===t.memoizedState||(n.flags|=4),typeof d.getSnapshotBeforeUpdate!="function"||S===t.memoizedProps&&re===t.memoizedState||(n.flags|=1024),n.memoizedProps=o,n.memoizedState=ue),d.props=o,d.state=ue,d.context=k,o=de):(typeof d.componentDidUpdate!="function"||S===t.memoizedProps&&re===t.memoizedState||(n.flags|=4),typeof d.getSnapshotBeforeUpdate!="function"||S===t.memoizedProps&&re===t.memoizedState||(n.flags|=1024),o=!1)}return d=o,kl(t,n),o=(n.flags&128)!==0,d||o?(d=n.stateNode,s=o&&typeof s.getDerivedStateFromError!="function"?null:d.render(),n.flags|=1,t!==null&&o?(n.child=_s(n,t.child,null,u),n.child=_s(n,null,s,u)):Rn(t,n,s,u),n.memoizedState=d.state,t=n.child):t=ea(t,n,u),t}function L0(t,n,s,o){return fs(),n.flags|=256,Rn(t,n,s,o),n.child}var Af={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function wf(t){return{baseLanes:t,cachePool:Mm()}}function Rf(t,n,s){return t=t!==null?t.childLanes&~s:0,n&&(t|=ei),t}function O0(t,n,s){var o=n.pendingProps,u=!1,d=(n.flags&128)!==0,S;if((S=d)||(S=t!==null&&t.memoizedState===null?!1:(on.current&2)!==0),S&&(u=!0,n.flags&=-129),S=(n.flags&32)!==0,n.flags&=-33,t===null){if(Tt){if(u?Ca(n):Da(),(t=Kt)?(t=Gg(t,fi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ma!==null?{id:Pi,overflow:zi}:null,retryLane:536870912,hydrationErrors:null},s=dm(t),s.return=n,n.child=s,An=n,Kt=null)):t=null,t===null)throw Ea(n);return uh(t)?n.lanes=32:n.lanes=536870912,null}var C=o.children;return o=o.fallback,u?(Da(),u=n.mode,C=jl({mode:"hidden",children:C},u),o=us(o,u,s,null),C.return=n,o.return=n,C.sibling=o,n.child=C,o=n.child,o.memoizedState=wf(s),o.childLanes=Rf(t,S,s),n.memoizedState=Af,Mo(null,o)):(Ca(n),Cf(n,C))}var k=t.memoizedState;if(k!==null&&(C=k.dehydrated,C!==null)){if(d)n.flags&256?(Ca(n),n.flags&=-257,n=Df(t,n,s)):n.memoizedState!==null?(Da(),n.child=t.child,n.flags|=128,n=null):(Da(),C=o.fallback,u=n.mode,o=jl({mode:"visible",children:o.children},u),C=us(C,u,s,null),C.flags|=2,o.return=n,C.return=n,o.sibling=C,n.child=o,_s(n,t.child,null,s),o=n.child,o.memoizedState=wf(s),o.childLanes=Rf(t,S,s),n.memoizedState=Af,n=Mo(null,o));else if(Ca(n),uh(C)){if(S=C.nextSibling&&C.nextSibling.dataset,S)var ne=S.dgst;S=ne,o=Error(a(419)),o.stack="",o.digest=S,co({value:o,source:null,stack:null}),n=Df(t,n,s)}else if(hn||Qs(t,n,s,!1),S=(s&t.childLanes)!==0,hn||S){if(S=qt,S!==null&&(o=zs(S,s),o!==0&&o!==k.retryLane))throw k.retryLane=o,cs(t,o),Wn(S,t,o),Ef;ch(C)||$l(),n=Df(t,n,s)}else ch(C)?(n.flags|=192,n.child=t.child,n=null):(t=k.treeContext,Kt=di(C.nextSibling),An=n,Tt=!0,ba=null,fi=!1,t!==null&&gm(n,t),n=Cf(n,o.children),n.flags|=4096);return n}return u?(Da(),C=o.fallback,u=n.mode,k=t.child,ne=k.sibling,o=Yi(k,{mode:"hidden",children:o.children}),o.subtreeFlags=k.subtreeFlags&65011712,ne!==null?C=Yi(ne,C):(C=us(C,u,s,null),C.flags|=2),C.return=n,o.return=n,o.sibling=C,n.child=o,Mo(null,o),o=n.child,C=t.child.memoizedState,C===null?C=wf(s):(u=C.cachePool,u!==null?(k=un._currentValue,u=u.parent!==k?{parent:k,pool:k}:u):u=Mm(),C={baseLanes:C.baseLanes|s,cachePool:u}),o.memoizedState=C,o.childLanes=Rf(t,S,s),n.memoizedState=Af,Mo(t.child,o)):(Ca(n),s=t.child,t=s.sibling,s=Yi(s,{mode:"visible",children:o.children}),s.return=n,s.sibling=null,t!==null&&(S=n.deletions,S===null?(n.deletions=[t],n.flags|=16):S.push(t)),n.child=s,n.memoizedState=null,s)}function Cf(t,n){return n=jl({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function jl(t,n){return t=Kn(22,t,null,n),t.lanes=0,t}function Df(t,n,s){return _s(n,t.child,null,s),t=Cf(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function P0(t,n,s){t.lanes|=n;var o=t.alternate;o!==null&&(o.lanes|=n),ju(t.return,n,s)}function Nf(t,n,s,o,u,d){var S=t.memoizedState;S===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:o,tail:s,tailMode:u,treeForkCount:d}:(S.isBackwards=n,S.rendering=null,S.renderingStartTime=0,S.last=o,S.tail=s,S.tailMode=u,S.treeForkCount=d)}function z0(t,n,s){var o=n.pendingProps,u=o.revealOrder,d=o.tail;o=o.children;var S=on.current,C=(S&2)!==0;if(C?(S=S&1|2,n.flags|=128):S&=1,ye(on,S),Rn(t,n,o,s),o=Tt?lo:0,!C&&t!==null&&(t.flags&128)!==0)e:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&P0(t,s,n);else if(t.tag===19)P0(t,s,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break e;for(;t.sibling===null;){if(t.return===null||t.return===n)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"forwards":for(s=n.child,u=null;s!==null;)t=s.alternate,t!==null&&Ul(t)===null&&(u=s),s=s.sibling;s=u,s===null?(u=n.child,n.child=null):(u=s.sibling,s.sibling=null),Nf(n,!1,u,s,d,o);break;case"backwards":case"unstable_legacy-backwards":for(s=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&Ul(t)===null){n.child=u;break}t=u.sibling,u.sibling=s,s=u,u=t}Nf(n,!0,s,null,d,o);break;case"together":Nf(n,!1,null,null,void 0,o);break;default:n.memoizedState=null}return n.child}function ea(t,n,s){if(t!==null&&(n.dependencies=t.dependencies),La|=n.lanes,(s&n.childLanes)===0)if(t!==null){if(Qs(t,n,s,!1),(s&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(a(153));if(n.child!==null){for(t=n.child,s=Yi(t,t.pendingProps),n.child=s,s.return=n;t.sibling!==null;)t=t.sibling,s=s.sibling=Yi(t,t.pendingProps),s.return=n;s.sibling=null}return n.child}function Uf(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&El(t)))}function Oy(t,n,s){switch(n.tag){case 3:we(n,n.stateNode.containerInfo),Ta(n,un,t.memoizedState.cache),fs();break;case 27:case 5:ke(n);break;case 4:we(n,n.stateNode.containerInfo);break;case 10:Ta(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,nf(n),null;break;case 13:var o=n.memoizedState;if(o!==null)return o.dehydrated!==null?(Ca(n),n.flags|=128,null):(s&n.child.childLanes)!==0?O0(t,n,s):(Ca(n),t=ea(t,n,s),t!==null?t.sibling:null);Ca(n);break;case 19:var u=(t.flags&128)!==0;if(o=(s&n.childLanes)!==0,o||(Qs(t,n,s,!1),o=(s&n.childLanes)!==0),u){if(o)return z0(t,n,s);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),ye(on,on.current),o)break;return null;case 22:return n.lanes=0,R0(t,n,s,n.pendingProps);case 24:Ta(n,un,t.memoizedState.cache)}return ea(t,n,s)}function B0(t,n,s){if(t!==null)if(t.memoizedProps!==n.pendingProps)hn=!0;else{if(!Uf(t,s)&&(n.flags&128)===0)return hn=!1,Oy(t,n,s);hn=(t.flags&131072)!==0}else hn=!1,Tt&&(n.flags&1048576)!==0&&mm(n,lo,n.index);switch(n.lanes=0,n.tag){case 16:e:{var o=n.pendingProps;if(t=ms(n.elementType),n.type=t,typeof t=="function")zu(t)?(o=xs(t,o),n.tag=1,n=U0(null,n,t,o,s)):(n.tag=0,n=Tf(null,n,t,o,s));else{if(t!=null){var u=t.$$typeof;if(u===N){n.tag=11,n=T0(null,n,t,o,s);break e}else if(u===L){n.tag=14,n=A0(null,n,t,o,s);break e}}throw n=ee(t)||t,Error(a(306,n,""))}}return n;case 0:return Tf(t,n,n.type,n.pendingProps,s);case 1:return o=n.type,u=xs(o,n.pendingProps),U0(t,n,o,u,s);case 3:e:{if(we(n,n.stateNode.containerInfo),t===null)throw Error(a(387));o=n.pendingProps;var d=n.memoizedState;u=d.element,Qu(t,n),_o(n,o,null,s);var S=n.memoizedState;if(o=S.cache,Ta(n,un,o),o!==d.cache&&Xu(n,[un],s,!0),go(),o=S.element,d.isDehydrated)if(d={element:o,isDehydrated:!1,cache:S.cache},n.updateQueue.baseState=d,n.memoizedState=d,n.flags&256){n=L0(t,n,o,s);break e}else if(o!==u){u=li(Error(a(424)),n),co(u),n=L0(t,n,o,s);break e}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Kt=di(t.firstChild),An=n,Tt=!0,ba=null,fi=!0,s=Rm(n,null,o,s),n.child=s;s;)s.flags=s.flags&-3|4096,s=s.sibling}else{if(fs(),o===u){n=ea(t,n,s);break e}Rn(t,n,o,s)}n=n.child}return n;case 26:return kl(t,n),t===null?(s=Yg(n.type,null,n.pendingProps,null))?n.memoizedState=s:Tt||(s=n.type,t=n.pendingProps,o=rc(ie.current).createElement(s),o[cn]=n,o[En]=t,Cn(o,s,t),xe(o),n.stateNode=o):n.memoizedState=Yg(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return ke(n),t===null&&Tt&&(o=n.stateNode=Xg(n.type,n.pendingProps,ie.current),An=n,fi=!0,u=Kt,Ia(n.type)?(fh=u,Kt=di(o.firstChild)):Kt=u),Rn(t,n,n.pendingProps.children,s),kl(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&Tt&&((u=o=Kt)&&(o=uS(o,n.type,n.pendingProps,fi),o!==null?(n.stateNode=o,An=n,Kt=di(o.firstChild),fi=!1,u=!0):u=!1),u||Ea(n)),ke(n),u=n.type,d=n.pendingProps,S=t!==null?t.memoizedProps:null,o=d.children,rh(u,d)?o=null:S!==null&&rh(u,S)&&(n.flags|=32),n.memoizedState!==null&&(u=sf(t,n,Ty,null,null,s),Bo._currentValue=u),kl(t,n),Rn(t,n,o,s),n.child;case 6:return t===null&&Tt&&((t=s=Kt)&&(s=fS(s,n.pendingProps,fi),s!==null?(n.stateNode=s,An=n,Kt=null,t=!0):t=!1),t||Ea(n)),null;case 13:return O0(t,n,s);case 4:return we(n,n.stateNode.containerInfo),o=n.pendingProps,t===null?n.child=_s(n,null,o,s):Rn(t,n,o,s),n.child;case 11:return T0(t,n,n.type,n.pendingProps,s);case 7:return Rn(t,n,n.pendingProps,s),n.child;case 8:return Rn(t,n,n.pendingProps.children,s),n.child;case 12:return Rn(t,n,n.pendingProps.children,s),n.child;case 10:return o=n.pendingProps,Ta(n,n.type,o.value),Rn(t,n,o.children,s),n.child;case 9:return u=n.type._context,o=n.pendingProps.children,ds(n),u=wn(u),o=o(u),n.flags|=1,Rn(t,n,o,s),n.child;case 14:return A0(t,n,n.type,n.pendingProps,s);case 15:return w0(t,n,n.type,n.pendingProps,s);case 19:return z0(t,n,s);case 31:return Ly(t,n,s);case 22:return R0(t,n,s,n.pendingProps);case 24:return ds(n),o=wn(un),t===null?(u=Yu(),u===null&&(u=qt,d=Wu(),u.pooledCache=d,d.refCount++,d!==null&&(u.pooledCacheLanes|=s),u=d),n.memoizedState={parent:o,cache:u},Ku(n),Ta(n,un,u)):((t.lanes&s)!==0&&(Qu(t,n),_o(n,null,null,s),go()),u=t.memoizedState,d=n.memoizedState,u.parent!==o?(u={parent:o,cache:o},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),Ta(n,un,o)):(o=d.cache,Ta(n,un,o),o!==u.cache&&Xu(n,[un],s,!0))),Rn(t,n,n.pendingProps.children,s),n.child;case 29:throw n.pendingProps}throw Error(a(156,n.tag))}function ta(t){t.flags|=4}function Lf(t,n,s,o,u){if((n=(t.mode&32)!==0)&&(n=!1),n){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(ug())t.flags|=8192;else throw gs=Rl,Zu}else t.flags&=-16777217}function I0(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!$g(n))if(ug())t.flags|=8192;else throw gs=Rl,Zu}function Xl(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Bt():536870912,t.lanes|=n,cr|=n)}function bo(t,n){if(!Tt)switch(t.tailMode){case"hidden":n=t.tail;for(var s=null;n!==null;)n.alternate!==null&&(s=n),n=n.sibling;s===null?t.tail=null:s.sibling=null;break;case"collapsed":s=t.tail;for(var o=null;s!==null;)s.alternate!==null&&(o=s),s=s.sibling;o===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:o.sibling=null}}function Qt(t){var n=t.alternate!==null&&t.alternate.child===t.child,s=0,o=0;if(n)for(var u=t.child;u!==null;)s|=u.lanes|u.childLanes,o|=u.subtreeFlags&65011712,o|=u.flags&65011712,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)s|=u.lanes|u.childLanes,o|=u.subtreeFlags,o|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=o,t.childLanes=s,n}function Py(t,n,s){var o=n.pendingProps;switch(Hu(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Qt(n),null;case 1:return Qt(n),null;case 3:return s=n.stateNode,o=null,t!==null&&(o=t.memoizedState.cache),n.memoizedState.cache!==o&&(n.flags|=2048),Qi(un),Be(),s.pendingContext&&(s.context=s.pendingContext,s.pendingContext=null),(t===null||t.child===null)&&(Ks(n)?ta(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Gu())),Qt(n),null;case 26:var u=n.type,d=n.memoizedState;return t===null?(ta(n),d!==null?(Qt(n),I0(n,d)):(Qt(n),Lf(n,u,null,o,s))):d?d!==t.memoizedState?(ta(n),Qt(n),I0(n,d)):(Qt(n),n.flags&=-16777217):(t=t.memoizedProps,t!==o&&ta(n),Qt(n),Lf(n,u,t,o,s)),null;case 27:if(ct(n),s=ie.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==o&&ta(n);else{if(!o){if(n.stateNode===null)throw Error(a(166));return Qt(n),null}t=Ae.current,Ks(n)?_m(n):(t=Xg(u,o,s),n.stateNode=t,ta(n))}return Qt(n),null;case 5:if(ct(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==o&&ta(n);else{if(!o){if(n.stateNode===null)throw Error(a(166));return Qt(n),null}if(d=Ae.current,Ks(n))_m(n);else{var S=rc(ie.current);switch(d){case 1:d=S.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:d=S.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":d=S.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":d=S.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":d=S.createElement("div"),d.innerHTML="<script><\/script>",d=d.removeChild(d.firstChild);break;case"select":d=typeof o.is=="string"?S.createElement("select",{is:o.is}):S.createElement("select"),o.multiple?d.multiple=!0:o.size&&(d.size=o.size);break;default:d=typeof o.is=="string"?S.createElement(u,{is:o.is}):S.createElement(u)}}d[cn]=n,d[En]=o;e:for(S=n.child;S!==null;){if(S.tag===5||S.tag===6)d.appendChild(S.stateNode);else if(S.tag!==4&&S.tag!==27&&S.child!==null){S.child.return=S,S=S.child;continue}if(S===n)break e;for(;S.sibling===null;){if(S.return===null||S.return===n)break e;S=S.return}S.sibling.return=S.return,S=S.sibling}n.stateNode=d;e:switch(Cn(d,u,o),u){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break e;case"img":o=!0;break e;default:o=!1}o&&ta(n)}}return Qt(n),Lf(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,s),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==o&&ta(n);else{if(typeof o!="string"&&n.stateNode===null)throw Error(a(166));if(t=ie.current,Ks(n)){if(t=n.stateNode,s=n.memoizedProps,o=null,u=An,u!==null)switch(u.tag){case 27:case 5:o=u.memoizedProps}t[cn]=n,t=!!(t.nodeValue===s||o!==null&&o.suppressHydrationWarning===!0||Og(t.nodeValue,s)),t||Ea(n,!0)}else t=rc(t).createTextNode(o),t[cn]=n,n.stateNode=t}return Qt(n),null;case 31:if(s=n.memoizedState,t===null||t.memoizedState!==null){if(o=Ks(n),s!==null){if(t===null){if(!o)throw Error(a(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(a(557));t[cn]=n}else fs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Qt(n),t=!1}else s=Gu(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=s),t=!0;if(!t)return n.flags&256?(Jn(n),n):(Jn(n),null);if((n.flags&128)!==0)throw Error(a(558))}return Qt(n),null;case 13:if(o=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=Ks(n),o!==null&&o.dehydrated!==null){if(t===null){if(!u)throw Error(a(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(a(317));u[cn]=n}else fs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Qt(n),u=!1}else u=Gu(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(Jn(n),n):(Jn(n),null)}return Jn(n),(n.flags&128)!==0?(n.lanes=s,n):(s=o!==null,t=t!==null&&t.memoizedState!==null,s&&(o=n.child,u=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(u=o.alternate.memoizedState.cachePool.pool),d=null,o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(d=o.memoizedState.cachePool.pool),d!==u&&(o.flags|=2048)),s!==t&&s&&(n.child.flags|=8192),Xl(n,n.updateQueue),Qt(n),null);case 4:return Be(),t===null&&th(n.stateNode.containerInfo),Qt(n),null;case 10:return Qi(n.type),Qt(n),null;case 19:if(se(on),o=n.memoizedState,o===null)return Qt(n),null;if(u=(n.flags&128)!==0,d=o.rendering,d===null)if(u)bo(o,!1);else{if(sn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(d=Ul(t),d!==null){for(n.flags|=128,bo(o,!1),t=d.updateQueue,n.updateQueue=t,Xl(n,t),n.subtreeFlags=0,t=s,s=n.child;s!==null;)hm(s,t),s=s.sibling;return ye(on,on.current&1|2),Tt&&Zi(n,o.treeForkCount),n.child}t=t.sibling}o.tail!==null&&w()>Kl&&(n.flags|=128,u=!0,bo(o,!1),n.lanes=4194304)}else{if(!u)if(t=Ul(d),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,Xl(n,t),bo(o,!0),o.tail===null&&o.tailMode==="hidden"&&!d.alternate&&!Tt)return Qt(n),null}else 2*w()-o.renderingStartTime>Kl&&s!==536870912&&(n.flags|=128,u=!0,bo(o,!1),n.lanes=4194304);o.isBackwards?(d.sibling=n.child,n.child=d):(t=o.last,t!==null?t.sibling=d:n.child=d,o.last=d)}return o.tail!==null?(t=o.tail,o.rendering=t,o.tail=t.sibling,o.renderingStartTime=w(),t.sibling=null,s=on.current,ye(on,u?s&1|2:s&1),Tt&&Zi(n,o.treeForkCount),t):(Qt(n),null);case 22:case 23:return Jn(n),tf(),o=n.memoizedState!==null,t!==null?t.memoizedState!==null!==o&&(n.flags|=8192):o&&(n.flags|=8192),o?(s&536870912)!==0&&(n.flags&128)===0&&(Qt(n),n.subtreeFlags&6&&(n.flags|=8192)):Qt(n),s=n.updateQueue,s!==null&&Xl(n,s.retryQueue),s=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(s=t.memoizedState.cachePool.pool),o=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(o=n.memoizedState.cachePool.pool),o!==s&&(n.flags|=2048),t!==null&&se(ps),null;case 24:return s=null,t!==null&&(s=t.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),Qi(un),Qt(n),null;case 25:return null;case 30:return null}throw Error(a(156,n.tag))}function zy(t,n){switch(Hu(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return Qi(un),Be(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return ct(n),null;case 31:if(n.memoizedState!==null){if(Jn(n),n.alternate===null)throw Error(a(340));fs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(Jn(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(a(340));fs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return se(on),null;case 4:return Be(),null;case 10:return Qi(n.type),null;case 22:case 23:return Jn(n),tf(),t!==null&&se(ps),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return Qi(un),null;case 25:return null;default:return null}}function F0(t,n){switch(Hu(n),n.tag){case 3:Qi(un),Be();break;case 26:case 27:case 5:ct(n);break;case 4:Be();break;case 31:n.memoizedState!==null&&Jn(n);break;case 13:Jn(n);break;case 19:se(on);break;case 10:Qi(n.type);break;case 22:case 23:Jn(n),tf(),t!==null&&se(ps);break;case 24:Qi(un)}}function Eo(t,n){try{var s=n.updateQueue,o=s!==null?s.lastEffect:null;if(o!==null){var u=o.next;s=u;do{if((s.tag&t)===t){o=void 0;var d=s.create,S=s.inst;o=d(),S.destroy=o}s=s.next}while(s!==u)}}catch(C){Ft(n,n.return,C)}}function Na(t,n,s){try{var o=n.updateQueue,u=o!==null?o.lastEffect:null;if(u!==null){var d=u.next;o=d;do{if((o.tag&t)===t){var S=o.inst,C=S.destroy;if(C!==void 0){S.destroy=void 0,u=n;var k=s,ne=C;try{ne()}catch(de){Ft(u,k,de)}}}o=o.next}while(o!==d)}}catch(de){Ft(n,n.return,de)}}function H0(t){var n=t.updateQueue;if(n!==null){var s=t.stateNode;try{Dm(n,s)}catch(o){Ft(t,t.return,o)}}}function V0(t,n,s){s.props=xs(t.type,t.memoizedProps),s.state=t.memoizedState;try{s.componentWillUnmount()}catch(o){Ft(t,n,o)}}function To(t,n){try{var s=t.ref;if(s!==null){switch(t.tag){case 26:case 27:case 5:var o=t.stateNode;break;case 30:o=t.stateNode;break;default:o=t.stateNode}typeof s=="function"?t.refCleanup=s(o):s.current=o}}catch(u){Ft(t,n,u)}}function Bi(t,n){var s=t.ref,o=t.refCleanup;if(s!==null)if(typeof o=="function")try{o()}catch(u){Ft(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof s=="function")try{s(null)}catch(u){Ft(t,n,u)}else s.current=null}function G0(t){var n=t.type,s=t.memoizedProps,o=t.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":s.autoFocus&&o.focus();break e;case"img":s.src?o.src=s.src:s.srcSet&&(o.srcset=s.srcSet)}}catch(u){Ft(t,t.return,u)}}function Of(t,n,s){try{var o=t.stateNode;aS(o,t.type,s,n),o[En]=n}catch(u){Ft(t,t.return,u)}}function k0(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Ia(t.type)||t.tag===4}function Pf(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||k0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Ia(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function zf(t,n,s){var o=t.tag;if(o===5||o===6)t=t.stateNode,n?(s.nodeType===9?s.body:s.nodeName==="HTML"?s.ownerDocument.body:s).insertBefore(t,n):(n=s.nodeType===9?s.body:s.nodeName==="HTML"?s.ownerDocument.body:s,n.appendChild(t),s=s._reactRootContainer,s!=null||n.onclick!==null||(n.onclick=Wi));else if(o!==4&&(o===27&&Ia(t.type)&&(s=t.stateNode,n=null),t=t.child,t!==null))for(zf(t,n,s),t=t.sibling;t!==null;)zf(t,n,s),t=t.sibling}function Wl(t,n,s){var o=t.tag;if(o===5||o===6)t=t.stateNode,n?s.insertBefore(t,n):s.appendChild(t);else if(o!==4&&(o===27&&Ia(t.type)&&(s=t.stateNode),t=t.child,t!==null))for(Wl(t,n,s),t=t.sibling;t!==null;)Wl(t,n,s),t=t.sibling}function j0(t){var n=t.stateNode,s=t.memoizedProps;try{for(var o=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Cn(n,o,s),n[cn]=t,n[En]=s}catch(d){Ft(t,t.return,d)}}var na=!1,dn=!1,Bf=!1,X0=typeof WeakSet=="function"?WeakSet:Set,Sn=null;function By(t,n){if(t=t.containerInfo,ah=dc,t=im(t),Cu(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else e:{s=(s=t.ownerDocument)&&s.defaultView||window;var o=s.getSelection&&s.getSelection();if(o&&o.rangeCount!==0){s=o.anchorNode;var u=o.anchorOffset,d=o.focusNode;o=o.focusOffset;try{s.nodeType,d.nodeType}catch{s=null;break e}var S=0,C=-1,k=-1,ne=0,de=0,ge=t,re=null;t:for(;;){for(var ue;ge!==s||u!==0&&ge.nodeType!==3||(C=S+u),ge!==d||o!==0&&ge.nodeType!==3||(k=S+o),ge.nodeType===3&&(S+=ge.nodeValue.length),(ue=ge.firstChild)!==null;)re=ge,ge=ue;for(;;){if(ge===t)break t;if(re===s&&++ne===u&&(C=S),re===d&&++de===o&&(k=S),(ue=ge.nextSibling)!==null)break;ge=re,re=ge.parentNode}ge=ue}s=C===-1||k===-1?null:{start:C,end:k}}else s=null}s=s||{start:0,end:0}}else s=null;for(sh={focusedElem:t,selectionRange:s},dc=!1,Sn=n;Sn!==null;)if(n=Sn,t=n.child,(n.subtreeFlags&1028)!==0&&t!==null)t.return=n,Sn=t;else for(;Sn!==null;){switch(n=Sn,d=n.alternate,t=n.flags,n.tag){case 0:if((t&4)!==0&&(t=n.updateQueue,t=t!==null?t.events:null,t!==null))for(s=0;s<t.length;s++)u=t[s],u.ref.impl=u.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&d!==null){t=void 0,s=n,u=d.memoizedProps,d=d.memoizedState,o=s.stateNode;try{var Ge=xs(s.type,u);t=o.getSnapshotBeforeUpdate(Ge,d),o.__reactInternalSnapshotBeforeUpdate=t}catch(nt){Ft(s,s.return,nt)}}break;case 3:if((t&1024)!==0){if(t=n.stateNode.containerInfo,s=t.nodeType,s===9)lh(t);else if(s===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":lh(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(a(163))}if(t=n.sibling,t!==null){t.return=n.return,Sn=t;break}Sn=n.return}}function W0(t,n,s){var o=s.flags;switch(s.tag){case 0:case 11:case 15:aa(t,s),o&4&&Eo(5,s);break;case 1:if(aa(t,s),o&4)if(t=s.stateNode,n===null)try{t.componentDidMount()}catch(S){Ft(s,s.return,S)}else{var u=xs(s.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(S){Ft(s,s.return,S)}}o&64&&H0(s),o&512&&To(s,s.return);break;case 3:if(aa(t,s),o&64&&(t=s.updateQueue,t!==null)){if(n=null,s.child!==null)switch(s.child.tag){case 27:case 5:n=s.child.stateNode;break;case 1:n=s.child.stateNode}try{Dm(t,n)}catch(S){Ft(s,s.return,S)}}break;case 27:n===null&&o&4&&j0(s);case 26:case 5:aa(t,s),n===null&&o&4&&G0(s),o&512&&To(s,s.return);break;case 12:aa(t,s);break;case 31:aa(t,s),o&4&&Z0(t,s);break;case 13:aa(t,s),o&4&&K0(t,s),o&64&&(t=s.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(s=Wy.bind(null,s),hS(t,s))));break;case 22:if(o=s.memoizedState!==null||na,!o){n=n!==null&&n.memoizedState!==null||dn,u=na;var d=dn;na=o,(dn=n)&&!d?sa(t,s,(s.subtreeFlags&8772)!==0):aa(t,s),na=u,dn=d}break;case 30:break;default:aa(t,s)}}function q0(t){var n=t.alternate;n!==null&&(t.alternate=null,q0(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&D(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Jt=null,Gn=!1;function ia(t,n,s){for(s=s.child;s!==null;)Y0(t,n,s),s=s.sibling}function Y0(t,n,s){if(Ce&&typeof Ce.onCommitFiberUnmount=="function")try{Ce.onCommitFiberUnmount(Ee,s)}catch{}switch(s.tag){case 26:dn||Bi(s,n),ia(t,n,s),s.memoizedState?s.memoizedState.count--:s.stateNode&&(s=s.stateNode,s.parentNode.removeChild(s));break;case 27:dn||Bi(s,n);var o=Jt,u=Gn;Ia(s.type)&&(Jt=s.stateNode,Gn=!1),ia(t,n,s),Oo(s.stateNode),Jt=o,Gn=u;break;case 5:dn||Bi(s,n);case 6:if(o=Jt,u=Gn,Jt=null,ia(t,n,s),Jt=o,Gn=u,Jt!==null)if(Gn)try{(Jt.nodeType===9?Jt.body:Jt.nodeName==="HTML"?Jt.ownerDocument.body:Jt).removeChild(s.stateNode)}catch(d){Ft(s,n,d)}else try{Jt.removeChild(s.stateNode)}catch(d){Ft(s,n,d)}break;case 18:Jt!==null&&(Gn?(t=Jt,Hg(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,s.stateNode),_r(t)):Hg(Jt,s.stateNode));break;case 4:o=Jt,u=Gn,Jt=s.stateNode.containerInfo,Gn=!0,ia(t,n,s),Jt=o,Gn=u;break;case 0:case 11:case 14:case 15:Na(2,s,n),dn||Na(4,s,n),ia(t,n,s);break;case 1:dn||(Bi(s,n),o=s.stateNode,typeof o.componentWillUnmount=="function"&&V0(s,n,o)),ia(t,n,s);break;case 21:ia(t,n,s);break;case 22:dn=(o=dn)||s.memoizedState!==null,ia(t,n,s),dn=o;break;default:ia(t,n,s)}}function Z0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{_r(t)}catch(s){Ft(n,n.return,s)}}}function K0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{_r(t)}catch(s){Ft(n,n.return,s)}}function Iy(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new X0),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new X0),n;default:throw Error(a(435,t.tag))}}function ql(t,n){var s=Iy(t);n.forEach(function(o){if(!s.has(o)){s.add(o);var u=qy.bind(null,t,o);o.then(u,u)}})}function kn(t,n){var s=n.deletions;if(s!==null)for(var o=0;o<s.length;o++){var u=s[o],d=t,S=n,C=S;e:for(;C!==null;){switch(C.tag){case 27:if(Ia(C.type)){Jt=C.stateNode,Gn=!1;break e}break;case 5:Jt=C.stateNode,Gn=!1;break e;case 3:case 4:Jt=C.stateNode.containerInfo,Gn=!0;break e}C=C.return}if(Jt===null)throw Error(a(160));Y0(d,S,u),Jt=null,Gn=!1,d=u.alternate,d!==null&&(d.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Q0(n,t),n=n.sibling}var Mi=null;function Q0(t,n){var s=t.alternate,o=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:kn(n,t),jn(t),o&4&&(Na(3,t,t.return),Eo(3,t),Na(5,t,t.return));break;case 1:kn(n,t),jn(t),o&512&&(dn||s===null||Bi(s,s.return)),o&64&&na&&(t=t.updateQueue,t!==null&&(o=t.callbacks,o!==null&&(s=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=s===null?o:s.concat(o))));break;case 26:var u=Mi;if(kn(n,t),jn(t),o&512&&(dn||s===null||Bi(s,s.return)),o&4){var d=s!==null?s.memoizedState:null;if(o=t.memoizedState,s===null)if(o===null)if(t.stateNode===null){e:{o=t.type,s=t.memoizedProps,u=u.ownerDocument||u;t:switch(o){case"title":d=u.getElementsByTagName("title")[0],(!d||d[as]||d[cn]||d.namespaceURI==="http://www.w3.org/2000/svg"||d.hasAttribute("itemprop"))&&(d=u.createElement(o),u.head.insertBefore(d,u.querySelector("head > title"))),Cn(d,o,s),d[cn]=t,xe(d),o=d;break e;case"link":var S=Qg("link","href",u).get(o+(s.href||""));if(S){for(var C=0;C<S.length;C++)if(d=S[C],d.getAttribute("href")===(s.href==null||s.href===""?null:s.href)&&d.getAttribute("rel")===(s.rel==null?null:s.rel)&&d.getAttribute("title")===(s.title==null?null:s.title)&&d.getAttribute("crossorigin")===(s.crossOrigin==null?null:s.crossOrigin)){S.splice(C,1);break t}}d=u.createElement(o),Cn(d,o,s),u.head.appendChild(d);break;case"meta":if(S=Qg("meta","content",u).get(o+(s.content||""))){for(C=0;C<S.length;C++)if(d=S[C],d.getAttribute("content")===(s.content==null?null:""+s.content)&&d.getAttribute("name")===(s.name==null?null:s.name)&&d.getAttribute("property")===(s.property==null?null:s.property)&&d.getAttribute("http-equiv")===(s.httpEquiv==null?null:s.httpEquiv)&&d.getAttribute("charset")===(s.charSet==null?null:s.charSet)){S.splice(C,1);break t}}d=u.createElement(o),Cn(d,o,s),u.head.appendChild(d);break;default:throw Error(a(468,o))}d[cn]=t,xe(d),o=d}t.stateNode=o}else Jg(u,t.type,t.stateNode);else t.stateNode=Kg(u,o,t.memoizedProps);else d!==o?(d===null?s.stateNode!==null&&(s=s.stateNode,s.parentNode.removeChild(s)):d.count--,o===null?Jg(u,t.type,t.stateNode):Kg(u,o,t.memoizedProps)):o===null&&t.stateNode!==null&&Of(t,t.memoizedProps,s.memoizedProps)}break;case 27:kn(n,t),jn(t),o&512&&(dn||s===null||Bi(s,s.return)),s!==null&&o&4&&Of(t,t.memoizedProps,s.memoizedProps);break;case 5:if(kn(n,t),jn(t),o&512&&(dn||s===null||Bi(s,s.return)),t.flags&32){u=t.stateNode;try{Hs(u,"")}catch(Ge){Ft(t,t.return,Ge)}}o&4&&t.stateNode!=null&&(u=t.memoizedProps,Of(t,u,s!==null?s.memoizedProps:u)),o&1024&&(Bf=!0);break;case 6:if(kn(n,t),jn(t),o&4){if(t.stateNode===null)throw Error(a(162));o=t.memoizedProps,s=t.stateNode;try{s.nodeValue=o}catch(Ge){Ft(t,t.return,Ge)}}break;case 3:if(cc=null,u=Mi,Mi=oc(n.containerInfo),kn(n,t),Mi=u,jn(t),o&4&&s!==null&&s.memoizedState.isDehydrated)try{_r(n.containerInfo)}catch(Ge){Ft(t,t.return,Ge)}Bf&&(Bf=!1,J0(t));break;case 4:o=Mi,Mi=oc(t.stateNode.containerInfo),kn(n,t),jn(t),Mi=o;break;case 12:kn(n,t),jn(t);break;case 31:kn(n,t),jn(t),o&4&&(o=t.updateQueue,o!==null&&(t.updateQueue=null,ql(t,o)));break;case 13:kn(n,t),jn(t),t.child.flags&8192&&t.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(Zl=w()),o&4&&(o=t.updateQueue,o!==null&&(t.updateQueue=null,ql(t,o)));break;case 22:u=t.memoizedState!==null;var k=s!==null&&s.memoizedState!==null,ne=na,de=dn;if(na=ne||u,dn=de||k,kn(n,t),dn=de,na=ne,jn(t),o&8192)e:for(n=t.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,u&&(s===null||k||na||dn||ys(t)),s=null,n=t;;){if(n.tag===5||n.tag===26){if(s===null){k=s=n;try{if(d=k.stateNode,u)S=d.style,typeof S.setProperty=="function"?S.setProperty("display","none","important"):S.display="none";else{C=k.stateNode;var ge=k.memoizedProps.style,re=ge!=null&&ge.hasOwnProperty("display")?ge.display:null;C.style.display=re==null||typeof re=="boolean"?"":(""+re).trim()}}catch(Ge){Ft(k,k.return,Ge)}}}else if(n.tag===6){if(s===null){k=n;try{k.stateNode.nodeValue=u?"":k.memoizedProps}catch(Ge){Ft(k,k.return,Ge)}}}else if(n.tag===18){if(s===null){k=n;try{var ue=k.stateNode;u?Vg(ue,!0):Vg(k.stateNode,!1)}catch(Ge){Ft(k,k.return,Ge)}}}else if((n.tag!==22&&n.tag!==23||n.memoizedState===null||n===t)&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break e;for(;n.sibling===null;){if(n.return===null||n.return===t)break e;s===n&&(s=null),n=n.return}s===n&&(s=null),n.sibling.return=n.return,n=n.sibling}o&4&&(o=t.updateQueue,o!==null&&(s=o.retryQueue,s!==null&&(o.retryQueue=null,ql(t,s))));break;case 19:kn(n,t),jn(t),o&4&&(o=t.updateQueue,o!==null&&(t.updateQueue=null,ql(t,o)));break;case 30:break;case 21:break;default:kn(n,t),jn(t)}}function jn(t){var n=t.flags;if(n&2){try{for(var s,o=t.return;o!==null;){if(k0(o)){s=o;break}o=o.return}if(s==null)throw Error(a(160));switch(s.tag){case 27:var u=s.stateNode,d=Pf(t);Wl(t,d,u);break;case 5:var S=s.stateNode;s.flags&32&&(Hs(S,""),s.flags&=-33);var C=Pf(t);Wl(t,C,S);break;case 3:case 4:var k=s.stateNode.containerInfo,ne=Pf(t);zf(t,ne,k);break;default:throw Error(a(161))}}catch(de){Ft(t,t.return,de)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function J0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;J0(n),n.tag===5&&n.flags&1024&&n.stateNode.reset(),t=t.sibling}}function aa(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)W0(t,n.alternate,n),n=n.sibling}function ys(t){for(t=t.child;t!==null;){var n=t;switch(n.tag){case 0:case 11:case 14:case 15:Na(4,n,n.return),ys(n);break;case 1:Bi(n,n.return);var s=n.stateNode;typeof s.componentWillUnmount=="function"&&V0(n,n.return,s),ys(n);break;case 27:Oo(n.stateNode);case 26:case 5:Bi(n,n.return),ys(n);break;case 22:n.memoizedState===null&&ys(n);break;case 30:ys(n);break;default:ys(n)}t=t.sibling}}function sa(t,n,s){for(s=s&&(n.subtreeFlags&8772)!==0,n=n.child;n!==null;){var o=n.alternate,u=t,d=n,S=d.flags;switch(d.tag){case 0:case 11:case 15:sa(u,d,s),Eo(4,d);break;case 1:if(sa(u,d,s),o=d,u=o.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(ne){Ft(o,o.return,ne)}if(o=d,u=o.updateQueue,u!==null){var C=o.stateNode;try{var k=u.shared.hiddenCallbacks;if(k!==null)for(u.shared.hiddenCallbacks=null,u=0;u<k.length;u++)Cm(k[u],C)}catch(ne){Ft(o,o.return,ne)}}s&&S&64&&H0(d),To(d,d.return);break;case 27:j0(d);case 26:case 5:sa(u,d,s),s&&o===null&&S&4&&G0(d),To(d,d.return);break;case 12:sa(u,d,s);break;case 31:sa(u,d,s),s&&S&4&&Z0(u,d);break;case 13:sa(u,d,s),s&&S&4&&K0(u,d);break;case 22:d.memoizedState===null&&sa(u,d,s),To(d,d.return);break;case 30:break;default:sa(u,d,s)}n=n.sibling}}function If(t,n){var s=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(s=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==s&&(t!=null&&t.refCount++,s!=null&&uo(s))}function Ff(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&uo(t))}function bi(t,n,s,o){if(n.subtreeFlags&10256)for(n=n.child;n!==null;)$0(t,n,s,o),n=n.sibling}function $0(t,n,s,o){var u=n.flags;switch(n.tag){case 0:case 11:case 15:bi(t,n,s,o),u&2048&&Eo(9,n);break;case 1:bi(t,n,s,o);break;case 3:bi(t,n,s,o),u&2048&&(t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&uo(t)));break;case 12:if(u&2048){bi(t,n,s,o),t=n.stateNode;try{var d=n.memoizedProps,S=d.id,C=d.onPostCommit;typeof C=="function"&&C(S,n.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(k){Ft(n,n.return,k)}}else bi(t,n,s,o);break;case 31:bi(t,n,s,o);break;case 13:bi(t,n,s,o);break;case 23:break;case 22:d=n.stateNode,S=n.alternate,n.memoizedState!==null?d._visibility&2?bi(t,n,s,o):Ao(t,n):d._visibility&2?bi(t,n,s,o):(d._visibility|=2,rr(t,n,s,o,(n.subtreeFlags&10256)!==0||!1)),u&2048&&If(S,n);break;case 24:bi(t,n,s,o),u&2048&&Ff(n.alternate,n);break;default:bi(t,n,s,o)}}function rr(t,n,s,o,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var d=t,S=n,C=s,k=o,ne=S.flags;switch(S.tag){case 0:case 11:case 15:rr(d,S,C,k,u),Eo(8,S);break;case 23:break;case 22:var de=S.stateNode;S.memoizedState!==null?de._visibility&2?rr(d,S,C,k,u):Ao(d,S):(de._visibility|=2,rr(d,S,C,k,u)),u&&ne&2048&&If(S.alternate,S);break;case 24:rr(d,S,C,k,u),u&&ne&2048&&Ff(S.alternate,S);break;default:rr(d,S,C,k,u)}n=n.sibling}}function Ao(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var s=t,o=n,u=o.flags;switch(o.tag){case 22:Ao(s,o),u&2048&&If(o.alternate,o);break;case 24:Ao(s,o),u&2048&&Ff(o.alternate,o);break;default:Ao(s,o)}n=n.sibling}}var wo=8192;function or(t,n,s){if(t.subtreeFlags&wo)for(t=t.child;t!==null;)eg(t,n,s),t=t.sibling}function eg(t,n,s){switch(t.tag){case 26:or(t,n,s),t.flags&wo&&t.memoizedState!==null&&ES(s,Mi,t.memoizedState,t.memoizedProps);break;case 5:or(t,n,s);break;case 3:case 4:var o=Mi;Mi=oc(t.stateNode.containerInfo),or(t,n,s),Mi=o;break;case 22:t.memoizedState===null&&(o=t.alternate,o!==null&&o.memoizedState!==null?(o=wo,wo=16777216,or(t,n,s),wo=o):or(t,n,s));break;default:or(t,n,s)}}function tg(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Ro(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var s=0;s<n.length;s++){var o=n[s];Sn=o,ig(o,t)}tg(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)ng(t),t=t.sibling}function ng(t){switch(t.tag){case 0:case 11:case 15:Ro(t),t.flags&2048&&Na(9,t,t.return);break;case 3:Ro(t);break;case 12:Ro(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Yl(t)):Ro(t);break;default:Ro(t)}}function Yl(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var s=0;s<n.length;s++){var o=n[s];Sn=o,ig(o,t)}tg(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Na(8,n,n.return),Yl(n);break;case 22:s=n.stateNode,s._visibility&2&&(s._visibility&=-3,Yl(n));break;default:Yl(n)}t=t.sibling}}function ig(t,n){for(;Sn!==null;){var s=Sn;switch(s.tag){case 0:case 11:case 15:Na(8,s,n);break;case 23:case 22:if(s.memoizedState!==null&&s.memoizedState.cachePool!==null){var o=s.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:uo(s.memoizedState.cache)}if(o=s.child,o!==null)o.return=s,Sn=o;else e:for(s=t;Sn!==null;){o=Sn;var u=o.sibling,d=o.return;if(q0(o),o===s){Sn=null;break e}if(u!==null){u.return=d,Sn=u;break e}Sn=d}}}var Fy={getCacheForType:function(t){var n=wn(un),s=n.data.get(t);return s===void 0&&(s=t(),n.data.set(t,s)),s},cacheSignal:function(){return wn(un).controller.signal}},Hy=typeof WeakMap=="function"?WeakMap:Map,Lt=0,qt=null,_t=null,St=0,It=0,$n=null,Ua=!1,lr=!1,Hf=!1,ra=0,sn=0,La=0,Ss=0,Vf=0,ei=0,cr=0,Co=null,Xn=null,Gf=!1,Zl=0,ag=0,Kl=1/0,Ql=null,Oa=null,_n=0,Pa=null,ur=null,oa=0,kf=0,jf=null,sg=null,Do=0,Xf=null;function ti(){return(Lt&2)!==0&&St!==0?St&-St:z.T!==null?Qf():is()}function rg(){if(ei===0)if((St&536870912)===0||Tt){var t=De;De<<=1,(De&3932160)===0&&(De=262144),ei=t}else ei=536870912;return t=Qn.current,t!==null&&(t.flags|=32),ei}function Wn(t,n,s){(t===qt&&(It===2||It===9)||t.cancelPendingCommit!==null)&&(fr(t,0),za(t,St,ei,!1)),Pn(t,s),((Lt&2)===0||t!==qt)&&(t===qt&&((Lt&2)===0&&(Ss|=s),sn===4&&za(t,St,ei,!1)),Ii(t))}function og(t,n,s){if((Lt&6)!==0)throw Error(a(327));var o=!s&&(n&127)===0&&(n&t.expiredLanes)===0||He(t,n),u=o?ky(t,n):qf(t,n,!0),d=o;do{if(u===0){lr&&!o&&za(t,n,0,!1);break}else{if(s=t.current.alternate,d&&!Vy(s)){u=qf(t,n,!1),d=!1;continue}if(u===2){if(d=n,t.errorRecoveryDisabledLanes&d)var S=0;else S=t.pendingLanes&-536870913,S=S!==0?S:S&536870912?536870912:0;if(S!==0){n=S;e:{var C=t;u=Co;var k=C.current.memoizedState.isDehydrated;if(k&&(fr(C,S).flags|=256),S=qf(C,S,!1),S!==2){if(Hf&&!k){C.errorRecoveryDisabledLanes|=d,Ss|=d,u=4;break e}d=Xn,Xn=u,d!==null&&(Xn===null?Xn=d:Xn.push.apply(Xn,d))}u=S}if(d=!1,u!==2)continue}}if(u===1){fr(t,0),za(t,n,0,!0);break}e:{switch(o=t,d=u,d){case 0:case 1:throw Error(a(345));case 4:if((n&4194048)!==n)break;case 6:za(o,n,ei,!Ua);break e;case 2:Xn=null;break;case 3:case 5:break;default:throw Error(a(329))}if((n&62914560)===n&&(u=Zl+300-w(),10<u)){if(za(o,n,ei,!Ua),_e(o,0,!0)!==0)break e;oa=n,o.timeoutHandle=Ig(lg.bind(null,o,s,Xn,Ql,Gf,n,ei,Ss,cr,Ua,d,"Throttled",-0,0),u);break e}lg(o,s,Xn,Ql,Gf,n,ei,Ss,cr,Ua,d,null,-0,0)}}break}while(!0);Ii(t)}function lg(t,n,s,o,u,d,S,C,k,ne,de,ge,re,ue){if(t.timeoutHandle=-1,ge=n.subtreeFlags,ge&8192||(ge&16785408)===16785408){ge={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Wi},eg(n,d,ge);var Ge=(d&62914560)===d?Zl-w():(d&4194048)===d?ag-w():0;if(Ge=TS(ge,Ge),Ge!==null){oa=d,t.cancelPendingCommit=Ge(gg.bind(null,t,n,d,s,o,u,S,C,k,de,ge,null,re,ue)),za(t,d,S,!ne);return}}gg(t,n,d,s,o,u,S,C,k)}function Vy(t){for(var n=t;;){var s=n.tag;if((s===0||s===11||s===15)&&n.flags&16384&&(s=n.updateQueue,s!==null&&(s=s.stores,s!==null)))for(var o=0;o<s.length;o++){var u=s[o],d=u.getSnapshot;u=u.value;try{if(!Zn(d(),u))return!1}catch{return!1}}if(s=n.child,n.subtreeFlags&16384&&s!==null)s.return=n,n=s;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function za(t,n,s,o){n&=~Vf,n&=~Ss,t.suspendedLanes|=n,t.pingedLanes&=~n,o&&(t.warmLanes|=n),o=t.expirationTimes;for(var u=n;0<u;){var d=31-ze(u),S=1<<d;o[d]=-1,u&=~S}s!==0&&Kr(t,s,n)}function Jl(){return(Lt&6)===0?(No(0),!1):!0}function Wf(){if(_t!==null){if(It===0)var t=_t.return;else t=_t,Ki=hs=null,lf(t),tr=null,ho=0,t=_t;for(;t!==null;)F0(t.alternate,t),t=t.return;_t=null}}function fr(t,n){var s=t.timeoutHandle;s!==-1&&(t.timeoutHandle=-1,oS(s)),s=t.cancelPendingCommit,s!==null&&(t.cancelPendingCommit=null,s()),oa=0,Wf(),qt=t,_t=s=Yi(t.current,null),St=n,It=0,$n=null,Ua=!1,lr=He(t,n),Hf=!1,cr=ei=Vf=Ss=La=sn=0,Xn=Co=null,Gf=!1,(n&8)!==0&&(n|=n&32);var o=t.entangledLanes;if(o!==0)for(t=t.entanglements,o&=n;0<o;){var u=31-ze(o),d=1<<u;n|=t[u],o&=~d}return ra=n,xl(),s}function cg(t,n){ut=null,z.H=So,n===er||n===wl?(n=Tm(),It=3):n===Zu?(n=Tm(),It=4):It=n===Ef?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,$n=n,_t===null&&(sn=1,Vl(t,li(n,t.current)))}function ug(){var t=Qn.current;return t===null?!0:(St&4194048)===St?hi===null:(St&62914560)===St||(St&536870912)!==0?t===hi:!1}function fg(){var t=z.H;return z.H=So,t===null?So:t}function hg(){var t=z.A;return z.A=Fy,t}function $l(){sn=4,Ua||(St&4194048)!==St&&Qn.current!==null||(lr=!0),(La&134217727)===0&&(Ss&134217727)===0||qt===null||za(qt,St,ei,!1)}function qf(t,n,s){var o=Lt;Lt|=2;var u=fg(),d=hg();(qt!==t||St!==n)&&(Ql=null,fr(t,n)),n=!1;var S=sn;e:do try{if(It!==0&&_t!==null){var C=_t,k=$n;switch(It){case 8:Wf(),S=6;break e;case 3:case 2:case 9:case 6:Qn.current===null&&(n=!0);var ne=It;if(It=0,$n=null,hr(t,C,k,ne),s&&lr){S=0;break e}break;default:ne=It,It=0,$n=null,hr(t,C,k,ne)}}Gy(),S=sn;break}catch(de){cg(t,de)}while(!0);return n&&t.shellSuspendCounter++,Ki=hs=null,Lt=o,z.H=u,z.A=d,_t===null&&(qt=null,St=0,xl()),S}function Gy(){for(;_t!==null;)dg(_t)}function ky(t,n){var s=Lt;Lt|=2;var o=fg(),u=hg();qt!==t||St!==n?(Ql=null,Kl=w()+500,fr(t,n)):lr=He(t,n);e:do try{if(It!==0&&_t!==null){n=_t;var d=$n;t:switch(It){case 1:It=0,$n=null,hr(t,n,d,1);break;case 2:case 9:if(bm(d)){It=0,$n=null,pg(n);break}n=function(){It!==2&&It!==9||qt!==t||(It=7),Ii(t)},d.then(n,n);break e;case 3:It=7;break e;case 4:It=5;break e;case 7:bm(d)?(It=0,$n=null,pg(n)):(It=0,$n=null,hr(t,n,d,7));break;case 5:var S=null;switch(_t.tag){case 26:S=_t.memoizedState;case 5:case 27:var C=_t;if(S?$g(S):C.stateNode.complete){It=0,$n=null;var k=C.sibling;if(k!==null)_t=k;else{var ne=C.return;ne!==null?(_t=ne,ec(ne)):_t=null}break t}}It=0,$n=null,hr(t,n,d,5);break;case 6:It=0,$n=null,hr(t,n,d,6);break;case 8:Wf(),sn=6;break e;default:throw Error(a(462))}}jy();break}catch(de){cg(t,de)}while(!0);return Ki=hs=null,z.H=o,z.A=u,Lt=s,_t!==null?0:(qt=null,St=0,xl(),sn)}function jy(){for(;_t!==null&&!en();)dg(_t)}function dg(t){var n=B0(t.alternate,t,ra);t.memoizedProps=t.pendingProps,n===null?ec(t):_t=n}function pg(t){var n=t,s=n.alternate;switch(n.tag){case 15:case 0:n=N0(s,n,n.pendingProps,n.type,void 0,St);break;case 11:n=N0(s,n,n.pendingProps,n.type.render,n.ref,St);break;case 5:lf(n);default:F0(s,n),n=_t=hm(n,ra),n=B0(s,n,ra)}t.memoizedProps=t.pendingProps,n===null?ec(t):_t=n}function hr(t,n,s,o){Ki=hs=null,lf(n),tr=null,ho=0;var u=n.return;try{if(Uy(t,u,n,s,St)){sn=1,Vl(t,li(s,t.current)),_t=null;return}}catch(d){if(u!==null)throw _t=u,d;sn=1,Vl(t,li(s,t.current)),_t=null;return}n.flags&32768?(Tt||o===1?t=!0:lr||(St&536870912)!==0?t=!1:(Ua=t=!0,(o===2||o===9||o===3||o===6)&&(o=Qn.current,o!==null&&o.tag===13&&(o.flags|=16384))),mg(n,t)):ec(n)}function ec(t){var n=t;do{if((n.flags&32768)!==0){mg(n,Ua);return}t=n.return;var s=Py(n.alternate,n,ra);if(s!==null){_t=s;return}if(n=n.sibling,n!==null){_t=n;return}_t=n=t}while(n!==null);sn===0&&(sn=5)}function mg(t,n){do{var s=zy(t.alternate,t);if(s!==null){s.flags&=32767,_t=s;return}if(s=t.return,s!==null&&(s.flags|=32768,s.subtreeFlags=0,s.deletions=null),!n&&(t=t.sibling,t!==null)){_t=t;return}_t=t=s}while(t!==null);sn=6,_t=null}function gg(t,n,s,o,u,d,S,C,k){t.cancelPendingCommit=null;do tc();while(_n!==0);if((Lt&6)!==0)throw Error(a(327));if(n!==null){if(n===t.current)throw Error(a(177));if(d=n.lanes|n.childLanes,d|=Ou,ri(t,s,d,S,C,k),t===qt&&(_t=qt=null,St=0),ur=n,Pa=t,oa=s,kf=d,jf=u,sg=o,(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,Yy(he,function(){return Sg(),null})):(t.callbackNode=null,t.callbackPriority=0),o=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||o){o=z.T,z.T=null,u=$.p,$.p=2,S=Lt,Lt|=4;try{By(t,n,s)}finally{Lt=S,$.p=u,z.T=o}}_n=1,_g(),vg(),xg()}}function _g(){if(_n===1){_n=0;var t=Pa,n=ur,s=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||s){s=z.T,z.T=null;var o=$.p;$.p=2;var u=Lt;Lt|=4;try{Q0(n,t);var d=sh,S=im(t.containerInfo),C=d.focusedElem,k=d.selectionRange;if(S!==C&&C&&C.ownerDocument&&nm(C.ownerDocument.documentElement,C)){if(k!==null&&Cu(C)){var ne=k.start,de=k.end;if(de===void 0&&(de=ne),"selectionStart"in C)C.selectionStart=ne,C.selectionEnd=Math.min(de,C.value.length);else{var ge=C.ownerDocument||document,re=ge&&ge.defaultView||window;if(re.getSelection){var ue=re.getSelection(),Ge=C.textContent.length,nt=Math.min(k.start,Ge),kt=k.end===void 0?nt:Math.min(k.end,Ge);!ue.extend&&nt>kt&&(S=kt,kt=nt,nt=S);var K=tm(C,nt),X=tm(C,kt);if(K&&X&&(ue.rangeCount!==1||ue.anchorNode!==K.node||ue.anchorOffset!==K.offset||ue.focusNode!==X.node||ue.focusOffset!==X.offset)){var te=ge.createRange();te.setStart(K.node,K.offset),ue.removeAllRanges(),nt>kt?(ue.addRange(te),ue.extend(X.node,X.offset)):(te.setEnd(X.node,X.offset),ue.addRange(te))}}}}for(ge=[],ue=C;ue=ue.parentNode;)ue.nodeType===1&&ge.push({element:ue,left:ue.scrollLeft,top:ue.scrollTop});for(typeof C.focus=="function"&&C.focus(),C=0;C<ge.length;C++){var me=ge[C];me.element.scrollLeft=me.left,me.element.scrollTop=me.top}}dc=!!ah,sh=ah=null}finally{Lt=u,$.p=o,z.T=s}}t.current=n,_n=2}}function vg(){if(_n===2){_n=0;var t=Pa,n=ur,s=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||s){s=z.T,z.T=null;var o=$.p;$.p=2;var u=Lt;Lt|=4;try{W0(t,n.alternate,n)}finally{Lt=u,$.p=o,z.T=s}}_n=3}}function xg(){if(_n===4||_n===3){_n=0,P();var t=Pa,n=ur,s=oa,o=sg;(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?_n=5:(_n=0,ur=Pa=null,yg(t,t.pendingLanes));var u=t.pendingLanes;if(u===0&&(Oa=null),Is(s),n=n.stateNode,Ce&&typeof Ce.onCommitFiberRoot=="function")try{Ce.onCommitFiberRoot(Ee,n,void 0,(n.current.flags&128)===128)}catch{}if(o!==null){n=z.T,u=$.p,$.p=2,z.T=null;try{for(var d=t.onRecoverableError,S=0;S<o.length;S++){var C=o[S];d(C.value,{componentStack:C.stack})}}finally{z.T=n,$.p=u}}(oa&3)!==0&&tc(),Ii(t),u=t.pendingLanes,(s&261930)!==0&&(u&42)!==0?t===Xf?Do++:(Do=0,Xf=t):Do=0,No(0)}}function yg(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,uo(n)))}function tc(){return _g(),vg(),xg(),Sg()}function Sg(){if(_n!==5)return!1;var t=Pa,n=kf;kf=0;var s=Is(oa),o=z.T,u=$.p;try{$.p=32>s?32:s,z.T=null,s=jf,jf=null;var d=Pa,S=oa;if(_n=0,ur=Pa=null,oa=0,(Lt&6)!==0)throw Error(a(331));var C=Lt;if(Lt|=4,ng(d.current),$0(d,d.current,S,s),Lt=C,No(0,!1),Ce&&typeof Ce.onPostCommitFiberRoot=="function")try{Ce.onPostCommitFiberRoot(Ee,d)}catch{}return!0}finally{$.p=u,z.T=o,yg(t,n)}}function Mg(t,n,s){n=li(s,n),n=bf(t.stateNode,n,2),t=Ra(t,n,2),t!==null&&(Pn(t,2),Ii(t))}function Ft(t,n,s){if(t.tag===3)Mg(t,t,s);else for(;n!==null;){if(n.tag===3){Mg(n,t,s);break}else if(n.tag===1){var o=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(Oa===null||!Oa.has(o))){t=li(s,t),s=b0(2),o=Ra(n,s,2),o!==null&&(E0(s,o,n,t),Pn(o,2),Ii(o));break}}n=n.return}}function Yf(t,n,s){var o=t.pingCache;if(o===null){o=t.pingCache=new Hy;var u=new Set;o.set(n,u)}else u=o.get(n),u===void 0&&(u=new Set,o.set(n,u));u.has(s)||(Hf=!0,u.add(s),t=Xy.bind(null,t,n,s),n.then(t,t))}function Xy(t,n,s){var o=t.pingCache;o!==null&&o.delete(n),t.pingedLanes|=t.suspendedLanes&s,t.warmLanes&=~s,qt===t&&(St&s)===s&&(sn===4||sn===3&&(St&62914560)===St&&300>w()-Zl?(Lt&2)===0&&fr(t,0):Vf|=s,cr===St&&(cr=0)),Ii(t)}function bg(t,n){n===0&&(n=Bt()),t=cs(t,n),t!==null&&(Pn(t,n),Ii(t))}function Wy(t){var n=t.memoizedState,s=0;n!==null&&(s=n.retryLane),bg(t,s)}function qy(t,n){var s=0;switch(t.tag){case 31:case 13:var o=t.stateNode,u=t.memoizedState;u!==null&&(s=u.retryLane);break;case 19:o=t.stateNode;break;case 22:o=t.stateNode._retryCache;break;default:throw Error(a(314))}o!==null&&o.delete(n),bg(t,s)}function Yy(t,n){return st(t,n)}var nc=null,dr=null,Zf=!1,ic=!1,Kf=!1,Ba=0;function Ii(t){t!==dr&&t.next===null&&(dr===null?nc=dr=t:dr=dr.next=t),ic=!0,Zf||(Zf=!0,Ky())}function No(t,n){if(!Kf&&ic){Kf=!0;do for(var s=!1,o=nc;o!==null;){if(t!==0){var u=o.pendingLanes;if(u===0)var d=0;else{var S=o.suspendedLanes,C=o.pingedLanes;d=(1<<31-ze(42|t)+1)-1,d&=u&~(S&~C),d=d&201326741?d&201326741|1:d?d|2:0}d!==0&&(s=!0,wg(o,d))}else d=St,d=_e(o,o===qt?d:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),(d&3)===0||He(o,d)||(s=!0,wg(o,d));o=o.next}while(s);Kf=!1}}function Zy(){Eg()}function Eg(){ic=Zf=!1;var t=0;Ba!==0&&rS()&&(t=Ba);for(var n=w(),s=null,o=nc;o!==null;){var u=o.next,d=Tg(o,n);d===0?(o.next=null,s===null?nc=u:s.next=u,u===null&&(dr=s)):(s=o,(t!==0||(d&3)!==0)&&(ic=!0)),o=u}_n!==0&&_n!==5||No(t),Ba!==0&&(Ba=0)}function Tg(t,n){for(var s=t.suspendedLanes,o=t.pingedLanes,u=t.expirationTimes,d=t.pendingLanes&-62914561;0<d;){var S=31-ze(d),C=1<<S,k=u[S];k===-1?((C&s)===0||(C&o)!==0)&&(u[S]=rt(C,n)):k<=n&&(t.expiredLanes|=C),d&=~C}if(n=qt,s=St,s=_e(t,t===n?s:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o=t.callbackNode,s===0||t===n&&(It===2||It===9)||t.cancelPendingCommit!==null)return o!==null&&o!==null&&nn(o),t.callbackNode=null,t.callbackPriority=0;if((s&3)===0||He(t,s)){if(n=s&-s,n===t.callbackPriority)return n;switch(o!==null&&nn(o),Is(s)){case 2:case 8:s=Se;break;case 32:s=he;break;case 268435456:s=Re;break;default:s=he}return o=Ag.bind(null,t),s=st(s,o),t.callbackPriority=n,t.callbackNode=s,n}return o!==null&&o!==null&&nn(o),t.callbackPriority=2,t.callbackNode=null,2}function Ag(t,n){if(_n!==0&&_n!==5)return t.callbackNode=null,t.callbackPriority=0,null;var s=t.callbackNode;if(tc()&&t.callbackNode!==s)return null;var o=St;return o=_e(t,t===qt?o:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o===0?null:(og(t,o,n),Tg(t,w()),t.callbackNode!=null&&t.callbackNode===s?Ag.bind(null,t):null)}function wg(t,n){if(tc())return null;og(t,n,!0)}function Ky(){lS(function(){(Lt&6)!==0?st(pe,Zy):Eg()})}function Qf(){if(Ba===0){var t=Js;t===0&&(t=Te,Te<<=1,(Te&261888)===0&&(Te=256)),Ba=t}return Ba}function Rg(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:fl(""+t)}function Cg(t,n){var s=n.ownerDocument.createElement("input");return s.name=n.name,s.value=n.value,t.id&&s.setAttribute("form",t.id),n.parentNode.insertBefore(s,n),t=new FormData(t),s.parentNode.removeChild(s),t}function Qy(t,n,s,o,u){if(n==="submit"&&s&&s.stateNode===u){var d=Rg((u[En]||null).action),S=o.submitter;S&&(n=(n=S[En]||null)?Rg(n.formAction):S.getAttribute("formAction"),n!==null&&(d=n,S=null));var C=new ml("action","action",null,o,u);t.push({event:C,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(Ba!==0){var k=S?Cg(u,S):new FormData(u);_f(s,{pending:!0,data:k,method:u.method,action:d},null,k)}}else typeof d=="function"&&(C.preventDefault(),k=S?Cg(u,S):new FormData(u),_f(s,{pending:!0,data:k,method:u.method,action:d},d,k))},currentTarget:u}]})}}for(var Jf=0;Jf<Lu.length;Jf++){var $f=Lu[Jf],Jy=$f.toLowerCase(),$y=$f[0].toUpperCase()+$f.slice(1);Si(Jy,"on"+$y)}Si(rm,"onAnimationEnd"),Si(om,"onAnimationIteration"),Si(lm,"onAnimationStart"),Si("dblclick","onDoubleClick"),Si("focusin","onFocus"),Si("focusout","onBlur"),Si(my,"onTransitionRun"),Si(gy,"onTransitionStart"),Si(_y,"onTransitionCancel"),Si(cm,"onTransitionEnd"),Je("onMouseEnter",["mouseout","mouseover"]),Je("onMouseLeave",["mouseout","mouseover"]),Je("onPointerEnter",["pointerout","pointerover"]),Je("onPointerLeave",["pointerout","pointerover"]),Pe("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Pe("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Pe("onBeforeInput",["compositionend","keypress","textInput","paste"]),Pe("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Pe("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Pe("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Uo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),eS=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Uo));function Dg(t,n){n=(n&4)!==0;for(var s=0;s<t.length;s++){var o=t[s],u=o.event;o=o.listeners;e:{var d=void 0;if(n)for(var S=o.length-1;0<=S;S--){var C=o[S],k=C.instance,ne=C.currentTarget;if(C=C.listener,k!==d&&u.isPropagationStopped())break e;d=C,u.currentTarget=ne;try{d(u)}catch(de){vl(de)}u.currentTarget=null,d=k}else for(S=0;S<o.length;S++){if(C=o[S],k=C.instance,ne=C.currentTarget,C=C.listener,k!==d&&u.isPropagationStopped())break e;d=C,u.currentTarget=ne;try{d(u)}catch(de){vl(de)}u.currentTarget=null,d=k}}}}function vt(t,n){var s=n[Jr];s===void 0&&(s=n[Jr]=new Set);var o=t+"__bubble";s.has(o)||(Ng(n,t,2,!1),s.add(o))}function eh(t,n,s){var o=0;n&&(o|=4),Ng(s,t,o,n)}var ac="_reactListening"+Math.random().toString(36).slice(2);function th(t){if(!t[ac]){t[ac]=!0,Le.forEach(function(s){s!=="selectionchange"&&(eS.has(s)||eh(s,!1,t),eh(s,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[ac]||(n[ac]=!0,eh("selectionchange",!1,n))}}function Ng(t,n,s,o){switch(r_(n)){case 2:var u=RS;break;case 8:u=CS;break;default:u=gh}s=u.bind(null,n,s,t),u=void 0,!yu||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),o?u!==void 0?t.addEventListener(n,s,{capture:!0,passive:u}):t.addEventListener(n,s,!0):u!==void 0?t.addEventListener(n,s,{passive:u}):t.addEventListener(n,s,!1)}function nh(t,n,s,o,u){var d=o;if((n&1)===0&&(n&2)===0&&o!==null)e:for(;;){if(o===null)return;var S=o.tag;if(S===3||S===4){var C=o.stateNode.containerInfo;if(C===u)break;if(S===4)for(S=o.return;S!==null;){var k=S.tag;if((k===3||k===4)&&S.stateNode.containerInfo===u)return;S=S.return}for(;C!==null;){if(S=Z(C),S===null)return;if(k=S.tag,k===5||k===6||k===26||k===27){o=d=S;continue e}C=C.parentNode}}o=o.return}zp(function(){var ne=d,de=vu(s),ge=[];e:{var re=um.get(t);if(re!==void 0){var ue=ml,Ge=t;switch(t){case"keypress":if(dl(s)===0)break e;case"keydown":case"keyup":ue=qx;break;case"focusin":Ge="focus",ue=Eu;break;case"focusout":Ge="blur",ue=Eu;break;case"beforeblur":case"afterblur":ue=Eu;break;case"click":if(s.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ue=Fp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ue=Px;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ue=Kx;break;case rm:case om:case lm:ue=Ix;break;case cm:ue=Jx;break;case"scroll":case"scrollend":ue=Lx;break;case"wheel":ue=ey;break;case"copy":case"cut":case"paste":ue=Hx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ue=Vp;break;case"toggle":case"beforetoggle":ue=ny}var nt=(n&4)!==0,kt=!nt&&(t==="scroll"||t==="scrollend"),K=nt?re!==null?re+"Capture":null:re;nt=[];for(var X=ne,te;X!==null;){var me=X;if(te=me.stateNode,me=me.tag,me!==5&&me!==26&&me!==27||te===null||K===null||(me=$r(X,K),me!=null&&nt.push(Lo(X,me,te))),kt)break;X=X.return}0<nt.length&&(re=new ue(re,Ge,null,s,de),ge.push({event:re,listeners:nt}))}}if((n&7)===0){e:{if(re=t==="mouseover"||t==="pointerover",ue=t==="mouseout"||t==="pointerout",re&&s!==_u&&(Ge=s.relatedTarget||s.fromElement)&&(Z(Ge)||Ge[ya]))break e;if((ue||re)&&(re=de.window===de?de:(re=de.ownerDocument)?re.defaultView||re.parentWindow:window,ue?(Ge=s.relatedTarget||s.toElement,ue=ne,Ge=Ge?Z(Ge):null,Ge!==null&&(kt=c(Ge),nt=Ge.tag,Ge!==kt||nt!==5&&nt!==27&&nt!==6)&&(Ge=null)):(ue=null,Ge=ne),ue!==Ge)){if(nt=Fp,me="onMouseLeave",K="onMouseEnter",X="mouse",(t==="pointerout"||t==="pointerover")&&(nt=Vp,me="onPointerLeave",K="onPointerEnter",X="pointer"),kt=ue==null?re:le(ue),te=Ge==null?re:le(Ge),re=new nt(me,X+"leave",ue,s,de),re.target=kt,re.relatedTarget=te,me=null,Z(de)===ne&&(nt=new nt(K,X+"enter",Ge,s,de),nt.target=te,nt.relatedTarget=kt,me=nt),kt=me,ue&&Ge)t:{for(nt=tS,K=ue,X=Ge,te=0,me=K;me;me=nt(me))te++;me=0;for(var tt=X;tt;tt=nt(tt))me++;for(;0<te-me;)K=nt(K),te--;for(;0<me-te;)X=nt(X),me--;for(;te--;){if(K===X||X!==null&&K===X.alternate){nt=K;break t}K=nt(K),X=nt(X)}nt=null}else nt=null;ue!==null&&Ug(ge,re,ue,nt,!1),Ge!==null&&kt!==null&&Ug(ge,kt,Ge,nt,!0)}}e:{if(re=ne?le(ne):window,ue=re.nodeName&&re.nodeName.toLowerCase(),ue==="select"||ue==="input"&&re.type==="file")var Dt=Zp;else if(qp(re))if(Kp)Dt=hy;else{Dt=uy;var We=cy}else ue=re.nodeName,!ue||ue.toLowerCase()!=="input"||re.type!=="checkbox"&&re.type!=="radio"?ne&&gu(ne.elementType)&&(Dt=Zp):Dt=fy;if(Dt&&(Dt=Dt(t,ne))){Yp(ge,Dt,s,de);break e}We&&We(t,re,ne),t==="focusout"&&ne&&re.type==="number"&&ne.memoizedProps.value!=null&&gn(re,"number",re.value)}switch(We=ne?le(ne):window,t){case"focusin":(qp(We)||We.contentEditable==="true")&&(js=We,Du=ne,oo=null);break;case"focusout":oo=Du=js=null;break;case"mousedown":Nu=!0;break;case"contextmenu":case"mouseup":case"dragend":Nu=!1,am(ge,s,de);break;case"selectionchange":if(py)break;case"keydown":case"keyup":am(ge,s,de)}var ft;if(Au)e:{switch(t){case"compositionstart":var Mt="onCompositionStart";break e;case"compositionend":Mt="onCompositionEnd";break e;case"compositionupdate":Mt="onCompositionUpdate";break e}Mt=void 0}else ks?Xp(t,s)&&(Mt="onCompositionEnd"):t==="keydown"&&s.keyCode===229&&(Mt="onCompositionStart");Mt&&(Gp&&s.locale!=="ko"&&(ks||Mt!=="onCompositionStart"?Mt==="onCompositionEnd"&&ks&&(ft=Bp()):(Sa=de,Su="value"in Sa?Sa.value:Sa.textContent,ks=!0)),We=sc(ne,Mt),0<We.length&&(Mt=new Hp(Mt,t,null,s,de),ge.push({event:Mt,listeners:We}),ft?Mt.data=ft:(ft=Wp(s),ft!==null&&(Mt.data=ft)))),(ft=ay?sy(t,s):ry(t,s))&&(Mt=sc(ne,"onBeforeInput"),0<Mt.length&&(We=new Hp("onBeforeInput","beforeinput",null,s,de),ge.push({event:We,listeners:Mt}),We.data=ft)),Qy(ge,t,ne,s,de)}Dg(ge,n)})}function Lo(t,n,s){return{instance:t,listener:n,currentTarget:s}}function sc(t,n){for(var s=n+"Capture",o=[];t!==null;){var u=t,d=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||d===null||(u=$r(t,s),u!=null&&o.unshift(Lo(t,u,d)),u=$r(t,n),u!=null&&o.push(Lo(t,u,d))),t.tag===3)return o;t=t.return}return[]}function tS(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Ug(t,n,s,o,u){for(var d=n._reactName,S=[];s!==null&&s!==o;){var C=s,k=C.alternate,ne=C.stateNode;if(C=C.tag,k!==null&&k===o)break;C!==5&&C!==26&&C!==27||ne===null||(k=ne,u?(ne=$r(s,d),ne!=null&&S.unshift(Lo(s,ne,k))):u||(ne=$r(s,d),ne!=null&&S.push(Lo(s,ne,k)))),s=s.return}S.length!==0&&t.push({event:n,listeners:S})}var nS=/\r\n?/g,iS=/\u0000|\uFFFD/g;function Lg(t){return(typeof t=="string"?t:""+t).replace(nS,`
`).replace(iS,"")}function Og(t,n){return n=Lg(n),Lg(t)===n}function Gt(t,n,s,o,u,d){switch(s){case"children":typeof o=="string"?n==="body"||n==="textarea"&&o===""||Hs(t,o):(typeof o=="number"||typeof o=="bigint")&&n!=="body"&&Hs(t,""+o);break;case"className":zt(t,"class",o);break;case"tabIndex":zt(t,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":zt(t,s,o);break;case"style":Op(t,o,d);break;case"data":if(n!=="object"){zt(t,"data",o);break}case"src":case"href":if(o===""&&(n!=="a"||s!=="href")){t.removeAttribute(s);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(s);break}o=fl(""+o),t.setAttribute(s,o);break;case"action":case"formAction":if(typeof o=="function"){t.setAttribute(s,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof d=="function"&&(s==="formAction"?(n!=="input"&&Gt(t,n,"name",u.name,u,null),Gt(t,n,"formEncType",u.formEncType,u,null),Gt(t,n,"formMethod",u.formMethod,u,null),Gt(t,n,"formTarget",u.formTarget,u,null)):(Gt(t,n,"encType",u.encType,u,null),Gt(t,n,"method",u.method,u,null),Gt(t,n,"target",u.target,u,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(s);break}o=fl(""+o),t.setAttribute(s,o);break;case"onClick":o!=null&&(t.onclick=Wi);break;case"onScroll":o!=null&&vt("scroll",t);break;case"onScrollEnd":o!=null&&vt("scrollend",t);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(a(61));if(s=o.__html,s!=null){if(u.children!=null)throw Error(a(60));t.innerHTML=s}}break;case"multiple":t.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"muted":t.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){t.removeAttribute("xlink:href");break}s=fl(""+o),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",s);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(s,""+o):t.removeAttribute(s);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(s,""):t.removeAttribute(s);break;case"capture":case"download":o===!0?t.setAttribute(s,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(s,o):t.removeAttribute(s);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?t.setAttribute(s,o):t.removeAttribute(s);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?t.removeAttribute(s):t.setAttribute(s,o);break;case"popover":vt("beforetoggle",t),vt("toggle",t),Wt(t,"popover",o);break;case"xlinkActuate":gt(t,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":gt(t,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":gt(t,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":gt(t,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":gt(t,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":gt(t,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":gt(t,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":gt(t,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":gt(t,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":Wt(t,"is",o);break;case"innerText":case"textContent":break;default:(!(2<s.length)||s[0]!=="o"&&s[0]!=="O"||s[1]!=="n"&&s[1]!=="N")&&(s=Nx.get(s)||s,Wt(t,s,o))}}function ih(t,n,s,o,u,d){switch(s){case"style":Op(t,o,d);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(a(61));if(s=o.__html,s!=null){if(u.children!=null)throw Error(a(60));t.innerHTML=s}}break;case"children":typeof o=="string"?Hs(t,o):(typeof o=="number"||typeof o=="bigint")&&Hs(t,""+o);break;case"onScroll":o!=null&&vt("scroll",t);break;case"onScrollEnd":o!=null&&vt("scrollend",t);break;case"onClick":o!=null&&(t.onclick=Wi);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!je.hasOwnProperty(s))e:{if(s[0]==="o"&&s[1]==="n"&&(u=s.endsWith("Capture"),n=s.slice(2,u?s.length-7:void 0),d=t[En]||null,d=d!=null?d[s]:null,typeof d=="function"&&t.removeEventListener(n,d,u),typeof o=="function")){typeof d!="function"&&d!==null&&(s in t?t[s]=null:t.hasAttribute(s)&&t.removeAttribute(s)),t.addEventListener(n,o,u);break e}s in t?t[s]=o:o===!0?t.setAttribute(s,""):Wt(t,s,o)}}}function Cn(t,n,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":vt("error",t),vt("load",t);var o=!1,u=!1,d;for(d in s)if(s.hasOwnProperty(d)){var S=s[d];if(S!=null)switch(d){case"src":o=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(a(137,n));default:Gt(t,n,d,S,s,null)}}u&&Gt(t,n,"srcSet",s.srcSet,s,null),o&&Gt(t,n,"src",s.src,s,null);return;case"input":vt("invalid",t);var C=d=S=u=null,k=null,ne=null;for(o in s)if(s.hasOwnProperty(o)){var de=s[o];if(de!=null)switch(o){case"name":u=de;break;case"type":S=de;break;case"checked":k=de;break;case"defaultChecked":ne=de;break;case"value":d=de;break;case"defaultValue":C=de;break;case"children":case"dangerouslySetInnerHTML":if(de!=null)throw Error(a(137,n));break;default:Gt(t,n,o,de,s,null)}}zn(t,d,C,k,ne,S,u,!1);return;case"select":vt("invalid",t),o=S=d=null;for(u in s)if(s.hasOwnProperty(u)&&(C=s[u],C!=null))switch(u){case"value":d=C;break;case"defaultValue":S=C;break;case"multiple":o=C;default:Gt(t,n,u,C,s,null)}n=d,s=S,t.multiple=!!o,n!=null?rn(t,!!o,n,!1):s!=null&&rn(t,!!o,s,!0);return;case"textarea":vt("invalid",t),d=u=o=null;for(S in s)if(s.hasOwnProperty(S)&&(C=s[S],C!=null))switch(S){case"value":o=C;break;case"defaultValue":u=C;break;case"children":d=C;break;case"dangerouslySetInnerHTML":if(C!=null)throw Error(a(91));break;default:Gt(t,n,S,C,s,null)}Oi(t,o,u,d);return;case"option":for(k in s)if(s.hasOwnProperty(k)&&(o=s[k],o!=null))switch(k){case"selected":t.selected=o&&typeof o!="function"&&typeof o!="symbol";break;default:Gt(t,n,k,o,s,null)}return;case"dialog":vt("beforetoggle",t),vt("toggle",t),vt("cancel",t),vt("close",t);break;case"iframe":case"object":vt("load",t);break;case"video":case"audio":for(o=0;o<Uo.length;o++)vt(Uo[o],t);break;case"image":vt("error",t),vt("load",t);break;case"details":vt("toggle",t);break;case"embed":case"source":case"link":vt("error",t),vt("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(ne in s)if(s.hasOwnProperty(ne)&&(o=s[ne],o!=null))switch(ne){case"children":case"dangerouslySetInnerHTML":throw Error(a(137,n));default:Gt(t,n,ne,o,s,null)}return;default:if(gu(n)){for(de in s)s.hasOwnProperty(de)&&(o=s[de],o!==void 0&&ih(t,n,de,o,s,void 0));return}}for(C in s)s.hasOwnProperty(C)&&(o=s[C],o!=null&&Gt(t,n,C,o,s,null))}function aS(t,n,s,o){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,d=null,S=null,C=null,k=null,ne=null,de=null;for(ue in s){var ge=s[ue];if(s.hasOwnProperty(ue)&&ge!=null)switch(ue){case"checked":break;case"value":break;case"defaultValue":k=ge;default:o.hasOwnProperty(ue)||Gt(t,n,ue,null,o,ge)}}for(var re in o){var ue=o[re];if(ge=s[re],o.hasOwnProperty(re)&&(ue!=null||ge!=null))switch(re){case"type":d=ue;break;case"name":u=ue;break;case"checked":ne=ue;break;case"defaultChecked":de=ue;break;case"value":S=ue;break;case"defaultValue":C=ue;break;case"children":case"dangerouslySetInnerHTML":if(ue!=null)throw Error(a(137,n));break;default:ue!==ge&&Gt(t,n,re,ue,o,ge)}}Nn(t,S,C,k,ne,de,d,u);return;case"select":ue=S=C=re=null;for(d in s)if(k=s[d],s.hasOwnProperty(d)&&k!=null)switch(d){case"value":break;case"multiple":ue=k;default:o.hasOwnProperty(d)||Gt(t,n,d,null,o,k)}for(u in o)if(d=o[u],k=s[u],o.hasOwnProperty(u)&&(d!=null||k!=null))switch(u){case"value":re=d;break;case"defaultValue":C=d;break;case"multiple":S=d;default:d!==k&&Gt(t,n,u,d,o,k)}n=C,s=S,o=ue,re!=null?rn(t,!!s,re,!1):!!o!=!!s&&(n!=null?rn(t,!!s,n,!0):rn(t,!!s,s?[]:"",!1));return;case"textarea":ue=re=null;for(C in s)if(u=s[C],s.hasOwnProperty(C)&&u!=null&&!o.hasOwnProperty(C))switch(C){case"value":break;case"children":break;default:Gt(t,n,C,null,o,u)}for(S in o)if(u=o[S],d=s[S],o.hasOwnProperty(S)&&(u!=null||d!=null))switch(S){case"value":re=u;break;case"defaultValue":ue=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(a(91));break;default:u!==d&&Gt(t,n,S,u,o,d)}Fs(t,re,ue);return;case"option":for(var Ge in s)if(re=s[Ge],s.hasOwnProperty(Ge)&&re!=null&&!o.hasOwnProperty(Ge))switch(Ge){case"selected":t.selected=!1;break;default:Gt(t,n,Ge,null,o,re)}for(k in o)if(re=o[k],ue=s[k],o.hasOwnProperty(k)&&re!==ue&&(re!=null||ue!=null))switch(k){case"selected":t.selected=re&&typeof re!="function"&&typeof re!="symbol";break;default:Gt(t,n,k,re,o,ue)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var nt in s)re=s[nt],s.hasOwnProperty(nt)&&re!=null&&!o.hasOwnProperty(nt)&&Gt(t,n,nt,null,o,re);for(ne in o)if(re=o[ne],ue=s[ne],o.hasOwnProperty(ne)&&re!==ue&&(re!=null||ue!=null))switch(ne){case"children":case"dangerouslySetInnerHTML":if(re!=null)throw Error(a(137,n));break;default:Gt(t,n,ne,re,o,ue)}return;default:if(gu(n)){for(var kt in s)re=s[kt],s.hasOwnProperty(kt)&&re!==void 0&&!o.hasOwnProperty(kt)&&ih(t,n,kt,void 0,o,re);for(de in o)re=o[de],ue=s[de],!o.hasOwnProperty(de)||re===ue||re===void 0&&ue===void 0||ih(t,n,de,re,o,ue);return}}for(var K in s)re=s[K],s.hasOwnProperty(K)&&re!=null&&!o.hasOwnProperty(K)&&Gt(t,n,K,null,o,re);for(ge in o)re=o[ge],ue=s[ge],!o.hasOwnProperty(ge)||re===ue||re==null&&ue==null||Gt(t,n,ge,re,o,ue)}function Pg(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function sS(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,s=performance.getEntriesByType("resource"),o=0;o<s.length;o++){var u=s[o],d=u.transferSize,S=u.initiatorType,C=u.duration;if(d&&C&&Pg(S)){for(S=0,C=u.responseEnd,o+=1;o<s.length;o++){var k=s[o],ne=k.startTime;if(ne>C)break;var de=k.transferSize,ge=k.initiatorType;de&&Pg(ge)&&(k=k.responseEnd,S+=de*(k<C?1:(C-ne)/(k-ne)))}if(--o,n+=8*(d+S)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var ah=null,sh=null;function rc(t){return t.nodeType===9?t:t.ownerDocument}function zg(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Bg(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function rh(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var oh=null;function rS(){var t=window.event;return t&&t.type==="popstate"?t===oh?!1:(oh=t,!0):(oh=null,!1)}var Ig=typeof setTimeout=="function"?setTimeout:void 0,oS=typeof clearTimeout=="function"?clearTimeout:void 0,Fg=typeof Promise=="function"?Promise:void 0,lS=typeof queueMicrotask=="function"?queueMicrotask:typeof Fg<"u"?function(t){return Fg.resolve(null).then(t).catch(cS)}:Ig;function cS(t){setTimeout(function(){throw t})}function Ia(t){return t==="head"}function Hg(t,n){var s=n,o=0;do{var u=s.nextSibling;if(t.removeChild(s),u&&u.nodeType===8)if(s=u.data,s==="/$"||s==="/&"){if(o===0){t.removeChild(u),_r(n);return}o--}else if(s==="$"||s==="$?"||s==="$~"||s==="$!"||s==="&")o++;else if(s==="html")Oo(t.ownerDocument.documentElement);else if(s==="head"){s=t.ownerDocument.head,Oo(s);for(var d=s.firstChild;d;){var S=d.nextSibling,C=d.nodeName;d[as]||C==="SCRIPT"||C==="STYLE"||C==="LINK"&&d.rel.toLowerCase()==="stylesheet"||s.removeChild(d),d=S}}else s==="body"&&Oo(t.ownerDocument.body);s=u}while(s);_r(n)}function Vg(t,n){var s=t;t=0;do{var o=s.nextSibling;if(s.nodeType===1?n?(s._stashedDisplay=s.style.display,s.style.display="none"):(s.style.display=s._stashedDisplay||"",s.getAttribute("style")===""&&s.removeAttribute("style")):s.nodeType===3&&(n?(s._stashedText=s.nodeValue,s.nodeValue=""):s.nodeValue=s._stashedText||""),o&&o.nodeType===8)if(s=o.data,s==="/$"){if(t===0)break;t--}else s!=="$"&&s!=="$?"&&s!=="$~"&&s!=="$!"||t++;s=o}while(s)}function lh(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var s=n;switch(n=n.nextSibling,s.nodeName){case"HTML":case"HEAD":case"BODY":lh(s),D(s);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(s.rel.toLowerCase()==="stylesheet")continue}t.removeChild(s)}}function uS(t,n,s,o){for(;t.nodeType===1;){var u=s;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!o&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(o){if(!t[as])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(d=t.getAttribute("rel"),d==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(d!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(d=t.getAttribute("src"),(d!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&d&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var d=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===d)return t}else return t;if(t=di(t.nextSibling),t===null)break}return null}function fS(t,n,s){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!s||(t=di(t.nextSibling),t===null))return null;return t}function Gg(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=di(t.nextSibling),t===null))return null;return t}function ch(t){return t.data==="$?"||t.data==="$~"}function uh(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function hS(t,n){var s=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||s.readyState!=="loading")n();else{var o=function(){n(),s.removeEventListener("DOMContentLoaded",o)};s.addEventListener("DOMContentLoaded",o),t._reactRetry=o}}function di(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var fh=null;function kg(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var s=t.data;if(s==="/$"||s==="/&"){if(n===0)return di(t.nextSibling);n--}else s!=="$"&&s!=="$!"&&s!=="$?"&&s!=="$~"&&s!=="&"||n++}t=t.nextSibling}return null}function jg(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var s=t.data;if(s==="$"||s==="$!"||s==="$?"||s==="$~"||s==="&"){if(n===0)return t;n--}else s!=="/$"&&s!=="/&"||n++}t=t.previousSibling}return null}function Xg(t,n,s){switch(n=rc(s),t){case"html":if(t=n.documentElement,!t)throw Error(a(452));return t;case"head":if(t=n.head,!t)throw Error(a(453));return t;case"body":if(t=n.body,!t)throw Error(a(454));return t;default:throw Error(a(451))}}function Oo(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);D(t)}var pi=new Map,Wg=new Set;function oc(t){return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var la=$.d;$.d={f:dS,r:pS,D:mS,C:gS,L:_S,m:vS,X:yS,S:xS,M:SS};function dS(){var t=la.f(),n=Jl();return t||n}function pS(t){var n=oe(t);n!==null&&n.tag===5&&n.type==="form"?c0(n):la.r(t)}var pr=typeof document>"u"?null:document;function qg(t,n,s){var o=pr;if(o&&typeof n=="string"&&n){var u=yt(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof s=="string"&&(u+='[crossorigin="'+s+'"]'),Wg.has(u)||(Wg.add(u),t={rel:t,crossOrigin:s,href:n},o.querySelector(u)===null&&(n=o.createElement("link"),Cn(n,"link",t),xe(n),o.head.appendChild(n)))}}function mS(t){la.D(t),qg("dns-prefetch",t,null)}function gS(t,n){la.C(t,n),qg("preconnect",t,n)}function _S(t,n,s){la.L(t,n,s);var o=pr;if(o&&t&&n){var u='link[rel="preload"][as="'+yt(n)+'"]';n==="image"&&s&&s.imageSrcSet?(u+='[imagesrcset="'+yt(s.imageSrcSet)+'"]',typeof s.imageSizes=="string"&&(u+='[imagesizes="'+yt(s.imageSizes)+'"]')):u+='[href="'+yt(t)+'"]';var d=u;switch(n){case"style":d=mr(t);break;case"script":d=gr(t)}pi.has(d)||(t=_({rel:"preload",href:n==="image"&&s&&s.imageSrcSet?void 0:t,as:n},s),pi.set(d,t),o.querySelector(u)!==null||n==="style"&&o.querySelector(Po(d))||n==="script"&&o.querySelector(zo(d))||(n=o.createElement("link"),Cn(n,"link",t),xe(n),o.head.appendChild(n)))}}function vS(t,n){la.m(t,n);var s=pr;if(s&&t){var o=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+yt(o)+'"][href="'+yt(t)+'"]',d=u;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":d=gr(t)}if(!pi.has(d)&&(t=_({rel:"modulepreload",href:t},n),pi.set(d,t),s.querySelector(u)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(s.querySelector(zo(d)))return}o=s.createElement("link"),Cn(o,"link",t),xe(o),s.head.appendChild(o)}}}function xS(t,n,s){la.S(t,n,s);var o=pr;if(o&&t){var u=Q(o).hoistableStyles,d=mr(t);n=n||"default";var S=u.get(d);if(!S){var C={loading:0,preload:null};if(S=o.querySelector(Po(d)))C.loading=5;else{t=_({rel:"stylesheet",href:t,"data-precedence":n},s),(s=pi.get(d))&&hh(t,s);var k=S=o.createElement("link");xe(k),Cn(k,"link",t),k._p=new Promise(function(ne,de){k.onload=ne,k.onerror=de}),k.addEventListener("load",function(){C.loading|=1}),k.addEventListener("error",function(){C.loading|=2}),C.loading|=4,lc(S,n,o)}S={type:"stylesheet",instance:S,count:1,state:C},u.set(d,S)}}}function yS(t,n){la.X(t,n);var s=pr;if(s&&t){var o=Q(s).hoistableScripts,u=gr(t),d=o.get(u);d||(d=s.querySelector(zo(u)),d||(t=_({src:t,async:!0},n),(n=pi.get(u))&&dh(t,n),d=s.createElement("script"),xe(d),Cn(d,"link",t),s.head.appendChild(d)),d={type:"script",instance:d,count:1,state:null},o.set(u,d))}}function SS(t,n){la.M(t,n);var s=pr;if(s&&t){var o=Q(s).hoistableScripts,u=gr(t),d=o.get(u);d||(d=s.querySelector(zo(u)),d||(t=_({src:t,async:!0,type:"module"},n),(n=pi.get(u))&&dh(t,n),d=s.createElement("script"),xe(d),Cn(d,"link",t),s.head.appendChild(d)),d={type:"script",instance:d,count:1,state:null},o.set(u,d))}}function Yg(t,n,s,o){var u=(u=ie.current)?oc(u):null;if(!u)throw Error(a(446));switch(t){case"meta":case"title":return null;case"style":return typeof s.precedence=="string"&&typeof s.href=="string"?(n=mr(s.href),s=Q(u).hoistableStyles,o=s.get(n),o||(o={type:"style",instance:null,count:0,state:null},s.set(n,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(s.rel==="stylesheet"&&typeof s.href=="string"&&typeof s.precedence=="string"){t=mr(s.href);var d=Q(u).hoistableStyles,S=d.get(t);if(S||(u=u.ownerDocument||u,S={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},d.set(t,S),(d=u.querySelector(Po(t)))&&!d._p&&(S.instance=d,S.state.loading=5),pi.has(t)||(s={rel:"preload",as:"style",href:s.href,crossOrigin:s.crossOrigin,integrity:s.integrity,media:s.media,hrefLang:s.hrefLang,referrerPolicy:s.referrerPolicy},pi.set(t,s),d||MS(u,t,s,S.state))),n&&o===null)throw Error(a(528,""));return S}if(n&&o!==null)throw Error(a(529,""));return null;case"script":return n=s.async,s=s.src,typeof s=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(n=gr(s),s=Q(u).hoistableScripts,o=s.get(n),o||(o={type:"script",instance:null,count:0,state:null},s.set(n,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(a(444,t))}}function mr(t){return'href="'+yt(t)+'"'}function Po(t){return'link[rel="stylesheet"]['+t+"]"}function Zg(t){return _({},t,{"data-precedence":t.precedence,precedence:null})}function MS(t,n,s,o){t.querySelector('link[rel="preload"][as="style"]['+n+"]")?o.loading=1:(n=t.createElement("link"),o.preload=n,n.addEventListener("load",function(){return o.loading|=1}),n.addEventListener("error",function(){return o.loading|=2}),Cn(n,"link",s),xe(n),t.head.appendChild(n))}function gr(t){return'[src="'+yt(t)+'"]'}function zo(t){return"script[async]"+t}function Kg(t,n,s){if(n.count++,n.instance===null)switch(n.type){case"style":var o=t.querySelector('style[data-href~="'+yt(s.href)+'"]');if(o)return n.instance=o,xe(o),o;var u=_({},s,{"data-href":s.href,"data-precedence":s.precedence,href:null,precedence:null});return o=(t.ownerDocument||t).createElement("style"),xe(o),Cn(o,"style",u),lc(o,s.precedence,t),n.instance=o;case"stylesheet":u=mr(s.href);var d=t.querySelector(Po(u));if(d)return n.state.loading|=4,n.instance=d,xe(d),d;o=Zg(s),(u=pi.get(u))&&hh(o,u),d=(t.ownerDocument||t).createElement("link"),xe(d);var S=d;return S._p=new Promise(function(C,k){S.onload=C,S.onerror=k}),Cn(d,"link",o),n.state.loading|=4,lc(d,s.precedence,t),n.instance=d;case"script":return d=gr(s.src),(u=t.querySelector(zo(d)))?(n.instance=u,xe(u),u):(o=s,(u=pi.get(d))&&(o=_({},s),dh(o,u)),t=t.ownerDocument||t,u=t.createElement("script"),xe(u),Cn(u,"link",o),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(a(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(o=n.instance,n.state.loading|=4,lc(o,s.precedence,t));return n.instance}function lc(t,n,s){for(var o=s.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=o.length?o[o.length-1]:null,d=u,S=0;S<o.length;S++){var C=o[S];if(C.dataset.precedence===n)d=C;else if(d!==u)break}d?d.parentNode.insertBefore(t,d.nextSibling):(n=s.nodeType===9?s.head:s,n.insertBefore(t,n.firstChild))}function hh(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function dh(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var cc=null;function Qg(t,n,s){if(cc===null){var o=new Map,u=cc=new Map;u.set(s,o)}else u=cc,o=u.get(s),o||(o=new Map,u.set(s,o));if(o.has(t))return o;for(o.set(t,null),s=s.getElementsByTagName(t),u=0;u<s.length;u++){var d=s[u];if(!(d[as]||d[cn]||t==="link"&&d.getAttribute("rel")==="stylesheet")&&d.namespaceURI!=="http://www.w3.org/2000/svg"){var S=d.getAttribute(n)||"";S=t+S;var C=o.get(S);C?C.push(d):o.set(S,[d])}}return o}function Jg(t,n,s){t=t.ownerDocument||t,t.head.insertBefore(s,n==="title"?t.querySelector("head > title"):null)}function bS(t,n,s){if(s===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function $g(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function ES(t,n,s,o){if(s.type==="stylesheet"&&(typeof o.media!="string"||matchMedia(o.media).matches!==!1)&&(s.state.loading&4)===0){if(s.instance===null){var u=mr(o.href),d=n.querySelector(Po(u));if(d){n=d._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=uc.bind(t),n.then(t,t)),s.state.loading|=4,s.instance=d,xe(d);return}d=n.ownerDocument||n,o=Zg(o),(u=pi.get(u))&&hh(o,u),d=d.createElement("link"),xe(d);var S=d;S._p=new Promise(function(C,k){S.onload=C,S.onerror=k}),Cn(d,"link",o),s.instance=d}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(s,n),(n=s.state.preload)&&(s.state.loading&3)===0&&(t.count++,s=uc.bind(t),n.addEventListener("load",s),n.addEventListener("error",s))}}var ph=0;function TS(t,n){return t.stylesheets&&t.count===0&&hc(t,t.stylesheets),0<t.count||0<t.imgCount?function(s){var o=setTimeout(function(){if(t.stylesheets&&hc(t,t.stylesheets),t.unsuspend){var d=t.unsuspend;t.unsuspend=null,d()}},6e4+n);0<t.imgBytes&&ph===0&&(ph=62500*sS());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&hc(t,t.stylesheets),t.unsuspend)){var d=t.unsuspend;t.unsuspend=null,d()}},(t.imgBytes>ph?50:800)+n);return t.unsuspend=s,function(){t.unsuspend=null,clearTimeout(o),clearTimeout(u)}}:null}function uc(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)hc(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var fc=null;function hc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,fc=new Map,n.forEach(AS,t),fc=null,uc.call(t))}function AS(t,n){if(!(n.state.loading&4)){var s=fc.get(t);if(s)var o=s.get(null);else{s=new Map,fc.set(t,s);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),d=0;d<u.length;d++){var S=u[d];(S.nodeName==="LINK"||S.getAttribute("media")!=="not all")&&(s.set(S.dataset.precedence,S),o=S)}o&&s.set(null,o)}u=n.instance,S=u.getAttribute("data-precedence"),d=s.get(S)||o,d===o&&s.set(null,u),s.set(S,u),this.count++,o=uc.bind(this),u.addEventListener("load",o),u.addEventListener("error",o),d?d.parentNode.insertBefore(u,d.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var Bo={$$typeof:U,Provider:null,Consumer:null,_currentValue:Y,_currentValue2:Y,_threadCount:0};function wS(t,n,s,o,u,d,S,C,k){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Rt(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Rt(0),this.hiddenUpdates=Rt(null),this.identifierPrefix=o,this.onUncaughtError=u,this.onCaughtError=d,this.onRecoverableError=S,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=k,this.incompleteTransitions=new Map}function e_(t,n,s,o,u,d,S,C,k,ne,de,ge){return t=new wS(t,n,s,S,k,ne,de,ge,C),n=1,d===!0&&(n|=24),d=Kn(3,null,null,n),t.current=d,d.stateNode=t,n=Wu(),n.refCount++,t.pooledCache=n,n.refCount++,d.memoizedState={element:o,isDehydrated:s,cache:n},Ku(d),t}function t_(t){return t?(t=qs,t):qs}function n_(t,n,s,o,u,d){u=t_(u),o.context===null?o.context=u:o.pendingContext=u,o=wa(n),o.payload={element:s},d=d===void 0?null:d,d!==null&&(o.callback=d),s=Ra(t,o,n),s!==null&&(Wn(s,t,n),mo(s,t,n))}function i_(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var s=t.retryLane;t.retryLane=s!==0&&s<n?s:n}}function mh(t,n){i_(t,n),(t=t.alternate)&&i_(t,n)}function a_(t){if(t.tag===13||t.tag===31){var n=cs(t,67108864);n!==null&&Wn(n,t,67108864),mh(t,67108864)}}function s_(t){if(t.tag===13||t.tag===31){var n=ti();n=Bs(n);var s=cs(t,n);s!==null&&Wn(s,t,n),mh(t,n)}}var dc=!0;function RS(t,n,s,o){var u=z.T;z.T=null;var d=$.p;try{$.p=2,gh(t,n,s,o)}finally{$.p=d,z.T=u}}function CS(t,n,s,o){var u=z.T;z.T=null;var d=$.p;try{$.p=8,gh(t,n,s,o)}finally{$.p=d,z.T=u}}function gh(t,n,s,o){if(dc){var u=_h(o);if(u===null)nh(t,n,o,pc,s),o_(t,o);else if(NS(u,t,n,s,o))o.stopPropagation();else if(o_(t,o),n&4&&-1<DS.indexOf(t)){for(;u!==null;){var d=oe(u);if(d!==null)switch(d.tag){case 3:if(d=d.stateNode,d.current.memoizedState.isDehydrated){var S=be(d.pendingLanes);if(S!==0){var C=d;for(C.pendingLanes|=2,C.entangledLanes|=2;S;){var k=1<<31-ze(S);C.entanglements[1]|=k,S&=~k}Ii(d),(Lt&6)===0&&(Kl=w()+500,No(0))}}break;case 31:case 13:C=cs(d,2),C!==null&&Wn(C,d,2),Jl(),mh(d,2)}if(d=_h(o),d===null&&nh(t,n,o,pc,s),d===u)break;u=d}u!==null&&o.stopPropagation()}else nh(t,n,o,null,s)}}function _h(t){return t=vu(t),vh(t)}var pc=null;function vh(t){if(pc=null,t=Z(t),t!==null){var n=c(t);if(n===null)t=null;else{var s=n.tag;if(s===13){if(t=f(n),t!==null)return t;t=null}else if(s===31){if(t=h(n),t!==null)return t;t=null}else if(s===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return pc=t,null}function r_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(ae()){case pe:return 2;case Se:return 8;case he:case Ze:return 32;case Re:return 268435456;default:return 32}default:return 32}}var xh=!1,Fa=null,Ha=null,Va=null,Io=new Map,Fo=new Map,Ga=[],DS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function o_(t,n){switch(t){case"focusin":case"focusout":Fa=null;break;case"dragenter":case"dragleave":Ha=null;break;case"mouseover":case"mouseout":Va=null;break;case"pointerover":case"pointerout":Io.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Fo.delete(n.pointerId)}}function Ho(t,n,s,o,u,d){return t===null||t.nativeEvent!==d?(t={blockedOn:n,domEventName:s,eventSystemFlags:o,nativeEvent:d,targetContainers:[u]},n!==null&&(n=oe(n),n!==null&&a_(n)),t):(t.eventSystemFlags|=o,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function NS(t,n,s,o,u){switch(n){case"focusin":return Fa=Ho(Fa,t,n,s,o,u),!0;case"dragenter":return Ha=Ho(Ha,t,n,s,o,u),!0;case"mouseover":return Va=Ho(Va,t,n,s,o,u),!0;case"pointerover":var d=u.pointerId;return Io.set(d,Ho(Io.get(d)||null,t,n,s,o,u)),!0;case"gotpointercapture":return d=u.pointerId,Fo.set(d,Ho(Fo.get(d)||null,t,n,s,o,u)),!0}return!1}function l_(t){var n=Z(t.target);if(n!==null){var s=c(n);if(s!==null){if(n=s.tag,n===13){if(n=f(s),n!==null){t.blockedOn=n,Qr(t.priority,function(){s_(s)});return}}else if(n===31){if(n=h(s),n!==null){t.blockedOn=n,Qr(t.priority,function(){s_(s)});return}}else if(n===3&&s.stateNode.current.memoizedState.isDehydrated){t.blockedOn=s.tag===3?s.stateNode.containerInfo:null;return}}}t.blockedOn=null}function mc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var s=_h(t.nativeEvent);if(s===null){s=t.nativeEvent;var o=new s.constructor(s.type,s);_u=o,s.target.dispatchEvent(o),_u=null}else return n=oe(s),n!==null&&a_(n),t.blockedOn=s,!1;n.shift()}return!0}function c_(t,n,s){mc(t)&&s.delete(n)}function US(){xh=!1,Fa!==null&&mc(Fa)&&(Fa=null),Ha!==null&&mc(Ha)&&(Ha=null),Va!==null&&mc(Va)&&(Va=null),Io.forEach(c_),Fo.forEach(c_)}function gc(t,n){t.blockedOn===n&&(t.blockedOn=null,xh||(xh=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,US)))}var _c=null;function u_(t){_c!==t&&(_c=t,r.unstable_scheduleCallback(r.unstable_NormalPriority,function(){_c===t&&(_c=null);for(var n=0;n<t.length;n+=3){var s=t[n],o=t[n+1],u=t[n+2];if(typeof o!="function"){if(vh(o||s)===null)continue;break}var d=oe(s);d!==null&&(t.splice(n,3),n-=3,_f(d,{pending:!0,data:u,method:s.method,action:o},o,u))}}))}function _r(t){function n(k){return gc(k,t)}Fa!==null&&gc(Fa,t),Ha!==null&&gc(Ha,t),Va!==null&&gc(Va,t),Io.forEach(n),Fo.forEach(n);for(var s=0;s<Ga.length;s++){var o=Ga[s];o.blockedOn===t&&(o.blockedOn=null)}for(;0<Ga.length&&(s=Ga[0],s.blockedOn===null);)l_(s),s.blockedOn===null&&Ga.shift();if(s=(t.ownerDocument||t).$$reactFormReplay,s!=null)for(o=0;o<s.length;o+=3){var u=s[o],d=s[o+1],S=u[En]||null;if(typeof d=="function")S||u_(s);else if(S){var C=null;if(d&&d.hasAttribute("formAction")){if(u=d,S=d[En]||null)C=S.formAction;else if(vh(u)!==null)continue}else C=S.action;typeof C=="function"?s[o+1]=C:(s.splice(o,3),o-=3),u_(s)}}}function f_(){function t(d){d.canIntercept&&d.info==="react-transition"&&d.intercept({handler:function(){return new Promise(function(S){return u=S})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),o||setTimeout(s,20)}function s(){if(!o&&!navigation.transition){var d=navigation.currentEntry;d&&d.url!=null&&navigation.navigate(d.url,{state:d.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var o=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(s,100),function(){o=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function yh(t){this._internalRoot=t}vc.prototype.render=yh.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(a(409));var s=n.current,o=ti();n_(s,o,t,n,null,null)},vc.prototype.unmount=yh.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;n_(t.current,2,null,t,null,null),Jl(),n[ya]=null}};function vc(t){this._internalRoot=t}vc.prototype.unstable_scheduleHydration=function(t){if(t){var n=is();t={blockedOn:null,target:t,priority:n};for(var s=0;s<Ga.length&&n!==0&&n<Ga[s].priority;s++);Ga.splice(s,0,t),s===0&&l_(t)}};var h_=e.version;if(h_!=="19.2.8")throw Error(a(527,h_,"19.2.8"));$.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(a(188)):(t=Object.keys(t).join(","),Error(a(268,t)));return t=p(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var LS={bundleType:0,version:"19.2.8",rendererPackageName:"react-dom",currentDispatcherRef:z,reconcilerVersion:"19.2.8"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var xc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!xc.isDisabled&&xc.supportsFiber)try{Ee=xc.inject(LS),Ce=xc}catch{}}return Go.createRoot=function(t,n){if(!l(t))throw Error(a(299));var s=!1,o="",u=x0,d=y0,S=S0;return n!=null&&(n.unstable_strictMode===!0&&(s=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(d=n.onCaughtError),n.onRecoverableError!==void 0&&(S=n.onRecoverableError)),n=e_(t,1,!1,null,null,s,o,null,u,d,S,f_),t[ya]=n.current,th(t),new yh(n)},Go.hydrateRoot=function(t,n,s){if(!l(t))throw Error(a(299));var o=!1,u="",d=x0,S=y0,C=S0,k=null;return s!=null&&(s.unstable_strictMode===!0&&(o=!0),s.identifierPrefix!==void 0&&(u=s.identifierPrefix),s.onUncaughtError!==void 0&&(d=s.onUncaughtError),s.onCaughtError!==void 0&&(S=s.onCaughtError),s.onRecoverableError!==void 0&&(C=s.onRecoverableError),s.formState!==void 0&&(k=s.formState)),n=e_(t,1,!0,n,s??null,o,u,k,d,S,C,f_),n.context=t_(null),s=n.current,o=ti(),o=Bs(o),u=wa(o),u.callback=null,Ra(s,u,o),s=o,n.current.lanes=s,Pn(n,s),Ii(n),t[ya]=n.current,th(t),new vc(n)},Go.version="19.2.8",Go}var M_;function kS(){if(M_)return bh.exports;M_=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(e){console.error(e)}}return r(),bh.exports=GS(),bh.exports}var jS=kS();function XS(){bt.useLayoutEffect(()=>{const r=document.querySelector("#root header"),e=[...document.querySelectorAll("#root main > section, #root footer, .demo-end")],i=()=>r.getBoundingClientRect().bottom;let a=innerWidth,l=innerHeight,c,f=0,h=0,m=0,p=!1;function v(){if(p||a!==innerWidth||l!==innerHeight)return;const g=i();if(c=e.find(U=>U.getBoundingClientRect().bottom>g)||e.at(-1),c.id==="faq"){const U=[...c.querySelectorAll("[data-question]")].find(N=>{const V=N.getBoundingClientRect();return V.top<=g&&V.bottom>g});U&&(c=U)}const O=c.getBoundingClientRect();f=Math.max(0,Math.min(1,(g-O.top)/Math.max(1,O.height)))}function _(){if(!(c!=null&&c.isConnected))return;const g=c.getBoundingClientRect(),O=g.top+f*g.height-i();Math.abs(O)>1&&window.scrollBy({top:O,behavior:"instant"})}function x(){cancelAnimationFrame(h),clearTimeout(m),p=!1}function y(){const g=a!==innerWidth||a>l!=innerWidth>innerHeight;if(a=innerWidth,l=innerHeight,!g&&!p){v();return}x(),p=!0,h=requestAnimationFrame(_),m=setTimeout(()=>{_(),p=!1,v()},180)}const E=new AbortController,T={passive:!0,signal:E.signal};window.addEventListener("scroll",v,T),window.addEventListener("resize",y,T);for(const g of["pointerdown","wheel","keydown"])window.addEventListener(g,x,T);const M=new ResizeObserver(v);return M.observe(document.querySelector("#root main")),v(),()=>{E.abort(),x(),M.disconnect()}},[])}/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xv=(...r)=>r.filter((e,i,a)=>!!e&&e.trim()!==""&&a.indexOf(e)===i).join(" ").trim();/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WS=r=>r.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qS=r=>r.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,i,a)=>a?a.toUpperCase():i.toLowerCase());/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b_=r=>{const e=qS(r);return e.charAt(0).toUpperCase()+e.slice(1)};/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var wh={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YS=r=>{for(const e in r)if(e.startsWith("aria-")||e==="role"||e==="title")return!0;return!1},ZS=bt.createContext({}),KS=()=>bt.useContext(ZS),QS=bt.forwardRef(({color:r,size:e,strokeWidth:i,absoluteStrokeWidth:a,className:l="",children:c,iconNode:f,...h},m)=>{const{size:p=24,strokeWidth:v=2,absoluteStrokeWidth:_=!1,color:x="currentColor",className:y=""}=KS()??{},E=a??_?Number(i??v)*24/Number(e??p):i??v;return bt.createElement("svg",{ref:m,...wh,width:e??p??wh.width,height:e??p??wh.height,stroke:r??x,strokeWidth:E,className:Xv("lucide",y,l),...!c&&!YS(h)&&{"aria-hidden":"true"},...h},[...f.map(([T,M])=>bt.createElement(T,M)),...Array.isArray(c)?c:[c]])});/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yt=(r,e)=>{const i=bt.forwardRef(({className:a,...l},c)=>bt.createElement(QS,{ref:c,iconNode:e,className:Xv(`lucide-${WS(b_(r))}`,`lucide-${r}`,a),...l}));return i.displayName=b_(r),i};/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JS=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]],$S=Yt("activity",JS);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eM=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],Wv=Yt("arrow-left",eM);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tM=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",key:"hh9hay"}],["path",{d:"m3.3 7 8.7 5 8.7-5",key:"g66t2b"}],["path",{d:"M12 22V12",key:"d0xqtd"}]],sp=Yt("box",tM);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nM=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],rp=Yt("check",nM);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iM=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],aM=Yt("chevron-down",iM);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sM=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],rM=Yt("chevron-right",sM);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oM=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],fd=Yt("circle-check",oM);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lM=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]],cM=Yt("circle-question-mark",lM);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uM=[["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M17 20v2",key:"1rnc9c"}],["path",{d:"M17 2v2",key:"11trls"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M2 17h2",key:"7oei6x"}],["path",{d:"M2 7h2",key:"asdhe0"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"M20 17h2",key:"1fpfkl"}],["path",{d:"M20 7h2",key:"1o8tra"}],["path",{d:"M7 20v2",key:"4gnj0m"}],["path",{d:"M7 2v2",key:"1i4yhu"}],["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2",key:"1vbyd7"}],["rect",{x:"8",y:"8",width:"8",height:"8",rx:"1",key:"z9xiuo"}]],fM=Yt("cpu",uM);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hM=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],op=Yt("download",hM);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dM=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],qv=Yt("eye",dM);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pM=[["circle",{cx:"6",cy:"15",r:"4",key:"vux9w4"}],["circle",{cx:"18",cy:"15",r:"4",key:"18o8ve"}],["path",{d:"M14 15a2 2 0 0 0-2-2 2 2 0 0 0-2 2",key:"1ag4bs"}],["path",{d:"M2.5 13 5 7c.7-1.3 1.4-2 3-2",key:"1hm1gs"}],["path",{d:"M21.5 13 19 7c-.7-1.3-1.5-2-3-2",key:"1r31ai"}]],mM=Yt("glasses",pM);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gM=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]],_M=Yt("globe",gM);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vM=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],xM=Yt("layers",vM);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yM=[["path",{d:"M4 5h16",key:"1tepv9"}],["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 19h16",key:"1djgab"}]],SM=Yt("menu",yM);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MM=[["path",{d:"M5 12h14",key:"1ays0h"}]],bM=Yt("minus",MM);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const EM=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1",key:"kaeet6"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1",key:"1wsw3u"}]],TM=Yt("pause",EM);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AM=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],wM=Yt("play",AM);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RM=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],CM=Yt("plus",RM);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DM=[["path",{d:"M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z",key:"rib7q0"}],["path",{d:"M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z",key:"1ymkrd"}]],NM=Yt("quote",DM);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const UM=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],LM=Yt("rotate-ccw",UM);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OM=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],PM=Yt("shield-check",OM);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zM=[["path",{d:"M10 8h4",key:"1sr2af"}],["path",{d:"M12 21v-9",key:"17s77i"}],["path",{d:"M12 8V3",key:"13r4qs"}],["path",{d:"M17 16h4",key:"h1uq16"}],["path",{d:"M19 12V3",key:"o1uvq1"}],["path",{d:"M19 21v-5",key:"qua636"}],["path",{d:"M3 14h4",key:"bcjad9"}],["path",{d:"M5 10V3",key:"cb8scm"}],["path",{d:"M5 21v-7",key:"1w1uti"}]],BM=Yt("sliders-vertical",zM);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IM=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],lp=Yt("sparkles",IM);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FM=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]],HM=Yt("star",FM);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VM=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],GM=Yt("x",VM);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kM=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]],jM=Yt("zap",kM);function XM(){const[r,e]=bt.useState(!1);return R.jsxs("header",{className:"sticky top-0 z-50 glass-cyber border-b border-emerald-500/10 bg-[#050811]/85 backdrop-blur-xl",children:[R.jsx("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",children:R.jsxs("div",{className:"flex items-center justify-between h-20",children:[R.jsxs("div",{className:"flex items-center space-x-3",children:[R.jsx("div",{className:"w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 via-teal-400 to-cyan-500 p-0.5 shadow-lg shadow-emerald-500/20",children:R.jsx("div",{className:"w-full h-full bg-[#050811] rounded-[10px] flex items-center justify-center",children:R.jsx(sp,{className:"w-5 h-5 text-emerald-400 animate-pulse"})})}),R.jsxs("div",{children:[R.jsxs("div",{className:"flex items-center space-x-2",children:[R.jsxs("span",{className:"font-bold text-xl tracking-tight text-white font-heading",children:["Hyper",R.jsx("span",{className:"text-emerald-400",children:"Render"})]}),R.jsx("span",{className:"hidden sm:inline text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/30",children:"Studio demo"})]}),R.jsx("p",{className:"text-xs text-slate-400 hidden sm:block",children:"Interactive 3D portfolio"})]})]}),R.jsxs("nav",{className:"hidden xl:flex items-center space-x-7 text-sm font-medium text-slate-300",children:[R.jsx("a",{href:"#playground",className:"hover:text-emerald-400 transition-colors",children:"3D Studio"}),R.jsx("a",{href:"#features",className:"hover:text-emerald-400 transition-colors",children:"Features"}),R.jsx("a",{href:"#gallery",className:"hover:text-emerald-400 transition-colors",children:"Asset Library"}),R.jsx("a",{href:"#pricing",className:"hover:text-emerald-400 transition-colors",children:"Pricing"}),R.jsx("a",{href:"#faq",className:"hover:text-emerald-400 transition-colors",children:"FAQ"}),R.jsxs("a",{href:"../index.html",className:"inline-flex items-center space-x-1.5 text-amber-400 hover:text-amber-300 font-semibold px-3 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/20 transition-all hover:bg-amber-500/20",children:[R.jsx(Wv,{className:"w-4 h-4"}),R.jsx("span",{children:"Portfolio"})]})]}),R.jsx("div",{className:"hidden xl:flex items-center space-x-4",children:R.jsxs("a",{href:"#playground",className:"relative inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white transition-all bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 rounded-xl shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:scale-[1.02] active:scale-[0.98]",children:[R.jsx(lp,{className:"w-4 h-4 mr-2"}),R.jsx("span",{children:"Open demo studio"}),R.jsx(rM,{className:"w-4 h-4 ml-1"})]})}),R.jsxs("div",{className:"xl:hidden flex items-center space-x-3",children:[R.jsx("a",{href:"../index.html",className:"text-xs font-semibold px-2.5 py-1.5 rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/20",children:"← Portfolio"}),R.jsx("button",{"aria-label":"Navigation menu","aria-controls":"mobile-nav","aria-expanded":r,onClick:()=>e(!r),className:"p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900 focus:outline-none",children:r?R.jsx(GM,{className:"w-6 h-6"}):R.jsx(SM,{className:"w-6 h-6"})})]})]})}),r&&R.jsxs("div",{id:"mobile-nav",className:"xl:hidden absolute inset-x-0 top-full max-h-[calc(100dvh-80px)] overflow-auto glass-cyber border-t border-emerald-500/10 px-4 pt-3 pb-6 space-y-3",children:[R.jsx("a",{href:"#playground",onClick:()=>e(!1),className:"block py-2 text-slate-300 hover:text-emerald-400",children:"3D Studio"}),R.jsx("a",{href:"#features",onClick:()=>e(!1),className:"block py-2 text-slate-300 hover:text-emerald-400",children:"Features"}),R.jsx("a",{href:"#gallery",onClick:()=>e(!1),className:"block py-2 text-slate-300 hover:text-emerald-400",children:"Asset Library"}),R.jsx("a",{href:"#pricing",onClick:()=>e(!1),className:"block py-2 text-slate-300 hover:text-emerald-400",children:"Pricing"}),R.jsx("a",{href:"#faq",onClick:()=>e(!1),className:"block py-2 text-slate-300 hover:text-emerald-400",children:"FAQ"}),R.jsx("div",{className:"pt-2",children:R.jsx("a",{href:"#playground",onClick:()=>e(!1),className:"w-full inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-xl",children:"Open demo studio"})})]})]})}const WM="modulepreload",qM=function(r,e){return new URL(r,e).href},E_={},YM=function(e,i,a){let l=Promise.resolve();if(i&&i.length>0){let f=function(v){return Promise.all(v.map(_=>Promise.resolve(_).then(x=>({status:"fulfilled",value:x}),x=>({status:"rejected",reason:x}))))};const h=document.getElementsByTagName("link"),m=document.querySelector("meta[property=csp-nonce]"),p=(m==null?void 0:m.nonce)||(m==null?void 0:m.getAttribute("nonce"));l=f(i.map(v=>{if(v=qM(v,a),v in E_)return;E_[v]=!0;const _=v.endsWith(".css"),x=_?'[rel="stylesheet"]':"";if(!!a)for(let T=h.length-1;T>=0;T--){const M=h[T];if(M.href===v&&(!_||M.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${v}"]${x}`))return;const E=document.createElement("link");if(E.rel=_?"stylesheet":WM,_||(E.as="script"),E.crossOrigin="",E.href=v,p&&E.setAttribute("nonce",p),document.head.appendChild(E),_)return new Promise((T,M)=>{E.addEventListener("load",T),E.addEventListener("error",()=>M(new Error(`Unable to preload CSS for ${v}`)))})}))}function c(f){const h=new Event("vite:preloadError",{cancelable:!0});if(h.payload=f,window.dispatchEvent(h),!h.defaultPrevented)throw f}return l.then(f=>{for(const h of f||[])h.status==="rejected"&&c(h.reason);return e().catch(c)})};/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const cp="180",ZM=0,T_=1,KM=2,Yv=1,QM=2,ma=3,$a=0,Hn=1,ga=2,Qa=0,Br=1,A_=2,w_=3,R_=4,JM=5,Ds=100,$M=101,e1=102,t1=103,n1=104,i1=200,a1=201,s1=202,r1=203,hd=204,dd=205,o1=206,l1=207,c1=208,u1=209,f1=210,h1=211,d1=212,p1=213,m1=214,pd=0,md=1,gd=2,Fr=3,_d=4,vd=5,xd=6,yd=7,up=0,g1=1,_1=2,Ja=0,v1=1,x1=2,y1=3,Zv=4,S1=5,M1=6,b1=7,C_="attached",E1="detached",Kv=300,Hr=301,Vr=302,Sd=303,Md=304,ou=306,bd=1e3,Us=1001,Ed=1002,si=1003,T1=1004,yc=1005,Vi=1006,Rh=1007,Ls=1008,ki=1009,Qv=1010,Jv=1011,nl=1012,fp=1013,Os=1014,Ci=1015,ll=1016,hp=1017,dp=1018,il=1020,$v=35902,ex=35899,tx=1021,nx=1022,vi=1023,al=1026,sl=1027,pp=1028,mp=1029,ix=1030,gp=1031,_p=1033,Yc=33776,Zc=33777,Kc=33778,Qc=33779,Td=35840,Ad=35841,wd=35842,Rd=35843,Cd=36196,Dd=37492,Nd=37496,Ud=37808,Ld=37809,Od=37810,Pd=37811,zd=37812,Bd=37813,Id=37814,Fd=37815,Hd=37816,Vd=37817,Gd=37818,kd=37819,jd=37820,Xd=37821,Wd=36492,qd=36494,Yd=36495,Zd=36283,Kd=36284,Qd=36285,Jd=36286,$c=2300,$d=2301,Ch=2302,D_=2400,N_=2401,U_=2402,A1=2500,rR=0,oR=1,lR=2,w1=3200,R1=3201,vp=0,C1=1,Ka="",_i="srgb",Gr="srgb-linear",eu="linear",jt="srgb",vr=7680,L_=519,D1=512,N1=513,U1=514,ax=515,L1=516,O1=517,P1=518,z1=519,ep=35044,O_="300 es",Gi=2e3,tu=2001;class Xr{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const a=this._listeners;a[e]===void 0&&(a[e]=[]),a[e].indexOf(i)===-1&&a[e].push(i)}hasEventListener(e,i){const a=this._listeners;return a===void 0?!1:a[e]!==void 0&&a[e].indexOf(i)!==-1}removeEventListener(e,i){const a=this._listeners;if(a===void 0)return;const l=a[e];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const a=i[e.type];if(a!==void 0){e.target=this;const l=a.slice(0);for(let c=0,f=l.length;c<f;c++)l[c].call(this,e);e.target=null}}}const Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let P_=1234567;const el=Math.PI/180,kr=180/Math.PI;function Di(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,a=Math.random()*4294967295|0;return(Ln[r&255]+Ln[r>>8&255]+Ln[r>>16&255]+Ln[r>>24&255]+"-"+Ln[e&255]+Ln[e>>8&255]+"-"+Ln[e>>16&15|64]+Ln[e>>24&255]+"-"+Ln[i&63|128]+Ln[i>>8&255]+"-"+Ln[i>>16&255]+Ln[i>>24&255]+Ln[a&255]+Ln[a>>8&255]+Ln[a>>16&255]+Ln[a>>24&255]).toLowerCase()}function xt(r,e,i){return Math.max(e,Math.min(i,r))}function xp(r,e){return(r%e+e)%e}function B1(r,e,i,a,l){return a+(r-e)*(l-a)/(i-e)}function I1(r,e,i){return r!==e?(i-r)/(e-r):0}function tl(r,e,i){return(1-i)*r+i*e}function F1(r,e,i,a){return tl(r,e,1-Math.exp(-i*a))}function H1(r,e=1){return e-Math.abs(xp(r,e*2)-e)}function V1(r,e,i){return r<=e?0:r>=i?1:(r=(r-e)/(i-e),r*r*(3-2*r))}function G1(r,e,i){return r<=e?0:r>=i?1:(r=(r-e)/(i-e),r*r*r*(r*(r*6-15)+10))}function k1(r,e){return r+Math.floor(Math.random()*(e-r+1))}function j1(r,e){return r+Math.random()*(e-r)}function X1(r){return r*(.5-Math.random())}function W1(r){r!==void 0&&(P_=r);let e=P_+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function q1(r){return r*el}function Y1(r){return r*kr}function Z1(r){return(r&r-1)===0&&r!==0}function K1(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Q1(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function J1(r,e,i,a,l){const c=Math.cos,f=Math.sin,h=c(i/2),m=f(i/2),p=c((e+a)/2),v=f((e+a)/2),_=c((e-a)/2),x=f((e-a)/2),y=c((a-e)/2),E=f((a-e)/2);switch(l){case"XYX":r.set(h*v,m*_,m*x,h*p);break;case"YZY":r.set(m*x,h*v,m*_,h*p);break;case"ZXZ":r.set(m*_,m*x,h*v,h*p);break;case"XZX":r.set(h*v,m*E,m*y,h*p);break;case"YXY":r.set(m*y,h*v,m*E,h*p);break;case"ZYZ":r.set(m*E,m*y,h*v,h*p);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function wi(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Ht(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const z_={DEG2RAD:el,RAD2DEG:kr,generateUUID:Di,clamp:xt,euclideanModulo:xp,mapLinear:B1,inverseLerp:I1,lerp:tl,damp:F1,pingpong:H1,smoothstep:V1,smootherstep:G1,randInt:k1,randFloat:j1,randFloatSpread:X1,seededRandom:W1,degToRad:q1,radToDeg:Y1,isPowerOfTwo:Z1,ceilPowerOfTwo:K1,floorPowerOfTwo:Q1,setQuaternionFromProperEuler:J1,normalize:Ht,denormalize:wi};class At{constructor(e=0,i=0){At.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,a=this.y,l=e.elements;return this.x=l[0]*i+l[3]*a+l[6],this.y=l[1]*i+l[4]*a+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=xt(this.x,e.x,i.x),this.y=xt(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=xt(this.x,e,i),this.y=xt(this.y,e,i),this}clampLength(e,i){const a=this.length();return this.divideScalar(a||1).multiplyScalar(xt(a,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const a=this.dot(e)/i;return Math.acos(xt(a,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,a=this.y-e.y;return i*i+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,a){return this.x=e.x+(i.x-e.x)*a,this.y=e.y+(i.y-e.y)*a,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const a=Math.cos(i),l=Math.sin(i),c=this.x-e.x,f=this.y-e.y;return this.x=c*a-f*l+e.x,this.y=c*l+f*a+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Wr{constructor(e=0,i=0,a=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=a,this._w=l}static slerpFlat(e,i,a,l,c,f,h){let m=a[l+0],p=a[l+1],v=a[l+2],_=a[l+3];const x=c[f+0],y=c[f+1],E=c[f+2],T=c[f+3];if(h===0){e[i+0]=m,e[i+1]=p,e[i+2]=v,e[i+3]=_;return}if(h===1){e[i+0]=x,e[i+1]=y,e[i+2]=E,e[i+3]=T;return}if(_!==T||m!==x||p!==y||v!==E){let M=1-h;const g=m*x+p*y+v*E+_*T,O=g>=0?1:-1,U=1-g*g;if(U>Number.EPSILON){const V=Math.sqrt(U),H=Math.atan2(V,g*O);M=Math.sin(M*H)/V,h=Math.sin(h*H)/V}const N=h*O;if(m=m*M+x*N,p=p*M+y*N,v=v*M+E*N,_=_*M+T*N,M===1-h){const V=1/Math.sqrt(m*m+p*p+v*v+_*_);m*=V,p*=V,v*=V,_*=V}}e[i]=m,e[i+1]=p,e[i+2]=v,e[i+3]=_}static multiplyQuaternionsFlat(e,i,a,l,c,f){const h=a[l],m=a[l+1],p=a[l+2],v=a[l+3],_=c[f],x=c[f+1],y=c[f+2],E=c[f+3];return e[i]=h*E+v*_+m*y-p*x,e[i+1]=m*E+v*x+p*_-h*y,e[i+2]=p*E+v*y+h*x-m*_,e[i+3]=v*E-h*_-m*x-p*y,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,a,l){return this._x=e,this._y=i,this._z=a,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const a=e._x,l=e._y,c=e._z,f=e._order,h=Math.cos,m=Math.sin,p=h(a/2),v=h(l/2),_=h(c/2),x=m(a/2),y=m(l/2),E=m(c/2);switch(f){case"XYZ":this._x=x*v*_+p*y*E,this._y=p*y*_-x*v*E,this._z=p*v*E+x*y*_,this._w=p*v*_-x*y*E;break;case"YXZ":this._x=x*v*_+p*y*E,this._y=p*y*_-x*v*E,this._z=p*v*E-x*y*_,this._w=p*v*_+x*y*E;break;case"ZXY":this._x=x*v*_-p*y*E,this._y=p*y*_+x*v*E,this._z=p*v*E+x*y*_,this._w=p*v*_-x*y*E;break;case"ZYX":this._x=x*v*_-p*y*E,this._y=p*y*_+x*v*E,this._z=p*v*E-x*y*_,this._w=p*v*_+x*y*E;break;case"YZX":this._x=x*v*_+p*y*E,this._y=p*y*_+x*v*E,this._z=p*v*E-x*y*_,this._w=p*v*_-x*y*E;break;case"XZY":this._x=x*v*_-p*y*E,this._y=p*y*_-x*v*E,this._z=p*v*E+x*y*_,this._w=p*v*_+x*y*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+f)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const a=i/2,l=Math.sin(a);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(a),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,a=i[0],l=i[4],c=i[8],f=i[1],h=i[5],m=i[9],p=i[2],v=i[6],_=i[10],x=a+h+_;if(x>0){const y=.5/Math.sqrt(x+1);this._w=.25/y,this._x=(v-m)*y,this._y=(c-p)*y,this._z=(f-l)*y}else if(a>h&&a>_){const y=2*Math.sqrt(1+a-h-_);this._w=(v-m)/y,this._x=.25*y,this._y=(l+f)/y,this._z=(c+p)/y}else if(h>_){const y=2*Math.sqrt(1+h-a-_);this._w=(c-p)/y,this._x=(l+f)/y,this._y=.25*y,this._z=(m+v)/y}else{const y=2*Math.sqrt(1+_-a-h);this._w=(f-l)/y,this._x=(c+p)/y,this._y=(m+v)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let a=e.dot(i)+1;return a<1e-8?(a=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=a):(this._x=0,this._y=-e.z,this._z=e.y,this._w=a)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=a),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xt(this.dot(e),-1,1)))}rotateTowards(e,i){const a=this.angleTo(e);if(a===0)return this;const l=Math.min(1,i/a);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const a=e._x,l=e._y,c=e._z,f=e._w,h=i._x,m=i._y,p=i._z,v=i._w;return this._x=a*v+f*h+l*p-c*m,this._y=l*v+f*m+c*h-a*p,this._z=c*v+f*p+a*m-l*h,this._w=f*v-a*h-l*m-c*p,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const a=this._x,l=this._y,c=this._z,f=this._w;let h=f*e._w+a*e._x+l*e._y+c*e._z;if(h<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,h=-h):this.copy(e),h>=1)return this._w=f,this._x=a,this._y=l,this._z=c,this;const m=1-h*h;if(m<=Number.EPSILON){const y=1-i;return this._w=y*f+i*this._w,this._x=y*a+i*this._x,this._y=y*l+i*this._y,this._z=y*c+i*this._z,this.normalize(),this}const p=Math.sqrt(m),v=Math.atan2(p,h),_=Math.sin((1-i)*v)/p,x=Math.sin(i*v)/p;return this._w=f*_+this._w*x,this._x=a*_+this._x*x,this._y=l*_+this._y*x,this._z=c*_+this._z*x,this._onChangeCallback(),this}slerpQuaternions(e,i,a){return this.copy(e).slerp(i,a)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),a=Math.random(),l=Math.sqrt(1-a),c=Math.sqrt(a);return this.set(l*Math.sin(e),l*Math.cos(e),c*Math.sin(i),c*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class q{constructor(e=0,i=0,a=0){q.prototype.isVector3=!0,this.x=e,this.y=i,this.z=a}set(e,i,a){return a===void 0&&(a=this.z),this.x=e,this.y=i,this.z=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(B_.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(B_.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,a=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[3]*a+c[6]*l,this.y=c[1]*i+c[4]*a+c[7]*l,this.z=c[2]*i+c[5]*a+c[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,a=this.y,l=this.z,c=e.elements,f=1/(c[3]*i+c[7]*a+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*a+c[8]*l+c[12])*f,this.y=(c[1]*i+c[5]*a+c[9]*l+c[13])*f,this.z=(c[2]*i+c[6]*a+c[10]*l+c[14])*f,this}applyQuaternion(e){const i=this.x,a=this.y,l=this.z,c=e.x,f=e.y,h=e.z,m=e.w,p=2*(f*l-h*a),v=2*(h*i-c*l),_=2*(c*a-f*i);return this.x=i+m*p+f*_-h*v,this.y=a+m*v+h*p-c*_,this.z=l+m*_+c*v-f*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,a=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[4]*a+c[8]*l,this.y=c[1]*i+c[5]*a+c[9]*l,this.z=c[2]*i+c[6]*a+c[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=xt(this.x,e.x,i.x),this.y=xt(this.y,e.y,i.y),this.z=xt(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=xt(this.x,e,i),this.y=xt(this.y,e,i),this.z=xt(this.z,e,i),this}clampLength(e,i){const a=this.length();return this.divideScalar(a||1).multiplyScalar(xt(a,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,a){return this.x=e.x+(i.x-e.x)*a,this.y=e.y+(i.y-e.y)*a,this.z=e.z+(i.z-e.z)*a,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const a=e.x,l=e.y,c=e.z,f=i.x,h=i.y,m=i.z;return this.x=l*m-c*h,this.y=c*f-a*m,this.z=a*h-l*f,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const a=e.dot(this)/i;return this.copy(e).multiplyScalar(a)}projectOnPlane(e){return Dh.copy(this).projectOnVector(e),this.sub(Dh)}reflect(e){return this.sub(Dh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const a=this.dot(e)/i;return Math.acos(xt(a,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,a=this.y-e.y,l=this.z-e.z;return i*i+a*a+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,a){const l=Math.sin(i)*e;return this.x=l*Math.sin(a),this.y=Math.cos(i)*e,this.z=l*Math.cos(a),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,a){return this.x=e*Math.sin(i),this.y=a,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),a=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=a,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,a=Math.sqrt(1-i*i);return this.x=a*Math.cos(e),this.y=i,this.z=a*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Dh=new q,B_=new Wr;class ht{constructor(e,i,a,l,c,f,h,m,p){ht.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,a,l,c,f,h,m,p)}set(e,i,a,l,c,f,h,m,p){const v=this.elements;return v[0]=e,v[1]=l,v[2]=h,v[3]=i,v[4]=c,v[5]=m,v[6]=a,v[7]=f,v[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,a=e.elements;return i[0]=a[0],i[1]=a[1],i[2]=a[2],i[3]=a[3],i[4]=a[4],i[5]=a[5],i[6]=a[6],i[7]=a[7],i[8]=a[8],this}extractBasis(e,i,a){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),a.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const a=e.elements,l=i.elements,c=this.elements,f=a[0],h=a[3],m=a[6],p=a[1],v=a[4],_=a[7],x=a[2],y=a[5],E=a[8],T=l[0],M=l[3],g=l[6],O=l[1],U=l[4],N=l[7],V=l[2],H=l[5],L=l[8];return c[0]=f*T+h*O+m*V,c[3]=f*M+h*U+m*H,c[6]=f*g+h*N+m*L,c[1]=p*T+v*O+_*V,c[4]=p*M+v*U+_*H,c[7]=p*g+v*N+_*L,c[2]=x*T+y*O+E*V,c[5]=x*M+y*U+E*H,c[8]=x*g+y*N+E*L,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],a=e[1],l=e[2],c=e[3],f=e[4],h=e[5],m=e[6],p=e[7],v=e[8];return i*f*v-i*h*p-a*c*v+a*h*m+l*c*p-l*f*m}invert(){const e=this.elements,i=e[0],a=e[1],l=e[2],c=e[3],f=e[4],h=e[5],m=e[6],p=e[7],v=e[8],_=v*f-h*p,x=h*m-v*c,y=p*c-f*m,E=i*_+a*x+l*y;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/E;return e[0]=_*T,e[1]=(l*p-v*a)*T,e[2]=(h*a-l*f)*T,e[3]=x*T,e[4]=(v*i-l*m)*T,e[5]=(l*c-h*i)*T,e[6]=y*T,e[7]=(a*m-p*i)*T,e[8]=(f*i-a*c)*T,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,a,l,c,f,h){const m=Math.cos(c),p=Math.sin(c);return this.set(a*m,a*p,-a*(m*f+p*h)+f+e,-l*p,l*m,-l*(-p*f+m*h)+h+i,0,0,1),this}scale(e,i){return this.premultiply(Nh.makeScale(e,i)),this}rotate(e){return this.premultiply(Nh.makeRotation(-e)),this}translate(e,i){return this.premultiply(Nh.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),a=Math.sin(e);return this.set(i,-a,0,a,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,a=e.elements;for(let l=0;l<9;l++)if(i[l]!==a[l])return!1;return!0}fromArray(e,i=0){for(let a=0;a<9;a++)this.elements[a]=e[a+i];return this}toArray(e=[],i=0){const a=this.elements;return e[i]=a[0],e[i+1]=a[1],e[i+2]=a[2],e[i+3]=a[3],e[i+4]=a[4],e[i+5]=a[5],e[i+6]=a[6],e[i+7]=a[7],e[i+8]=a[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Nh=new ht;function sx(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function rl(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function $1(){const r=rl("canvas");return r.style.display="block",r}const I_={};function ol(r){r in I_||(I_[r]=!0,console.warn(r))}function eb(r,e,i){return new Promise(function(a,l){function c(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:l();break;case r.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:a()}}setTimeout(c,i)})}const F_=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),H_=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tb(){const r={enabled:!0,workingColorSpace:Gr,spaces:{},convert:function(l,c,f){return this.enabled===!1||c===f||!c||!f||(this.spaces[c].transfer===jt&&(l.r=va(l.r),l.g=va(l.g),l.b=va(l.b)),this.spaces[c].primaries!==this.spaces[f].primaries&&(l.applyMatrix3(this.spaces[c].toXYZ),l.applyMatrix3(this.spaces[f].fromXYZ)),this.spaces[f].transfer===jt&&(l.r=Ir(l.r),l.g=Ir(l.g),l.b=Ir(l.b))),l},workingToColorSpace:function(l,c){return this.convert(l,this.workingColorSpace,c)},colorSpaceToWorking:function(l,c){return this.convert(l,c,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===Ka?eu:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,c=this.workingColorSpace){return l.fromArray(this.spaces[c].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,c,f){return l.copy(this.spaces[c].toXYZ).multiply(this.spaces[f].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(l,c){return ol("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(l,c)},toWorkingColorSpace:function(l,c){return ol("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(l,c)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],a=[.3127,.329];return r.define({[Gr]:{primaries:e,whitePoint:a,transfer:eu,toXYZ:F_,fromXYZ:H_,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:_i},outputColorSpaceConfig:{drawingBufferColorSpace:_i}},[_i]:{primaries:e,whitePoint:a,transfer:jt,toXYZ:F_,fromXYZ:H_,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:_i}}}),r}const Ut=tb();function va(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Ir(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let xr;class nb{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let a;if(e instanceof HTMLCanvasElement)a=e;else{xr===void 0&&(xr=rl("canvas")),xr.width=e.width,xr.height=e.height;const l=xr.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),a=xr}return a.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=rl("canvas");i.width=e.width,i.height=e.height;const a=i.getContext("2d");a.drawImage(e,0,0,e.width,e.height);const l=a.getImageData(0,0,e.width,e.height),c=l.data;for(let f=0;f<c.length;f++)c[f]=va(c[f]/255)*255;return a.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let a=0;a<i.length;a++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[a]=Math.floor(va(i[a]/255)*255):i[a]=va(i[a]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let ib=0;class yp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ib++}),this.uuid=Di(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):i instanceof VideoFrame?e.set(i.displayHeight,i.displayWidth,0):i!==null?e.set(i.width,i.height,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const a={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let f=0,h=l.length;f<h;f++)l[f].isDataTexture?c.push(Uh(l[f].image)):c.push(Uh(l[f]))}else c=Uh(l);a.url=c}return i||(e.images[this.uuid]=a),a}}function Uh(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?nb.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ab=0;const Lh=new q;class Dn extends Xr{constructor(e=Dn.DEFAULT_IMAGE,i=Dn.DEFAULT_MAPPING,a=Us,l=Us,c=Vi,f=Ls,h=vi,m=ki,p=Dn.DEFAULT_ANISOTROPY,v=Ka){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ab++}),this.uuid=Di(),this.name="",this.source=new yp(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=a,this.wrapT=l,this.magFilter=c,this.minFilter=f,this.anisotropy=p,this.format=h,this.internalFormat=null,this.type=m,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Lh).x}get height(){return this.source.getSize(Lh).y}get depth(){return this.source.getSize(Lh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const a=e[i];if(a===void 0){console.warn(`THREE.Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Texture.setValues(): property '${i}' does not exist.`);continue}l&&a&&l.isVector2&&a.isVector2||l&&a&&l.isVector3&&a.isVector3||l&&a&&l.isMatrix3&&a.isMatrix3?l.copy(a):this[i]=a}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const a={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(a.userData=this.userData),i||(e.textures[this.uuid]=a),a}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Kv)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bd:e.x=e.x-Math.floor(e.x);break;case Us:e.x=e.x<0?0:1;break;case Ed:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case bd:e.y=e.y-Math.floor(e.y);break;case Us:e.y=e.y<0?0:1;break;case Ed:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=Kv;Dn.DEFAULT_ANISOTROPY=1;class Ot{constructor(e=0,i=0,a=0,l=1){Ot.prototype.isVector4=!0,this.x=e,this.y=i,this.z=a,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,a,l){return this.x=e,this.y=i,this.z=a,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,a=this.y,l=this.z,c=this.w,f=e.elements;return this.x=f[0]*i+f[4]*a+f[8]*l+f[12]*c,this.y=f[1]*i+f[5]*a+f[9]*l+f[13]*c,this.z=f[2]*i+f[6]*a+f[10]*l+f[14]*c,this.w=f[3]*i+f[7]*a+f[11]*l+f[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,a,l,c;const m=e.elements,p=m[0],v=m[4],_=m[8],x=m[1],y=m[5],E=m[9],T=m[2],M=m[6],g=m[10];if(Math.abs(v-x)<.01&&Math.abs(_-T)<.01&&Math.abs(E-M)<.01){if(Math.abs(v+x)<.1&&Math.abs(_+T)<.1&&Math.abs(E+M)<.1&&Math.abs(p+y+g-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const U=(p+1)/2,N=(y+1)/2,V=(g+1)/2,H=(v+x)/4,L=(_+T)/4,j=(E+M)/4;return U>N&&U>V?U<.01?(a=0,l=.707106781,c=.707106781):(a=Math.sqrt(U),l=H/a,c=L/a):N>V?N<.01?(a=.707106781,l=0,c=.707106781):(l=Math.sqrt(N),a=H/l,c=j/l):V<.01?(a=.707106781,l=.707106781,c=0):(c=Math.sqrt(V),a=L/c,l=j/c),this.set(a,l,c,i),this}let O=Math.sqrt((M-E)*(M-E)+(_-T)*(_-T)+(x-v)*(x-v));return Math.abs(O)<.001&&(O=1),this.x=(M-E)/O,this.y=(_-T)/O,this.z=(x-v)/O,this.w=Math.acos((p+y+g-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=xt(this.x,e.x,i.x),this.y=xt(this.y,e.y,i.y),this.z=xt(this.z,e.z,i.z),this.w=xt(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=xt(this.x,e,i),this.y=xt(this.y,e,i),this.z=xt(this.z,e,i),this.w=xt(this.w,e,i),this}clampLength(e,i){const a=this.length();return this.divideScalar(a||1).multiplyScalar(xt(a,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,a){return this.x=e.x+(i.x-e.x)*a,this.y=e.y+(i.y-e.y)*a,this.z=e.z+(i.z-e.z)*a,this.w=e.w+(i.w-e.w)*a,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class sb extends Xr{constructor(e=1,i=1,a={}){super(),a=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},a),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=a.depth,this.scissor=new Ot(0,0,e,i),this.scissorTest=!1,this.viewport=new Ot(0,0,e,i);const l={width:e,height:i,depth:a.depth},c=new Dn(l);this.textures=[];const f=a.count;for(let h=0;h<f;h++)this.textures[h]=c.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this._setTextureOptions(a),this.depthBuffer=a.depthBuffer,this.stencilBuffer=a.stencilBuffer,this.resolveDepthBuffer=a.resolveDepthBuffer,this.resolveStencilBuffer=a.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=a.depthTexture,this.samples=a.samples,this.multiview=a.multiview}_setTextureOptions(e={}){const i={minFilter:Vi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let a=0;a<this.textures.length;a++)this.textures[a].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,a=1){if(this.width!==e||this.height!==i||this.depth!==a){this.width=e,this.height=i,this.depth=a;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=a,this.textures[l].isArrayTexture=this.textures[l].image.depth>1;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,a=e.textures.length;i<a;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new yp(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ps extends sb{constructor(e=1,i=1,a={}){super(e,i,a),this.isWebGLRenderTarget=!0}}class rx extends Dn{constructor(e=null,i=1,a=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:a,depth:l},this.magFilter=si,this.minFilter=si,this.wrapR=Us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class rb extends Dn{constructor(e=null,i=1,a=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:a,depth:l},this.magFilter=si,this.minFilter=si,this.wrapR=Us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ji{constructor(e=new q(1/0,1/0,1/0),i=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,a=e.length;i<a;i+=3)this.expandByPoint(Ei.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,a=e.count;i<a;i++)this.expandByPoint(Ei.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,a=e.length;i<a;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const a=Ei.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(a),this.max.copy(e).add(a),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const a=e.geometry;if(a!==void 0){const c=a.getAttribute("position");if(i===!0&&c!==void 0&&e.isInstancedMesh!==!0)for(let f=0,h=c.count;f<h;f++)e.isMesh===!0?e.getVertexPosition(f,Ei):Ei.fromBufferAttribute(c,f),Ei.applyMatrix4(e.matrixWorld),this.expandByPoint(Ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Sc.copy(e.boundingBox)):(a.boundingBox===null&&a.computeBoundingBox(),Sc.copy(a.boundingBox)),Sc.applyMatrix4(e.matrixWorld),this.union(Sc)}const l=e.children;for(let c=0,f=l.length;c<f;c++)this.expandByObject(l[c],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ei),Ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,a;return e.normal.x>0?(i=e.normal.x*this.min.x,a=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,a=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,a+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,a+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,a+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,a+=e.normal.z*this.min.z),i<=-e.constant&&a>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ko),Mc.subVectors(this.max,ko),yr.subVectors(e.a,ko),Sr.subVectors(e.b,ko),Mr.subVectors(e.c,ko),ja.subVectors(Sr,yr),Xa.subVectors(Mr,Sr),Ms.subVectors(yr,Mr);let i=[0,-ja.z,ja.y,0,-Xa.z,Xa.y,0,-Ms.z,Ms.y,ja.z,0,-ja.x,Xa.z,0,-Xa.x,Ms.z,0,-Ms.x,-ja.y,ja.x,0,-Xa.y,Xa.x,0,-Ms.y,Ms.x,0];return!Oh(i,yr,Sr,Mr,Mc)||(i=[1,0,0,0,1,0,0,0,1],!Oh(i,yr,Sr,Mr,Mc))?!1:(bc.crossVectors(ja,Xa),i=[bc.x,bc.y,bc.z],Oh(i,yr,Sr,Mr,Mc))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ca[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ca[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ca[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ca[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ca[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ca[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ca[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ca[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ca),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ca=[new q,new q,new q,new q,new q,new q,new q,new q],Ei=new q,Sc=new ji,yr=new q,Sr=new q,Mr=new q,ja=new q,Xa=new q,Ms=new q,ko=new q,Mc=new q,bc=new q,bs=new q;function Oh(r,e,i,a,l){for(let c=0,f=r.length-3;c<=f;c+=3){bs.fromArray(r,c);const h=l.x*Math.abs(bs.x)+l.y*Math.abs(bs.y)+l.z*Math.abs(bs.z),m=e.dot(bs),p=i.dot(bs),v=a.dot(bs);if(Math.max(-Math.max(m,p,v),Math.min(m,p,v))>h)return!1}return!0}const ob=new ji,jo=new q,Ph=new q;class xa{constructor(e=new q,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const a=this.center;i!==void 0?a.copy(i):ob.setFromPoints(e).getCenter(a);let l=0;for(let c=0,f=e.length;c<f;c++)l=Math.max(l,a.distanceToSquared(e[c]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const a=this.center.distanceToSquared(e);return i.copy(e),a>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;jo.subVectors(e,this.center);const i=jo.lengthSq();if(i>this.radius*this.radius){const a=Math.sqrt(i),l=(a-this.radius)*.5;this.center.addScaledVector(jo,l/a),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ph.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(jo.copy(e.center).add(Ph)),this.expandByPoint(jo.copy(e.center).sub(Ph))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const ua=new q,zh=new q,Ec=new q,Wa=new q,Bh=new q,Tc=new q,Ih=new q;class lu{constructor(e=new q,i=new q(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ua)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const a=i.dot(this.direction);return a<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,a)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=ua.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(ua.copy(this.origin).addScaledVector(this.direction,i),ua.distanceToSquared(e))}distanceSqToSegment(e,i,a,l){zh.copy(e).add(i).multiplyScalar(.5),Ec.copy(i).sub(e).normalize(),Wa.copy(this.origin).sub(zh);const c=e.distanceTo(i)*.5,f=-this.direction.dot(Ec),h=Wa.dot(this.direction),m=-Wa.dot(Ec),p=Wa.lengthSq(),v=Math.abs(1-f*f);let _,x,y,E;if(v>0)if(_=f*m-h,x=f*h-m,E=c*v,_>=0)if(x>=-E)if(x<=E){const T=1/v;_*=T,x*=T,y=_*(_+f*x+2*h)+x*(f*_+x+2*m)+p}else x=c,_=Math.max(0,-(f*x+h)),y=-_*_+x*(x+2*m)+p;else x=-c,_=Math.max(0,-(f*x+h)),y=-_*_+x*(x+2*m)+p;else x<=-E?(_=Math.max(0,-(-f*c+h)),x=_>0?-c:Math.min(Math.max(-c,-m),c),y=-_*_+x*(x+2*m)+p):x<=E?(_=0,x=Math.min(Math.max(-c,-m),c),y=x*(x+2*m)+p):(_=Math.max(0,-(f*c+h)),x=_>0?c:Math.min(Math.max(-c,-m),c),y=-_*_+x*(x+2*m)+p);else x=f>0?-c:c,_=Math.max(0,-(f*x+h)),y=-_*_+x*(x+2*m)+p;return a&&a.copy(this.origin).addScaledVector(this.direction,_),l&&l.copy(zh).addScaledVector(Ec,x),y}intersectSphere(e,i){ua.subVectors(e.center,this.origin);const a=ua.dot(this.direction),l=ua.dot(ua)-a*a,c=e.radius*e.radius;if(l>c)return null;const f=Math.sqrt(c-l),h=a-f,m=a+f;return m<0?null:h<0?this.at(m,i):this.at(h,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const a=-(this.origin.dot(e.normal)+e.constant)/i;return a>=0?a:null}intersectPlane(e,i){const a=this.distanceToPlane(e);return a===null?null:this.at(a,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let a,l,c,f,h,m;const p=1/this.direction.x,v=1/this.direction.y,_=1/this.direction.z,x=this.origin;return p>=0?(a=(e.min.x-x.x)*p,l=(e.max.x-x.x)*p):(a=(e.max.x-x.x)*p,l=(e.min.x-x.x)*p),v>=0?(c=(e.min.y-x.y)*v,f=(e.max.y-x.y)*v):(c=(e.max.y-x.y)*v,f=(e.min.y-x.y)*v),a>f||c>l||((c>a||isNaN(a))&&(a=c),(f<l||isNaN(l))&&(l=f),_>=0?(h=(e.min.z-x.z)*_,m=(e.max.z-x.z)*_):(h=(e.max.z-x.z)*_,m=(e.min.z-x.z)*_),a>m||h>l)||((h>a||a!==a)&&(a=h),(m<l||l!==l)&&(l=m),l<0)?null:this.at(a>=0?a:l,i)}intersectsBox(e){return this.intersectBox(e,ua)!==null}intersectTriangle(e,i,a,l,c){Bh.subVectors(i,e),Tc.subVectors(a,e),Ih.crossVectors(Bh,Tc);let f=this.direction.dot(Ih),h;if(f>0){if(l)return null;h=1}else if(f<0)h=-1,f=-f;else return null;Wa.subVectors(this.origin,e);const m=h*this.direction.dot(Tc.crossVectors(Wa,Tc));if(m<0)return null;const p=h*this.direction.dot(Bh.cross(Wa));if(p<0||m+p>f)return null;const v=-h*Wa.dot(Ih);return v<0?null:this.at(v/f,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Et{constructor(e,i,a,l,c,f,h,m,p,v,_,x,y,E,T,M){Et.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,a,l,c,f,h,m,p,v,_,x,y,E,T,M)}set(e,i,a,l,c,f,h,m,p,v,_,x,y,E,T,M){const g=this.elements;return g[0]=e,g[4]=i,g[8]=a,g[12]=l,g[1]=c,g[5]=f,g[9]=h,g[13]=m,g[2]=p,g[6]=v,g[10]=_,g[14]=x,g[3]=y,g[7]=E,g[11]=T,g[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Et().fromArray(this.elements)}copy(e){const i=this.elements,a=e.elements;return i[0]=a[0],i[1]=a[1],i[2]=a[2],i[3]=a[3],i[4]=a[4],i[5]=a[5],i[6]=a[6],i[7]=a[7],i[8]=a[8],i[9]=a[9],i[10]=a[10],i[11]=a[11],i[12]=a[12],i[13]=a[13],i[14]=a[14],i[15]=a[15],this}copyPosition(e){const i=this.elements,a=e.elements;return i[12]=a[12],i[13]=a[13],i[14]=a[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,a){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),a.setFromMatrixColumn(this,2),this}makeBasis(e,i,a){return this.set(e.x,i.x,a.x,0,e.y,i.y,a.y,0,e.z,i.z,a.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,a=e.elements,l=1/br.setFromMatrixColumn(e,0).length(),c=1/br.setFromMatrixColumn(e,1).length(),f=1/br.setFromMatrixColumn(e,2).length();return i[0]=a[0]*l,i[1]=a[1]*l,i[2]=a[2]*l,i[3]=0,i[4]=a[4]*c,i[5]=a[5]*c,i[6]=a[6]*c,i[7]=0,i[8]=a[8]*f,i[9]=a[9]*f,i[10]=a[10]*f,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,a=e.x,l=e.y,c=e.z,f=Math.cos(a),h=Math.sin(a),m=Math.cos(l),p=Math.sin(l),v=Math.cos(c),_=Math.sin(c);if(e.order==="XYZ"){const x=f*v,y=f*_,E=h*v,T=h*_;i[0]=m*v,i[4]=-m*_,i[8]=p,i[1]=y+E*p,i[5]=x-T*p,i[9]=-h*m,i[2]=T-x*p,i[6]=E+y*p,i[10]=f*m}else if(e.order==="YXZ"){const x=m*v,y=m*_,E=p*v,T=p*_;i[0]=x+T*h,i[4]=E*h-y,i[8]=f*p,i[1]=f*_,i[5]=f*v,i[9]=-h,i[2]=y*h-E,i[6]=T+x*h,i[10]=f*m}else if(e.order==="ZXY"){const x=m*v,y=m*_,E=p*v,T=p*_;i[0]=x-T*h,i[4]=-f*_,i[8]=E+y*h,i[1]=y+E*h,i[5]=f*v,i[9]=T-x*h,i[2]=-f*p,i[6]=h,i[10]=f*m}else if(e.order==="ZYX"){const x=f*v,y=f*_,E=h*v,T=h*_;i[0]=m*v,i[4]=E*p-y,i[8]=x*p+T,i[1]=m*_,i[5]=T*p+x,i[9]=y*p-E,i[2]=-p,i[6]=h*m,i[10]=f*m}else if(e.order==="YZX"){const x=f*m,y=f*p,E=h*m,T=h*p;i[0]=m*v,i[4]=T-x*_,i[8]=E*_+y,i[1]=_,i[5]=f*v,i[9]=-h*v,i[2]=-p*v,i[6]=y*_+E,i[10]=x-T*_}else if(e.order==="XZY"){const x=f*m,y=f*p,E=h*m,T=h*p;i[0]=m*v,i[4]=-_,i[8]=p*v,i[1]=x*_+T,i[5]=f*v,i[9]=y*_-E,i[2]=E*_-y,i[6]=h*v,i[10]=T*_+x}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lb,e,cb)}lookAt(e,i,a){const l=this.elements;return ni.subVectors(e,i),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),qa.crossVectors(a,ni),qa.lengthSq()===0&&(Math.abs(a.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),qa.crossVectors(a,ni)),qa.normalize(),Ac.crossVectors(ni,qa),l[0]=qa.x,l[4]=Ac.x,l[8]=ni.x,l[1]=qa.y,l[5]=Ac.y,l[9]=ni.y,l[2]=qa.z,l[6]=Ac.z,l[10]=ni.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const a=e.elements,l=i.elements,c=this.elements,f=a[0],h=a[4],m=a[8],p=a[12],v=a[1],_=a[5],x=a[9],y=a[13],E=a[2],T=a[6],M=a[10],g=a[14],O=a[3],U=a[7],N=a[11],V=a[15],H=l[0],L=l[4],j=l[8],b=l[12],A=l[1],F=l[5],G=l[9],J=l[13],ee=l[2],ce=l[6],z=l[10],$=l[14],Y=l[3],ve=l[7],Me=l[11],I=l[15];return c[0]=f*H+h*A+m*ee+p*Y,c[4]=f*L+h*F+m*ce+p*ve,c[8]=f*j+h*G+m*z+p*Me,c[12]=f*b+h*J+m*$+p*I,c[1]=v*H+_*A+x*ee+y*Y,c[5]=v*L+_*F+x*ce+y*ve,c[9]=v*j+_*G+x*z+y*Me,c[13]=v*b+_*J+x*$+y*I,c[2]=E*H+T*A+M*ee+g*Y,c[6]=E*L+T*F+M*ce+g*ve,c[10]=E*j+T*G+M*z+g*Me,c[14]=E*b+T*J+M*$+g*I,c[3]=O*H+U*A+N*ee+V*Y,c[7]=O*L+U*F+N*ce+V*ve,c[11]=O*j+U*G+N*z+V*Me,c[15]=O*b+U*J+N*$+V*I,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],a=e[4],l=e[8],c=e[12],f=e[1],h=e[5],m=e[9],p=e[13],v=e[2],_=e[6],x=e[10],y=e[14],E=e[3],T=e[7],M=e[11],g=e[15];return E*(+c*m*_-l*p*_-c*h*x+a*p*x+l*h*y-a*m*y)+T*(+i*m*y-i*p*x+c*f*x-l*f*y+l*p*v-c*m*v)+M*(+i*p*_-i*h*y-c*f*_+a*f*y+c*h*v-a*p*v)+g*(-l*h*v-i*m*_+i*h*x+l*f*_-a*f*x+a*m*v)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,a){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=a),this}invert(){const e=this.elements,i=e[0],a=e[1],l=e[2],c=e[3],f=e[4],h=e[5],m=e[6],p=e[7],v=e[8],_=e[9],x=e[10],y=e[11],E=e[12],T=e[13],M=e[14],g=e[15],O=_*M*p-T*x*p+T*m*y-h*M*y-_*m*g+h*x*g,U=E*x*p-v*M*p-E*m*y+f*M*y+v*m*g-f*x*g,N=v*T*p-E*_*p+E*h*y-f*T*y-v*h*g+f*_*g,V=E*_*m-v*T*m-E*h*x+f*T*x+v*h*M-f*_*M,H=i*O+a*U+l*N+c*V;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/H;return e[0]=O*L,e[1]=(T*x*c-_*M*c-T*l*y+a*M*y+_*l*g-a*x*g)*L,e[2]=(h*M*c-T*m*c+T*l*p-a*M*p-h*l*g+a*m*g)*L,e[3]=(_*m*c-h*x*c-_*l*p+a*x*p+h*l*y-a*m*y)*L,e[4]=U*L,e[5]=(v*M*c-E*x*c+E*l*y-i*M*y-v*l*g+i*x*g)*L,e[6]=(E*m*c-f*M*c-E*l*p+i*M*p+f*l*g-i*m*g)*L,e[7]=(f*x*c-v*m*c+v*l*p-i*x*p-f*l*y+i*m*y)*L,e[8]=N*L,e[9]=(E*_*c-v*T*c-E*a*y+i*T*y+v*a*g-i*_*g)*L,e[10]=(f*T*c-E*h*c+E*a*p-i*T*p-f*a*g+i*h*g)*L,e[11]=(v*h*c-f*_*c-v*a*p+i*_*p+f*a*y-i*h*y)*L,e[12]=V*L,e[13]=(v*T*l-E*_*l+E*a*x-i*T*x-v*a*M+i*_*M)*L,e[14]=(E*h*l-f*T*l-E*a*m+i*T*m+f*a*M-i*h*M)*L,e[15]=(f*_*l-v*h*l+v*a*m-i*_*m-f*a*x+i*h*x)*L,this}scale(e){const i=this.elements,a=e.x,l=e.y,c=e.z;return i[0]*=a,i[4]*=l,i[8]*=c,i[1]*=a,i[5]*=l,i[9]*=c,i[2]*=a,i[6]*=l,i[10]*=c,i[3]*=a,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],a=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,a,l))}makeTranslation(e,i,a){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,a,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),a=Math.sin(e);return this.set(1,0,0,0,0,i,-a,0,0,a,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),a=Math.sin(e);return this.set(i,0,a,0,0,1,0,0,-a,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),a=Math.sin(e);return this.set(i,-a,0,0,a,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const a=Math.cos(i),l=Math.sin(i),c=1-a,f=e.x,h=e.y,m=e.z,p=c*f,v=c*h;return this.set(p*f+a,p*h-l*m,p*m+l*h,0,p*h+l*m,v*h+a,v*m-l*f,0,p*m-l*h,v*m+l*f,c*m*m+a,0,0,0,0,1),this}makeScale(e,i,a){return this.set(e,0,0,0,0,i,0,0,0,0,a,0,0,0,0,1),this}makeShear(e,i,a,l,c,f){return this.set(1,a,c,0,e,1,f,0,i,l,1,0,0,0,0,1),this}compose(e,i,a){const l=this.elements,c=i._x,f=i._y,h=i._z,m=i._w,p=c+c,v=f+f,_=h+h,x=c*p,y=c*v,E=c*_,T=f*v,M=f*_,g=h*_,O=m*p,U=m*v,N=m*_,V=a.x,H=a.y,L=a.z;return l[0]=(1-(T+g))*V,l[1]=(y+N)*V,l[2]=(E-U)*V,l[3]=0,l[4]=(y-N)*H,l[5]=(1-(x+g))*H,l[6]=(M+O)*H,l[7]=0,l[8]=(E+U)*L,l[9]=(M-O)*L,l[10]=(1-(x+T))*L,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,a){const l=this.elements;let c=br.set(l[0],l[1],l[2]).length();const f=br.set(l[4],l[5],l[6]).length(),h=br.set(l[8],l[9],l[10]).length();this.determinant()<0&&(c=-c),e.x=l[12],e.y=l[13],e.z=l[14],Ti.copy(this);const p=1/c,v=1/f,_=1/h;return Ti.elements[0]*=p,Ti.elements[1]*=p,Ti.elements[2]*=p,Ti.elements[4]*=v,Ti.elements[5]*=v,Ti.elements[6]*=v,Ti.elements[8]*=_,Ti.elements[9]*=_,Ti.elements[10]*=_,i.setFromRotationMatrix(Ti),a.x=c,a.y=f,a.z=h,this}makePerspective(e,i,a,l,c,f,h=Gi,m=!1){const p=this.elements,v=2*c/(i-e),_=2*c/(a-l),x=(i+e)/(i-e),y=(a+l)/(a-l);let E,T;if(m)E=c/(f-c),T=f*c/(f-c);else if(h===Gi)E=-(f+c)/(f-c),T=-2*f*c/(f-c);else if(h===tu)E=-f/(f-c),T=-f*c/(f-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return p[0]=v,p[4]=0,p[8]=x,p[12]=0,p[1]=0,p[5]=_,p[9]=y,p[13]=0,p[2]=0,p[6]=0,p[10]=E,p[14]=T,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,a,l,c,f,h=Gi,m=!1){const p=this.elements,v=2/(i-e),_=2/(a-l),x=-(i+e)/(i-e),y=-(a+l)/(a-l);let E,T;if(m)E=1/(f-c),T=f/(f-c);else if(h===Gi)E=-2/(f-c),T=-(f+c)/(f-c);else if(h===tu)E=-1/(f-c),T=-c/(f-c);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return p[0]=v,p[4]=0,p[8]=0,p[12]=x,p[1]=0,p[5]=_,p[9]=0,p[13]=y,p[2]=0,p[6]=0,p[10]=E,p[14]=T,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,a=e.elements;for(let l=0;l<16;l++)if(i[l]!==a[l])return!1;return!0}fromArray(e,i=0){for(let a=0;a<16;a++)this.elements[a]=e[a+i];return this}toArray(e=[],i=0){const a=this.elements;return e[i]=a[0],e[i+1]=a[1],e[i+2]=a[2],e[i+3]=a[3],e[i+4]=a[4],e[i+5]=a[5],e[i+6]=a[6],e[i+7]=a[7],e[i+8]=a[8],e[i+9]=a[9],e[i+10]=a[10],e[i+11]=a[11],e[i+12]=a[12],e[i+13]=a[13],e[i+14]=a[14],e[i+15]=a[15],e}}const br=new q,Ti=new Et,lb=new q(0,0,0),cb=new q(1,1,1),qa=new q,Ac=new q,ni=new q,V_=new Et,G_=new Wr;class Ni{constructor(e=0,i=0,a=0,l=Ni.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=a,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,a,l=this._order){return this._x=e,this._y=i,this._z=a,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,a=!0){const l=e.elements,c=l[0],f=l[4],h=l[8],m=l[1],p=l[5],v=l[9],_=l[2],x=l[6],y=l[10];switch(i){case"XYZ":this._y=Math.asin(xt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-v,y),this._z=Math.atan2(-f,c)):(this._x=Math.atan2(x,p),this._z=0);break;case"YXZ":this._x=Math.asin(-xt(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(h,y),this._z=Math.atan2(m,p)):(this._y=Math.atan2(-_,c),this._z=0);break;case"ZXY":this._x=Math.asin(xt(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-_,y),this._z=Math.atan2(-f,p)):(this._y=0,this._z=Math.atan2(m,c));break;case"ZYX":this._y=Math.asin(-xt(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(x,y),this._z=Math.atan2(m,c)):(this._x=0,this._z=Math.atan2(-f,p));break;case"YZX":this._z=Math.asin(xt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-v,p),this._y=Math.atan2(-_,c)):(this._x=0,this._y=Math.atan2(h,y));break;case"XZY":this._z=Math.asin(-xt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(x,p),this._y=Math.atan2(h,c)):(this._x=Math.atan2(-v,y),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,a===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,a){return V_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(V_,i,a)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return G_.setFromEuler(this),this.setFromQuaternion(G_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ni.DEFAULT_ORDER="XYZ";class ox{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ub=0;const k_=new q,Er=new Wr,fa=new Et,wc=new q,Xo=new q,fb=new q,hb=new Wr,j_=new q(1,0,0),X_=new q(0,1,0),W_=new q(0,0,1),q_={type:"added"},db={type:"removed"},Tr={type:"childadded",child:null},Fh={type:"childremoved",child:null};class tn extends Xr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ub++}),this.uuid=Di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=tn.DEFAULT_UP.clone();const e=new q,i=new Ni,a=new Wr,l=new q(1,1,1);function c(){a.setFromEuler(i,!1)}function f(){i.setFromQuaternion(a,void 0,!1)}i._onChange(c),a._onChange(f),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:a},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new Et},normalMatrix:{value:new ht}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=tn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ox,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return Er.setFromAxisAngle(e,i),this.quaternion.multiply(Er),this}rotateOnWorldAxis(e,i){return Er.setFromAxisAngle(e,i),this.quaternion.premultiply(Er),this}rotateX(e){return this.rotateOnAxis(j_,e)}rotateY(e){return this.rotateOnAxis(X_,e)}rotateZ(e){return this.rotateOnAxis(W_,e)}translateOnAxis(e,i){return k_.copy(e).applyQuaternion(this.quaternion),this.position.add(k_.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(j_,e)}translateY(e){return this.translateOnAxis(X_,e)}translateZ(e){return this.translateOnAxis(W_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fa.copy(this.matrixWorld).invert())}lookAt(e,i,a){e.isVector3?wc.copy(e):wc.set(e,i,a);const l=this.parent;this.updateWorldMatrix(!0,!1),Xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fa.lookAt(Xo,wc,this.up):fa.lookAt(wc,Xo,this.up),this.quaternion.setFromRotationMatrix(fa),l&&(fa.extractRotation(l.matrixWorld),Er.setFromRotationMatrix(fa),this.quaternion.premultiply(Er.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(q_),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.remove(arguments[a]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(db),Fh.child=e,this.dispatchEvent(Fh),Fh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fa.multiply(e.parent.matrixWorld)),e.applyMatrix4(fa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(q_),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let a=0,l=this.children.length;a<l;a++){const f=this.children[a].getObjectByProperty(e,i);if(f!==void 0)return f}}getObjectsByProperty(e,i,a=[]){this[e]===i&&a.push(this);const l=this.children;for(let c=0,f=l.length;c<f;c++)l[c].getObjectsByProperty(e,i,a);return a}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xo,e,fb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xo,hb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let a=0,l=i.length;a<l;a++)i[a].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let a=0,l=i.length;a<l;a++)i[a].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let a=0,l=i.length;a<l;a++)i[a].updateMatrixWorld(e)}updateWorldMatrix(e,i){const a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let c=0,f=l.length;c<f;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",a={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},a.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(h=>({...h})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function c(h,m){return h[m.uuid]===void 0&&(h[m.uuid]=m.toJSON(e)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const m=h.shapes;if(Array.isArray(m))for(let p=0,v=m.length;p<v;p++){const _=m[p];c(e.shapes,_)}else c(e.shapes,m)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let m=0,p=this.material.length;m<p;m++)h.push(c(e.materials,this.material[m]));l.material=h}else l.material=c(e.materials,this.material);if(this.children.length>0){l.children=[];for(let h=0;h<this.children.length;h++)l.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let h=0;h<this.animations.length;h++){const m=this.animations[h];l.animations.push(c(e.animations,m))}}if(i){const h=f(e.geometries),m=f(e.materials),p=f(e.textures),v=f(e.images),_=f(e.shapes),x=f(e.skeletons),y=f(e.animations),E=f(e.nodes);h.length>0&&(a.geometries=h),m.length>0&&(a.materials=m),p.length>0&&(a.textures=p),v.length>0&&(a.images=v),_.length>0&&(a.shapes=_),x.length>0&&(a.skeletons=x),y.length>0&&(a.animations=y),E.length>0&&(a.nodes=E)}return a.object=l,a;function f(h){const m=[];for(const p in h){const v=h[p];delete v.metadata,m.push(v)}return m}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let a=0;a<e.children.length;a++){const l=e.children[a];this.add(l.clone())}return this}}tn.DEFAULT_UP=new q(0,1,0);tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ai=new q,ha=new q,Hh=new q,da=new q,Ar=new q,wr=new q,Y_=new q,Vh=new q,Gh=new q,kh=new q,jh=new Ot,Xh=new Ot,Wh=new Ot;class Ri{constructor(e=new q,i=new q,a=new q){this.a=e,this.b=i,this.c=a}static getNormal(e,i,a,l){l.subVectors(a,i),Ai.subVectors(e,i),l.cross(Ai);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(e,i,a,l,c){Ai.subVectors(l,i),ha.subVectors(a,i),Hh.subVectors(e,i);const f=Ai.dot(Ai),h=Ai.dot(ha),m=Ai.dot(Hh),p=ha.dot(ha),v=ha.dot(Hh),_=f*p-h*h;if(_===0)return c.set(0,0,0),null;const x=1/_,y=(p*m-h*v)*x,E=(f*v-h*m)*x;return c.set(1-y-E,E,y)}static containsPoint(e,i,a,l){return this.getBarycoord(e,i,a,l,da)===null?!1:da.x>=0&&da.y>=0&&da.x+da.y<=1}static getInterpolation(e,i,a,l,c,f,h,m){return this.getBarycoord(e,i,a,l,da)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(c,da.x),m.addScaledVector(f,da.y),m.addScaledVector(h,da.z),m)}static getInterpolatedAttribute(e,i,a,l,c,f){return jh.setScalar(0),Xh.setScalar(0),Wh.setScalar(0),jh.fromBufferAttribute(e,i),Xh.fromBufferAttribute(e,a),Wh.fromBufferAttribute(e,l),f.setScalar(0),f.addScaledVector(jh,c.x),f.addScaledVector(Xh,c.y),f.addScaledVector(Wh,c.z),f}static isFrontFacing(e,i,a,l){return Ai.subVectors(a,i),ha.subVectors(e,i),Ai.cross(ha).dot(l)<0}set(e,i,a){return this.a.copy(e),this.b.copy(i),this.c.copy(a),this}setFromPointsAndIndices(e,i,a,l){return this.a.copy(e[i]),this.b.copy(e[a]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,a,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,a),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ai.subVectors(this.c,this.b),ha.subVectors(this.a,this.b),Ai.cross(ha).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ri.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Ri.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,a,l,c){return Ri.getInterpolation(e,this.a,this.b,this.c,i,a,l,c)}containsPoint(e){return Ri.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ri.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const a=this.a,l=this.b,c=this.c;let f,h;Ar.subVectors(l,a),wr.subVectors(c,a),Vh.subVectors(e,a);const m=Ar.dot(Vh),p=wr.dot(Vh);if(m<=0&&p<=0)return i.copy(a);Gh.subVectors(e,l);const v=Ar.dot(Gh),_=wr.dot(Gh);if(v>=0&&_<=v)return i.copy(l);const x=m*_-v*p;if(x<=0&&m>=0&&v<=0)return f=m/(m-v),i.copy(a).addScaledVector(Ar,f);kh.subVectors(e,c);const y=Ar.dot(kh),E=wr.dot(kh);if(E>=0&&y<=E)return i.copy(c);const T=y*p-m*E;if(T<=0&&p>=0&&E<=0)return h=p/(p-E),i.copy(a).addScaledVector(wr,h);const M=v*E-y*_;if(M<=0&&_-v>=0&&y-E>=0)return Y_.subVectors(c,l),h=(_-v)/(_-v+(y-E)),i.copy(l).addScaledVector(Y_,h);const g=1/(M+T+x);return f=T*g,h=x*g,i.copy(a).addScaledVector(Ar,f).addScaledVector(wr,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const lx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ya={h:0,s:0,l:0},Rc={h:0,s:0,l:0};function qh(r,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?r+(e-r)*6*i:i<1/2?e:i<2/3?r+(e-r)*6*(2/3-i):r}class mt{constructor(e,i,a){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,a)}set(e,i,a){if(i===void 0&&a===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,a);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=_i){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ut.colorSpaceToWorking(this,i),this}setRGB(e,i,a,l=Ut.workingColorSpace){return this.r=e,this.g=i,this.b=a,Ut.colorSpaceToWorking(this,l),this}setHSL(e,i,a,l=Ut.workingColorSpace){if(e=xp(e,1),i=xt(i,0,1),a=xt(a,0,1),i===0)this.r=this.g=this.b=a;else{const c=a<=.5?a*(1+i):a+i-a*i,f=2*a-c;this.r=qh(f,c,e+1/3),this.g=qh(f,c,e),this.b=qh(f,c,e-1/3)}return Ut.colorSpaceToWorking(this,l),this}setStyle(e,i=_i){function a(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const f=l[1],h=l[2];switch(f){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return a(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return a(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return a(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=l[1],f=c.length;if(f===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(f===6)return this.setHex(parseInt(c,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=_i){const a=lx[e.toLowerCase()];return a!==void 0?this.setHex(a,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=va(e.r),this.g=va(e.g),this.b=va(e.b),this}copyLinearToSRGB(e){return this.r=Ir(e.r),this.g=Ir(e.g),this.b=Ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_i){return Ut.workingToColorSpace(On.copy(this),e),Math.round(xt(On.r*255,0,255))*65536+Math.round(xt(On.g*255,0,255))*256+Math.round(xt(On.b*255,0,255))}getHexString(e=_i){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Ut.workingColorSpace){Ut.workingToColorSpace(On.copy(this),i);const a=On.r,l=On.g,c=On.b,f=Math.max(a,l,c),h=Math.min(a,l,c);let m,p;const v=(h+f)/2;if(h===f)m=0,p=0;else{const _=f-h;switch(p=v<=.5?_/(f+h):_/(2-f-h),f){case a:m=(l-c)/_+(l<c?6:0);break;case l:m=(c-a)/_+2;break;case c:m=(a-l)/_+4;break}m/=6}return e.h=m,e.s=p,e.l=v,e}getRGB(e,i=Ut.workingColorSpace){return Ut.workingToColorSpace(On.copy(this),i),e.r=On.r,e.g=On.g,e.b=On.b,e}getStyle(e=_i){Ut.workingToColorSpace(On.copy(this),e);const i=On.r,a=On.g,l=On.b;return e!==_i?`color(${e} ${i.toFixed(3)} ${a.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(a*255)},${Math.round(l*255)})`}offsetHSL(e,i,a){return this.getHSL(Ya),this.setHSL(Ya.h+e,Ya.s+i,Ya.l+a)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,a){return this.r=e.r+(i.r-e.r)*a,this.g=e.g+(i.g-e.g)*a,this.b=e.b+(i.b-e.b)*a,this}lerpHSL(e,i){this.getHSL(Ya),e.getHSL(Rc);const a=tl(Ya.h,Rc.h,i),l=tl(Ya.s,Rc.s,i),c=tl(Ya.l,Rc.l,i);return this.setHSL(a,l,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,a=this.g,l=this.b,c=e.elements;return this.r=c[0]*i+c[3]*a+c[6]*l,this.g=c[1]*i+c[4]*a+c[7]*l,this.b=c[2]*i+c[5]*a+c[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const On=new mt;mt.NAMES=lx;let pb=0;class ts extends Xr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pb++}),this.uuid=Di(),this.name="",this.type="Material",this.blending=Br,this.side=$a,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hd,this.blendDst=dd,this.blendEquation=Ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mt(0,0,0),this.blendAlpha=0,this.depthFunc=Fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=L_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vr,this.stencilZFail=vr,this.stencilZPass=vr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const a=e[i];if(a===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(a):l&&l.isVector3&&a&&a.isVector3?l.copy(a):this[i]=a}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const a={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.color&&this.color.isColor&&(a.color=this.color.getHex()),this.roughness!==void 0&&(a.roughness=this.roughness),this.metalness!==void 0&&(a.metalness=this.metalness),this.sheen!==void 0&&(a.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(a.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(a.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(a.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(a.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(a.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(a.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(a.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(a.shininess=this.shininess),this.clearcoat!==void 0&&(a.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(a.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(a.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(a.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(a.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,a.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(a.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(a.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(a.dispersion=this.dispersion),this.iridescence!==void 0&&(a.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(a.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(a.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(a.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(a.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(a.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(a.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(a.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(a.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(a.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(a.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(a.lightMap=this.lightMap.toJSON(e).uuid,a.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(a.aoMap=this.aoMap.toJSON(e).uuid,a.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(a.bumpMap=this.bumpMap.toJSON(e).uuid,a.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(a.normalMap=this.normalMap.toJSON(e).uuid,a.normalMapType=this.normalMapType,a.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(a.displacementMap=this.displacementMap.toJSON(e).uuid,a.displacementScale=this.displacementScale,a.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(a.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(a.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(a.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(a.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(a.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(a.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(a.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(a.combine=this.combine)),this.envMapRotation!==void 0&&(a.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(a.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(a.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(a.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(a.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(a.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(a.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(a.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(a.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(a.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(a.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(a.size=this.size),this.shadowSide!==null&&(a.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(a.sizeAttenuation=this.sizeAttenuation),this.blending!==Br&&(a.blending=this.blending),this.side!==$a&&(a.side=this.side),this.vertexColors===!0&&(a.vertexColors=!0),this.opacity<1&&(a.opacity=this.opacity),this.transparent===!0&&(a.transparent=!0),this.blendSrc!==hd&&(a.blendSrc=this.blendSrc),this.blendDst!==dd&&(a.blendDst=this.blendDst),this.blendEquation!==Ds&&(a.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(a.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(a.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(a.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(a.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(a.blendAlpha=this.blendAlpha),this.depthFunc!==Fr&&(a.depthFunc=this.depthFunc),this.depthTest===!1&&(a.depthTest=this.depthTest),this.depthWrite===!1&&(a.depthWrite=this.depthWrite),this.colorWrite===!1&&(a.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(a.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==L_&&(a.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(a.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(a.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vr&&(a.stencilFail=this.stencilFail),this.stencilZFail!==vr&&(a.stencilZFail=this.stencilZFail),this.stencilZPass!==vr&&(a.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(a.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(a.rotation=this.rotation),this.polygonOffset===!0&&(a.polygonOffset=!0),this.polygonOffsetFactor!==0&&(a.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(a.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(a.linewidth=this.linewidth),this.dashSize!==void 0&&(a.dashSize=this.dashSize),this.gapSize!==void 0&&(a.gapSize=this.gapSize),this.scale!==void 0&&(a.scale=this.scale),this.dithering===!0&&(a.dithering=!0),this.alphaTest>0&&(a.alphaTest=this.alphaTest),this.alphaHash===!0&&(a.alphaHash=!0),this.alphaToCoverage===!0&&(a.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(a.premultipliedAlpha=!0),this.forceSinglePass===!0&&(a.forceSinglePass=!0),this.wireframe===!0&&(a.wireframe=!0),this.wireframeLinewidth>1&&(a.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(a.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(a.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(a.flatShading=!0),this.visible===!1&&(a.visible=!1),this.toneMapped===!1&&(a.toneMapped=!1),this.fog===!1&&(a.fog=!1),Object.keys(this.userData).length>0&&(a.userData=this.userData);function l(c){const f=[];for(const h in c){const m=c[h];delete m.metadata,f.push(m)}return f}if(i){const c=l(e.textures),f=l(e.images);c.length>0&&(a.textures=c),f.length>0&&(a.images=f)}return a}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let a=null;if(i!==null){const l=i.length;a=new Array(l);for(let c=0;c!==l;++c)a[c]=i[c].clone()}return this.clippingPlanes=a,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Sp extends ts{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=up,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const pn=new q,Cc=new At;let mb=0;class xi{constructor(e,i,a=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mb++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=a,this.usage=ep,this.updateRanges=[],this.gpuType=Ci,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,a){e*=this.itemSize,a*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[e+l]=i.array[a+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,a=this.count;i<a;i++)Cc.fromBufferAttribute(this,i),Cc.applyMatrix3(e),this.setXY(i,Cc.x,Cc.y);else if(this.itemSize===3)for(let i=0,a=this.count;i<a;i++)pn.fromBufferAttribute(this,i),pn.applyMatrix3(e),this.setXYZ(i,pn.x,pn.y,pn.z);return this}applyMatrix4(e){for(let i=0,a=this.count;i<a;i++)pn.fromBufferAttribute(this,i),pn.applyMatrix4(e),this.setXYZ(i,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let i=0,a=this.count;i<a;i++)pn.fromBufferAttribute(this,i),pn.applyNormalMatrix(e),this.setXYZ(i,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let i=0,a=this.count;i<a;i++)pn.fromBufferAttribute(this,i),pn.transformDirection(e),this.setXYZ(i,pn.x,pn.y,pn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let a=this.array[e*this.itemSize+i];return this.normalized&&(a=wi(a,this.array)),a}setComponent(e,i,a){return this.normalized&&(a=Ht(a,this.array)),this.array[e*this.itemSize+i]=a,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=wi(i,this.array)),i}setX(e,i){return this.normalized&&(i=Ht(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=wi(i,this.array)),i}setY(e,i){return this.normalized&&(i=Ht(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=wi(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Ht(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=wi(i,this.array)),i}setW(e,i){return this.normalized&&(i=Ht(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,a){return e*=this.itemSize,this.normalized&&(i=Ht(i,this.array),a=Ht(a,this.array)),this.array[e+0]=i,this.array[e+1]=a,this}setXYZ(e,i,a,l){return e*=this.itemSize,this.normalized&&(i=Ht(i,this.array),a=Ht(a,this.array),l=Ht(l,this.array)),this.array[e+0]=i,this.array[e+1]=a,this.array[e+2]=l,this}setXYZW(e,i,a,l,c){return e*=this.itemSize,this.normalized&&(i=Ht(i,this.array),a=Ht(a,this.array),l=Ht(l,this.array),c=Ht(c,this.array)),this.array[e+0]=i,this.array[e+1]=a,this.array[e+2]=l,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ep&&(e.usage=this.usage),e}}class cx extends xi{constructor(e,i,a){super(new Uint16Array(e),i,a)}}class ux extends xi{constructor(e,i,a){super(new Uint32Array(e),i,a)}}class bn extends xi{constructor(e,i,a){super(new Float32Array(e),i,a)}}let gb=0;const mi=new Et,Yh=new tn,Rr=new q,ii=new ji,Wo=new ji,Mn=new q;class yi extends Xr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gb++}),this.uuid=Di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(sx(e)?ux:cx)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,a=0){this.groups.push({start:e,count:i,materialIndex:a})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const a=this.attributes.normal;if(a!==void 0){const c=new ht().getNormalMatrix(e);a.applyNormalMatrix(c),a.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return mi.makeRotationFromQuaternion(e),this.applyMatrix4(mi),this}rotateX(e){return mi.makeRotationX(e),this.applyMatrix4(mi),this}rotateY(e){return mi.makeRotationY(e),this.applyMatrix4(mi),this}rotateZ(e){return mi.makeRotationZ(e),this.applyMatrix4(mi),this}translate(e,i,a){return mi.makeTranslation(e,i,a),this.applyMatrix4(mi),this}scale(e,i,a){return mi.makeScale(e,i,a),this.applyMatrix4(mi),this}lookAt(e){return Yh.lookAt(e),Yh.updateMatrix(),this.applyMatrix4(Yh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rr).negate(),this.translate(Rr.x,Rr.y,Rr.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const a=[];for(let l=0,c=e.length;l<c;l++){const f=e[l];a.push(f.x,f.y,f.z||0)}this.setAttribute("position",new bn(a,3))}else{const a=Math.min(e.length,i.count);for(let l=0;l<a;l++){const c=e[l];i.setXYZ(l,c.x,c.y,c.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ji);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let a=0,l=i.length;a<l;a++){const c=i[a];ii.setFromBufferAttribute(c),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,ii.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xa);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){const a=this.boundingSphere.center;if(ii.setFromBufferAttribute(e),i)for(let c=0,f=i.length;c<f;c++){const h=i[c];Wo.setFromBufferAttribute(h),this.morphTargetsRelative?(Mn.addVectors(ii.min,Wo.min),ii.expandByPoint(Mn),Mn.addVectors(ii.max,Wo.max),ii.expandByPoint(Mn)):(ii.expandByPoint(Wo.min),ii.expandByPoint(Wo.max))}ii.getCenter(a);let l=0;for(let c=0,f=e.count;c<f;c++)Mn.fromBufferAttribute(e,c),l=Math.max(l,a.distanceToSquared(Mn));if(i)for(let c=0,f=i.length;c<f;c++){const h=i[c],m=this.morphTargetsRelative;for(let p=0,v=h.count;p<v;p++)Mn.fromBufferAttribute(h,p),m&&(Rr.fromBufferAttribute(e,p),Mn.add(Rr)),l=Math.max(l,a.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const a=i.position,l=i.normal,c=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xi(new Float32Array(4*a.count),4));const f=this.getAttribute("tangent"),h=[],m=[];for(let j=0;j<a.count;j++)h[j]=new q,m[j]=new q;const p=new q,v=new q,_=new q,x=new At,y=new At,E=new At,T=new q,M=new q;function g(j,b,A){p.fromBufferAttribute(a,j),v.fromBufferAttribute(a,b),_.fromBufferAttribute(a,A),x.fromBufferAttribute(c,j),y.fromBufferAttribute(c,b),E.fromBufferAttribute(c,A),v.sub(p),_.sub(p),y.sub(x),E.sub(x);const F=1/(y.x*E.y-E.x*y.y);isFinite(F)&&(T.copy(v).multiplyScalar(E.y).addScaledVector(_,-y.y).multiplyScalar(F),M.copy(_).multiplyScalar(y.x).addScaledVector(v,-E.x).multiplyScalar(F),h[j].add(T),h[b].add(T),h[A].add(T),m[j].add(M),m[b].add(M),m[A].add(M))}let O=this.groups;O.length===0&&(O=[{start:0,count:e.count}]);for(let j=0,b=O.length;j<b;++j){const A=O[j],F=A.start,G=A.count;for(let J=F,ee=F+G;J<ee;J+=3)g(e.getX(J+0),e.getX(J+1),e.getX(J+2))}const U=new q,N=new q,V=new q,H=new q;function L(j){V.fromBufferAttribute(l,j),H.copy(V);const b=h[j];U.copy(b),U.sub(V.multiplyScalar(V.dot(b))).normalize(),N.crossVectors(H,b);const F=N.dot(m[j])<0?-1:1;f.setXYZW(j,U.x,U.y,U.z,F)}for(let j=0,b=O.length;j<b;++j){const A=O[j],F=A.start,G=A.count;for(let J=F,ee=F+G;J<ee;J+=3)L(e.getX(J+0)),L(e.getX(J+1)),L(e.getX(J+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let a=this.getAttribute("normal");if(a===void 0)a=new xi(new Float32Array(i.count*3),3),this.setAttribute("normal",a);else for(let x=0,y=a.count;x<y;x++)a.setXYZ(x,0,0,0);const l=new q,c=new q,f=new q,h=new q,m=new q,p=new q,v=new q,_=new q;if(e)for(let x=0,y=e.count;x<y;x+=3){const E=e.getX(x+0),T=e.getX(x+1),M=e.getX(x+2);l.fromBufferAttribute(i,E),c.fromBufferAttribute(i,T),f.fromBufferAttribute(i,M),v.subVectors(f,c),_.subVectors(l,c),v.cross(_),h.fromBufferAttribute(a,E),m.fromBufferAttribute(a,T),p.fromBufferAttribute(a,M),h.add(v),m.add(v),p.add(v),a.setXYZ(E,h.x,h.y,h.z),a.setXYZ(T,m.x,m.y,m.z),a.setXYZ(M,p.x,p.y,p.z)}else for(let x=0,y=i.count;x<y;x+=3)l.fromBufferAttribute(i,x+0),c.fromBufferAttribute(i,x+1),f.fromBufferAttribute(i,x+2),v.subVectors(f,c),_.subVectors(l,c),v.cross(_),a.setXYZ(x+0,v.x,v.y,v.z),a.setXYZ(x+1,v.x,v.y,v.z),a.setXYZ(x+2,v.x,v.y,v.z);this.normalizeNormals(),a.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,a=e.count;i<a;i++)Mn.fromBufferAttribute(e,i),Mn.normalize(),e.setXYZ(i,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function e(h,m){const p=h.array,v=h.itemSize,_=h.normalized,x=new p.constructor(m.length*v);let y=0,E=0;for(let T=0,M=m.length;T<M;T++){h.isInterleavedBufferAttribute?y=m[T]*h.data.stride+h.offset:y=m[T]*v;for(let g=0;g<v;g++)x[E++]=p[y++]}return new xi(x,v,_)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new yi,a=this.index.array,l=this.attributes;for(const h in l){const m=l[h],p=e(m,a);i.setAttribute(h,p)}const c=this.morphAttributes;for(const h in c){const m=[],p=c[h];for(let v=0,_=p.length;v<_;v++){const x=p[v],y=e(x,a);m.push(y)}i.morphAttributes[h]=m}i.morphTargetsRelative=this.morphTargetsRelative;const f=this.groups;for(let h=0,m=f.length;h<m;h++){const p=f[h];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const m=this.parameters;for(const p in m)m[p]!==void 0&&(e[p]=m[p]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const a=this.attributes;for(const m in a){const p=a[m];e.data.attributes[m]=p.toJSON(e.data)}const l={};let c=!1;for(const m in this.morphAttributes){const p=this.morphAttributes[m],v=[];for(let _=0,x=p.length;_<x;_++){const y=p[_];v.push(y.toJSON(e.data))}v.length>0&&(l[m]=v,c=!0)}c&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const f=this.groups;f.length>0&&(e.data.groups=JSON.parse(JSON.stringify(f)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere=h.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const a=e.index;a!==null&&this.setIndex(a.clone());const l=e.attributes;for(const p in l){const v=l[p];this.setAttribute(p,v.clone(i))}const c=e.morphAttributes;for(const p in c){const v=[],_=c[p];for(let x=0,y=_.length;x<y;x++)v.push(_[x].clone(i));this.morphAttributes[p]=v}this.morphTargetsRelative=e.morphTargetsRelative;const f=e.groups;for(let p=0,v=f.length;p<v;p++){const _=f[p];this.addGroup(_.start,_.count,_.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const m=e.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Z_=new Et,Es=new lu,Dc=new xa,K_=new q,Nc=new q,Uc=new q,Lc=new q,Zh=new q,Oc=new q,Q_=new q,Pc=new q;class mn extends tn{constructor(e=new yi,i=new Sp){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,a=Object.keys(i);if(a.length>0){const l=i[a[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,f=l.length;c<f;c++){const h=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}getVertexPosition(e,i){const a=this.geometry,l=a.attributes.position,c=a.morphAttributes.position,f=a.morphTargetsRelative;i.fromBufferAttribute(l,e);const h=this.morphTargetInfluences;if(c&&h){Oc.set(0,0,0);for(let m=0,p=c.length;m<p;m++){const v=h[m],_=c[m];v!==0&&(Zh.fromBufferAttribute(_,e),f?Oc.addScaledVector(Zh,v):Oc.addScaledVector(Zh.sub(i),v))}i.add(Oc)}return i}raycast(e,i){const a=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(a.boundingSphere===null&&a.computeBoundingSphere(),Dc.copy(a.boundingSphere),Dc.applyMatrix4(c),Es.copy(e.ray).recast(e.near),!(Dc.containsPoint(Es.origin)===!1&&(Es.intersectSphere(Dc,K_)===null||Es.origin.distanceToSquared(K_)>(e.far-e.near)**2))&&(Z_.copy(c).invert(),Es.copy(e.ray).applyMatrix4(Z_),!(a.boundingBox!==null&&Es.intersectsBox(a.boundingBox)===!1)&&this._computeIntersections(e,i,Es)))}_computeIntersections(e,i,a){let l;const c=this.geometry,f=this.material,h=c.index,m=c.attributes.position,p=c.attributes.uv,v=c.attributes.uv1,_=c.attributes.normal,x=c.groups,y=c.drawRange;if(h!==null)if(Array.isArray(f))for(let E=0,T=x.length;E<T;E++){const M=x[E],g=f[M.materialIndex],O=Math.max(M.start,y.start),U=Math.min(h.count,Math.min(M.start+M.count,y.start+y.count));for(let N=O,V=U;N<V;N+=3){const H=h.getX(N),L=h.getX(N+1),j=h.getX(N+2);l=zc(this,g,e,a,p,v,_,H,L,j),l&&(l.faceIndex=Math.floor(N/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,y.start),T=Math.min(h.count,y.start+y.count);for(let M=E,g=T;M<g;M+=3){const O=h.getX(M),U=h.getX(M+1),N=h.getX(M+2);l=zc(this,f,e,a,p,v,_,O,U,N),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(m!==void 0)if(Array.isArray(f))for(let E=0,T=x.length;E<T;E++){const M=x[E],g=f[M.materialIndex],O=Math.max(M.start,y.start),U=Math.min(m.count,Math.min(M.start+M.count,y.start+y.count));for(let N=O,V=U;N<V;N+=3){const H=N,L=N+1,j=N+2;l=zc(this,g,e,a,p,v,_,H,L,j),l&&(l.faceIndex=Math.floor(N/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,y.start),T=Math.min(m.count,y.start+y.count);for(let M=E,g=T;M<g;M+=3){const O=M,U=M+1,N=M+2;l=zc(this,f,e,a,p,v,_,O,U,N),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function _b(r,e,i,a,l,c,f,h){let m;if(e.side===Hn?m=a.intersectTriangle(f,c,l,!0,h):m=a.intersectTriangle(l,c,f,e.side===$a,h),m===null)return null;Pc.copy(h),Pc.applyMatrix4(r.matrixWorld);const p=i.ray.origin.distanceTo(Pc);return p<i.near||p>i.far?null:{distance:p,point:Pc.clone(),object:r}}function zc(r,e,i,a,l,c,f,h,m,p){r.getVertexPosition(h,Nc),r.getVertexPosition(m,Uc),r.getVertexPosition(p,Lc);const v=_b(r,e,i,a,Nc,Uc,Lc,Q_);if(v){const _=new q;Ri.getBarycoord(Q_,Nc,Uc,Lc,_),l&&(v.uv=Ri.getInterpolatedAttribute(l,h,m,p,_,new At)),c&&(v.uv1=Ri.getInterpolatedAttribute(c,h,m,p,_,new At)),f&&(v.normal=Ri.getInterpolatedAttribute(f,h,m,p,_,new q),v.normal.dot(a.direction)>0&&v.normal.multiplyScalar(-1));const x={a:h,b:m,c:p,normal:new q,materialIndex:0};Ri.getNormal(Nc,Uc,Lc,x.normal),v.face=x,v.barycoord=_}return v}class ns extends yi{constructor(e=1,i=1,a=1,l=1,c=1,f=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:a,widthSegments:l,heightSegments:c,depthSegments:f};const h=this;l=Math.floor(l),c=Math.floor(c),f=Math.floor(f);const m=[],p=[],v=[],_=[];let x=0,y=0;E("z","y","x",-1,-1,a,i,e,f,c,0),E("z","y","x",1,-1,a,i,-e,f,c,1),E("x","z","y",1,1,e,a,i,l,f,2),E("x","z","y",1,-1,e,a,-i,l,f,3),E("x","y","z",1,-1,e,i,a,l,c,4),E("x","y","z",-1,-1,e,i,-a,l,c,5),this.setIndex(m),this.setAttribute("position",new bn(p,3)),this.setAttribute("normal",new bn(v,3)),this.setAttribute("uv",new bn(_,2));function E(T,M,g,O,U,N,V,H,L,j,b){const A=N/L,F=V/j,G=N/2,J=V/2,ee=H/2,ce=L+1,z=j+1;let $=0,Y=0;const ve=new q;for(let Me=0;Me<z;Me++){const I=Me*F-J;for(let se=0;se<ce;se++){const ye=se*A-G;ve[T]=ye*O,ve[M]=I*U,ve[g]=ee,p.push(ve.x,ve.y,ve.z),ve[T]=0,ve[M]=0,ve[g]=H>0?1:-1,v.push(ve.x,ve.y,ve.z),_.push(se/L),_.push(1-Me/j),$+=1}}for(let Me=0;Me<j;Me++)for(let I=0;I<L;I++){const se=x+I+ce*Me,ye=x+I+ce*(Me+1),Ae=x+(I+1)+ce*(Me+1),Ne=x+(I+1)+ce*Me;m.push(se,ye,Ne),m.push(ye,Ae,Ne),Y+=6}h.addGroup(y,Y,b),y+=Y,x+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ns(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function jr(r){const e={};for(const i in r){e[i]={};for(const a in r[i]){const l=r[i][a];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][a]=null):e[i][a]=l.clone():Array.isArray(l)?e[i][a]=l.slice():e[i][a]=l}}return e}function Fn(r){const e={};for(let i=0;i<r.length;i++){const a=jr(r[i]);for(const l in a)e[l]=a[l]}return e}function vb(r){const e=[];for(let i=0;i<r.length;i++)e.push(r[i].clone());return e}function fx(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ut.workingColorSpace}const xb={clone:jr,merge:Fn};var yb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class es extends ts{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yb,this.fragmentShader=Sb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=jr(e.uniforms),this.uniformsGroups=vb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const f=this.uniforms[l].value;f&&f.isTexture?i.uniforms[l]={type:"t",value:f.toJSON(e).uuid}:f&&f.isColor?i.uniforms[l]={type:"c",value:f.getHex()}:f&&f.isVector2?i.uniforms[l]={type:"v2",value:f.toArray()}:f&&f.isVector3?i.uniforms[l]={type:"v3",value:f.toArray()}:f&&f.isVector4?i.uniforms[l]={type:"v4",value:f.toArray()}:f&&f.isMatrix3?i.uniforms[l]={type:"m3",value:f.toArray()}:f&&f.isMatrix4?i.uniforms[l]={type:"m4",value:f.toArray()}:i.uniforms[l]={value:f}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const a={};for(const l in this.extensions)this.extensions[l]===!0&&(a[l]=!0);return Object.keys(a).length>0&&(i.extensions=a),i}}class hx extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=Gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Za=new q,J_=new At,$_=new At;class ai extends hx{constructor(e=50,i=1,a=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=a,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=kr*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(el*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return kr*2*Math.atan(Math.tan(el*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,a){Za.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Za.x,Za.y).multiplyScalar(-e/Za.z),Za.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(Za.x,Za.y).multiplyScalar(-e/Za.z)}getViewSize(e,i){return this.getViewBounds(e,J_,$_),i.subVectors($_,J_)}setViewOffset(e,i,a,l,c,f){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=a,this.view.offsetY=l,this.view.width=c,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(el*.5*this.fov)/this.zoom,a=2*i,l=this.aspect*a,c=-.5*l;const f=this.view;if(this.view!==null&&this.view.enabled){const m=f.fullWidth,p=f.fullHeight;c+=f.offsetX*l/m,i-=f.offsetY*a/p,l*=f.width/m,a*=f.height/p}const h=this.filmOffset;h!==0&&(c+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-a,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const Cr=-90,Dr=1;class Mb extends tn{constructor(e,i,a){super(),this.type="CubeCamera",this.renderTarget=a,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new ai(Cr,Dr,e,i);l.layers=this.layers,this.add(l);const c=new ai(Cr,Dr,e,i);c.layers=this.layers,this.add(c);const f=new ai(Cr,Dr,e,i);f.layers=this.layers,this.add(f);const h=new ai(Cr,Dr,e,i);h.layers=this.layers,this.add(h);const m=new ai(Cr,Dr,e,i);m.layers=this.layers,this.add(m);const p=new ai(Cr,Dr,e,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[a,l,c,f,h,m]=i;for(const p of i)this.remove(p);if(e===Gi)a.up.set(0,1,0),a.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),f.up.set(0,0,1),f.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(e===tu)a.up.set(0,-1,0),a.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),f.up.set(0,0,-1),f.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of i)this.add(p),p.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:a,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,f,h,m,p,v]=this.children,_=e.getRenderTarget(),x=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const T=a.texture.generateMipmaps;a.texture.generateMipmaps=!1,e.setRenderTarget(a,0,l),e.render(i,c),e.setRenderTarget(a,1,l),e.render(i,f),e.setRenderTarget(a,2,l),e.render(i,h),e.setRenderTarget(a,3,l),e.render(i,m),e.setRenderTarget(a,4,l),e.render(i,p),a.texture.generateMipmaps=T,e.setRenderTarget(a,5,l),e.render(i,v),e.setRenderTarget(_,x,y),e.xr.enabled=E,a.texture.needsPMREMUpdate=!0}}class dx extends Dn{constructor(e=[],i=Hr,a,l,c,f,h,m,p,v){super(e,i,a,l,c,f,h,m,p,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class bb extends Ps{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const a={width:e,height:e,depth:1},l=[a,a,a,a,a,a];this.texture=new dx(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const a={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new ns(5,5,5),c=new es({name:"CubemapFromEquirect",uniforms:jr(a.uniforms),vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,side:Hn,blending:Qa});c.uniforms.tEquirect.value=i;const f=new mn(l,c),h=i.minFilter;return i.minFilter===Ls&&(i.minFilter=Vi),new Mb(1,10,this).update(e,f),i.minFilter=h,f.geometry.dispose(),f.material.dispose(),this}clear(e,i=!0,a=!0,l=!0){const c=e.getRenderTarget();for(let f=0;f<6;f++)e.setRenderTarget(this,f),e.clear(i,a,l);e.setRenderTarget(c)}}class Jo extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Eb={type:"move"};class Kh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const a of e.hand.values())this._getHandJoint(i,a)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,a){let l=null,c=null,f=null;const h=this._targetRay,m=this._grip,p=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(p&&e.hand){f=!0;for(const T of e.hand.values()){const M=i.getJointPose(T,a),g=this._getHandJoint(p,T);M!==null&&(g.matrix.fromArray(M.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=M.radius),g.visible=M!==null}const v=p.joints["index-finger-tip"],_=p.joints["thumb-tip"],x=v.position.distanceTo(_.position),y=.02,E=.005;p.inputState.pinching&&x>y+E?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&x<=y-E&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else m!==null&&e.gripSpace&&(c=i.getPose(e.gripSpace,a),c!==null&&(m.matrix.fromArray(c.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,c.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(c.linearVelocity)):m.hasLinearVelocity=!1,c.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(c.angularVelocity)):m.hasAngularVelocity=!1));h!==null&&(l=i.getPose(e.targetRaySpace,a),l===null&&c!==null&&(l=c),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(Eb)))}return h!==null&&(h.visible=l!==null),m!==null&&(m.visible=c!==null),p!==null&&(p.visible=f!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const a=new Jo;a.matrixAutoUpdate=!1,a.visible=!1,e.joints[i.jointName]=a,e.add(a)}return e.joints[i.jointName]}}class px extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ni,this.environmentIntensity=1,this.environmentRotation=new Ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class cR{constructor(e,i){this.isInterleavedBuffer=!0,this.array=e,this.stride=i,this.count=e!==void 0?e.length/i:0,this.usage=ep,this.updateRanges=[],this.version=0,this.uuid=Di()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,i,a){e*=this.stride,a*=i.stride;for(let l=0,c=this.stride;l<c;l++)this.array[e+l]=i.array[a+l];return this}set(e,i=0){return this.array.set(e,i),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Di()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),a=new this.constructor(i,this.stride);return a.setUsage(this.usage),a}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Di()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const In=new q;class mx{constructor(e,i,a,l=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=i,this.offset=a,this.normalized=l}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let i=0,a=this.data.count;i<a;i++)In.fromBufferAttribute(this,i),In.applyMatrix4(e),this.setXYZ(i,In.x,In.y,In.z);return this}applyNormalMatrix(e){for(let i=0,a=this.count;i<a;i++)In.fromBufferAttribute(this,i),In.applyNormalMatrix(e),this.setXYZ(i,In.x,In.y,In.z);return this}transformDirection(e){for(let i=0,a=this.count;i<a;i++)In.fromBufferAttribute(this,i),In.transformDirection(e),this.setXYZ(i,In.x,In.y,In.z);return this}getComponent(e,i){let a=this.array[e*this.data.stride+this.offset+i];return this.normalized&&(a=wi(a,this.array)),a}setComponent(e,i,a){return this.normalized&&(a=Ht(a,this.array)),this.data.array[e*this.data.stride+this.offset+i]=a,this}setX(e,i){return this.normalized&&(i=Ht(i,this.array)),this.data.array[e*this.data.stride+this.offset]=i,this}setY(e,i){return this.normalized&&(i=Ht(i,this.array)),this.data.array[e*this.data.stride+this.offset+1]=i,this}setZ(e,i){return this.normalized&&(i=Ht(i,this.array)),this.data.array[e*this.data.stride+this.offset+2]=i,this}setW(e,i){return this.normalized&&(i=Ht(i,this.array)),this.data.array[e*this.data.stride+this.offset+3]=i,this}getX(e){let i=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(i=wi(i,this.array)),i}getY(e){let i=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(i=wi(i,this.array)),i}getZ(e){let i=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(i=wi(i,this.array)),i}getW(e){let i=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(i=wi(i,this.array)),i}setXY(e,i,a){return e=e*this.data.stride+this.offset,this.normalized&&(i=Ht(i,this.array),a=Ht(a,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=a,this}setXYZ(e,i,a,l){return e=e*this.data.stride+this.offset,this.normalized&&(i=Ht(i,this.array),a=Ht(a,this.array),l=Ht(l,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=a,this.data.array[e+2]=l,this}setXYZW(e,i,a,l,c){return e=e*this.data.stride+this.offset,this.normalized&&(i=Ht(i,this.array),a=Ht(a,this.array),l=Ht(l,this.array),c=Ht(c,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=a,this.data.array[e+2]=l,this.data.array[e+3]=c,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let a=0;a<this.count;a++){const l=a*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)i.push(this.data.array[l+c])}return new xi(new this.array.constructor(i),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new mx(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let a=0;a<this.count;a++){const l=a*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)i.push(this.data.array[l+c])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const ev=new q,tv=new Ot,nv=new Ot,Tb=new q,iv=new Et,Bc=new q,Qh=new xa,av=new Et,Jh=new lu;class uR extends mn{constructor(e,i){super(e,i),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=C_,this.bindMatrix=new Et,this.bindMatrixInverse=new Et,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ji),this.boundingBox.makeEmpty();const i=e.getAttribute("position");for(let a=0;a<i.count;a++)this.getVertexPosition(a,Bc),this.boundingBox.expandByPoint(Bc)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new xa),this.boundingSphere.makeEmpty();const i=e.getAttribute("position");for(let a=0;a<i.count;a++)this.getVertexPosition(a,Bc),this.boundingSphere.expandByPoint(Bc)}copy(e,i){return super.copy(e,i),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,i){const a=this.material,l=this.matrixWorld;a!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qh.copy(this.boundingSphere),Qh.applyMatrix4(l),e.ray.intersectsSphere(Qh)!==!1&&(av.copy(l).invert(),Jh.copy(e.ray).applyMatrix4(av),!(this.boundingBox!==null&&Jh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,i,Jh)))}getVertexPosition(e,i){return super.getVertexPosition(e,i),this.applyBoneTransform(e,i),i}bind(e,i){this.skeleton=e,i===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),i=this.matrixWorld),this.bindMatrix.copy(i),this.bindMatrixInverse.copy(i).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Ot,i=this.geometry.attributes.skinWeight;for(let a=0,l=i.count;a<l;a++){e.fromBufferAttribute(i,a);const c=1/e.manhattanLength();c!==1/0?e.multiplyScalar(c):e.set(1,0,0,0),i.setXYZW(a,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===C_?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===E1?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,i){const a=this.skeleton,l=this.geometry;tv.fromBufferAttribute(l.attributes.skinIndex,e),nv.fromBufferAttribute(l.attributes.skinWeight,e),ev.copy(i).applyMatrix4(this.bindMatrix),i.set(0,0,0);for(let c=0;c<4;c++){const f=nv.getComponent(c);if(f!==0){const h=tv.getComponent(c);iv.multiplyMatrices(a.bones[h].matrixWorld,a.boneInverses[h]),i.addScaledVector(Tb.copy(ev).applyMatrix4(iv),f)}}return i.applyMatrix4(this.bindMatrixInverse)}}class Ab extends tn{constructor(){super(),this.isBone=!0,this.type="Bone"}}class gx extends Dn{constructor(e=null,i=1,a=1,l,c,f,h,m,p=si,v=si,_,x){super(null,f,h,m,p,v,l,c,_,x),this.isDataTexture=!0,this.image={data:e,width:i,height:a},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const sv=new Et,wb=new Et;class _x{constructor(e=[],i=[]){this.uuid=Di(),this.bones=e.slice(0),this.boneInverses=i,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,i=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),i.length===0)this.calculateInverses();else if(e.length!==i.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let a=0,l=this.bones.length;a<l;a++)this.boneInverses.push(new Et)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,i=this.bones.length;e<i;e++){const a=new Et;this.bones[e]&&a.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(a)}}pose(){for(let e=0,i=this.bones.length;e<i;e++){const a=this.bones[e];a&&a.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,i=this.bones.length;e<i;e++){const a=this.bones[e];a&&(a.parent&&a.parent.isBone?(a.matrix.copy(a.parent.matrixWorld).invert(),a.matrix.multiply(a.matrixWorld)):a.matrix.copy(a.matrixWorld),a.matrix.decompose(a.position,a.quaternion,a.scale))}}update(){const e=this.bones,i=this.boneInverses,a=this.boneMatrices,l=this.boneTexture;for(let c=0,f=e.length;c<f;c++){const h=e[c]?e[c].matrixWorld:wb;sv.multiplyMatrices(h,i[c]),sv.toArray(a,c*16)}l!==null&&(l.needsUpdate=!0)}clone(){return new _x(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const i=new Float32Array(e*e*4);i.set(this.boneMatrices);const a=new gx(i,e,e,vi,Ci);return a.needsUpdate=!0,this.boneMatrices=i,this.boneTexture=a,this}getBoneByName(e){for(let i=0,a=this.bones.length;i<a;i++){const l=this.bones[i];if(l.name===e)return l}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,i){this.uuid=e.uuid;for(let a=0,l=e.bones.length;a<l;a++){const c=e.bones[a];let f=i[c];f===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",c),f=new Ab),this.bones.push(f),this.boneInverses.push(new Et().fromArray(e.boneInverses[a]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const i=this.bones,a=this.boneInverses;for(let l=0,c=i.length;l<c;l++){const f=i[l];e.bones.push(f.uuid);const h=a[l];e.boneInverses.push(h.toArray())}return e}}class rv extends xi{constructor(e,i,a,l=1){super(e,i,a),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=l}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Nr=new Et,ov=new Et,Ic=[],lv=new ji,Rb=new Et,qo=new mn,Yo=new xa;class Cb extends mn{constructor(e,i,a){super(e,i),this.isInstancedMesh=!0,this.instanceMatrix=new rv(new Float32Array(a*16),16),this.instanceColor=null,this.morphTexture=null,this.count=a,this.boundingBox=null,this.boundingSphere=null;for(let l=0;l<a;l++)this.setMatrixAt(l,Rb)}computeBoundingBox(){const e=this.geometry,i=this.count;this.boundingBox===null&&(this.boundingBox=new ji),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let a=0;a<i;a++)this.getMatrixAt(a,Nr),lv.copy(e.boundingBox).applyMatrix4(Nr),this.boundingBox.union(lv)}computeBoundingSphere(){const e=this.geometry,i=this.count;this.boundingSphere===null&&(this.boundingSphere=new xa),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let a=0;a<i;a++)this.getMatrixAt(a,Nr),Yo.copy(e.boundingSphere).applyMatrix4(Nr),this.boundingSphere.union(Yo)}copy(e,i){return super.copy(e,i),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,i){i.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,i){i.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,i){const a=i.morphTargetInfluences,l=this.morphTexture.source.data.data,c=a.length+1,f=e*c+1;for(let h=0;h<a.length;h++)a[h]=l[f+h]}raycast(e,i){const a=this.matrixWorld,l=this.count;if(qo.geometry=this.geometry,qo.material=this.material,qo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yo.copy(this.boundingSphere),Yo.applyMatrix4(a),e.ray.intersectsSphere(Yo)!==!1))for(let c=0;c<l;c++){this.getMatrixAt(c,Nr),ov.multiplyMatrices(a,Nr),qo.matrixWorld=ov,qo.raycast(e,Ic);for(let f=0,h=Ic.length;f<h;f++){const m=Ic[f];m.instanceId=c,m.object=this,i.push(m)}Ic.length=0}}setColorAt(e,i){this.instanceColor===null&&(this.instanceColor=new rv(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),i.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,i){i.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,i){const a=i.morphTargetInfluences,l=a.length+1;this.morphTexture===null&&(this.morphTexture=new gx(new Float32Array(l*this.count),l,this.count,pp,Ci));const c=this.morphTexture.source.data.data;let f=0;for(let p=0;p<a.length;p++)f+=a[p];const h=this.geometry.morphTargetsRelative?1:1-f,m=l*e;c[m]=h,c.set(a,m+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const $h=new q,Db=new q,Nb=new ht;class Rs{constructor(e=new q(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,a,l){return this.normal.set(e,i,a),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,a){const l=$h.subVectors(a,i).cross(Db.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const a=e.delta($h),l=this.normal.dot(a);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:i.copy(e.start).addScaledVector(a,c)}intersectsLine(e){const i=this.distanceToPoint(e.start),a=this.distanceToPoint(e.end);return i<0&&a>0||a<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const a=i||Nb.getNormalMatrix(e),l=this.coplanarPoint($h).applyMatrix4(e),c=this.normal.applyMatrix3(a).normalize();return this.constant=-l.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ts=new xa,Ub=new At(.5,.5),Fc=new q;class Mp{constructor(e=new Rs,i=new Rs,a=new Rs,l=new Rs,c=new Rs,f=new Rs){this.planes=[e,i,a,l,c,f]}set(e,i,a,l,c,f){const h=this.planes;return h[0].copy(e),h[1].copy(i),h[2].copy(a),h[3].copy(l),h[4].copy(c),h[5].copy(f),this}copy(e){const i=this.planes;for(let a=0;a<6;a++)i[a].copy(e.planes[a]);return this}setFromProjectionMatrix(e,i=Gi,a=!1){const l=this.planes,c=e.elements,f=c[0],h=c[1],m=c[2],p=c[3],v=c[4],_=c[5],x=c[6],y=c[7],E=c[8],T=c[9],M=c[10],g=c[11],O=c[12],U=c[13],N=c[14],V=c[15];if(l[0].setComponents(p-f,y-v,g-E,V-O).normalize(),l[1].setComponents(p+f,y+v,g+E,V+O).normalize(),l[2].setComponents(p+h,y+_,g+T,V+U).normalize(),l[3].setComponents(p-h,y-_,g-T,V-U).normalize(),a)l[4].setComponents(m,x,M,N).normalize(),l[5].setComponents(p-m,y-x,g-M,V-N).normalize();else if(l[4].setComponents(p-m,y-x,g-M,V-N).normalize(),i===Gi)l[5].setComponents(p+m,y+x,g+M,V+N).normalize();else if(i===tu)l[5].setComponents(m,x,M,N).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Ts.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(e){Ts.center.set(0,0,0);const i=Ub.distanceTo(e.center);return Ts.radius=.7071067811865476+i,Ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(e){const i=this.planes,a=e.center,l=-e.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(a)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let a=0;a<6;a++){const l=i[a];if(Fc.x=l.normal.x>0?e.max.x:e.min.x,Fc.y=l.normal.y>0?e.max.y:e.min.y,Fc.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(Fc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let a=0;a<6;a++)if(i[a].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Lb extends ts{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new mt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const nu=new q,iu=new q,cv=new Et,Zo=new lu,Hc=new xa,ed=new q,uv=new q;class vx extends tn{constructor(e=new yi,i=new Lb){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,a=[0];for(let l=1,c=i.count;l<c;l++)nu.fromBufferAttribute(i,l-1),iu.fromBufferAttribute(i,l),a[l]=a[l-1],a[l]+=nu.distanceTo(iu);e.setAttribute("lineDistance",new bn(a,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,i){const a=this.geometry,l=this.matrixWorld,c=e.params.Line.threshold,f=a.drawRange;if(a.boundingSphere===null&&a.computeBoundingSphere(),Hc.copy(a.boundingSphere),Hc.applyMatrix4(l),Hc.radius+=c,e.ray.intersectsSphere(Hc)===!1)return;cv.copy(l).invert(),Zo.copy(e.ray).applyMatrix4(cv);const h=c/((this.scale.x+this.scale.y+this.scale.z)/3),m=h*h,p=this.isLineSegments?2:1,v=a.index,x=a.attributes.position;if(v!==null){const y=Math.max(0,f.start),E=Math.min(v.count,f.start+f.count);for(let T=y,M=E-1;T<M;T+=p){const g=v.getX(T),O=v.getX(T+1),U=Vc(this,e,Zo,m,g,O,T);U&&i.push(U)}if(this.isLineLoop){const T=v.getX(E-1),M=v.getX(y),g=Vc(this,e,Zo,m,T,M,E-1);g&&i.push(g)}}else{const y=Math.max(0,f.start),E=Math.min(x.count,f.start+f.count);for(let T=y,M=E-1;T<M;T+=p){const g=Vc(this,e,Zo,m,T,T+1,T);g&&i.push(g)}if(this.isLineLoop){const T=Vc(this,e,Zo,m,E-1,y,E-1);T&&i.push(T)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,a=Object.keys(i);if(a.length>0){const l=i[a[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,f=l.length;c<f;c++){const h=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}}function Vc(r,e,i,a,l,c,f){const h=r.geometry.attributes.position;if(nu.fromBufferAttribute(h,l),iu.fromBufferAttribute(h,c),i.distanceSqToSegment(nu,iu,ed,uv)>a)return;ed.applyMatrix4(r.matrixWorld);const p=e.ray.origin.distanceTo(ed);if(!(p<e.near||p>e.far))return{distance:p,point:uv.clone().applyMatrix4(r.matrixWorld),index:f,face:null,faceIndex:null,barycoord:null,object:r}}const fv=new q,hv=new q;class fR extends vx{constructor(e,i){super(e,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,a=[];for(let l=0,c=i.count;l<c;l+=2)fv.fromBufferAttribute(i,l),hv.fromBufferAttribute(i,l+1),a[l]=l===0?0:a[l-1],a[l+1]=a[l]+fv.distanceTo(hv);e.setAttribute("lineDistance",new bn(a,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class hR extends vx{constructor(e,i){super(e,i),this.isLineLoop=!0,this.type="LineLoop"}}class Ob extends ts{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const dv=new Et,tp=new lu,Gc=new xa,kc=new q;class dR extends tn{constructor(e=new yi,i=new Ob){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,i){const a=this.geometry,l=this.matrixWorld,c=e.params.Points.threshold,f=a.drawRange;if(a.boundingSphere===null&&a.computeBoundingSphere(),Gc.copy(a.boundingSphere),Gc.applyMatrix4(l),Gc.radius+=c,e.ray.intersectsSphere(Gc)===!1)return;dv.copy(l).invert(),tp.copy(e.ray).applyMatrix4(dv);const h=c/((this.scale.x+this.scale.y+this.scale.z)/3),m=h*h,p=a.index,_=a.attributes.position;if(p!==null){const x=Math.max(0,f.start),y=Math.min(p.count,f.start+f.count);for(let E=x,T=y;E<T;E++){const M=p.getX(E);kc.fromBufferAttribute(_,M),pv(kc,M,m,l,e,i,this)}}else{const x=Math.max(0,f.start),y=Math.min(_.count,f.start+f.count);for(let E=x,T=y;E<T;E++)kc.fromBufferAttribute(_,E),pv(kc,E,m,l,e,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,a=Object.keys(i);if(a.length>0){const l=i[a[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,f=l.length;c<f;c++){const h=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}}function pv(r,e,i,a,l,c,f){const h=tp.distanceSqToPoint(r);if(h<i){const m=new q;tp.closestPointToPoint(r,m),m.applyMatrix4(a);const p=l.ray.origin.distanceTo(m);if(p<l.near||p>l.far)return;c.push({distance:p,distanceToRay:Math.sqrt(h),point:m,index:e,face:null,faceIndex:null,barycoord:null,object:f})}}class pR extends Dn{constructor(e,i,a,l,c,f,h,m,p,v,_,x){super(null,f,h,m,p,v,l,c,_,x),this.isCompressedTexture=!0,this.image={width:i,height:a},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}}class xx extends Dn{constructor(e,i,a=Os,l,c,f,h=si,m=si,p,v=al,_=1){if(v!==al&&v!==sl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const x={width:e,height:i,depth:_};super(x,l,c,f,h,m,v,a,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new yp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class yx extends Dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class bp extends yi{constructor(e=1,i=1,a=1,l=32,c=1,f=!1,h=0,m=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:a,radialSegments:l,heightSegments:c,openEnded:f,thetaStart:h,thetaLength:m};const p=this;l=Math.floor(l),c=Math.floor(c);const v=[],_=[],x=[],y=[];let E=0;const T=[],M=a/2;let g=0;O(),f===!1&&(e>0&&U(!0),i>0&&U(!1)),this.setIndex(v),this.setAttribute("position",new bn(_,3)),this.setAttribute("normal",new bn(x,3)),this.setAttribute("uv",new bn(y,2));function O(){const N=new q,V=new q;let H=0;const L=(i-e)/a;for(let j=0;j<=c;j++){const b=[],A=j/c,F=A*(i-e)+e;for(let G=0;G<=l;G++){const J=G/l,ee=J*m+h,ce=Math.sin(ee),z=Math.cos(ee);V.x=F*ce,V.y=-A*a+M,V.z=F*z,_.push(V.x,V.y,V.z),N.set(ce,L,z).normalize(),x.push(N.x,N.y,N.z),y.push(J,1-A),b.push(E++)}T.push(b)}for(let j=0;j<l;j++)for(let b=0;b<c;b++){const A=T[b][j],F=T[b+1][j],G=T[b+1][j+1],J=T[b][j+1];(e>0||b!==0)&&(v.push(A,F,J),H+=3),(i>0||b!==c-1)&&(v.push(F,G,J),H+=3)}p.addGroup(g,H,0),g+=H}function U(N){const V=E,H=new At,L=new q;let j=0;const b=N===!0?e:i,A=N===!0?1:-1;for(let G=1;G<=l;G++)_.push(0,M*A,0),x.push(0,A,0),y.push(.5,.5),E++;const F=E;for(let G=0;G<=l;G++){const ee=G/l*m+h,ce=Math.cos(ee),z=Math.sin(ee);L.x=b*z,L.y=M*A,L.z=b*ce,_.push(L.x,L.y,L.z),x.push(0,A,0),H.x=ce*.5+.5,H.y=z*.5*A+.5,y.push(H.x,H.y),E++}for(let G=0;G<l;G++){const J=V+G,ee=F+G;N===!0?v.push(ee,ee+1,J):v.push(ee+1,ee,J),j+=3}p.addGroup(g,j,N===!0?1:2),g+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bp(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class cu extends yi{constructor(e=1,i=1,a=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:a,heightSegments:l};const c=e/2,f=i/2,h=Math.floor(a),m=Math.floor(l),p=h+1,v=m+1,_=e/h,x=i/m,y=[],E=[],T=[],M=[];for(let g=0;g<v;g++){const O=g*x-f;for(let U=0;U<p;U++){const N=U*_-c;E.push(N,-O,0),T.push(0,0,1),M.push(U/h),M.push(1-g/m)}}for(let g=0;g<m;g++)for(let O=0;O<h;O++){const U=O+p*g,N=O+p*(g+1),V=O+1+p*(g+1),H=O+1+p*g;y.push(U,N,H),y.push(N,V,H)}this.setIndex(y),this.setAttribute("position",new bn(E,3)),this.setAttribute("normal",new bn(T,3)),this.setAttribute("uv",new bn(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cu(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ep extends yi{constructor(e=1,i=32,a=16,l=0,c=Math.PI*2,f=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:a,phiStart:l,phiLength:c,thetaStart:f,thetaLength:h},i=Math.max(3,Math.floor(i)),a=Math.max(2,Math.floor(a));const m=Math.min(f+h,Math.PI);let p=0;const v=[],_=new q,x=new q,y=[],E=[],T=[],M=[];for(let g=0;g<=a;g++){const O=[],U=g/a;let N=0;g===0&&f===0?N=.5/i:g===a&&m===Math.PI&&(N=-.5/i);for(let V=0;V<=i;V++){const H=V/i;_.x=-e*Math.cos(l+H*c)*Math.sin(f+U*h),_.y=e*Math.cos(f+U*h),_.z=e*Math.sin(l+H*c)*Math.sin(f+U*h),E.push(_.x,_.y,_.z),x.copy(_).normalize(),T.push(x.x,x.y,x.z),M.push(H+N,1-U),O.push(p++)}v.push(O)}for(let g=0;g<a;g++)for(let O=0;O<i;O++){const U=v[g][O+1],N=v[g][O],V=v[g+1][O],H=v[g+1][O+1];(g!==0||f>0)&&y.push(U,N,H),(g!==a-1||m<Math.PI)&&y.push(N,V,H)}this.setIndex(y),this.setAttribute("position",new bn(E,3)),this.setAttribute("normal",new bn(T,3)),this.setAttribute("uv",new bn(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ep(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Tp extends yi{constructor(e=1,i=.4,a=12,l=48,c=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:i,radialSegments:a,tubularSegments:l,arc:c},a=Math.floor(a),l=Math.floor(l);const f=[],h=[],m=[],p=[],v=new q,_=new q,x=new q;for(let y=0;y<=a;y++)for(let E=0;E<=l;E++){const T=E/l*c,M=y/a*Math.PI*2;_.x=(e+i*Math.cos(M))*Math.cos(T),_.y=(e+i*Math.cos(M))*Math.sin(T),_.z=i*Math.sin(M),h.push(_.x,_.y,_.z),v.x=e*Math.cos(T),v.y=e*Math.sin(T),x.subVectors(_,v).normalize(),m.push(x.x,x.y,x.z),p.push(E/l),p.push(y/a)}for(let y=1;y<=a;y++)for(let E=1;E<=l;E++){const T=(l+1)*y+E-1,M=(l+1)*(y-1)+E-1,g=(l+1)*(y-1)+E,O=(l+1)*y+E;f.push(T,M,O),f.push(M,g,O)}this.setIndex(f),this.setAttribute("position",new bn(h,3)),this.setAttribute("normal",new bn(m,3)),this.setAttribute("uv",new bn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tp(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class au extends ts{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vp,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class mR extends au{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new At(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return xt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(i){this.ior=(1+.4*i)/(1-.4*i)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new mt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new mt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new mt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Pb extends ts{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vp,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=up,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class zb extends ts{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=w1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Bb extends ts{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function jc(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Ib(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Fb(r){function e(l,c){return r[l]-r[c]}const i=r.length,a=new Array(i);for(let l=0;l!==i;++l)a[l]=l;return a.sort(e),a}function mv(r,e,i){const a=r.length,l=new r.constructor(a);for(let c=0,f=0;f!==a;++c){const h=i[c]*e;for(let m=0;m!==e;++m)l[f++]=r[h+m]}return l}function Sx(r,e,i,a){let l=1,c=r[0];for(;c!==void 0&&c[a]===void 0;)c=r[l++];if(c===void 0)return;let f=c[a];if(f!==void 0)if(Array.isArray(f))do f=c[a],f!==void 0&&(e.push(c.time),i.push(...f)),c=r[l++];while(c!==void 0);else if(f.toArray!==void 0)do f=c[a],f!==void 0&&(e.push(c.time),f.toArray(i,i.length)),c=r[l++];while(c!==void 0);else do f=c[a],f!==void 0&&(e.push(c.time),i.push(f)),c=r[l++];while(c!==void 0)}class uu{constructor(e,i,a,l){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=l!==void 0?l:new i.constructor(a),this.sampleValues=i,this.valueSize=a,this.settings=null,this.DefaultSettings_={}}evaluate(e){const i=this.parameterPositions;let a=this._cachedIndex,l=i[a],c=i[a-1];e:{t:{let f;n:{i:if(!(e<l)){for(let h=a+2;;){if(l===void 0){if(e<c)break i;return a=i.length,this._cachedIndex=a,this.copySampleValue_(a-1)}if(a===h)break;if(c=l,l=i[++a],e<l)break t}f=i.length;break n}if(!(e>=c)){const h=i[1];e<h&&(a=2,c=h);for(let m=a-2;;){if(c===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===m)break;if(l=c,c=i[--a-1],e>=c)break t}f=a,a=0;break n}break e}for(;a<f;){const h=a+f>>>1;e<i[h]?f=h:a=h+1}if(l=i[a],c=i[a-1],c===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(l===void 0)return a=i.length,this._cachedIndex=a,this.copySampleValue_(a-1)}this._cachedIndex=a,this.intervalChanged_(a,c,l)}return this.interpolate_(a,c,e,l)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const i=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l;for(let f=0;f!==l;++f)i[f]=a[c+f];return i}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Hb extends uu{constructor(e,i,a,l){super(e,i,a,l),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:D_,endingEnd:D_}}intervalChanged_(e,i,a){const l=this.parameterPositions;let c=e-2,f=e+1,h=l[c],m=l[f];if(h===void 0)switch(this.getSettings_().endingStart){case N_:c=e,h=2*i-a;break;case U_:c=l.length-2,h=i+l[c]-l[c+1];break;default:c=e,h=a}if(m===void 0)switch(this.getSettings_().endingEnd){case N_:f=e,m=2*a-i;break;case U_:f=1,m=a+l[1]-l[0];break;default:f=e-1,m=i}const p=(a-i)*.5,v=this.valueSize;this._weightPrev=p/(i-h),this._weightNext=p/(m-a),this._offsetPrev=c*v,this._offsetNext=f*v}interpolate_(e,i,a,l){const c=this.resultBuffer,f=this.sampleValues,h=this.valueSize,m=e*h,p=m-h,v=this._offsetPrev,_=this._offsetNext,x=this._weightPrev,y=this._weightNext,E=(a-i)/(l-i),T=E*E,M=T*E,g=-x*M+2*x*T-x*E,O=(1+x)*M+(-1.5-2*x)*T+(-.5+x)*E+1,U=(-1-y)*M+(1.5+y)*T+.5*E,N=y*M-y*T;for(let V=0;V!==h;++V)c[V]=g*f[v+V]+O*f[p+V]+U*f[m+V]+N*f[_+V];return c}}class Vb extends uu{constructor(e,i,a,l){super(e,i,a,l)}interpolate_(e,i,a,l){const c=this.resultBuffer,f=this.sampleValues,h=this.valueSize,m=e*h,p=m-h,v=(a-i)/(l-i),_=1-v;for(let x=0;x!==h;++x)c[x]=f[p+x]*_+f[m+x]*v;return c}}class Gb extends uu{constructor(e,i,a,l){super(e,i,a,l)}interpolate_(e){return this.copySampleValue_(e-1)}}class Ui{constructor(e,i,a,l){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(i===void 0||i.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=jc(i,this.TimeBufferType),this.values=jc(a,this.ValueBufferType),this.setInterpolation(l||this.DefaultInterpolation)}static toJSON(e){const i=e.constructor;let a;if(i.toJSON!==this.toJSON)a=i.toJSON(e);else{a={name:e.name,times:jc(e.times,Array),values:jc(e.values,Array)};const l=e.getInterpolation();l!==e.DefaultInterpolation&&(a.interpolation=l)}return a.type=e.ValueTypeName,a}InterpolantFactoryMethodDiscrete(e){return new Gb(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Vb(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Hb(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let i;switch(e){case $c:i=this.InterpolantFactoryMethodDiscrete;break;case $d:i=this.InterpolantFactoryMethodLinear;break;case Ch:i=this.InterpolantFactoryMethodSmooth;break}if(i===void 0){const a="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(a);return console.warn("THREE.KeyframeTrack:",a),this}return this.createInterpolant=i,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $c;case this.InterpolantFactoryMethodLinear:return $d;case this.InterpolantFactoryMethodSmooth:return Ch}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const i=this.times;for(let a=0,l=i.length;a!==l;++a)i[a]+=e}return this}scale(e){if(e!==1){const i=this.times;for(let a=0,l=i.length;a!==l;++a)i[a]*=e}return this}trim(e,i){const a=this.times,l=a.length;let c=0,f=l-1;for(;c!==l&&a[c]<e;)++c;for(;f!==-1&&a[f]>i;)--f;if(++f,c!==0||f!==l){c>=f&&(f=Math.max(f,1),c=f-1);const h=this.getValueSize();this.times=a.slice(c,f),this.values=this.values.slice(c*h,f*h)}return this}validate(){let e=!0;const i=this.getValueSize();i-Math.floor(i)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const a=this.times,l=this.values,c=a.length;c===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let f=null;for(let h=0;h!==c;h++){const m=a[h];if(typeof m=="number"&&isNaN(m)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,h,m),e=!1;break}if(f!==null&&f>m){console.error("THREE.KeyframeTrack: Out of order keys.",this,h,m,f),e=!1;break}f=m}if(l!==void 0&&Ib(l))for(let h=0,m=l.length;h!==m;++h){const p=l[h];if(isNaN(p)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,h,p),e=!1;break}}return e}optimize(){const e=this.times.slice(),i=this.values.slice(),a=this.getValueSize(),l=this.getInterpolation()===Ch,c=e.length-1;let f=1;for(let h=1;h<c;++h){let m=!1;const p=e[h],v=e[h+1];if(p!==v&&(h!==1||p!==e[0]))if(l)m=!0;else{const _=h*a,x=_-a,y=_+a;for(let E=0;E!==a;++E){const T=i[_+E];if(T!==i[x+E]||T!==i[y+E]){m=!0;break}}}if(m){if(h!==f){e[f]=e[h];const _=h*a,x=f*a;for(let y=0;y!==a;++y)i[x+y]=i[_+y]}++f}}if(c>0){e[f]=e[c];for(let h=c*a,m=f*a,p=0;p!==a;++p)i[m+p]=i[h+p];++f}return f!==e.length?(this.times=e.slice(0,f),this.values=i.slice(0,f*a)):(this.times=e,this.values=i),this}clone(){const e=this.times.slice(),i=this.values.slice(),a=this.constructor,l=new a(this.name,e,i);return l.createInterpolant=this.createInterpolant,l}}Ui.prototype.ValueTypeName="";Ui.prototype.TimeBufferType=Float32Array;Ui.prototype.ValueBufferType=Float32Array;Ui.prototype.DefaultInterpolation=$d;class qr extends Ui{constructor(e,i,a){super(e,i,a)}}qr.prototype.ValueTypeName="bool";qr.prototype.ValueBufferType=Array;qr.prototype.DefaultInterpolation=$c;qr.prototype.InterpolantFactoryMethodLinear=void 0;qr.prototype.InterpolantFactoryMethodSmooth=void 0;class Mx extends Ui{constructor(e,i,a,l){super(e,i,a,l)}}Mx.prototype.ValueTypeName="color";class su extends Ui{constructor(e,i,a,l){super(e,i,a,l)}}su.prototype.ValueTypeName="number";class kb extends uu{constructor(e,i,a,l){super(e,i,a,l)}interpolate_(e,i,a,l){const c=this.resultBuffer,f=this.sampleValues,h=this.valueSize,m=(a-i)/(l-i);let p=e*h;for(let v=p+h;p!==v;p+=4)Wr.slerpFlat(c,0,f,p-h,f,p,m);return c}}class fu extends Ui{constructor(e,i,a,l){super(e,i,a,l)}InterpolantFactoryMethodLinear(e){return new kb(this.times,this.values,this.getValueSize(),e)}}fu.prototype.ValueTypeName="quaternion";fu.prototype.InterpolantFactoryMethodSmooth=void 0;class Yr extends Ui{constructor(e,i,a){super(e,i,a)}}Yr.prototype.ValueTypeName="string";Yr.prototype.ValueBufferType=Array;Yr.prototype.DefaultInterpolation=$c;Yr.prototype.InterpolantFactoryMethodLinear=void 0;Yr.prototype.InterpolantFactoryMethodSmooth=void 0;class ru extends Ui{constructor(e,i,a,l){super(e,i,a,l)}}ru.prototype.ValueTypeName="vector";class gR{constructor(e="",i=-1,a=[],l=A1){this.name=e,this.tracks=a,this.duration=i,this.blendMode=l,this.uuid=Di(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const i=[],a=e.tracks,l=1/(e.fps||1);for(let f=0,h=a.length;f!==h;++f)i.push(Xb(a[f]).scale(l));const c=new this(e.name,e.duration,i,e.blendMode);return c.uuid=e.uuid,c.userData=JSON.parse(e.userData||"{}"),c}static toJSON(e){const i=[],a=e.tracks,l={name:e.name,duration:e.duration,tracks:i,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let c=0,f=a.length;c!==f;++c)i.push(Ui.toJSON(a[c]));return l}static CreateFromMorphTargetSequence(e,i,a,l){const c=i.length,f=[];for(let h=0;h<c;h++){let m=[],p=[];m.push((h+c-1)%c,h,(h+1)%c),p.push(0,1,0);const v=Fb(m);m=mv(m,1,v),p=mv(p,1,v),!l&&m[0]===0&&(m.push(c),p.push(p[0])),f.push(new su(".morphTargetInfluences["+i[h].name+"]",m,p).scale(1/a))}return new this(e,-1,f)}static findByName(e,i){let a=e;if(!Array.isArray(e)){const l=e;a=l.geometry&&l.geometry.animations||l.animations}for(let l=0;l<a.length;l++)if(a[l].name===i)return a[l];return null}static CreateClipsFromMorphTargetSequences(e,i,a){const l={},c=/^([\w-]*?)([\d]+)$/;for(let h=0,m=e.length;h<m;h++){const p=e[h],v=p.name.match(c);if(v&&v.length>1){const _=v[1];let x=l[_];x||(l[_]=x=[]),x.push(p)}}const f=[];for(const h in l)f.push(this.CreateFromMorphTargetSequence(h,l[h],i,a));return f}static parseAnimation(e,i){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const a=function(_,x,y,E,T){if(y.length!==0){const M=[],g=[];Sx(y,M,g,E),M.length!==0&&T.push(new _(x,M,g))}},l=[],c=e.name||"default",f=e.fps||30,h=e.blendMode;let m=e.length||-1;const p=e.hierarchy||[];for(let _=0;_<p.length;_++){const x=p[_].keys;if(!(!x||x.length===0))if(x[0].morphTargets){const y={};let E;for(E=0;E<x.length;E++)if(x[E].morphTargets)for(let T=0;T<x[E].morphTargets.length;T++)y[x[E].morphTargets[T]]=-1;for(const T in y){const M=[],g=[];for(let O=0;O!==x[E].morphTargets.length;++O){const U=x[E];M.push(U.time),g.push(U.morphTarget===T?1:0)}l.push(new su(".morphTargetInfluence["+T+"]",M,g))}m=y.length*f}else{const y=".bones["+i[_].name+"]";a(ru,y+".position",x,"pos",l),a(fu,y+".quaternion",x,"rot",l),a(ru,y+".scale",x,"scl",l)}}return l.length===0?null:new this(c,m,l,h)}resetDuration(){const e=this.tracks;let i=0;for(let a=0,l=e.length;a!==l;++a){const c=this.tracks[a];i=Math.max(i,c.times[c.times.length-1])}return this.duration=i,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let i=0;i<this.tracks.length;i++)e=e&&this.tracks[i].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let a=0;a<this.tracks.length;a++)e.push(this.tracks[a].clone());const i=new this.constructor(this.name,this.duration,e,this.blendMode);return i.userData=JSON.parse(JSON.stringify(this.userData)),i}toJSON(){return this.constructor.toJSON(this)}}function jb(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return su;case"vector":case"vector2":case"vector3":case"vector4":return ru;case"color":return Mx;case"quaternion":return fu;case"bool":case"boolean":return qr;case"string":return Yr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function Xb(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=jb(r.type);if(r.times===void 0){const i=[],a=[];Sx(r.keys,i,a,"value"),r.times=i,r.values=a}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}const _a={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class Wb{constructor(e,i,a){const l=this;let c=!1,f=0,h=0,m;const p=[];this.onStart=void 0,this.onLoad=e,this.onProgress=i,this.onError=a,this.abortController=new AbortController,this.itemStart=function(v){h++,c===!1&&l.onStart!==void 0&&l.onStart(v,f,h),c=!0},this.itemEnd=function(v){f++,l.onProgress!==void 0&&l.onProgress(v,f,h),f===h&&(c=!1,l.onLoad!==void 0&&l.onLoad())},this.itemError=function(v){l.onError!==void 0&&l.onError(v)},this.resolveURL=function(v){return m?m(v):v},this.setURLModifier=function(v){return m=v,this},this.addHandler=function(v,_){return p.push(v,_),this},this.removeHandler=function(v){const _=p.indexOf(v);return _!==-1&&p.splice(_,2),this},this.getHandler=function(v){for(let _=0,x=p.length;_<x;_+=2){const y=p[_],E=p[_+1];if(y.global&&(y.lastIndex=0),y.test(v))return E}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const qb=new Wb;class cl{constructor(e){this.manager=e!==void 0?e:qb,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,i){const a=this;return new Promise(function(l,c){a.load(e,l,i,c)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}cl.DEFAULT_MATERIAL_NAME="__DEFAULT";const pa={};class Yb extends Error{constructor(e,i){super(e),this.response=i}}class _R extends cl{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,i,a,l){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const c=_a.get(`file:${e}`);if(c!==void 0)return this.manager.itemStart(e),setTimeout(()=>{i&&i(c),this.manager.itemEnd(e)},0),c;if(pa[e]!==void 0){pa[e].push({onLoad:i,onProgress:a,onError:l});return}pa[e]=[],pa[e].push({onLoad:i,onProgress:a,onError:l});const f=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),h=this.mimeType,m=this.responseType;fetch(f).then(p=>{if(p.status===200||p.status===0){if(p.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||p.body===void 0||p.body.getReader===void 0)return p;const v=pa[e],_=p.body.getReader(),x=p.headers.get("X-File-Size")||p.headers.get("Content-Length"),y=x?parseInt(x):0,E=y!==0;let T=0;const M=new ReadableStream({start(g){O();function O(){_.read().then(({done:U,value:N})=>{if(U)g.close();else{T+=N.byteLength;const V=new ProgressEvent("progress",{lengthComputable:E,loaded:T,total:y});for(let H=0,L=v.length;H<L;H++){const j=v[H];j.onProgress&&j.onProgress(V)}g.enqueue(N),O()}},U=>{g.error(U)})}}});return new Response(M)}else throw new Yb(`fetch for "${p.url}" responded with ${p.status}: ${p.statusText}`,p)}).then(p=>{switch(m){case"arraybuffer":return p.arrayBuffer();case"blob":return p.blob();case"document":return p.text().then(v=>new DOMParser().parseFromString(v,h));case"json":return p.json();default:if(h==="")return p.text();{const _=/charset="?([^;"\s]*)"?/i.exec(h),x=_&&_[1]?_[1].toLowerCase():void 0,y=new TextDecoder(x);return p.arrayBuffer().then(E=>y.decode(E))}}}).then(p=>{_a.add(`file:${e}`,p);const v=pa[e];delete pa[e];for(let _=0,x=v.length;_<x;_++){const y=v[_];y.onLoad&&y.onLoad(p)}}).catch(p=>{const v=pa[e];if(v===void 0)throw this.manager.itemError(e),p;delete pa[e];for(let _=0,x=v.length;_<x;_++){const y=v[_];y.onError&&y.onError(p)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Ur=new WeakMap;class Zb extends cl{constructor(e){super(e)}load(e,i,a,l){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const c=this,f=_a.get(`image:${e}`);if(f!==void 0){if(f.complete===!0)c.manager.itemStart(e),setTimeout(function(){i&&i(f),c.manager.itemEnd(e)},0);else{let _=Ur.get(f);_===void 0&&(_=[],Ur.set(f,_)),_.push({onLoad:i,onError:l})}return f}const h=rl("img");function m(){v(),i&&i(this);const _=Ur.get(this)||[];for(let x=0;x<_.length;x++){const y=_[x];y.onLoad&&y.onLoad(this)}Ur.delete(this),c.manager.itemEnd(e)}function p(_){v(),l&&l(_),_a.remove(`image:${e}`);const x=Ur.get(this)||[];for(let y=0;y<x.length;y++){const E=x[y];E.onError&&E.onError(_)}Ur.delete(this),c.manager.itemError(e),c.manager.itemEnd(e)}function v(){h.removeEventListener("load",m,!1),h.removeEventListener("error",p,!1)}return h.addEventListener("load",m,!1),h.addEventListener("error",p,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(h.crossOrigin=this.crossOrigin),_a.add(`image:${e}`,h),c.manager.itemStart(e),h.src=e,h}}class vR extends cl{constructor(e){super(e)}load(e,i,a,l){const c=new Dn,f=new Zb(this.manager);return f.setCrossOrigin(this.crossOrigin),f.setPath(this.path),f.load(e,function(h){c.image=h,c.needsUpdate=!0,i!==void 0&&i(c)},a,l),c}}class hu extends tn{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new mt(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}class Kb extends hu{constructor(e,i,a){super(e,a),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new mt(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}}const td=new Et,gv=new q,_v=new q;class Ap{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.mapType=ki,this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mp,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,a=this.matrix;gv.setFromMatrixPosition(e.matrixWorld),i.position.copy(gv),_v.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(_v),i.updateMatrixWorld(),td.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(td,i.coordinateSystem,i.reversedDepth),i.reversedDepth?a.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):a.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),a.multiply(td)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Qb extends Ap{constructor(){super(new ai(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const i=this.camera,a=kr*2*e.angle*this.focus,l=this.mapSize.width/this.mapSize.height*this.aspect,c=e.distance||i.far;(a!==i.fov||l!==i.aspect||c!==i.far)&&(i.fov=a,i.aspect=l,i.far=c,i.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class xR extends hu{constructor(e,i,a=0,l=Math.PI/3,c=0,f=2){super(e,i),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.distance=a,this.angle=l,this.penumbra=c,this.decay=f,this.map=null,this.shadow=new Qb}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,i){return super.copy(e,i),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const vv=new Et,Ko=new q,nd=new q;class Jb extends Ap{constructor(){super(new ai(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new At(4,2),this._viewportCount=6,this._viewports=[new Ot(2,1,1,1),new Ot(0,1,1,1),new Ot(3,1,1,1),new Ot(1,1,1,1),new Ot(3,0,1,1),new Ot(1,0,1,1)],this._cubeDirections=[new q(1,0,0),new q(-1,0,0),new q(0,0,1),new q(0,0,-1),new q(0,1,0),new q(0,-1,0)],this._cubeUps=[new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,0,1),new q(0,0,-1)]}updateMatrices(e,i=0){const a=this.camera,l=this.matrix,c=e.distance||a.far;c!==a.far&&(a.far=c,a.updateProjectionMatrix()),Ko.setFromMatrixPosition(e.matrixWorld),a.position.copy(Ko),nd.copy(a.position),nd.add(this._cubeDirections[i]),a.up.copy(this._cubeUps[i]),a.lookAt(nd),a.updateMatrixWorld(),l.makeTranslation(-Ko.x,-Ko.y,-Ko.z),vv.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vv,a.coordinateSystem,a.reversedDepth)}}class $b extends hu{constructor(e,i,a=0,l=2){super(e,i),this.isPointLight=!0,this.type="PointLight",this.distance=a,this.decay=l,this.shadow=new Jb}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,i){return super.copy(e,i),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class wp extends hx{constructor(e=-1,i=1,a=1,l=-1,c=.1,f=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=a,this.bottom=l,this.near=c,this.far=f,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,a,l,c,f){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=a,this.view.offsetY=l,this.view.width=c,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),a=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=a-e,f=a+e,h=l+i,m=l-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=p*this.view.offsetX,f=c+p*this.view.width,h-=v*this.view.offsetY,m=h-v*this.view.height}this.projectionMatrix.makeOrthographic(c,f,h,m,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class eE extends Ap{constructor(){super(new wp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class xv extends hu{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new eE}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class yR{static extractUrlBase(e){const i=e.lastIndexOf("/");return i===-1?"./":e.slice(0,i+1)}static resolveURL(e,i){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(i)&&/^\//.test(e)&&(i=i.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:i+e)}}const id=new WeakMap;class SR extends cl{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,i,a,l){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const c=this,f=_a.get(`image-bitmap:${e}`);if(f!==void 0){if(c.manager.itemStart(e),f.then){f.then(p=>{if(id.has(f)===!0)l&&l(id.get(f)),c.manager.itemError(e),c.manager.itemEnd(e);else return i&&i(p),c.manager.itemEnd(e),p});return}return setTimeout(function(){i&&i(f),c.manager.itemEnd(e)},0),f}const h={};h.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",h.headers=this.requestHeader,h.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const m=fetch(e,h).then(function(p){return p.blob()}).then(function(p){return createImageBitmap(p,Object.assign(c.options,{colorSpaceConversion:"none"}))}).then(function(p){return _a.add(`image-bitmap:${e}`,p),i&&i(p),c.manager.itemEnd(e),p}).catch(function(p){l&&l(p),id.set(m,p),_a.remove(`image-bitmap:${e}`),c.manager.itemError(e),c.manager.itemEnd(e)});_a.add(`image-bitmap:${e}`,m),c.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class tE extends ai{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Rp="\\[\\]\\.:\\/",nE=new RegExp("["+Rp+"]","g"),Cp="[^"+Rp+"]",iE="[^"+Rp.replace("\\.","")+"]",aE=/((?:WC+[\/:])*)/.source.replace("WC",Cp),sE=/(WCOD+)?/.source.replace("WCOD",iE),rE=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cp),oE=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cp),lE=new RegExp("^"+aE+sE+rE+oE+"$"),cE=["material","materials","bones","map"];class uE{constructor(e,i,a){const l=a||Xt.parseTrackName(i);this._targetGroup=e,this._bindings=e.subscribe_(i,l)}getValue(e,i){this.bind();const a=this._targetGroup.nCachedObjects_,l=this._bindings[a];l!==void 0&&l.getValue(e,i)}setValue(e,i){const a=this._bindings;for(let l=this._targetGroup.nCachedObjects_,c=a.length;l!==c;++l)a[l].setValue(e,i)}bind(){const e=this._bindings;for(let i=this._targetGroup.nCachedObjects_,a=e.length;i!==a;++i)e[i].bind()}unbind(){const e=this._bindings;for(let i=this._targetGroup.nCachedObjects_,a=e.length;i!==a;++i)e[i].unbind()}}class Xt{constructor(e,i,a){this.path=i,this.parsedPath=a||Xt.parseTrackName(i),this.node=Xt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,i,a){return e&&e.isAnimationObjectGroup?new Xt.Composite(e,i,a):new Xt(e,i,a)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(nE,"")}static parseTrackName(e){const i=lE.exec(e);if(i===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const a={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},l=a.nodeName&&a.nodeName.lastIndexOf(".");if(l!==void 0&&l!==-1){const c=a.nodeName.substring(l+1);cE.indexOf(c)!==-1&&(a.nodeName=a.nodeName.substring(0,l),a.objectName=c)}if(a.propertyName===null||a.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return a}static findNode(e,i){if(i===void 0||i===""||i==="."||i===-1||i===e.name||i===e.uuid)return e;if(e.skeleton){const a=e.skeleton.getBoneByName(i);if(a!==void 0)return a}if(e.children){const a=function(c){for(let f=0;f<c.length;f++){const h=c[f];if(h.name===i||h.uuid===i)return h;const m=a(h.children);if(m)return m}return null},l=a(e.children);if(l)return l}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,i){e[i]=this.targetObject[this.propertyName]}_getValue_array(e,i){const a=this.resolvedProperty;for(let l=0,c=a.length;l!==c;++l)e[i++]=a[l]}_getValue_arrayElement(e,i){e[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,i){this.resolvedProperty.toArray(e,i)}_setValue_direct(e,i){this.targetObject[this.propertyName]=e[i]}_setValue_direct_setNeedsUpdate(e,i){this.targetObject[this.propertyName]=e[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,i){this.targetObject[this.propertyName]=e[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,i){const a=this.resolvedProperty;for(let l=0,c=a.length;l!==c;++l)a[l]=e[i++]}_setValue_array_setNeedsUpdate(e,i){const a=this.resolvedProperty;for(let l=0,c=a.length;l!==c;++l)a[l]=e[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,i){const a=this.resolvedProperty;for(let l=0,c=a.length;l!==c;++l)a[l]=e[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,i){this.resolvedProperty[this.propertyIndex]=e[i]}_setValue_arrayElement_setNeedsUpdate(e,i){this.resolvedProperty[this.propertyIndex]=e[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,i){this.resolvedProperty[this.propertyIndex]=e[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,i){this.resolvedProperty.fromArray(e,i)}_setValue_fromArray_setNeedsUpdate(e,i){this.resolvedProperty.fromArray(e,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,i){this.resolvedProperty.fromArray(e,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,i){this.bind(),this.getValue(e,i)}_setValue_unbound(e,i){this.bind(),this.setValue(e,i)}bind(){let e=this.node;const i=this.parsedPath,a=i.objectName,l=i.propertyName;let c=i.propertyIndex;if(e||(e=Xt.findNode(this.rootNode,i.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(a){let p=i.objectIndex;switch(a){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let v=0;v<e.length;v++)if(e[v].name===p){p=v;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[a]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[a]}if(p!==void 0){if(e[p]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[p]}}const f=e[l];if(f===void 0){const p=i.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+p+"."+l+" but it wasn't found.",e);return}let h=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?h=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(h=this.Versioning.MatrixWorldNeedsUpdate);let m=this.BindingType.Direct;if(c!==void 0){if(l==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[c]!==void 0&&(c=e.morphTargetDictionary[c])}m=this.BindingType.ArrayElement,this.resolvedProperty=f,this.propertyIndex=c}else f.fromArray!==void 0&&f.toArray!==void 0?(m=this.BindingType.HasFromToArray,this.resolvedProperty=f):Array.isArray(f)?(m=this.BindingType.EntireArray,this.resolvedProperty=f):this.propertyName=l;this.getValue=this.GetterByBindingType[m],this.setValue=this.SetterByBindingTypeAndVersioning[m][h]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Xt.Composite=uE;Xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xt.prototype.GetterByBindingType=[Xt.prototype._getValue_direct,Xt.prototype._getValue_array,Xt.prototype._getValue_arrayElement,Xt.prototype._getValue_toArray];Xt.prototype.SetterByBindingTypeAndVersioning=[[Xt.prototype._setValue_direct,Xt.prototype._setValue_direct_setNeedsUpdate,Xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_array,Xt.prototype._setValue_array_setNeedsUpdate,Xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_arrayElement,Xt.prototype._setValue_arrayElement_setNeedsUpdate,Xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_fromArray,Xt.prototype._setValue_fromArray_setNeedsUpdate,Xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function yv(r,e,i,a){const l=fE(a);switch(i){case tx:return r*e;case pp:return r*e/l.components*l.byteLength;case mp:return r*e/l.components*l.byteLength;case ix:return r*e*2/l.components*l.byteLength;case gp:return r*e*2/l.components*l.byteLength;case nx:return r*e*3/l.components*l.byteLength;case vi:return r*e*4/l.components*l.byteLength;case _p:return r*e*4/l.components*l.byteLength;case Yc:case Zc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Kc:case Qc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Ad:case Rd:return Math.max(r,16)*Math.max(e,8)/4;case Td:case wd:return Math.max(r,8)*Math.max(e,8)/2;case Cd:case Dd:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Nd:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Ud:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Ld:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Od:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Pd:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case zd:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Bd:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Id:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Fd:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Hd:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Vd:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Gd:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case kd:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case jd:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Xd:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Wd:case qd:case Yd:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Zd:case Kd:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Qd:case Jd:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function fE(r){switch(r){case ki:case Qv:return{byteLength:1,components:1};case nl:case Jv:case ll:return{byteLength:2,components:1};case hp:case dp:return{byteLength:2,components:4};case Os:case fp:case Ci:return{byteLength:4,components:1};case $v:case ex:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:cp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=cp);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function bx(){let r=null,e=!1,i=null,a=null;function l(c,f){i(c,f),a=r.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(a=r.requestAnimationFrame(l),e=!0)},stop:function(){r.cancelAnimationFrame(a),e=!1},setAnimationLoop:function(c){i=c},setContext:function(c){r=c}}}function hE(r){const e=new WeakMap;function i(h,m){const p=h.array,v=h.usage,_=p.byteLength,x=r.createBuffer();r.bindBuffer(m,x),r.bufferData(m,p,v),h.onUploadCallback();let y;if(p instanceof Float32Array)y=r.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)y=r.HALF_FLOAT;else if(p instanceof Uint16Array)h.isFloat16BufferAttribute?y=r.HALF_FLOAT:y=r.UNSIGNED_SHORT;else if(p instanceof Int16Array)y=r.SHORT;else if(p instanceof Uint32Array)y=r.UNSIGNED_INT;else if(p instanceof Int32Array)y=r.INT;else if(p instanceof Int8Array)y=r.BYTE;else if(p instanceof Uint8Array)y=r.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)y=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:x,type:y,bytesPerElement:p.BYTES_PER_ELEMENT,version:h.version,size:_}}function a(h,m,p){const v=m.array,_=m.updateRanges;if(r.bindBuffer(p,h),_.length===0)r.bufferSubData(p,0,v);else{_.sort((y,E)=>y.start-E.start);let x=0;for(let y=1;y<_.length;y++){const E=_[x],T=_[y];T.start<=E.start+E.count+1?E.count=Math.max(E.count,T.start+T.count-E.start):(++x,_[x]=T)}_.length=x+1;for(let y=0,E=_.length;y<E;y++){const T=_[y];r.bufferSubData(p,T.start*v.BYTES_PER_ELEMENT,v,T.start,T.count)}m.clearUpdateRanges()}m.onUploadCallback()}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function c(h){h.isInterleavedBufferAttribute&&(h=h.data);const m=e.get(h);m&&(r.deleteBuffer(m.buffer),e.delete(h))}function f(h,m){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const v=e.get(h);(!v||v.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const p=e.get(h);if(p===void 0)e.set(h,i(h,m));else if(p.version<h.version){if(p.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");a(p.buffer,h,m),p.version=h.version}}return{get:l,remove:c,update:f}}var dE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pE=`#ifdef USE_ALPHAHASH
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
#endif`,mE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_E=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xE=`#ifdef USE_AOMAP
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
#endif`,yE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,SE=`#ifdef USE_BATCHING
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
#endif`,ME=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,EE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,TE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,AE=`#ifdef USE_IRIDESCENCE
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
#endif`,wE=`#ifdef USE_BUMPMAP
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
#endif`,RE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,CE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,DE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,NE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,UE=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,LE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,OE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,PE=`#if defined( USE_COLOR_ALPHA )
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
#endif`,zE=`#define PI 3.141592653589793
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
} // validated`,BE=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,IE=`vec3 transformedNormal = objectNormal;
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
#endif`,FE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,HE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,VE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,GE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kE="gl_FragColor = linearToOutputTexel( gl_FragColor );",jE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,XE=`#ifdef USE_ENVMAP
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
#endif`,WE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qE=`#ifdef USE_ENVMAP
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
#endif`,YE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ZE=`#ifdef USE_ENVMAP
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
#endif`,KE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,QE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,JE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$E=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,eT=`#ifdef USE_GRADIENTMAP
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
}`,tT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,iT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,aT=`uniform bool receiveShadow;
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
#endif`,sT=`#ifdef USE_ENVMAP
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
#endif`,rT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,oT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,uT=`PhysicalMaterial material;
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
#endif`,fT=`struct PhysicalMaterial {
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
}`,hT=`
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
#endif`,dT=`#if defined( RE_IndirectDiffuse )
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
#endif`,pT=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_T=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ST=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,MT=`#if defined( USE_POINTS_UV )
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
#endif`,bT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ET=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,TT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,AT=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,RT=`#ifdef USE_MORPHTARGETS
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
#endif`,CT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,DT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,NT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,UT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,LT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,OT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,PT=`#ifdef USE_NORMALMAP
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
#endif`,zT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,BT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,IT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,FT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,HT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,VT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,GT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,XT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,WT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,YT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ZT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,KT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,QT=`float getShadowMask() {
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
}`,JT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$T=`#ifdef USE_SKINNING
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
#endif`,eA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tA=`#ifdef USE_SKINNING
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
#endif`,nA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,iA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,aA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rA=`#ifdef USE_TRANSMISSION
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
#endif`,oA=`#ifdef USE_TRANSMISSION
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
#endif`,lA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const hA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dA=`uniform sampler2D t2D;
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
}`,pA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mA=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_A=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vA=`#include <common>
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
}`,xA=`#if DEPTH_PACKING == 3200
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
}`,yA=`#define DISTANCE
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
}`,SA=`#define DISTANCE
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
}`,MA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,EA=`uniform float scale;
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
}`,TA=`uniform vec3 diffuse;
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
}`,AA=`#include <common>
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
}`,wA=`uniform vec3 diffuse;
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
}`,RA=`#define LAMBERT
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
}`,CA=`#define LAMBERT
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
}`,DA=`#define MATCAP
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
}`,NA=`#define MATCAP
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
}`,UA=`#define NORMAL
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
}`,LA=`#define NORMAL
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
}`,OA=`#define PHONG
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
}`,PA=`#define PHONG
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
}`,zA=`#define STANDARD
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
}`,BA=`#define STANDARD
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
}`,IA=`#define TOON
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
}`,FA=`#define TOON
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
}`,HA=`uniform float size;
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
}`,VA=`uniform vec3 diffuse;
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
}`,GA=`#include <common>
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
}`,kA=`uniform vec3 color;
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
}`,jA=`uniform float rotation;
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
}`,XA=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:dE,alphahash_pars_fragment:pE,alphamap_fragment:mE,alphamap_pars_fragment:gE,alphatest_fragment:_E,alphatest_pars_fragment:vE,aomap_fragment:xE,aomap_pars_fragment:yE,batching_pars_vertex:SE,batching_vertex:ME,begin_vertex:bE,beginnormal_vertex:EE,bsdfs:TE,iridescence_fragment:AE,bumpmap_pars_fragment:wE,clipping_planes_fragment:RE,clipping_planes_pars_fragment:CE,clipping_planes_pars_vertex:DE,clipping_planes_vertex:NE,color_fragment:UE,color_pars_fragment:LE,color_pars_vertex:OE,color_vertex:PE,common:zE,cube_uv_reflection_fragment:BE,defaultnormal_vertex:IE,displacementmap_pars_vertex:FE,displacementmap_vertex:HE,emissivemap_fragment:VE,emissivemap_pars_fragment:GE,colorspace_fragment:kE,colorspace_pars_fragment:jE,envmap_fragment:XE,envmap_common_pars_fragment:WE,envmap_pars_fragment:qE,envmap_pars_vertex:YE,envmap_physical_pars_fragment:sT,envmap_vertex:ZE,fog_vertex:KE,fog_pars_vertex:QE,fog_fragment:JE,fog_pars_fragment:$E,gradientmap_pars_fragment:eT,lightmap_pars_fragment:tT,lights_lambert_fragment:nT,lights_lambert_pars_fragment:iT,lights_pars_begin:aT,lights_toon_fragment:rT,lights_toon_pars_fragment:oT,lights_phong_fragment:lT,lights_phong_pars_fragment:cT,lights_physical_fragment:uT,lights_physical_pars_fragment:fT,lights_fragment_begin:hT,lights_fragment_maps:dT,lights_fragment_end:pT,logdepthbuf_fragment:mT,logdepthbuf_pars_fragment:gT,logdepthbuf_pars_vertex:_T,logdepthbuf_vertex:vT,map_fragment:xT,map_pars_fragment:yT,map_particle_fragment:ST,map_particle_pars_fragment:MT,metalnessmap_fragment:bT,metalnessmap_pars_fragment:ET,morphinstance_vertex:TT,morphcolor_vertex:AT,morphnormal_vertex:wT,morphtarget_pars_vertex:RT,morphtarget_vertex:CT,normal_fragment_begin:DT,normal_fragment_maps:NT,normal_pars_fragment:UT,normal_pars_vertex:LT,normal_vertex:OT,normalmap_pars_fragment:PT,clearcoat_normal_fragment_begin:zT,clearcoat_normal_fragment_maps:BT,clearcoat_pars_fragment:IT,iridescence_pars_fragment:FT,opaque_fragment:HT,packing:VT,premultiplied_alpha_fragment:GT,project_vertex:kT,dithering_fragment:jT,dithering_pars_fragment:XT,roughnessmap_fragment:WT,roughnessmap_pars_fragment:qT,shadowmap_pars_fragment:YT,shadowmap_pars_vertex:ZT,shadowmap_vertex:KT,shadowmask_pars_fragment:QT,skinbase_vertex:JT,skinning_pars_vertex:$T,skinning_vertex:eA,skinnormal_vertex:tA,specularmap_fragment:nA,specularmap_pars_fragment:iA,tonemapping_fragment:aA,tonemapping_pars_fragment:sA,transmission_fragment:rA,transmission_pars_fragment:oA,uv_pars_fragment:lA,uv_pars_vertex:cA,uv_vertex:uA,worldpos_vertex:fA,background_vert:hA,background_frag:dA,backgroundCube_vert:pA,backgroundCube_frag:mA,cube_vert:gA,cube_frag:_A,depth_vert:vA,depth_frag:xA,distanceRGBA_vert:yA,distanceRGBA_frag:SA,equirect_vert:MA,equirect_frag:bA,linedashed_vert:EA,linedashed_frag:TA,meshbasic_vert:AA,meshbasic_frag:wA,meshlambert_vert:RA,meshlambert_frag:CA,meshmatcap_vert:DA,meshmatcap_frag:NA,meshnormal_vert:UA,meshnormal_frag:LA,meshphong_vert:OA,meshphong_frag:PA,meshphysical_vert:zA,meshphysical_frag:BA,meshtoon_vert:IA,meshtoon_frag:FA,points_vert:HA,points_frag:VA,shadow_vert:GA,shadow_frag:kA,sprite_vert:jA,sprite_frag:XA},Oe={common:{diffuse:{value:new mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new mt(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},Fi={basic:{uniforms:Fn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:Fn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new mt(0)}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:Fn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new mt(0)},specular:{value:new mt(1118481)},shininess:{value:30}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:Fn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:Fn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new mt(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:Fn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:Fn([Oe.points,Oe.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:Fn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:Fn([Oe.common,Oe.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:Fn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:Fn([Oe.sprite,Oe.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distanceRGBA:{uniforms:Fn([Oe.common,Oe.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distanceRGBA_vert,fragmentShader:dt.distanceRGBA_frag},shadow:{uniforms:Fn([Oe.lights,Oe.fog,{color:{value:new mt(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};Fi.physical={uniforms:Fn([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new mt(0)},specularColor:{value:new mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};const Xc={r:0,b:0,g:0},As=new Ni,WA=new Et;function qA(r,e,i,a,l,c,f){const h=new mt(0);let m=c===!0?0:1,p,v,_=null,x=0,y=null;function E(U){let N=U.isScene===!0?U.background:null;return N&&N.isTexture&&(N=(U.backgroundBlurriness>0?i:e).get(N)),N}function T(U){let N=!1;const V=E(U);V===null?g(h,m):V&&V.isColor&&(g(V,1),N=!0);const H=r.xr.getEnvironmentBlendMode();H==="additive"?a.buffers.color.setClear(0,0,0,1,f):H==="alpha-blend"&&a.buffers.color.setClear(0,0,0,0,f),(r.autoClear||N)&&(a.buffers.depth.setTest(!0),a.buffers.depth.setMask(!0),a.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function M(U,N){const V=E(N);V&&(V.isCubeTexture||V.mapping===ou)?(v===void 0&&(v=new mn(new ns(1,1,1),new es({name:"BackgroundCubeMaterial",uniforms:jr(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(H,L,j){this.matrixWorld.copyPosition(j.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(v)),As.copy(N.backgroundRotation),As.x*=-1,As.y*=-1,As.z*=-1,V.isCubeTexture&&V.isRenderTargetTexture===!1&&(As.y*=-1,As.z*=-1),v.material.uniforms.envMap.value=V,v.material.uniforms.flipEnvMap.value=V.isCubeTexture&&V.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(WA.makeRotationFromEuler(As)),v.material.toneMapped=Ut.getTransfer(V.colorSpace)!==jt,(_!==V||x!==V.version||y!==r.toneMapping)&&(v.material.needsUpdate=!0,_=V,x=V.version,y=r.toneMapping),v.layers.enableAll(),U.unshift(v,v.geometry,v.material,0,0,null)):V&&V.isTexture&&(p===void 0&&(p=new mn(new cu(2,2),new es({name:"BackgroundMaterial",uniforms:jr(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:$a,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(p)),p.material.uniforms.t2D.value=V,p.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,p.material.toneMapped=Ut.getTransfer(V.colorSpace)!==jt,V.matrixAutoUpdate===!0&&V.updateMatrix(),p.material.uniforms.uvTransform.value.copy(V.matrix),(_!==V||x!==V.version||y!==r.toneMapping)&&(p.material.needsUpdate=!0,_=V,x=V.version,y=r.toneMapping),p.layers.enableAll(),U.unshift(p,p.geometry,p.material,0,0,null))}function g(U,N){U.getRGB(Xc,fx(r)),a.buffers.color.setClear(Xc.r,Xc.g,Xc.b,N,f)}function O(){v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return h},setClearColor:function(U,N=1){h.set(U),m=N,g(h,m)},getClearAlpha:function(){return m},setClearAlpha:function(U){m=U,g(h,m)},render:T,addToRenderList:M,dispose:O}}function YA(r,e){const i=r.getParameter(r.MAX_VERTEX_ATTRIBS),a={},l=x(null);let c=l,f=!1;function h(A,F,G,J,ee){let ce=!1;const z=_(J,G,F);c!==z&&(c=z,p(c.object)),ce=y(A,J,G,ee),ce&&E(A,J,G,ee),ee!==null&&e.update(ee,r.ELEMENT_ARRAY_BUFFER),(ce||f)&&(f=!1,N(A,F,G,J),ee!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(ee).buffer))}function m(){return r.createVertexArray()}function p(A){return r.bindVertexArray(A)}function v(A){return r.deleteVertexArray(A)}function _(A,F,G){const J=G.wireframe===!0;let ee=a[A.id];ee===void 0&&(ee={},a[A.id]=ee);let ce=ee[F.id];ce===void 0&&(ce={},ee[F.id]=ce);let z=ce[J];return z===void 0&&(z=x(m()),ce[J]=z),z}function x(A){const F=[],G=[],J=[];for(let ee=0;ee<i;ee++)F[ee]=0,G[ee]=0,J[ee]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:G,attributeDivisors:J,object:A,attributes:{},index:null}}function y(A,F,G,J){const ee=c.attributes,ce=F.attributes;let z=0;const $=G.getAttributes();for(const Y in $)if($[Y].location>=0){const Me=ee[Y];let I=ce[Y];if(I===void 0&&(Y==="instanceMatrix"&&A.instanceMatrix&&(I=A.instanceMatrix),Y==="instanceColor"&&A.instanceColor&&(I=A.instanceColor)),Me===void 0||Me.attribute!==I||I&&Me.data!==I.data)return!0;z++}return c.attributesNum!==z||c.index!==J}function E(A,F,G,J){const ee={},ce=F.attributes;let z=0;const $=G.getAttributes();for(const Y in $)if($[Y].location>=0){let Me=ce[Y];Me===void 0&&(Y==="instanceMatrix"&&A.instanceMatrix&&(Me=A.instanceMatrix),Y==="instanceColor"&&A.instanceColor&&(Me=A.instanceColor));const I={};I.attribute=Me,Me&&Me.data&&(I.data=Me.data),ee[Y]=I,z++}c.attributes=ee,c.attributesNum=z,c.index=J}function T(){const A=c.newAttributes;for(let F=0,G=A.length;F<G;F++)A[F]=0}function M(A){g(A,0)}function g(A,F){const G=c.newAttributes,J=c.enabledAttributes,ee=c.attributeDivisors;G[A]=1,J[A]===0&&(r.enableVertexAttribArray(A),J[A]=1),ee[A]!==F&&(r.vertexAttribDivisor(A,F),ee[A]=F)}function O(){const A=c.newAttributes,F=c.enabledAttributes;for(let G=0,J=F.length;G<J;G++)F[G]!==A[G]&&(r.disableVertexAttribArray(G),F[G]=0)}function U(A,F,G,J,ee,ce,z){z===!0?r.vertexAttribIPointer(A,F,G,ee,ce):r.vertexAttribPointer(A,F,G,J,ee,ce)}function N(A,F,G,J){T();const ee=J.attributes,ce=G.getAttributes(),z=F.defaultAttributeValues;for(const $ in ce){const Y=ce[$];if(Y.location>=0){let ve=ee[$];if(ve===void 0&&($==="instanceMatrix"&&A.instanceMatrix&&(ve=A.instanceMatrix),$==="instanceColor"&&A.instanceColor&&(ve=A.instanceColor)),ve!==void 0){const Me=ve.normalized,I=ve.itemSize,se=e.get(ve);if(se===void 0)continue;const ye=se.buffer,Ae=se.type,Ne=se.bytesPerElement,ie=Ae===r.INT||Ae===r.UNSIGNED_INT||ve.gpuType===fp;if(ve.isInterleavedBufferAttribute){const fe=ve.data,we=fe.stride,Be=ve.offset;if(fe.isInstancedInterleavedBuffer){for(let ke=0;ke<Y.locationSize;ke++)g(Y.location+ke,fe.meshPerAttribute);A.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let ke=0;ke<Y.locationSize;ke++)M(Y.location+ke);r.bindBuffer(r.ARRAY_BUFFER,ye);for(let ke=0;ke<Y.locationSize;ke++)U(Y.location+ke,I/Y.locationSize,Ae,Me,we*Ne,(Be+I/Y.locationSize*ke)*Ne,ie)}else{if(ve.isInstancedBufferAttribute){for(let fe=0;fe<Y.locationSize;fe++)g(Y.location+fe,ve.meshPerAttribute);A.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let fe=0;fe<Y.locationSize;fe++)M(Y.location+fe);r.bindBuffer(r.ARRAY_BUFFER,ye);for(let fe=0;fe<Y.locationSize;fe++)U(Y.location+fe,I/Y.locationSize,Ae,Me,I*Ne,I/Y.locationSize*fe*Ne,ie)}}else if(z!==void 0){const Me=z[$];if(Me!==void 0)switch(Me.length){case 2:r.vertexAttrib2fv(Y.location,Me);break;case 3:r.vertexAttrib3fv(Y.location,Me);break;case 4:r.vertexAttrib4fv(Y.location,Me);break;default:r.vertexAttrib1fv(Y.location,Me)}}}}O()}function V(){j();for(const A in a){const F=a[A];for(const G in F){const J=F[G];for(const ee in J)v(J[ee].object),delete J[ee];delete F[G]}delete a[A]}}function H(A){if(a[A.id]===void 0)return;const F=a[A.id];for(const G in F){const J=F[G];for(const ee in J)v(J[ee].object),delete J[ee];delete F[G]}delete a[A.id]}function L(A){for(const F in a){const G=a[F];if(G[A.id]===void 0)continue;const J=G[A.id];for(const ee in J)v(J[ee].object),delete J[ee];delete G[A.id]}}function j(){b(),f=!0,c!==l&&(c=l,p(c.object))}function b(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:j,resetDefaultState:b,dispose:V,releaseStatesOfGeometry:H,releaseStatesOfProgram:L,initAttributes:T,enableAttribute:M,disableUnusedAttributes:O}}function ZA(r,e,i){let a;function l(p){a=p}function c(p,v){r.drawArrays(a,p,v),i.update(v,a,1)}function f(p,v,_){_!==0&&(r.drawArraysInstanced(a,p,v,_),i.update(v,a,_))}function h(p,v,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(a,p,0,v,0,_);let y=0;for(let E=0;E<_;E++)y+=v[E];i.update(y,a,1)}function m(p,v,_,x){if(_===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let E=0;E<p.length;E++)f(p[E],v[E],x[E]);else{y.multiDrawArraysInstancedWEBGL(a,p,0,v,0,x,0,_);let E=0;for(let T=0;T<_;T++)E+=v[T]*x[T];i.update(E,a,1)}}this.setMode=l,this.render=c,this.renderInstances=f,this.renderMultiDraw=h,this.renderMultiDrawInstances=m}function KA(r,e,i,a){let l;function c(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const L=e.get("EXT_texture_filter_anisotropic");l=r.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function f(L){return!(L!==vi&&a.convert(L)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(L){const j=L===ll&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==ki&&a.convert(L)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Ci&&!j)}function m(L){if(L==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=i.precision!==void 0?i.precision:"highp";const v=m(p);v!==p&&(console.warn("THREE.WebGLRenderer:",p,"not supported, using",v,"instead."),p=v);const _=i.logarithmicDepthBuffer===!0,x=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),y=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),E=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=r.getParameter(r.MAX_TEXTURE_SIZE),M=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),g=r.getParameter(r.MAX_VERTEX_ATTRIBS),O=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),U=r.getParameter(r.MAX_VARYING_VECTORS),N=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),V=E>0,H=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:m,textureFormatReadable:f,textureTypeReadable:h,precision:p,logarithmicDepthBuffer:_,reversedDepthBuffer:x,maxTextures:y,maxVertexTextures:E,maxTextureSize:T,maxCubemapSize:M,maxAttributes:g,maxVertexUniforms:O,maxVaryings:U,maxFragmentUniforms:N,vertexTextures:V,maxSamples:H}}function QA(r){const e=this;let i=null,a=0,l=!1,c=!1;const f=new Rs,h=new ht,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(_,x){const y=_.length!==0||x||a!==0||l;return l=x,a=_.length,y},this.beginShadows=function(){c=!0,v(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(_,x){i=v(_,x,0)},this.setState=function(_,x,y){const E=_.clippingPlanes,T=_.clipIntersection,M=_.clipShadows,g=r.get(_);if(!l||E===null||E.length===0||c&&!M)c?v(null):p();else{const O=c?0:a,U=O*4;let N=g.clippingState||null;m.value=N,N=v(E,x,U,y);for(let V=0;V!==U;++V)N[V]=i[V];g.clippingState=N,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=O}};function p(){m.value!==i&&(m.value=i,m.needsUpdate=a>0),e.numPlanes=a,e.numIntersection=0}function v(_,x,y,E){const T=_!==null?_.length:0;let M=null;if(T!==0){if(M=m.value,E!==!0||M===null){const g=y+T*4,O=x.matrixWorldInverse;h.getNormalMatrix(O),(M===null||M.length<g)&&(M=new Float32Array(g));for(let U=0,N=y;U!==T;++U,N+=4)f.copy(_[U]).applyMatrix4(O,h),f.normal.toArray(M,N),M[N+3]=f.constant}m.value=M,m.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,M}}function JA(r){let e=new WeakMap;function i(f,h){return h===Sd?f.mapping=Hr:h===Md&&(f.mapping=Vr),f}function a(f){if(f&&f.isTexture){const h=f.mapping;if(h===Sd||h===Md)if(e.has(f)){const m=e.get(f).texture;return i(m,f.mapping)}else{const m=f.image;if(m&&m.height>0){const p=new bb(m.height);return p.fromEquirectangularTexture(r,f),e.set(f,p),f.addEventListener("dispose",l),i(p.texture,f.mapping)}else return null}}return f}function l(f){const h=f.target;h.removeEventListener("dispose",l);const m=e.get(h);m!==void 0&&(e.delete(h),m.dispose())}function c(){e=new WeakMap}return{get:a,dispose:c}}const zr=4,Sv=[.125,.215,.35,.446,.526,.582],Ns=20,ad=new wp,Mv=new mt;let sd=null,rd=0,od=0,ld=!1;const Cs=(1+Math.sqrt(5))/2,Lr=1/Cs,bv=[new q(-Cs,Lr,0),new q(Cs,Lr,0),new q(-Lr,0,Cs),new q(Lr,0,Cs),new q(0,Cs,-Lr),new q(0,Cs,Lr),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)],$A=new q;class np{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,a=.1,l=100,c={}){const{size:f=256,position:h=$A}=c;sd=this._renderer.getRenderTarget(),rd=this._renderer.getActiveCubeFace(),od=this._renderer.getActiveMipmapLevel(),ld=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(f);const m=this._allocateTargets();return m.depthBuffer=!0,this._sceneToCubeUV(e,a,l,m,h),i>0&&this._blur(m,0,0,i),this._applyPMREM(m),this._cleanup(m),m}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Av(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(sd,rd,od),this._renderer.xr.enabled=ld,e.scissorTest=!1,Wc(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===Hr||e.mapping===Vr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),sd=this._renderer.getRenderTarget(),rd=this._renderer.getActiveCubeFace(),od=this._renderer.getActiveMipmapLevel(),ld=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const a=i||this._allocateTargets();return this._textureToCubeUV(e,a),this._applyPMREM(a),this._cleanup(a),a}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,a={magFilter:Vi,minFilter:Vi,generateMipmaps:!1,type:ll,format:vi,colorSpace:Gr,depthBuffer:!1},l=Ev(e,i,a);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ev(e,i,a);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=e2(c)),this._blurMaterial=t2(c,e,i)}return l}_compileMaterial(e){const i=new mn(this._lodPlanes[0],e);this._renderer.compile(i,ad)}_sceneToCubeUV(e,i,a,l,c){const m=new ai(90,1,i,a),p=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],_=this._renderer,x=_.autoClear,y=_.toneMapping;_.getClearColor(Mv),_.toneMapping=Ja,_.autoClear=!1,_.state.buffers.depth.getReversed()&&(_.setRenderTarget(l),_.clearDepth(),_.setRenderTarget(null));const T=new Sp({name:"PMREM.Background",side:Hn,depthWrite:!1,depthTest:!1}),M=new mn(new ns,T);let g=!1;const O=e.background;O?O.isColor&&(T.color.copy(O),e.background=null,g=!0):(T.color.copy(Mv),g=!0);for(let U=0;U<6;U++){const N=U%3;N===0?(m.up.set(0,p[U],0),m.position.set(c.x,c.y,c.z),m.lookAt(c.x+v[U],c.y,c.z)):N===1?(m.up.set(0,0,p[U]),m.position.set(c.x,c.y,c.z),m.lookAt(c.x,c.y+v[U],c.z)):(m.up.set(0,p[U],0),m.position.set(c.x,c.y,c.z),m.lookAt(c.x,c.y,c.z+v[U]));const V=this._cubeSize;Wc(l,N*V,U>2?V:0,V,V),_.setRenderTarget(l),g&&_.render(M,m),_.render(e,m)}M.geometry.dispose(),M.material.dispose(),_.toneMapping=y,_.autoClear=x,e.background=O}_textureToCubeUV(e,i){const a=this._renderer,l=e.mapping===Hr||e.mapping===Vr;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=Av()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Tv());const c=l?this._cubemapMaterial:this._equirectMaterial,f=new mn(this._lodPlanes[0],c),h=c.uniforms;h.envMap.value=e;const m=this._cubeSize;Wc(i,0,0,3*m,2*m),a.setRenderTarget(i),a.render(f,ad)}_applyPMREM(e){const i=this._renderer,a=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let c=1;c<l;c++){const f=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),h=bv[(l-c-1)%bv.length];this._blur(e,c-1,c,f,h)}i.autoClear=a}_blur(e,i,a,l,c){const f=this._pingPongRenderTarget;this._halfBlur(e,f,i,a,l,"latitudinal",c),this._halfBlur(f,e,a,a,l,"longitudinal",c)}_halfBlur(e,i,a,l,c,f,h){const m=this._renderer,p=this._blurMaterial;f!=="latitudinal"&&f!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,_=new mn(this._lodPlanes[l],p),x=p.uniforms,y=this._sizeLods[a]-1,E=isFinite(c)?Math.PI/(2*y):2*Math.PI/(2*Ns-1),T=c/E,M=isFinite(c)?1+Math.floor(v*T):Ns;M>Ns&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${Ns}`);const g=[];let O=0;for(let L=0;L<Ns;++L){const j=L/T,b=Math.exp(-j*j/2);g.push(b),L===0?O+=b:L<M&&(O+=2*b)}for(let L=0;L<g.length;L++)g[L]=g[L]/O;x.envMap.value=e.texture,x.samples.value=M,x.weights.value=g,x.latitudinal.value=f==="latitudinal",h&&(x.poleAxis.value=h);const{_lodMax:U}=this;x.dTheta.value=E,x.mipInt.value=U-a;const N=this._sizeLods[l],V=3*N*(l>U-zr?l-U+zr:0),H=4*(this._cubeSize-N);Wc(i,V,H,3*N,2*N),m.setRenderTarget(i),m.render(_,ad)}}function e2(r){const e=[],i=[],a=[];let l=r;const c=r-zr+1+Sv.length;for(let f=0;f<c;f++){const h=Math.pow(2,l);i.push(h);let m=1/h;f>r-zr?m=Sv[f-r+zr-1]:f===0&&(m=0),a.push(m);const p=1/(h-2),v=-p,_=1+p,x=[v,v,_,v,_,_,v,v,_,_,v,_],y=6,E=6,T=3,M=2,g=1,O=new Float32Array(T*E*y),U=new Float32Array(M*E*y),N=new Float32Array(g*E*y);for(let H=0;H<y;H++){const L=H%3*2/3-1,j=H>2?0:-1,b=[L,j,0,L+2/3,j,0,L+2/3,j+1,0,L,j,0,L+2/3,j+1,0,L,j+1,0];O.set(b,T*E*H),U.set(x,M*E*H);const A=[H,H,H,H,H,H];N.set(A,g*E*H)}const V=new yi;V.setAttribute("position",new xi(O,T)),V.setAttribute("uv",new xi(U,M)),V.setAttribute("faceIndex",new xi(N,g)),e.push(V),l>zr&&l--}return{lodPlanes:e,sizeLods:i,sigmas:a}}function Ev(r,e,i){const a=new Ps(r,e,i);return a.texture.mapping=ou,a.texture.name="PMREM.cubeUv",a.scissorTest=!0,a}function Wc(r,e,i,a,l){r.viewport.set(e,i,a,l),r.scissor.set(e,i,a,l)}function t2(r,e,i){const a=new Float32Array(Ns),l=new q(0,1,0);return new es({name:"SphericalGaussianBlur",defines:{n:Ns,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:a},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Dp(),fragmentShader:`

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
		`,blending:Qa,depthTest:!1,depthWrite:!1})}function Tv(){return new es({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dp(),fragmentShader:`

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
		`,blending:Qa,depthTest:!1,depthWrite:!1})}function Av(){return new es({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qa,depthTest:!1,depthWrite:!1})}function Dp(){return`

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
	`}function n2(r){let e=new WeakMap,i=null;function a(h){if(h&&h.isTexture){const m=h.mapping,p=m===Sd||m===Md,v=m===Hr||m===Vr;if(p||v){let _=e.get(h);const x=_!==void 0?_.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==x)return i===null&&(i=new np(r)),_=p?i.fromEquirectangular(h,_):i.fromCubemap(h,_),_.texture.pmremVersion=h.pmremVersion,e.set(h,_),_.texture;if(_!==void 0)return _.texture;{const y=h.image;return p&&y&&y.height>0||v&&y&&l(y)?(i===null&&(i=new np(r)),_=p?i.fromEquirectangular(h):i.fromCubemap(h),_.texture.pmremVersion=h.pmremVersion,e.set(h,_),h.addEventListener("dispose",c),_.texture):null}}}return h}function l(h){let m=0;const p=6;for(let v=0;v<p;v++)h[v]!==void 0&&m++;return m===p}function c(h){const m=h.target;m.removeEventListener("dispose",c);const p=e.get(m);p!==void 0&&(e.delete(m),p.dispose())}function f(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:f}}function i2(r){const e={};function i(a){if(e[a]!==void 0)return e[a];let l;switch(a){case"WEBGL_depth_texture":l=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=r.getExtension(a)}return e[a]=l,l}return{has:function(a){return i(a)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(a){const l=i(a);return l===null&&ol("THREE.WebGLRenderer: "+a+" extension not supported."),l}}}function a2(r,e,i,a){const l={},c=new WeakMap;function f(_){const x=_.target;x.index!==null&&e.remove(x.index);for(const E in x.attributes)e.remove(x.attributes[E]);x.removeEventListener("dispose",f),delete l[x.id];const y=c.get(x);y&&(e.remove(y),c.delete(x)),a.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,i.memory.geometries--}function h(_,x){return l[x.id]===!0||(x.addEventListener("dispose",f),l[x.id]=!0,i.memory.geometries++),x}function m(_){const x=_.attributes;for(const y in x)e.update(x[y],r.ARRAY_BUFFER)}function p(_){const x=[],y=_.index,E=_.attributes.position;let T=0;if(y!==null){const O=y.array;T=y.version;for(let U=0,N=O.length;U<N;U+=3){const V=O[U+0],H=O[U+1],L=O[U+2];x.push(V,H,H,L,L,V)}}else if(E!==void 0){const O=E.array;T=E.version;for(let U=0,N=O.length/3-1;U<N;U+=3){const V=U+0,H=U+1,L=U+2;x.push(V,H,H,L,L,V)}}else return;const M=new(sx(x)?ux:cx)(x,1);M.version=T;const g=c.get(_);g&&e.remove(g),c.set(_,M)}function v(_){const x=c.get(_);if(x){const y=_.index;y!==null&&x.version<y.version&&p(_)}else p(_);return c.get(_)}return{get:h,update:m,getWireframeAttribute:v}}function s2(r,e,i){let a;function l(x){a=x}let c,f;function h(x){c=x.type,f=x.bytesPerElement}function m(x,y){r.drawElements(a,y,c,x*f),i.update(y,a,1)}function p(x,y,E){E!==0&&(r.drawElementsInstanced(a,y,c,x*f,E),i.update(y,a,E))}function v(x,y,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(a,y,0,c,x,0,E);let M=0;for(let g=0;g<E;g++)M+=y[g];i.update(M,a,1)}function _(x,y,E,T){if(E===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let g=0;g<x.length;g++)p(x[g]/f,y[g],T[g]);else{M.multiDrawElementsInstancedWEBGL(a,y,0,c,x,0,T,0,E);let g=0;for(let O=0;O<E;O++)g+=y[O]*T[O];i.update(g,a,1)}}this.setMode=l,this.setIndex=h,this.render=m,this.renderInstances=p,this.renderMultiDraw=v,this.renderMultiDrawInstances=_}function r2(r){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function a(c,f,h){switch(i.calls++,f){case r.TRIANGLES:i.triangles+=h*(c/3);break;case r.LINES:i.lines+=h*(c/2);break;case r.LINE_STRIP:i.lines+=h*(c-1);break;case r.LINE_LOOP:i.lines+=h*c;break;case r.POINTS:i.points+=h*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",f);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:a}}function o2(r,e,i){const a=new WeakMap,l=new Ot;function c(f,h,m){const p=f.morphTargetInfluences,v=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,_=v!==void 0?v.length:0;let x=a.get(h);if(x===void 0||x.count!==_){let b=function(){L.dispose(),a.delete(h),h.removeEventListener("dispose",b)};x!==void 0&&x.texture.dispose();const y=h.morphAttributes.position!==void 0,E=h.morphAttributes.normal!==void 0,T=h.morphAttributes.color!==void 0,M=h.morphAttributes.position||[],g=h.morphAttributes.normal||[],O=h.morphAttributes.color||[];let U=0;y===!0&&(U=1),E===!0&&(U=2),T===!0&&(U=3);let N=h.attributes.position.count*U,V=1;N>e.maxTextureSize&&(V=Math.ceil(N/e.maxTextureSize),N=e.maxTextureSize);const H=new Float32Array(N*V*4*_),L=new rx(H,N,V,_);L.type=Ci,L.needsUpdate=!0;const j=U*4;for(let A=0;A<_;A++){const F=M[A],G=g[A],J=O[A],ee=N*V*4*A;for(let ce=0;ce<F.count;ce++){const z=ce*j;y===!0&&(l.fromBufferAttribute(F,ce),H[ee+z+0]=l.x,H[ee+z+1]=l.y,H[ee+z+2]=l.z,H[ee+z+3]=0),E===!0&&(l.fromBufferAttribute(G,ce),H[ee+z+4]=l.x,H[ee+z+5]=l.y,H[ee+z+6]=l.z,H[ee+z+7]=0),T===!0&&(l.fromBufferAttribute(J,ce),H[ee+z+8]=l.x,H[ee+z+9]=l.y,H[ee+z+10]=l.z,H[ee+z+11]=J.itemSize===4?l.w:1)}}x={count:_,texture:L,size:new At(N,V)},a.set(h,x),h.addEventListener("dispose",b)}if(f.isInstancedMesh===!0&&f.morphTexture!==null)m.getUniforms().setValue(r,"morphTexture",f.morphTexture,i);else{let y=0;for(let T=0;T<p.length;T++)y+=p[T];const E=h.morphTargetsRelative?1:1-y;m.getUniforms().setValue(r,"morphTargetBaseInfluence",E),m.getUniforms().setValue(r,"morphTargetInfluences",p)}m.getUniforms().setValue(r,"morphTargetsTexture",x.texture,i),m.getUniforms().setValue(r,"morphTargetsTextureSize",x.size)}return{update:c}}function l2(r,e,i,a){let l=new WeakMap;function c(m){const p=a.render.frame,v=m.geometry,_=e.get(m,v);if(l.get(_)!==p&&(e.update(_),l.set(_,p)),m.isInstancedMesh&&(m.hasEventListener("dispose",h)===!1&&m.addEventListener("dispose",h),l.get(m)!==p&&(i.update(m.instanceMatrix,r.ARRAY_BUFFER),m.instanceColor!==null&&i.update(m.instanceColor,r.ARRAY_BUFFER),l.set(m,p))),m.isSkinnedMesh){const x=m.skeleton;l.get(x)!==p&&(x.update(),l.set(x,p))}return _}function f(){l=new WeakMap}function h(m){const p=m.target;p.removeEventListener("dispose",h),i.remove(p.instanceMatrix),p.instanceColor!==null&&i.remove(p.instanceColor)}return{update:c,dispose:f}}const Ex=new Dn,wv=new xx(1,1),Tx=new rx,Ax=new rb,wx=new dx,Rv=[],Cv=[],Dv=new Float32Array(16),Nv=new Float32Array(9),Uv=new Float32Array(4);function Zr(r,e,i){const a=r[0];if(a<=0||a>0)return r;const l=e*i;let c=Rv[l];if(c===void 0&&(c=new Float32Array(l),Rv[l]=c),e!==0){a.toArray(c,0);for(let f=1,h=0;f!==e;++f)h+=i,r[f].toArray(c,h)}return c}function vn(r,e){if(r.length!==e.length)return!1;for(let i=0,a=r.length;i<a;i++)if(r[i]!==e[i])return!1;return!0}function xn(r,e){for(let i=0,a=e.length;i<a;i++)r[i]=e[i]}function du(r,e){let i=Cv[e];i===void 0&&(i=new Int32Array(e),Cv[e]=i);for(let a=0;a!==e;++a)i[a]=r.allocateTextureUnit();return i}function c2(r,e){const i=this.cache;i[0]!==e&&(r.uniform1f(this.addr,e),i[0]=e)}function u2(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(vn(i,e))return;r.uniform2fv(this.addr,e),xn(i,e)}}function f2(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(vn(i,e))return;r.uniform3fv(this.addr,e),xn(i,e)}}function h2(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(vn(i,e))return;r.uniform4fv(this.addr,e),xn(i,e)}}function d2(r,e){const i=this.cache,a=e.elements;if(a===void 0){if(vn(i,e))return;r.uniformMatrix2fv(this.addr,!1,e),xn(i,e)}else{if(vn(i,a))return;Uv.set(a),r.uniformMatrix2fv(this.addr,!1,Uv),xn(i,a)}}function p2(r,e){const i=this.cache,a=e.elements;if(a===void 0){if(vn(i,e))return;r.uniformMatrix3fv(this.addr,!1,e),xn(i,e)}else{if(vn(i,a))return;Nv.set(a),r.uniformMatrix3fv(this.addr,!1,Nv),xn(i,a)}}function m2(r,e){const i=this.cache,a=e.elements;if(a===void 0){if(vn(i,e))return;r.uniformMatrix4fv(this.addr,!1,e),xn(i,e)}else{if(vn(i,a))return;Dv.set(a),r.uniformMatrix4fv(this.addr,!1,Dv),xn(i,a)}}function g2(r,e){const i=this.cache;i[0]!==e&&(r.uniform1i(this.addr,e),i[0]=e)}function _2(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(vn(i,e))return;r.uniform2iv(this.addr,e),xn(i,e)}}function v2(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(vn(i,e))return;r.uniform3iv(this.addr,e),xn(i,e)}}function x2(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(vn(i,e))return;r.uniform4iv(this.addr,e),xn(i,e)}}function y2(r,e){const i=this.cache;i[0]!==e&&(r.uniform1ui(this.addr,e),i[0]=e)}function S2(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(vn(i,e))return;r.uniform2uiv(this.addr,e),xn(i,e)}}function M2(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(vn(i,e))return;r.uniform3uiv(this.addr,e),xn(i,e)}}function b2(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(vn(i,e))return;r.uniform4uiv(this.addr,e),xn(i,e)}}function E2(r,e,i){const a=this.cache,l=i.allocateTextureUnit();a[0]!==l&&(r.uniform1i(this.addr,l),a[0]=l);let c;this.type===r.SAMPLER_2D_SHADOW?(wv.compareFunction=ax,c=wv):c=Ex,i.setTexture2D(e||c,l)}function T2(r,e,i){const a=this.cache,l=i.allocateTextureUnit();a[0]!==l&&(r.uniform1i(this.addr,l),a[0]=l),i.setTexture3D(e||Ax,l)}function A2(r,e,i){const a=this.cache,l=i.allocateTextureUnit();a[0]!==l&&(r.uniform1i(this.addr,l),a[0]=l),i.setTextureCube(e||wx,l)}function w2(r,e,i){const a=this.cache,l=i.allocateTextureUnit();a[0]!==l&&(r.uniform1i(this.addr,l),a[0]=l),i.setTexture2DArray(e||Tx,l)}function R2(r){switch(r){case 5126:return c2;case 35664:return u2;case 35665:return f2;case 35666:return h2;case 35674:return d2;case 35675:return p2;case 35676:return m2;case 5124:case 35670:return g2;case 35667:case 35671:return _2;case 35668:case 35672:return v2;case 35669:case 35673:return x2;case 5125:return y2;case 36294:return S2;case 36295:return M2;case 36296:return b2;case 35678:case 36198:case 36298:case 36306:case 35682:return E2;case 35679:case 36299:case 36307:return T2;case 35680:case 36300:case 36308:case 36293:return A2;case 36289:case 36303:case 36311:case 36292:return w2}}function C2(r,e){r.uniform1fv(this.addr,e)}function D2(r,e){const i=Zr(e,this.size,2);r.uniform2fv(this.addr,i)}function N2(r,e){const i=Zr(e,this.size,3);r.uniform3fv(this.addr,i)}function U2(r,e){const i=Zr(e,this.size,4);r.uniform4fv(this.addr,i)}function L2(r,e){const i=Zr(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,i)}function O2(r,e){const i=Zr(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,i)}function P2(r,e){const i=Zr(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,i)}function z2(r,e){r.uniform1iv(this.addr,e)}function B2(r,e){r.uniform2iv(this.addr,e)}function I2(r,e){r.uniform3iv(this.addr,e)}function F2(r,e){r.uniform4iv(this.addr,e)}function H2(r,e){r.uniform1uiv(this.addr,e)}function V2(r,e){r.uniform2uiv(this.addr,e)}function G2(r,e){r.uniform3uiv(this.addr,e)}function k2(r,e){r.uniform4uiv(this.addr,e)}function j2(r,e,i){const a=this.cache,l=e.length,c=du(i,l);vn(a,c)||(r.uniform1iv(this.addr,c),xn(a,c));for(let f=0;f!==l;++f)i.setTexture2D(e[f]||Ex,c[f])}function X2(r,e,i){const a=this.cache,l=e.length,c=du(i,l);vn(a,c)||(r.uniform1iv(this.addr,c),xn(a,c));for(let f=0;f!==l;++f)i.setTexture3D(e[f]||Ax,c[f])}function W2(r,e,i){const a=this.cache,l=e.length,c=du(i,l);vn(a,c)||(r.uniform1iv(this.addr,c),xn(a,c));for(let f=0;f!==l;++f)i.setTextureCube(e[f]||wx,c[f])}function q2(r,e,i){const a=this.cache,l=e.length,c=du(i,l);vn(a,c)||(r.uniform1iv(this.addr,c),xn(a,c));for(let f=0;f!==l;++f)i.setTexture2DArray(e[f]||Tx,c[f])}function Y2(r){switch(r){case 5126:return C2;case 35664:return D2;case 35665:return N2;case 35666:return U2;case 35674:return L2;case 35675:return O2;case 35676:return P2;case 5124:case 35670:return z2;case 35667:case 35671:return B2;case 35668:case 35672:return I2;case 35669:case 35673:return F2;case 5125:return H2;case 36294:return V2;case 36295:return G2;case 36296:return k2;case 35678:case 36198:case 36298:case 36306:case 35682:return j2;case 35679:case 36299:case 36307:return X2;case 35680:case 36300:case 36308:case 36293:return W2;case 36289:case 36303:case 36311:case 36292:return q2}}class Z2{constructor(e,i,a){this.id=e,this.addr=a,this.cache=[],this.type=i.type,this.setValue=R2(i.type)}}class K2{constructor(e,i,a){this.id=e,this.addr=a,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=Y2(i.type)}}class Q2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,a){const l=this.seq;for(let c=0,f=l.length;c!==f;++c){const h=l[c];h.setValue(e,i[h.id],a)}}}const cd=/(\w+)(\])?(\[|\.)?/g;function Lv(r,e){r.seq.push(e),r.map[e.id]=e}function J2(r,e,i){const a=r.name,l=a.length;for(cd.lastIndex=0;;){const c=cd.exec(a),f=cd.lastIndex;let h=c[1];const m=c[2]==="]",p=c[3];if(m&&(h=h|0),p===void 0||p==="["&&f+2===l){Lv(i,p===void 0?new Z2(h,r,e):new K2(h,r,e));break}else{let _=i.map[h];_===void 0&&(_=new Q2(h),Lv(i,_)),i=_}}}class Jc{constructor(e,i){this.seq=[],this.map={};const a=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<a;++l){const c=e.getActiveUniform(i,l),f=e.getUniformLocation(i,c.name);J2(c,f,this)}}setValue(e,i,a,l){const c=this.map[i];c!==void 0&&c.setValue(e,a,l)}setOptional(e,i,a){const l=i[a];l!==void 0&&this.setValue(e,a,l)}static upload(e,i,a,l){for(let c=0,f=i.length;c!==f;++c){const h=i[c],m=a[h.id];m.needsUpdate!==!1&&h.setValue(e,m.value,l)}}static seqWithValue(e,i){const a=[];for(let l=0,c=e.length;l!==c;++l){const f=e[l];f.id in i&&a.push(f)}return a}}function Ov(r,e,i){const a=r.createShader(e);return r.shaderSource(a,i),r.compileShader(a),a}const $2=37297;let ew=0;function tw(r,e){const i=r.split(`
`),a=[],l=Math.max(e-6,0),c=Math.min(e+6,i.length);for(let f=l;f<c;f++){const h=f+1;a.push(`${h===e?">":" "} ${h}: ${i[f]}`)}return a.join(`
`)}const Pv=new ht;function nw(r){Ut._getMatrix(Pv,Ut.workingColorSpace,r);const e=`mat3( ${Pv.elements.map(i=>i.toFixed(4))} )`;switch(Ut.getTransfer(r)){case eu:return[e,"LinearTransferOETF"];case jt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function zv(r,e,i){const a=r.getShaderParameter(e,r.COMPILE_STATUS),c=(r.getShaderInfoLog(e)||"").trim();if(a&&c==="")return"";const f=/ERROR: 0:(\d+)/.exec(c);if(f){const h=parseInt(f[1]);return i.toUpperCase()+`

`+c+`

`+tw(r.getShaderSource(e),h)}else return c}function iw(r,e){const i=nw(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function aw(r,e){let i;switch(e){case v1:i="Linear";break;case x1:i="Reinhard";break;case y1:i="Cineon";break;case Zv:i="ACESFilmic";break;case M1:i="AgX";break;case b1:i="Neutral";break;case S1:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+r+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const qc=new q;function sw(){Ut.getLuminanceCoefficients(qc);const r=qc.x.toFixed(4),e=qc.y.toFixed(4),i=qc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rw(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($o).join(`
`)}function ow(r){const e=[];for(const i in r){const a=r[i];a!==!1&&e.push("#define "+i+" "+a)}return e.join(`
`)}function lw(r,e){const i={},a=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let l=0;l<a;l++){const c=r.getActiveAttrib(e,l),f=c.name;let h=1;c.type===r.FLOAT_MAT2&&(h=2),c.type===r.FLOAT_MAT3&&(h=3),c.type===r.FLOAT_MAT4&&(h=4),i[f]={type:c.type,location:r.getAttribLocation(e,f),locationSize:h}}return i}function $o(r){return r!==""}function Bv(r,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Iv(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const cw=/^[ \t]*#include +<([\w\d./]+)>/gm;function ip(r){return r.replace(cw,fw)}const uw=new Map;function fw(r,e){let i=dt[e];if(i===void 0){const a=uw.get(e);if(a!==void 0)i=dt[a],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,a);else throw new Error("Can not resolve #include <"+e+">")}return ip(i)}const hw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fv(r){return r.replace(hw,dw)}function dw(r,e,i,a){let l="";for(let c=parseInt(e);c<parseInt(i);c++)l+=a.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function Hv(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}function pw(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Yv?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===QM?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===ma&&(e="SHADOWMAP_TYPE_VSM"),e}function mw(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Hr:case Vr:e="ENVMAP_TYPE_CUBE";break;case ou:e="ENVMAP_TYPE_CUBE_UV";break}return e}function gw(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Vr:e="ENVMAP_MODE_REFRACTION";break}return e}function _w(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case up:e="ENVMAP_BLENDING_MULTIPLY";break;case g1:e="ENVMAP_BLENDING_MIX";break;case _1:e="ENVMAP_BLENDING_ADD";break}return e}function vw(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,a=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:a,maxMip:i}}function xw(r,e,i,a){const l=r.getContext(),c=i.defines;let f=i.vertexShader,h=i.fragmentShader;const m=pw(i),p=mw(i),v=gw(i),_=_w(i),x=vw(i),y=rw(i),E=ow(c),T=l.createProgram();let M,g,O=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter($o).join(`
`),M.length>0&&(M+=`
`),g=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter($o).join(`
`),g.length>0&&(g+=`
`)):(M=[Hv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($o).join(`
`),g=[Hv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+v:"",i.envMap?"#define "+_:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Ja?"#define TONE_MAPPING":"",i.toneMapping!==Ja?dt.tonemapping_pars_fragment:"",i.toneMapping!==Ja?aw("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,iw("linearToOutputTexel",i.outputColorSpace),sw(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter($o).join(`
`)),f=ip(f),f=Bv(f,i),f=Iv(f,i),h=ip(h),h=Bv(h,i),h=Iv(h,i),f=Fv(f),h=Fv(h),i.isRawShaderMaterial!==!0&&(O=`#version 300 es
`,M=[y,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,g=["#define varying in",i.glslVersion===O_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===O_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const U=O+M+f,N=O+g+h,V=Ov(l,l.VERTEX_SHADER,U),H=Ov(l,l.FRAGMENT_SHADER,N);l.attachShader(T,V),l.attachShader(T,H),i.index0AttributeName!==void 0?l.bindAttribLocation(T,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(T,0,"position"),l.linkProgram(T);function L(F){if(r.debug.checkShaderErrors){const G=l.getProgramInfoLog(T)||"",J=l.getShaderInfoLog(V)||"",ee=l.getShaderInfoLog(H)||"",ce=G.trim(),z=J.trim(),$=ee.trim();let Y=!0,ve=!0;if(l.getProgramParameter(T,l.LINK_STATUS)===!1)if(Y=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(l,T,V,H);else{const Me=zv(l,V,"vertex"),I=zv(l,H,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(T,l.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+ce+`
`+Me+`
`+I)}else ce!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ce):(z===""||$==="")&&(ve=!1);ve&&(F.diagnostics={runnable:Y,programLog:ce,vertexShader:{log:z,prefix:M},fragmentShader:{log:$,prefix:g}})}l.deleteShader(V),l.deleteShader(H),j=new Jc(l,T),b=lw(l,T)}let j;this.getUniforms=function(){return j===void 0&&L(this),j};let b;this.getAttributes=function(){return b===void 0&&L(this),b};let A=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=l.getProgramParameter(T,$2)),A},this.destroy=function(){a.releaseStatesOfProgram(this),l.deleteProgram(T),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=ew++,this.cacheKey=e,this.usedTimes=1,this.program=T,this.vertexShader=V,this.fragmentShader=H,this}let yw=0;class Sw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,a=e.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(a),f=this._getShaderCacheForMaterial(e);return f.has(l)===!1&&(f.add(l),l.usedTimes++),f.has(c)===!1&&(f.add(c),c.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const a of i)a.usedTimes--,a.usedTimes===0&&this.shaderCache.delete(a.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let a=i.get(e);return a===void 0&&(a=new Set,i.set(e,a)),a}_getShaderStage(e){const i=this.shaderCache;let a=i.get(e);return a===void 0&&(a=new Mw(e),i.set(e,a)),a}}class Mw{constructor(e){this.id=yw++,this.code=e,this.usedTimes=0}}function bw(r,e,i,a,l,c,f){const h=new ox,m=new Sw,p=new Set,v=[],_=l.logarithmicDepthBuffer,x=l.vertexTextures;let y=l.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(b){return p.add(b),b===0?"uv":`uv${b}`}function M(b,A,F,G,J){const ee=G.fog,ce=J.geometry,z=b.isMeshStandardMaterial?G.environment:null,$=(b.isMeshStandardMaterial?i:e).get(b.envMap||z),Y=$&&$.mapping===ou?$.image.height:null,ve=E[b.type];b.precision!==null&&(y=l.getMaxPrecision(b.precision),y!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",y,"instead."));const Me=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,I=Me!==void 0?Me.length:0;let se=0;ce.morphAttributes.position!==void 0&&(se=1),ce.morphAttributes.normal!==void 0&&(se=2),ce.morphAttributes.color!==void 0&&(se=3);let ye,Ae,Ne,ie;if(ve){const Rt=Fi[ve];ye=Rt.vertexShader,Ae=Rt.fragmentShader}else ye=b.vertexShader,Ae=b.fragmentShader,m.update(b),Ne=m.getVertexShaderID(b),ie=m.getFragmentShaderID(b);const fe=r.getRenderTarget(),we=r.state.buffers.depth.getReversed(),Be=J.isInstancedMesh===!0,ke=J.isBatchedMesh===!0,ct=!!b.map,$t=!!b.matcap,B=!!$,at=!!b.aoMap,et=!!b.lightMap,Qe=!!b.bumpMap,Fe=!!b.normalMap,wt=!!b.displacementMap,Ve=!!b.emissiveMap,st=!!b.metalnessMap,nn=!!b.roughnessMap,en=b.anisotropy>0,P=b.clearcoat>0,w=b.dispersion>0,ae=b.iridescence>0,pe=b.sheen>0,Se=b.transmission>0,he=en&&!!b.anisotropyMap,Ze=P&&!!b.clearcoatMap,Re=P&&!!b.clearcoatNormalMap,qe=P&&!!b.clearcoatRoughnessMap,Ye=ae&&!!b.iridescenceMap,Ee=ae&&!!b.iridescenceThicknessMap,Ce=pe&&!!b.sheenColorMap,Ke=pe&&!!b.sheenRoughnessMap,ze=!!b.specularMap,Ue=!!b.specularColorMap,lt=!!b.specularIntensityMap,W=Se&&!!b.transmissionMap,Te=Se&&!!b.thicknessMap,De=!!b.gradientMap,Ie=!!b.alphaMap,be=b.alphaTest>0,_e=!!b.alphaHash,He=!!b.extensions;let rt=Ja;b.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(rt=r.toneMapping);const Bt={shaderID:ve,shaderType:b.type,shaderName:b.name,vertexShader:ye,fragmentShader:Ae,defines:b.defines,customVertexShaderID:Ne,customFragmentShaderID:ie,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:y,batching:ke,batchingColor:ke&&J._colorsTexture!==null,instancing:Be,instancingColor:Be&&J.instanceColor!==null,instancingMorph:Be&&J.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:fe===null?r.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:Gr,alphaToCoverage:!!b.alphaToCoverage,map:ct,matcap:$t,envMap:B,envMapMode:B&&$.mapping,envMapCubeUVHeight:Y,aoMap:at,lightMap:et,bumpMap:Qe,normalMap:Fe,displacementMap:x&&wt,emissiveMap:Ve,normalMapObjectSpace:Fe&&b.normalMapType===C1,normalMapTangentSpace:Fe&&b.normalMapType===vp,metalnessMap:st,roughnessMap:nn,anisotropy:en,anisotropyMap:he,clearcoat:P,clearcoatMap:Ze,clearcoatNormalMap:Re,clearcoatRoughnessMap:qe,dispersion:w,iridescence:ae,iridescenceMap:Ye,iridescenceThicknessMap:Ee,sheen:pe,sheenColorMap:Ce,sheenRoughnessMap:Ke,specularMap:ze,specularColorMap:Ue,specularIntensityMap:lt,transmission:Se,transmissionMap:W,thicknessMap:Te,gradientMap:De,opaque:b.transparent===!1&&b.blending===Br&&b.alphaToCoverage===!1,alphaMap:Ie,alphaTest:be,alphaHash:_e,combine:b.combine,mapUv:ct&&T(b.map.channel),aoMapUv:at&&T(b.aoMap.channel),lightMapUv:et&&T(b.lightMap.channel),bumpMapUv:Qe&&T(b.bumpMap.channel),normalMapUv:Fe&&T(b.normalMap.channel),displacementMapUv:wt&&T(b.displacementMap.channel),emissiveMapUv:Ve&&T(b.emissiveMap.channel),metalnessMapUv:st&&T(b.metalnessMap.channel),roughnessMapUv:nn&&T(b.roughnessMap.channel),anisotropyMapUv:he&&T(b.anisotropyMap.channel),clearcoatMapUv:Ze&&T(b.clearcoatMap.channel),clearcoatNormalMapUv:Re&&T(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:qe&&T(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ye&&T(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&T(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&T(b.sheenColorMap.channel),sheenRoughnessMapUv:Ke&&T(b.sheenRoughnessMap.channel),specularMapUv:ze&&T(b.specularMap.channel),specularColorMapUv:Ue&&T(b.specularColorMap.channel),specularIntensityMapUv:lt&&T(b.specularIntensityMap.channel),transmissionMapUv:W&&T(b.transmissionMap.channel),thicknessMapUv:Te&&T(b.thicknessMap.channel),alphaMapUv:Ie&&T(b.alphaMap.channel),vertexTangents:!!ce.attributes.tangent&&(Fe||en),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,pointsUvs:J.isPoints===!0&&!!ce.attributes.uv&&(ct||Ie),fog:!!ee,useFog:b.fog===!0,fogExp2:!!ee&&ee.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:we,skinning:J.isSkinnedMesh===!0,morphTargets:ce.morphAttributes.position!==void 0,morphNormals:ce.morphAttributes.normal!==void 0,morphColors:ce.morphAttributes.color!==void 0,morphTargetsCount:I,morphTextureStride:se,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:f.numPlanes,numClipIntersection:f.numIntersection,dithering:b.dithering,shadowMapEnabled:r.shadowMap.enabled&&F.length>0,shadowMapType:r.shadowMap.type,toneMapping:rt,decodeVideoTexture:ct&&b.map.isVideoTexture===!0&&Ut.getTransfer(b.map.colorSpace)===jt,decodeVideoTextureEmissive:Ve&&b.emissiveMap.isVideoTexture===!0&&Ut.getTransfer(b.emissiveMap.colorSpace)===jt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ga,flipSided:b.side===Hn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:He&&b.extensions.clipCullDistance===!0&&a.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&b.extensions.multiDraw===!0||ke)&&a.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:a.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Bt.vertexUv1s=p.has(1),Bt.vertexUv2s=p.has(2),Bt.vertexUv3s=p.has(3),p.clear(),Bt}function g(b){const A=[];if(b.shaderID?A.push(b.shaderID):(A.push(b.customVertexShaderID),A.push(b.customFragmentShaderID)),b.defines!==void 0)for(const F in b.defines)A.push(F),A.push(b.defines[F]);return b.isRawShaderMaterial===!1&&(O(A,b),U(A,b),A.push(r.outputColorSpace)),A.push(b.customProgramCacheKey),A.join()}function O(b,A){b.push(A.precision),b.push(A.outputColorSpace),b.push(A.envMapMode),b.push(A.envMapCubeUVHeight),b.push(A.mapUv),b.push(A.alphaMapUv),b.push(A.lightMapUv),b.push(A.aoMapUv),b.push(A.bumpMapUv),b.push(A.normalMapUv),b.push(A.displacementMapUv),b.push(A.emissiveMapUv),b.push(A.metalnessMapUv),b.push(A.roughnessMapUv),b.push(A.anisotropyMapUv),b.push(A.clearcoatMapUv),b.push(A.clearcoatNormalMapUv),b.push(A.clearcoatRoughnessMapUv),b.push(A.iridescenceMapUv),b.push(A.iridescenceThicknessMapUv),b.push(A.sheenColorMapUv),b.push(A.sheenRoughnessMapUv),b.push(A.specularMapUv),b.push(A.specularColorMapUv),b.push(A.specularIntensityMapUv),b.push(A.transmissionMapUv),b.push(A.thicknessMapUv),b.push(A.combine),b.push(A.fogExp2),b.push(A.sizeAttenuation),b.push(A.morphTargetsCount),b.push(A.morphAttributeCount),b.push(A.numDirLights),b.push(A.numPointLights),b.push(A.numSpotLights),b.push(A.numSpotLightMaps),b.push(A.numHemiLights),b.push(A.numRectAreaLights),b.push(A.numDirLightShadows),b.push(A.numPointLightShadows),b.push(A.numSpotLightShadows),b.push(A.numSpotLightShadowsWithMaps),b.push(A.numLightProbes),b.push(A.shadowMapType),b.push(A.toneMapping),b.push(A.numClippingPlanes),b.push(A.numClipIntersection),b.push(A.depthPacking)}function U(b,A){h.disableAll(),A.supportsVertexTextures&&h.enable(0),A.instancing&&h.enable(1),A.instancingColor&&h.enable(2),A.instancingMorph&&h.enable(3),A.matcap&&h.enable(4),A.envMap&&h.enable(5),A.normalMapObjectSpace&&h.enable(6),A.normalMapTangentSpace&&h.enable(7),A.clearcoat&&h.enable(8),A.iridescence&&h.enable(9),A.alphaTest&&h.enable(10),A.vertexColors&&h.enable(11),A.vertexAlphas&&h.enable(12),A.vertexUv1s&&h.enable(13),A.vertexUv2s&&h.enable(14),A.vertexUv3s&&h.enable(15),A.vertexTangents&&h.enable(16),A.anisotropy&&h.enable(17),A.alphaHash&&h.enable(18),A.batching&&h.enable(19),A.dispersion&&h.enable(20),A.batchingColor&&h.enable(21),A.gradientMap&&h.enable(22),b.push(h.mask),h.disableAll(),A.fog&&h.enable(0),A.useFog&&h.enable(1),A.flatShading&&h.enable(2),A.logarithmicDepthBuffer&&h.enable(3),A.reversedDepthBuffer&&h.enable(4),A.skinning&&h.enable(5),A.morphTargets&&h.enable(6),A.morphNormals&&h.enable(7),A.morphColors&&h.enable(8),A.premultipliedAlpha&&h.enable(9),A.shadowMapEnabled&&h.enable(10),A.doubleSided&&h.enable(11),A.flipSided&&h.enable(12),A.useDepthPacking&&h.enable(13),A.dithering&&h.enable(14),A.transmission&&h.enable(15),A.sheen&&h.enable(16),A.opaque&&h.enable(17),A.pointsUvs&&h.enable(18),A.decodeVideoTexture&&h.enable(19),A.decodeVideoTextureEmissive&&h.enable(20),A.alphaToCoverage&&h.enable(21),b.push(h.mask)}function N(b){const A=E[b.type];let F;if(A){const G=Fi[A];F=xb.clone(G.uniforms)}else F=b.uniforms;return F}function V(b,A){let F;for(let G=0,J=v.length;G<J;G++){const ee=v[G];if(ee.cacheKey===A){F=ee,++F.usedTimes;break}}return F===void 0&&(F=new xw(r,A,b,c),v.push(F)),F}function H(b){if(--b.usedTimes===0){const A=v.indexOf(b);v[A]=v[v.length-1],v.pop(),b.destroy()}}function L(b){m.remove(b)}function j(){m.dispose()}return{getParameters:M,getProgramCacheKey:g,getUniforms:N,acquireProgram:V,releaseProgram:H,releaseShaderCache:L,programs:v,dispose:j}}function Ew(){let r=new WeakMap;function e(f){return r.has(f)}function i(f){let h=r.get(f);return h===void 0&&(h={},r.set(f,h)),h}function a(f){r.delete(f)}function l(f,h,m){r.get(f)[h]=m}function c(){r=new WeakMap}return{has:e,get:i,remove:a,update:l,dispose:c}}function Tw(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Vv(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Gv(){const r=[];let e=0;const i=[],a=[],l=[];function c(){e=0,i.length=0,a.length=0,l.length=0}function f(_,x,y,E,T,M){let g=r[e];return g===void 0?(g={id:_.id,object:_,geometry:x,material:y,groupOrder:E,renderOrder:_.renderOrder,z:T,group:M},r[e]=g):(g.id=_.id,g.object=_,g.geometry=x,g.material=y,g.groupOrder=E,g.renderOrder=_.renderOrder,g.z=T,g.group=M),e++,g}function h(_,x,y,E,T,M){const g=f(_,x,y,E,T,M);y.transmission>0?a.push(g):y.transparent===!0?l.push(g):i.push(g)}function m(_,x,y,E,T,M){const g=f(_,x,y,E,T,M);y.transmission>0?a.unshift(g):y.transparent===!0?l.unshift(g):i.unshift(g)}function p(_,x){i.length>1&&i.sort(_||Tw),a.length>1&&a.sort(x||Vv),l.length>1&&l.sort(x||Vv)}function v(){for(let _=e,x=r.length;_<x;_++){const y=r[_];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:i,transmissive:a,transparent:l,init:c,push:h,unshift:m,finish:v,sort:p}}function Aw(){let r=new WeakMap;function e(a,l){const c=r.get(a);let f;return c===void 0?(f=new Gv,r.set(a,[f])):l>=c.length?(f=new Gv,c.push(f)):f=c[l],f}function i(){r=new WeakMap}return{get:e,dispose:i}}function ww(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new q,color:new mt};break;case"SpotLight":i={position:new q,direction:new q,color:new mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new q,color:new mt,distance:0,decay:0};break;case"HemisphereLight":i={direction:new q,skyColor:new mt,groundColor:new mt};break;case"RectAreaLight":i={color:new mt,position:new q,halfWidth:new q,halfHeight:new q};break}return r[e.id]=i,i}}}function Rw(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=i,i}}}let Cw=0;function Dw(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Nw(r){const e=new ww,i=Rw(),a={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)a.probe.push(new q);const l=new q,c=new Et,f=new Et;function h(p){let v=0,_=0,x=0;for(let b=0;b<9;b++)a.probe[b].set(0,0,0);let y=0,E=0,T=0,M=0,g=0,O=0,U=0,N=0,V=0,H=0,L=0;p.sort(Dw);for(let b=0,A=p.length;b<A;b++){const F=p[b],G=F.color,J=F.intensity,ee=F.distance,ce=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)v+=G.r*J,_+=G.g*J,x+=G.b*J;else if(F.isLightProbe){for(let z=0;z<9;z++)a.probe[z].addScaledVector(F.sh.coefficients[z],J);L++}else if(F.isDirectionalLight){const z=e.get(F);if(z.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const $=F.shadow,Y=i.get(F);Y.shadowIntensity=$.intensity,Y.shadowBias=$.bias,Y.shadowNormalBias=$.normalBias,Y.shadowRadius=$.radius,Y.shadowMapSize=$.mapSize,a.directionalShadow[y]=Y,a.directionalShadowMap[y]=ce,a.directionalShadowMatrix[y]=F.shadow.matrix,O++}a.directional[y]=z,y++}else if(F.isSpotLight){const z=e.get(F);z.position.setFromMatrixPosition(F.matrixWorld),z.color.copy(G).multiplyScalar(J),z.distance=ee,z.coneCos=Math.cos(F.angle),z.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),z.decay=F.decay,a.spot[T]=z;const $=F.shadow;if(F.map&&(a.spotLightMap[V]=F.map,V++,$.updateMatrices(F),F.castShadow&&H++),a.spotLightMatrix[T]=$.matrix,F.castShadow){const Y=i.get(F);Y.shadowIntensity=$.intensity,Y.shadowBias=$.bias,Y.shadowNormalBias=$.normalBias,Y.shadowRadius=$.radius,Y.shadowMapSize=$.mapSize,a.spotShadow[T]=Y,a.spotShadowMap[T]=ce,N++}T++}else if(F.isRectAreaLight){const z=e.get(F);z.color.copy(G).multiplyScalar(J),z.halfWidth.set(F.width*.5,0,0),z.halfHeight.set(0,F.height*.5,0),a.rectArea[M]=z,M++}else if(F.isPointLight){const z=e.get(F);if(z.color.copy(F.color).multiplyScalar(F.intensity),z.distance=F.distance,z.decay=F.decay,F.castShadow){const $=F.shadow,Y=i.get(F);Y.shadowIntensity=$.intensity,Y.shadowBias=$.bias,Y.shadowNormalBias=$.normalBias,Y.shadowRadius=$.radius,Y.shadowMapSize=$.mapSize,Y.shadowCameraNear=$.camera.near,Y.shadowCameraFar=$.camera.far,a.pointShadow[E]=Y,a.pointShadowMap[E]=ce,a.pointShadowMatrix[E]=F.shadow.matrix,U++}a.point[E]=z,E++}else if(F.isHemisphereLight){const z=e.get(F);z.skyColor.copy(F.color).multiplyScalar(J),z.groundColor.copy(F.groundColor).multiplyScalar(J),a.hemi[g]=z,g++}}M>0&&(r.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=Oe.LTC_FLOAT_1,a.rectAreaLTC2=Oe.LTC_FLOAT_2):(a.rectAreaLTC1=Oe.LTC_HALF_1,a.rectAreaLTC2=Oe.LTC_HALF_2)),a.ambient[0]=v,a.ambient[1]=_,a.ambient[2]=x;const j=a.hash;(j.directionalLength!==y||j.pointLength!==E||j.spotLength!==T||j.rectAreaLength!==M||j.hemiLength!==g||j.numDirectionalShadows!==O||j.numPointShadows!==U||j.numSpotShadows!==N||j.numSpotMaps!==V||j.numLightProbes!==L)&&(a.directional.length=y,a.spot.length=T,a.rectArea.length=M,a.point.length=E,a.hemi.length=g,a.directionalShadow.length=O,a.directionalShadowMap.length=O,a.pointShadow.length=U,a.pointShadowMap.length=U,a.spotShadow.length=N,a.spotShadowMap.length=N,a.directionalShadowMatrix.length=O,a.pointShadowMatrix.length=U,a.spotLightMatrix.length=N+V-H,a.spotLightMap.length=V,a.numSpotLightShadowsWithMaps=H,a.numLightProbes=L,j.directionalLength=y,j.pointLength=E,j.spotLength=T,j.rectAreaLength=M,j.hemiLength=g,j.numDirectionalShadows=O,j.numPointShadows=U,j.numSpotShadows=N,j.numSpotMaps=V,j.numLightProbes=L,a.version=Cw++)}function m(p,v){let _=0,x=0,y=0,E=0,T=0;const M=v.matrixWorldInverse;for(let g=0,O=p.length;g<O;g++){const U=p[g];if(U.isDirectionalLight){const N=a.directional[_];N.direction.setFromMatrixPosition(U.matrixWorld),l.setFromMatrixPosition(U.target.matrixWorld),N.direction.sub(l),N.direction.transformDirection(M),_++}else if(U.isSpotLight){const N=a.spot[y];N.position.setFromMatrixPosition(U.matrixWorld),N.position.applyMatrix4(M),N.direction.setFromMatrixPosition(U.matrixWorld),l.setFromMatrixPosition(U.target.matrixWorld),N.direction.sub(l),N.direction.transformDirection(M),y++}else if(U.isRectAreaLight){const N=a.rectArea[E];N.position.setFromMatrixPosition(U.matrixWorld),N.position.applyMatrix4(M),f.identity(),c.copy(U.matrixWorld),c.premultiply(M),f.extractRotation(c),N.halfWidth.set(U.width*.5,0,0),N.halfHeight.set(0,U.height*.5,0),N.halfWidth.applyMatrix4(f),N.halfHeight.applyMatrix4(f),E++}else if(U.isPointLight){const N=a.point[x];N.position.setFromMatrixPosition(U.matrixWorld),N.position.applyMatrix4(M),x++}else if(U.isHemisphereLight){const N=a.hemi[T];N.direction.setFromMatrixPosition(U.matrixWorld),N.direction.transformDirection(M),T++}}}return{setup:h,setupView:m,state:a}}function kv(r){const e=new Nw(r),i=[],a=[];function l(v){p.camera=v,i.length=0,a.length=0}function c(v){i.push(v)}function f(v){a.push(v)}function h(){e.setup(i)}function m(v){e.setupView(i,v)}const p={lightsArray:i,shadowsArray:a,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:p,setupLights:h,setupLightsView:m,pushLight:c,pushShadow:f}}function Uw(r){let e=new WeakMap;function i(l,c=0){const f=e.get(l);let h;return f===void 0?(h=new kv(r),e.set(l,[h])):c>=f.length?(h=new kv(r),f.push(h)):h=f[c],h}function a(){e=new WeakMap}return{get:i,dispose:a}}const Lw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ow=`uniform sampler2D shadow_pass;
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
}`;function Pw(r,e,i){let a=new Mp;const l=new At,c=new At,f=new Ot,h=new zb({depthPacking:R1}),m=new Bb,p={},v=i.maxTextureSize,_={[$a]:Hn,[Hn]:$a,[ga]:ga},x=new es({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:Lw,fragmentShader:Ow}),y=x.clone();y.defines.HORIZONTAL_PASS=1;const E=new yi;E.setAttribute("position",new xi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new mn(E,x),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yv;let g=this.type;this.render=function(H,L,j){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||H.length===0)return;const b=r.getRenderTarget(),A=r.getActiveCubeFace(),F=r.getActiveMipmapLevel(),G=r.state;G.setBlending(Qa),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const J=g!==ma&&this.type===ma,ee=g===ma&&this.type!==ma;for(let ce=0,z=H.length;ce<z;ce++){const $=H[ce],Y=$.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;l.copy(Y.mapSize);const ve=Y.getFrameExtents();if(l.multiply(ve),c.copy(Y.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(c.x=Math.floor(v/ve.x),l.x=c.x*ve.x,Y.mapSize.x=c.x),l.y>v&&(c.y=Math.floor(v/ve.y),l.y=c.y*ve.y,Y.mapSize.y=c.y)),Y.map===null||J===!0||ee===!0){const I=this.type!==ma?{minFilter:si,magFilter:si}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Ps(l.x,l.y,I),Y.map.texture.name=$.name+".shadowMap",Y.camera.updateProjectionMatrix()}r.setRenderTarget(Y.map),r.clear();const Me=Y.getViewportCount();for(let I=0;I<Me;I++){const se=Y.getViewport(I);f.set(c.x*se.x,c.y*se.y,c.x*se.z,c.y*se.w),G.viewport(f),Y.updateMatrices($,I),a=Y.getFrustum(),N(L,j,Y.camera,$,this.type)}Y.isPointLightShadow!==!0&&this.type===ma&&O(Y,j),Y.needsUpdate=!1}g=this.type,M.needsUpdate=!1,r.setRenderTarget(b,A,F)};function O(H,L){const j=e.update(T);x.defines.VSM_SAMPLES!==H.blurSamples&&(x.defines.VSM_SAMPLES=H.blurSamples,y.defines.VSM_SAMPLES=H.blurSamples,x.needsUpdate=!0,y.needsUpdate=!0),H.mapPass===null&&(H.mapPass=new Ps(l.x,l.y)),x.uniforms.shadow_pass.value=H.map.texture,x.uniforms.resolution.value=H.mapSize,x.uniforms.radius.value=H.radius,r.setRenderTarget(H.mapPass),r.clear(),r.renderBufferDirect(L,null,j,x,T,null),y.uniforms.shadow_pass.value=H.mapPass.texture,y.uniforms.resolution.value=H.mapSize,y.uniforms.radius.value=H.radius,r.setRenderTarget(H.map),r.clear(),r.renderBufferDirect(L,null,j,y,T,null)}function U(H,L,j,b){let A=null;const F=j.isPointLight===!0?H.customDistanceMaterial:H.customDepthMaterial;if(F!==void 0)A=F;else if(A=j.isPointLight===!0?m:h,r.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){const G=A.uuid,J=L.uuid;let ee=p[G];ee===void 0&&(ee={},p[G]=ee);let ce=ee[J];ce===void 0&&(ce=A.clone(),ee[J]=ce,L.addEventListener("dispose",V)),A=ce}if(A.visible=L.visible,A.wireframe=L.wireframe,b===ma?A.side=L.shadowSide!==null?L.shadowSide:L.side:A.side=L.shadowSide!==null?L.shadowSide:_[L.side],A.alphaMap=L.alphaMap,A.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,A.map=L.map,A.clipShadows=L.clipShadows,A.clippingPlanes=L.clippingPlanes,A.clipIntersection=L.clipIntersection,A.displacementMap=L.displacementMap,A.displacementScale=L.displacementScale,A.displacementBias=L.displacementBias,A.wireframeLinewidth=L.wireframeLinewidth,A.linewidth=L.linewidth,j.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const G=r.properties.get(A);G.light=j}return A}function N(H,L,j,b,A){if(H.visible===!1)return;if(H.layers.test(L.layers)&&(H.isMesh||H.isLine||H.isPoints)&&(H.castShadow||H.receiveShadow&&A===ma)&&(!H.frustumCulled||a.intersectsObject(H))){H.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,H.matrixWorld);const J=e.update(H),ee=H.material;if(Array.isArray(ee)){const ce=J.groups;for(let z=0,$=ce.length;z<$;z++){const Y=ce[z],ve=ee[Y.materialIndex];if(ve&&ve.visible){const Me=U(H,ve,b,A);H.onBeforeShadow(r,H,L,j,J,Me,Y),r.renderBufferDirect(j,null,J,Me,H,Y),H.onAfterShadow(r,H,L,j,J,Me,Y)}}}else if(ee.visible){const ce=U(H,ee,b,A);H.onBeforeShadow(r,H,L,j,J,ce,null),r.renderBufferDirect(j,null,J,ce,H,null),H.onAfterShadow(r,H,L,j,J,ce,null)}}const G=H.children;for(let J=0,ee=G.length;J<ee;J++)N(G[J],L,j,b,A)}function V(H){H.target.removeEventListener("dispose",V);for(const j in p){const b=p[j],A=H.target.uuid;A in b&&(b[A].dispose(),delete b[A])}}}const zw={[pd]:md,[gd]:xd,[_d]:yd,[Fr]:vd,[md]:pd,[xd]:gd,[yd]:_d,[vd]:Fr};function Bw(r,e){function i(){let W=!1;const Te=new Ot;let De=null;const Ie=new Ot(0,0,0,0);return{setMask:function(be){De!==be&&!W&&(r.colorMask(be,be,be,be),De=be)},setLocked:function(be){W=be},setClear:function(be,_e,He,rt,Bt){Bt===!0&&(be*=rt,_e*=rt,He*=rt),Te.set(be,_e,He,rt),Ie.equals(Te)===!1&&(r.clearColor(be,_e,He,rt),Ie.copy(Te))},reset:function(){W=!1,De=null,Ie.set(-1,0,0,0)}}}function a(){let W=!1,Te=!1,De=null,Ie=null,be=null;return{setReversed:function(_e){if(Te!==_e){const He=e.get("EXT_clip_control");_e?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),Te=_e;const rt=be;be=null,this.setClear(rt)}},getReversed:function(){return Te},setTest:function(_e){_e?fe(r.DEPTH_TEST):we(r.DEPTH_TEST)},setMask:function(_e){De!==_e&&!W&&(r.depthMask(_e),De=_e)},setFunc:function(_e){if(Te&&(_e=zw[_e]),Ie!==_e){switch(_e){case pd:r.depthFunc(r.NEVER);break;case md:r.depthFunc(r.ALWAYS);break;case gd:r.depthFunc(r.LESS);break;case Fr:r.depthFunc(r.LEQUAL);break;case _d:r.depthFunc(r.EQUAL);break;case vd:r.depthFunc(r.GEQUAL);break;case xd:r.depthFunc(r.GREATER);break;case yd:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Ie=_e}},setLocked:function(_e){W=_e},setClear:function(_e){be!==_e&&(Te&&(_e=1-_e),r.clearDepth(_e),be=_e)},reset:function(){W=!1,De=null,Ie=null,be=null,Te=!1}}}function l(){let W=!1,Te=null,De=null,Ie=null,be=null,_e=null,He=null,rt=null,Bt=null;return{setTest:function(Rt){W||(Rt?fe(r.STENCIL_TEST):we(r.STENCIL_TEST))},setMask:function(Rt){Te!==Rt&&!W&&(r.stencilMask(Rt),Te=Rt)},setFunc:function(Rt,Pn,ri){(De!==Rt||Ie!==Pn||be!==ri)&&(r.stencilFunc(Rt,Pn,ri),De=Rt,Ie=Pn,be=ri)},setOp:function(Rt,Pn,ri){(_e!==Rt||He!==Pn||rt!==ri)&&(r.stencilOp(Rt,Pn,ri),_e=Rt,He=Pn,rt=ri)},setLocked:function(Rt){W=Rt},setClear:function(Rt){Bt!==Rt&&(r.clearStencil(Rt),Bt=Rt)},reset:function(){W=!1,Te=null,De=null,Ie=null,be=null,_e=null,He=null,rt=null,Bt=null}}}const c=new i,f=new a,h=new l,m=new WeakMap,p=new WeakMap;let v={},_={},x=new WeakMap,y=[],E=null,T=!1,M=null,g=null,O=null,U=null,N=null,V=null,H=null,L=new mt(0,0,0),j=0,b=!1,A=null,F=null,G=null,J=null,ee=null;const ce=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,$=0;const Y=r.getParameter(r.VERSION);Y.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(Y)[1]),z=$>=1):Y.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),z=$>=2);let ve=null,Me={};const I=r.getParameter(r.SCISSOR_BOX),se=r.getParameter(r.VIEWPORT),ye=new Ot().fromArray(I),Ae=new Ot().fromArray(se);function Ne(W,Te,De,Ie){const be=new Uint8Array(4),_e=r.createTexture();r.bindTexture(W,_e),r.texParameteri(W,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(W,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let He=0;He<De;He++)W===r.TEXTURE_3D||W===r.TEXTURE_2D_ARRAY?r.texImage3D(Te,0,r.RGBA,1,1,Ie,0,r.RGBA,r.UNSIGNED_BYTE,be):r.texImage2D(Te+He,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,be);return _e}const ie={};ie[r.TEXTURE_2D]=Ne(r.TEXTURE_2D,r.TEXTURE_2D,1),ie[r.TEXTURE_CUBE_MAP]=Ne(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[r.TEXTURE_2D_ARRAY]=Ne(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),ie[r.TEXTURE_3D]=Ne(r.TEXTURE_3D,r.TEXTURE_3D,1,1),c.setClear(0,0,0,1),f.setClear(1),h.setClear(0),fe(r.DEPTH_TEST),f.setFunc(Fr),Qe(!1),Fe(T_),fe(r.CULL_FACE),at(Qa);function fe(W){v[W]!==!0&&(r.enable(W),v[W]=!0)}function we(W){v[W]!==!1&&(r.disable(W),v[W]=!1)}function Be(W,Te){return _[W]!==Te?(r.bindFramebuffer(W,Te),_[W]=Te,W===r.DRAW_FRAMEBUFFER&&(_[r.FRAMEBUFFER]=Te),W===r.FRAMEBUFFER&&(_[r.DRAW_FRAMEBUFFER]=Te),!0):!1}function ke(W,Te){let De=y,Ie=!1;if(W){De=x.get(Te),De===void 0&&(De=[],x.set(Te,De));const be=W.textures;if(De.length!==be.length||De[0]!==r.COLOR_ATTACHMENT0){for(let _e=0,He=be.length;_e<He;_e++)De[_e]=r.COLOR_ATTACHMENT0+_e;De.length=be.length,Ie=!0}}else De[0]!==r.BACK&&(De[0]=r.BACK,Ie=!0);Ie&&r.drawBuffers(De)}function ct(W){return E!==W?(r.useProgram(W),E=W,!0):!1}const $t={[Ds]:r.FUNC_ADD,[$M]:r.FUNC_SUBTRACT,[e1]:r.FUNC_REVERSE_SUBTRACT};$t[t1]=r.MIN,$t[n1]=r.MAX;const B={[i1]:r.ZERO,[a1]:r.ONE,[s1]:r.SRC_COLOR,[hd]:r.SRC_ALPHA,[f1]:r.SRC_ALPHA_SATURATE,[c1]:r.DST_COLOR,[o1]:r.DST_ALPHA,[r1]:r.ONE_MINUS_SRC_COLOR,[dd]:r.ONE_MINUS_SRC_ALPHA,[u1]:r.ONE_MINUS_DST_COLOR,[l1]:r.ONE_MINUS_DST_ALPHA,[h1]:r.CONSTANT_COLOR,[d1]:r.ONE_MINUS_CONSTANT_COLOR,[p1]:r.CONSTANT_ALPHA,[m1]:r.ONE_MINUS_CONSTANT_ALPHA};function at(W,Te,De,Ie,be,_e,He,rt,Bt,Rt){if(W===Qa){T===!0&&(we(r.BLEND),T=!1);return}if(T===!1&&(fe(r.BLEND),T=!0),W!==JM){if(W!==M||Rt!==b){if((g!==Ds||N!==Ds)&&(r.blendEquation(r.FUNC_ADD),g=Ds,N=Ds),Rt)switch(W){case Br:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case A_:r.blendFunc(r.ONE,r.ONE);break;case w_:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case R_:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case Br:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case A_:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case w_:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case R_:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}O=null,U=null,V=null,H=null,L.set(0,0,0),j=0,M=W,b=Rt}return}be=be||Te,_e=_e||De,He=He||Ie,(Te!==g||be!==N)&&(r.blendEquationSeparate($t[Te],$t[be]),g=Te,N=be),(De!==O||Ie!==U||_e!==V||He!==H)&&(r.blendFuncSeparate(B[De],B[Ie],B[_e],B[He]),O=De,U=Ie,V=_e,H=He),(rt.equals(L)===!1||Bt!==j)&&(r.blendColor(rt.r,rt.g,rt.b,Bt),L.copy(rt),j=Bt),M=W,b=!1}function et(W,Te){W.side===ga?we(r.CULL_FACE):fe(r.CULL_FACE);let De=W.side===Hn;Te&&(De=!De),Qe(De),W.blending===Br&&W.transparent===!1?at(Qa):at(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),f.setFunc(W.depthFunc),f.setTest(W.depthTest),f.setMask(W.depthWrite),c.setMask(W.colorWrite);const Ie=W.stencilWrite;h.setTest(Ie),Ie&&(h.setMask(W.stencilWriteMask),h.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),h.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Ve(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?fe(r.SAMPLE_ALPHA_TO_COVERAGE):we(r.SAMPLE_ALPHA_TO_COVERAGE)}function Qe(W){A!==W&&(W?r.frontFace(r.CW):r.frontFace(r.CCW),A=W)}function Fe(W){W!==ZM?(fe(r.CULL_FACE),W!==F&&(W===T_?r.cullFace(r.BACK):W===KM?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):we(r.CULL_FACE),F=W}function wt(W){W!==G&&(z&&r.lineWidth(W),G=W)}function Ve(W,Te,De){W?(fe(r.POLYGON_OFFSET_FILL),(J!==Te||ee!==De)&&(r.polygonOffset(Te,De),J=Te,ee=De)):we(r.POLYGON_OFFSET_FILL)}function st(W){W?fe(r.SCISSOR_TEST):we(r.SCISSOR_TEST)}function nn(W){W===void 0&&(W=r.TEXTURE0+ce-1),ve!==W&&(r.activeTexture(W),ve=W)}function en(W,Te,De){De===void 0&&(ve===null?De=r.TEXTURE0+ce-1:De=ve);let Ie=Me[De];Ie===void 0&&(Ie={type:void 0,texture:void 0},Me[De]=Ie),(Ie.type!==W||Ie.texture!==Te)&&(ve!==De&&(r.activeTexture(De),ve=De),r.bindTexture(W,Te||ie[W]),Ie.type=W,Ie.texture=Te)}function P(){const W=Me[ve];W!==void 0&&W.type!==void 0&&(r.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function w(){try{r.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ae(){try{r.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function pe(){try{r.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Se(){try{r.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function he(){try{r.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ze(){try{r.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Re(){try{r.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function qe(){try{r.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ye(){try{r.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ee(){try{r.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ce(W){ye.equals(W)===!1&&(r.scissor(W.x,W.y,W.z,W.w),ye.copy(W))}function Ke(W){Ae.equals(W)===!1&&(r.viewport(W.x,W.y,W.z,W.w),Ae.copy(W))}function ze(W,Te){let De=p.get(Te);De===void 0&&(De=new WeakMap,p.set(Te,De));let Ie=De.get(W);Ie===void 0&&(Ie=r.getUniformBlockIndex(Te,W.name),De.set(W,Ie))}function Ue(W,Te){const Ie=p.get(Te).get(W);m.get(Te)!==Ie&&(r.uniformBlockBinding(Te,Ie,W.__bindingPointIndex),m.set(Te,Ie))}function lt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),f.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),v={},ve=null,Me={},_={},x=new WeakMap,y=[],E=null,T=!1,M=null,g=null,O=null,U=null,N=null,V=null,H=null,L=new mt(0,0,0),j=0,b=!1,A=null,F=null,G=null,J=null,ee=null,ye.set(0,0,r.canvas.width,r.canvas.height),Ae.set(0,0,r.canvas.width,r.canvas.height),c.reset(),f.reset(),h.reset()}return{buffers:{color:c,depth:f,stencil:h},enable:fe,disable:we,bindFramebuffer:Be,drawBuffers:ke,useProgram:ct,setBlending:at,setMaterial:et,setFlipSided:Qe,setCullFace:Fe,setLineWidth:wt,setPolygonOffset:Ve,setScissorTest:st,activeTexture:nn,bindTexture:en,unbindTexture:P,compressedTexImage2D:w,compressedTexImage3D:ae,texImage2D:Ye,texImage3D:Ee,updateUBOMapping:ze,uniformBlockBinding:Ue,texStorage2D:Re,texStorage3D:qe,texSubImage2D:pe,texSubImage3D:Se,compressedTexSubImage2D:he,compressedTexSubImage3D:Ze,scissor:Ce,viewport:Ke,reset:lt}}function Iw(r,e,i,a,l,c,f){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new At,v=new WeakMap;let _;const x=new WeakMap;let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(P,w){return y?new OffscreenCanvas(P,w):rl("canvas")}function T(P,w,ae){let pe=1;const Se=en(P);if((Se.width>ae||Se.height>ae)&&(pe=ae/Math.max(Se.width,Se.height)),pe<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const he=Math.floor(pe*Se.width),Ze=Math.floor(pe*Se.height);_===void 0&&(_=E(he,Ze));const Re=w?E(he,Ze):_;return Re.width=he,Re.height=Ze,Re.getContext("2d").drawImage(P,0,0,he,Ze),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Se.width+"x"+Se.height+") to ("+he+"x"+Ze+")."),Re}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Se.width+"x"+Se.height+")."),P;return P}function M(P){return P.generateMipmaps}function g(P){r.generateMipmap(P)}function O(P){return P.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?r.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function U(P,w,ae,pe,Se=!1){if(P!==null){if(r[P]!==void 0)return r[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let he=w;if(w===r.RED&&(ae===r.FLOAT&&(he=r.R32F),ae===r.HALF_FLOAT&&(he=r.R16F),ae===r.UNSIGNED_BYTE&&(he=r.R8)),w===r.RED_INTEGER&&(ae===r.UNSIGNED_BYTE&&(he=r.R8UI),ae===r.UNSIGNED_SHORT&&(he=r.R16UI),ae===r.UNSIGNED_INT&&(he=r.R32UI),ae===r.BYTE&&(he=r.R8I),ae===r.SHORT&&(he=r.R16I),ae===r.INT&&(he=r.R32I)),w===r.RG&&(ae===r.FLOAT&&(he=r.RG32F),ae===r.HALF_FLOAT&&(he=r.RG16F),ae===r.UNSIGNED_BYTE&&(he=r.RG8)),w===r.RG_INTEGER&&(ae===r.UNSIGNED_BYTE&&(he=r.RG8UI),ae===r.UNSIGNED_SHORT&&(he=r.RG16UI),ae===r.UNSIGNED_INT&&(he=r.RG32UI),ae===r.BYTE&&(he=r.RG8I),ae===r.SHORT&&(he=r.RG16I),ae===r.INT&&(he=r.RG32I)),w===r.RGB_INTEGER&&(ae===r.UNSIGNED_BYTE&&(he=r.RGB8UI),ae===r.UNSIGNED_SHORT&&(he=r.RGB16UI),ae===r.UNSIGNED_INT&&(he=r.RGB32UI),ae===r.BYTE&&(he=r.RGB8I),ae===r.SHORT&&(he=r.RGB16I),ae===r.INT&&(he=r.RGB32I)),w===r.RGBA_INTEGER&&(ae===r.UNSIGNED_BYTE&&(he=r.RGBA8UI),ae===r.UNSIGNED_SHORT&&(he=r.RGBA16UI),ae===r.UNSIGNED_INT&&(he=r.RGBA32UI),ae===r.BYTE&&(he=r.RGBA8I),ae===r.SHORT&&(he=r.RGBA16I),ae===r.INT&&(he=r.RGBA32I)),w===r.RGB&&(ae===r.UNSIGNED_INT_5_9_9_9_REV&&(he=r.RGB9_E5),ae===r.UNSIGNED_INT_10F_11F_11F_REV&&(he=r.R11F_G11F_B10F)),w===r.RGBA){const Ze=Se?eu:Ut.getTransfer(pe);ae===r.FLOAT&&(he=r.RGBA32F),ae===r.HALF_FLOAT&&(he=r.RGBA16F),ae===r.UNSIGNED_BYTE&&(he=Ze===jt?r.SRGB8_ALPHA8:r.RGBA8),ae===r.UNSIGNED_SHORT_4_4_4_4&&(he=r.RGBA4),ae===r.UNSIGNED_SHORT_5_5_5_1&&(he=r.RGB5_A1)}return(he===r.R16F||he===r.R32F||he===r.RG16F||he===r.RG32F||he===r.RGBA16F||he===r.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function N(P,w){let ae;return P?w===null||w===Os||w===il?ae=r.DEPTH24_STENCIL8:w===Ci?ae=r.DEPTH32F_STENCIL8:w===nl&&(ae=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Os||w===il?ae=r.DEPTH_COMPONENT24:w===Ci?ae=r.DEPTH_COMPONENT32F:w===nl&&(ae=r.DEPTH_COMPONENT16),ae}function V(P,w){return M(P)===!0||P.isFramebufferTexture&&P.minFilter!==si&&P.minFilter!==Vi?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function H(P){const w=P.target;w.removeEventListener("dispose",H),j(w),w.isVideoTexture&&v.delete(w)}function L(P){const w=P.target;w.removeEventListener("dispose",L),A(w)}function j(P){const w=a.get(P);if(w.__webglInit===void 0)return;const ae=P.source,pe=x.get(ae);if(pe){const Se=pe[w.__cacheKey];Se.usedTimes--,Se.usedTimes===0&&b(P),Object.keys(pe).length===0&&x.delete(ae)}a.remove(P)}function b(P){const w=a.get(P);r.deleteTexture(w.__webglTexture);const ae=P.source,pe=x.get(ae);delete pe[w.__cacheKey],f.memory.textures--}function A(P){const w=a.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),a.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(w.__webglFramebuffer[pe]))for(let Se=0;Se<w.__webglFramebuffer[pe].length;Se++)r.deleteFramebuffer(w.__webglFramebuffer[pe][Se]);else r.deleteFramebuffer(w.__webglFramebuffer[pe]);w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer[pe])}else{if(Array.isArray(w.__webglFramebuffer))for(let pe=0;pe<w.__webglFramebuffer.length;pe++)r.deleteFramebuffer(w.__webglFramebuffer[pe]);else r.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&r.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let pe=0;pe<w.__webglColorRenderbuffer.length;pe++)w.__webglColorRenderbuffer[pe]&&r.deleteRenderbuffer(w.__webglColorRenderbuffer[pe]);w.__webglDepthRenderbuffer&&r.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const ae=P.textures;for(let pe=0,Se=ae.length;pe<Se;pe++){const he=a.get(ae[pe]);he.__webglTexture&&(r.deleteTexture(he.__webglTexture),f.memory.textures--),a.remove(ae[pe])}a.remove(P)}let F=0;function G(){F=0}function J(){const P=F;return P>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+l.maxTextures),F+=1,P}function ee(P){const w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function ce(P,w){const ae=a.get(P);if(P.isVideoTexture&&st(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&ae.__version!==P.version){const pe=P.image;if(pe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ie(ae,P,w);return}}else P.isExternalTexture&&(ae.__webglTexture=P.sourceTexture?P.sourceTexture:null);i.bindTexture(r.TEXTURE_2D,ae.__webglTexture,r.TEXTURE0+w)}function z(P,w){const ae=a.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&ae.__version!==P.version){ie(ae,P,w);return}i.bindTexture(r.TEXTURE_2D_ARRAY,ae.__webglTexture,r.TEXTURE0+w)}function $(P,w){const ae=a.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&ae.__version!==P.version){ie(ae,P,w);return}i.bindTexture(r.TEXTURE_3D,ae.__webglTexture,r.TEXTURE0+w)}function Y(P,w){const ae=a.get(P);if(P.version>0&&ae.__version!==P.version){fe(ae,P,w);return}i.bindTexture(r.TEXTURE_CUBE_MAP,ae.__webglTexture,r.TEXTURE0+w)}const ve={[bd]:r.REPEAT,[Us]:r.CLAMP_TO_EDGE,[Ed]:r.MIRRORED_REPEAT},Me={[si]:r.NEAREST,[T1]:r.NEAREST_MIPMAP_NEAREST,[yc]:r.NEAREST_MIPMAP_LINEAR,[Vi]:r.LINEAR,[Rh]:r.LINEAR_MIPMAP_NEAREST,[Ls]:r.LINEAR_MIPMAP_LINEAR},I={[D1]:r.NEVER,[z1]:r.ALWAYS,[N1]:r.LESS,[ax]:r.LEQUAL,[U1]:r.EQUAL,[P1]:r.GEQUAL,[L1]:r.GREATER,[O1]:r.NOTEQUAL};function se(P,w){if(w.type===Ci&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Vi||w.magFilter===Rh||w.magFilter===yc||w.magFilter===Ls||w.minFilter===Vi||w.minFilter===Rh||w.minFilter===yc||w.minFilter===Ls)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(P,r.TEXTURE_WRAP_S,ve[w.wrapS]),r.texParameteri(P,r.TEXTURE_WRAP_T,ve[w.wrapT]),(P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY)&&r.texParameteri(P,r.TEXTURE_WRAP_R,ve[w.wrapR]),r.texParameteri(P,r.TEXTURE_MAG_FILTER,Me[w.magFilter]),r.texParameteri(P,r.TEXTURE_MIN_FILTER,Me[w.minFilter]),w.compareFunction&&(r.texParameteri(P,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(P,r.TEXTURE_COMPARE_FUNC,I[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===si||w.minFilter!==yc&&w.minFilter!==Ls||w.type===Ci&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||a.get(w).__currentAnisotropy){const ae=e.get("EXT_texture_filter_anisotropic");r.texParameterf(P,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,l.getMaxAnisotropy())),a.get(w).__currentAnisotropy=w.anisotropy}}}function ye(P,w){let ae=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",H));const pe=w.source;let Se=x.get(pe);Se===void 0&&(Se={},x.set(pe,Se));const he=ee(w);if(he!==P.__cacheKey){Se[he]===void 0&&(Se[he]={texture:r.createTexture(),usedTimes:0},f.memory.textures++,ae=!0),Se[he].usedTimes++;const Ze=Se[P.__cacheKey];Ze!==void 0&&(Se[P.__cacheKey].usedTimes--,Ze.usedTimes===0&&b(w)),P.__cacheKey=he,P.__webglTexture=Se[he].texture}return ae}function Ae(P,w,ae){return Math.floor(Math.floor(P/ae)/w)}function Ne(P,w,ae,pe){const he=P.updateRanges;if(he.length===0)i.texSubImage2D(r.TEXTURE_2D,0,0,0,w.width,w.height,ae,pe,w.data);else{he.sort((Ee,Ce)=>Ee.start-Ce.start);let Ze=0;for(let Ee=1;Ee<he.length;Ee++){const Ce=he[Ze],Ke=he[Ee],ze=Ce.start+Ce.count,Ue=Ae(Ke.start,w.width,4),lt=Ae(Ce.start,w.width,4);Ke.start<=ze+1&&Ue===lt&&Ae(Ke.start+Ke.count-1,w.width,4)===Ue?Ce.count=Math.max(Ce.count,Ke.start+Ke.count-Ce.start):(++Ze,he[Ze]=Ke)}he.length=Ze+1;const Re=r.getParameter(r.UNPACK_ROW_LENGTH),qe=r.getParameter(r.UNPACK_SKIP_PIXELS),Ye=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,w.width);for(let Ee=0,Ce=he.length;Ee<Ce;Ee++){const Ke=he[Ee],ze=Math.floor(Ke.start/4),Ue=Math.ceil(Ke.count/4),lt=ze%w.width,W=Math.floor(ze/w.width),Te=Ue,De=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,lt),r.pixelStorei(r.UNPACK_SKIP_ROWS,W),i.texSubImage2D(r.TEXTURE_2D,0,lt,W,Te,De,ae,pe,w.data)}P.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,Re),r.pixelStorei(r.UNPACK_SKIP_PIXELS,qe),r.pixelStorei(r.UNPACK_SKIP_ROWS,Ye)}}function ie(P,w,ae){let pe=r.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(pe=r.TEXTURE_2D_ARRAY),w.isData3DTexture&&(pe=r.TEXTURE_3D);const Se=ye(P,w),he=w.source;i.bindTexture(pe,P.__webglTexture,r.TEXTURE0+ae);const Ze=a.get(he);if(he.version!==Ze.__version||Se===!0){i.activeTexture(r.TEXTURE0+ae);const Re=Ut.getPrimaries(Ut.workingColorSpace),qe=w.colorSpace===Ka?null:Ut.getPrimaries(w.colorSpace),Ye=w.colorSpace===Ka||Re===qe?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye);let Ee=T(w.image,!1,l.maxTextureSize);Ee=nn(w,Ee);const Ce=c.convert(w.format,w.colorSpace),Ke=c.convert(w.type);let ze=U(w.internalFormat,Ce,Ke,w.colorSpace,w.isVideoTexture);se(pe,w);let Ue;const lt=w.mipmaps,W=w.isVideoTexture!==!0,Te=Ze.__version===void 0||Se===!0,De=he.dataReady,Ie=V(w,Ee);if(w.isDepthTexture)ze=N(w.format===sl,w.type),Te&&(W?i.texStorage2D(r.TEXTURE_2D,1,ze,Ee.width,Ee.height):i.texImage2D(r.TEXTURE_2D,0,ze,Ee.width,Ee.height,0,Ce,Ke,null));else if(w.isDataTexture)if(lt.length>0){W&&Te&&i.texStorage2D(r.TEXTURE_2D,Ie,ze,lt[0].width,lt[0].height);for(let be=0,_e=lt.length;be<_e;be++)Ue=lt[be],W?De&&i.texSubImage2D(r.TEXTURE_2D,be,0,0,Ue.width,Ue.height,Ce,Ke,Ue.data):i.texImage2D(r.TEXTURE_2D,be,ze,Ue.width,Ue.height,0,Ce,Ke,Ue.data);w.generateMipmaps=!1}else W?(Te&&i.texStorage2D(r.TEXTURE_2D,Ie,ze,Ee.width,Ee.height),De&&Ne(w,Ee,Ce,Ke)):i.texImage2D(r.TEXTURE_2D,0,ze,Ee.width,Ee.height,0,Ce,Ke,Ee.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){W&&Te&&i.texStorage3D(r.TEXTURE_2D_ARRAY,Ie,ze,lt[0].width,lt[0].height,Ee.depth);for(let be=0,_e=lt.length;be<_e;be++)if(Ue=lt[be],w.format!==vi)if(Ce!==null)if(W){if(De)if(w.layerUpdates.size>0){const He=yv(Ue.width,Ue.height,w.format,w.type);for(const rt of w.layerUpdates){const Bt=Ue.data.subarray(rt*He/Ue.data.BYTES_PER_ELEMENT,(rt+1)*He/Ue.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,be,0,0,rt,Ue.width,Ue.height,1,Ce,Bt)}w.clearLayerUpdates()}else i.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,be,0,0,0,Ue.width,Ue.height,Ee.depth,Ce,Ue.data)}else i.compressedTexImage3D(r.TEXTURE_2D_ARRAY,be,ze,Ue.width,Ue.height,Ee.depth,0,Ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else W?De&&i.texSubImage3D(r.TEXTURE_2D_ARRAY,be,0,0,0,Ue.width,Ue.height,Ee.depth,Ce,Ke,Ue.data):i.texImage3D(r.TEXTURE_2D_ARRAY,be,ze,Ue.width,Ue.height,Ee.depth,0,Ce,Ke,Ue.data)}else{W&&Te&&i.texStorage2D(r.TEXTURE_2D,Ie,ze,lt[0].width,lt[0].height);for(let be=0,_e=lt.length;be<_e;be++)Ue=lt[be],w.format!==vi?Ce!==null?W?De&&i.compressedTexSubImage2D(r.TEXTURE_2D,be,0,0,Ue.width,Ue.height,Ce,Ue.data):i.compressedTexImage2D(r.TEXTURE_2D,be,ze,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):W?De&&i.texSubImage2D(r.TEXTURE_2D,be,0,0,Ue.width,Ue.height,Ce,Ke,Ue.data):i.texImage2D(r.TEXTURE_2D,be,ze,Ue.width,Ue.height,0,Ce,Ke,Ue.data)}else if(w.isDataArrayTexture)if(W){if(Te&&i.texStorage3D(r.TEXTURE_2D_ARRAY,Ie,ze,Ee.width,Ee.height,Ee.depth),De)if(w.layerUpdates.size>0){const be=yv(Ee.width,Ee.height,w.format,w.type);for(const _e of w.layerUpdates){const He=Ee.data.subarray(_e*be/Ee.data.BYTES_PER_ELEMENT,(_e+1)*be/Ee.data.BYTES_PER_ELEMENT);i.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,_e,Ee.width,Ee.height,1,Ce,Ke,He)}w.clearLayerUpdates()}else i.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Ee.width,Ee.height,Ee.depth,Ce,Ke,Ee.data)}else i.texImage3D(r.TEXTURE_2D_ARRAY,0,ze,Ee.width,Ee.height,Ee.depth,0,Ce,Ke,Ee.data);else if(w.isData3DTexture)W?(Te&&i.texStorage3D(r.TEXTURE_3D,Ie,ze,Ee.width,Ee.height,Ee.depth),De&&i.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Ee.width,Ee.height,Ee.depth,Ce,Ke,Ee.data)):i.texImage3D(r.TEXTURE_3D,0,ze,Ee.width,Ee.height,Ee.depth,0,Ce,Ke,Ee.data);else if(w.isFramebufferTexture){if(Te)if(W)i.texStorage2D(r.TEXTURE_2D,Ie,ze,Ee.width,Ee.height);else{let be=Ee.width,_e=Ee.height;for(let He=0;He<Ie;He++)i.texImage2D(r.TEXTURE_2D,He,ze,be,_e,0,Ce,Ke,null),be>>=1,_e>>=1}}else if(lt.length>0){if(W&&Te){const be=en(lt[0]);i.texStorage2D(r.TEXTURE_2D,Ie,ze,be.width,be.height)}for(let be=0,_e=lt.length;be<_e;be++)Ue=lt[be],W?De&&i.texSubImage2D(r.TEXTURE_2D,be,0,0,Ce,Ke,Ue):i.texImage2D(r.TEXTURE_2D,be,ze,Ce,Ke,Ue);w.generateMipmaps=!1}else if(W){if(Te){const be=en(Ee);i.texStorage2D(r.TEXTURE_2D,Ie,ze,be.width,be.height)}De&&i.texSubImage2D(r.TEXTURE_2D,0,0,0,Ce,Ke,Ee)}else i.texImage2D(r.TEXTURE_2D,0,ze,Ce,Ke,Ee);M(w)&&g(pe),Ze.__version=he.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function fe(P,w,ae){if(w.image.length!==6)return;const pe=ye(P,w),Se=w.source;i.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture,r.TEXTURE0+ae);const he=a.get(Se);if(Se.version!==he.__version||pe===!0){i.activeTexture(r.TEXTURE0+ae);const Ze=Ut.getPrimaries(Ut.workingColorSpace),Re=w.colorSpace===Ka?null:Ut.getPrimaries(w.colorSpace),qe=w.colorSpace===Ka||Ze===Re?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe);const Ye=w.isCompressedTexture||w.image[0].isCompressedTexture,Ee=w.image[0]&&w.image[0].isDataTexture,Ce=[];for(let _e=0;_e<6;_e++)!Ye&&!Ee?Ce[_e]=T(w.image[_e],!0,l.maxCubemapSize):Ce[_e]=Ee?w.image[_e].image:w.image[_e],Ce[_e]=nn(w,Ce[_e]);const Ke=Ce[0],ze=c.convert(w.format,w.colorSpace),Ue=c.convert(w.type),lt=U(w.internalFormat,ze,Ue,w.colorSpace),W=w.isVideoTexture!==!0,Te=he.__version===void 0||pe===!0,De=Se.dataReady;let Ie=V(w,Ke);se(r.TEXTURE_CUBE_MAP,w);let be;if(Ye){W&&Te&&i.texStorage2D(r.TEXTURE_CUBE_MAP,Ie,lt,Ke.width,Ke.height);for(let _e=0;_e<6;_e++){be=Ce[_e].mipmaps;for(let He=0;He<be.length;He++){const rt=be[He];w.format!==vi?ze!==null?W?De&&i.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He,0,0,rt.width,rt.height,ze,rt.data):i.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He,lt,rt.width,rt.height,0,rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?De&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He,0,0,rt.width,rt.height,ze,Ue,rt.data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He,lt,rt.width,rt.height,0,ze,Ue,rt.data)}}}else{if(be=w.mipmaps,W&&Te){be.length>0&&Ie++;const _e=en(Ce[0]);i.texStorage2D(r.TEXTURE_CUBE_MAP,Ie,lt,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(Ee){W?De&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Ce[_e].width,Ce[_e].height,ze,Ue,Ce[_e].data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,lt,Ce[_e].width,Ce[_e].height,0,ze,Ue,Ce[_e].data);for(let He=0;He<be.length;He++){const Bt=be[He].image[_e].image;W?De&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He+1,0,0,Bt.width,Bt.height,ze,Ue,Bt.data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He+1,lt,Bt.width,Bt.height,0,ze,Ue,Bt.data)}}else{W?De&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,ze,Ue,Ce[_e]):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,lt,ze,Ue,Ce[_e]);for(let He=0;He<be.length;He++){const rt=be[He];W?De&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He+1,0,0,ze,Ue,rt.image[_e]):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He+1,lt,ze,Ue,rt.image[_e])}}}M(w)&&g(r.TEXTURE_CUBE_MAP),he.__version=Se.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function we(P,w,ae,pe,Se,he){const Ze=c.convert(ae.format,ae.colorSpace),Re=c.convert(ae.type),qe=U(ae.internalFormat,Ze,Re,ae.colorSpace),Ye=a.get(w),Ee=a.get(ae);if(Ee.__renderTarget=w,!Ye.__hasExternalTextures){const Ce=Math.max(1,w.width>>he),Ke=Math.max(1,w.height>>he);Se===r.TEXTURE_3D||Se===r.TEXTURE_2D_ARRAY?i.texImage3D(Se,he,qe,Ce,Ke,w.depth,0,Ze,Re,null):i.texImage2D(Se,he,qe,Ce,Ke,0,Ze,Re,null)}i.bindFramebuffer(r.FRAMEBUFFER,P),Ve(w)?h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,pe,Se,Ee.__webglTexture,0,wt(w)):(Se===r.TEXTURE_2D||Se>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Se<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,pe,Se,Ee.__webglTexture,he),i.bindFramebuffer(r.FRAMEBUFFER,null)}function Be(P,w,ae){if(r.bindRenderbuffer(r.RENDERBUFFER,P),w.depthBuffer){const pe=w.depthTexture,Se=pe&&pe.isDepthTexture?pe.type:null,he=N(w.stencilBuffer,Se),Ze=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Re=wt(w);Ve(w)?h.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Re,he,w.width,w.height):ae?r.renderbufferStorageMultisample(r.RENDERBUFFER,Re,he,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,he,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Ze,r.RENDERBUFFER,P)}else{const pe=w.textures;for(let Se=0;Se<pe.length;Se++){const he=pe[Se],Ze=c.convert(he.format,he.colorSpace),Re=c.convert(he.type),qe=U(he.internalFormat,Ze,Re,he.colorSpace),Ye=wt(w);ae&&Ve(w)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ye,qe,w.width,w.height):Ve(w)?h.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ye,qe,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,qe,w.width,w.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ke(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(r.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const pe=a.get(w.depthTexture);pe.__renderTarget=w,(!pe.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),ce(w.depthTexture,0);const Se=pe.__webglTexture,he=wt(w);if(w.depthTexture.format===al)Ve(w)?h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Se,0,he):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Se,0);else if(w.depthTexture.format===sl)Ve(w)?h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Se,0,he):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Se,0);else throw new Error("Unknown depthTexture format")}function ct(P){const w=a.get(P),ae=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){const pe=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),pe){const Se=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,pe.removeEventListener("dispose",Se)};pe.addEventListener("dispose",Se),w.__depthDisposeCallback=Se}w.__boundDepthTexture=pe}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(ae)throw new Error("target.depthTexture not supported in Cube render targets");const pe=P.texture.mipmaps;pe&&pe.length>0?ke(w.__webglFramebuffer[0],P):ke(w.__webglFramebuffer,P)}else if(ae){w.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(i.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[pe]),w.__webglDepthbuffer[pe]===void 0)w.__webglDepthbuffer[pe]=r.createRenderbuffer(),Be(w.__webglDepthbuffer[pe],P,!1);else{const Se=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,he=w.__webglDepthbuffer[pe];r.bindRenderbuffer(r.RENDERBUFFER,he),r.framebufferRenderbuffer(r.FRAMEBUFFER,Se,r.RENDERBUFFER,he)}}else{const pe=P.texture.mipmaps;if(pe&&pe.length>0?i.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[0]):i.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=r.createRenderbuffer(),Be(w.__webglDepthbuffer,P,!1);else{const Se=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,he=w.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,he),r.framebufferRenderbuffer(r.FRAMEBUFFER,Se,r.RENDERBUFFER,he)}}i.bindFramebuffer(r.FRAMEBUFFER,null)}function $t(P,w,ae){const pe=a.get(P);w!==void 0&&we(pe.__webglFramebuffer,P,P.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),ae!==void 0&&ct(P)}function B(P){const w=P.texture,ae=a.get(P),pe=a.get(w);P.addEventListener("dispose",L);const Se=P.textures,he=P.isWebGLCubeRenderTarget===!0,Ze=Se.length>1;if(Ze||(pe.__webglTexture===void 0&&(pe.__webglTexture=r.createTexture()),pe.__version=w.version,f.memory.textures++),he){ae.__webglFramebuffer=[];for(let Re=0;Re<6;Re++)if(w.mipmaps&&w.mipmaps.length>0){ae.__webglFramebuffer[Re]=[];for(let qe=0;qe<w.mipmaps.length;qe++)ae.__webglFramebuffer[Re][qe]=r.createFramebuffer()}else ae.__webglFramebuffer[Re]=r.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){ae.__webglFramebuffer=[];for(let Re=0;Re<w.mipmaps.length;Re++)ae.__webglFramebuffer[Re]=r.createFramebuffer()}else ae.__webglFramebuffer=r.createFramebuffer();if(Ze)for(let Re=0,qe=Se.length;Re<qe;Re++){const Ye=a.get(Se[Re]);Ye.__webglTexture===void 0&&(Ye.__webglTexture=r.createTexture(),f.memory.textures++)}if(P.samples>0&&Ve(P)===!1){ae.__webglMultisampledFramebuffer=r.createFramebuffer(),ae.__webglColorRenderbuffer=[],i.bindFramebuffer(r.FRAMEBUFFER,ae.__webglMultisampledFramebuffer);for(let Re=0;Re<Se.length;Re++){const qe=Se[Re];ae.__webglColorRenderbuffer[Re]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,ae.__webglColorRenderbuffer[Re]);const Ye=c.convert(qe.format,qe.colorSpace),Ee=c.convert(qe.type),Ce=U(qe.internalFormat,Ye,Ee,qe.colorSpace,P.isXRRenderTarget===!0),Ke=wt(P);r.renderbufferStorageMultisample(r.RENDERBUFFER,Ke,Ce,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Re,r.RENDERBUFFER,ae.__webglColorRenderbuffer[Re])}r.bindRenderbuffer(r.RENDERBUFFER,null),P.depthBuffer&&(ae.__webglDepthRenderbuffer=r.createRenderbuffer(),Be(ae.__webglDepthRenderbuffer,P,!0)),i.bindFramebuffer(r.FRAMEBUFFER,null)}}if(he){i.bindTexture(r.TEXTURE_CUBE_MAP,pe.__webglTexture),se(r.TEXTURE_CUBE_MAP,w);for(let Re=0;Re<6;Re++)if(w.mipmaps&&w.mipmaps.length>0)for(let qe=0;qe<w.mipmaps.length;qe++)we(ae.__webglFramebuffer[Re][qe],P,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Re,qe);else we(ae.__webglFramebuffer[Re],P,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0);M(w)&&g(r.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Ze){for(let Re=0,qe=Se.length;Re<qe;Re++){const Ye=Se[Re],Ee=a.get(Ye);let Ce=r.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Ce=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),i.bindTexture(Ce,Ee.__webglTexture),se(Ce,Ye),we(ae.__webglFramebuffer,P,Ye,r.COLOR_ATTACHMENT0+Re,Ce,0),M(Ye)&&g(Ce)}i.unbindTexture()}else{let Re=r.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Re=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),i.bindTexture(Re,pe.__webglTexture),se(Re,w),w.mipmaps&&w.mipmaps.length>0)for(let qe=0;qe<w.mipmaps.length;qe++)we(ae.__webglFramebuffer[qe],P,w,r.COLOR_ATTACHMENT0,Re,qe);else we(ae.__webglFramebuffer,P,w,r.COLOR_ATTACHMENT0,Re,0);M(w)&&g(Re),i.unbindTexture()}P.depthBuffer&&ct(P)}function at(P){const w=P.textures;for(let ae=0,pe=w.length;ae<pe;ae++){const Se=w[ae];if(M(Se)){const he=O(P),Ze=a.get(Se).__webglTexture;i.bindTexture(he,Ze),g(he),i.unbindTexture()}}}const et=[],Qe=[];function Fe(P){if(P.samples>0){if(Ve(P)===!1){const w=P.textures,ae=P.width,pe=P.height;let Se=r.COLOR_BUFFER_BIT;const he=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ze=a.get(P),Re=w.length>1;if(Re)for(let Ye=0;Ye<w.length;Ye++)i.bindFramebuffer(r.FRAMEBUFFER,Ze.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ye,r.RENDERBUFFER,null),i.bindFramebuffer(r.FRAMEBUFFER,Ze.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ye,r.TEXTURE_2D,null,0);i.bindFramebuffer(r.READ_FRAMEBUFFER,Ze.__webglMultisampledFramebuffer);const qe=P.texture.mipmaps;qe&&qe.length>0?i.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer[0]):i.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer);for(let Ye=0;Ye<w.length;Ye++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Se|=r.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Se|=r.STENCIL_BUFFER_BIT)),Re){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Ze.__webglColorRenderbuffer[Ye]);const Ee=a.get(w[Ye]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Ee,0)}r.blitFramebuffer(0,0,ae,pe,0,0,ae,pe,Se,r.NEAREST),m===!0&&(et.length=0,Qe.length=0,et.push(r.COLOR_ATTACHMENT0+Ye),P.depthBuffer&&P.resolveDepthBuffer===!1&&(et.push(he),Qe.push(he),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,Qe)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,et))}if(i.bindFramebuffer(r.READ_FRAMEBUFFER,null),i.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Re)for(let Ye=0;Ye<w.length;Ye++){i.bindFramebuffer(r.FRAMEBUFFER,Ze.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ye,r.RENDERBUFFER,Ze.__webglColorRenderbuffer[Ye]);const Ee=a.get(w[Ye]).__webglTexture;i.bindFramebuffer(r.FRAMEBUFFER,Ze.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ye,r.TEXTURE_2D,Ee,0)}i.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ze.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&m){const w=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[w])}}}function wt(P){return Math.min(l.maxSamples,P.samples)}function Ve(P){const w=a.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function st(P){const w=f.render.frame;v.get(P)!==w&&(v.set(P,w),P.update())}function nn(P,w){const ae=P.colorSpace,pe=P.format,Se=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||ae!==Gr&&ae!==Ka&&(Ut.getTransfer(ae)===jt?(pe!==vi||Se!==ki)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ae)),w}function en(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(p.width=P.naturalWidth||P.width,p.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(p.width=P.displayWidth,p.height=P.displayHeight):(p.width=P.width,p.height=P.height),p}this.allocateTextureUnit=J,this.resetTextureUnits=G,this.setTexture2D=ce,this.setTexture2DArray=z,this.setTexture3D=$,this.setTextureCube=Y,this.rebindTextures=$t,this.setupRenderTarget=B,this.updateRenderTargetMipmap=at,this.updateMultisampleRenderTarget=Fe,this.setupDepthRenderbuffer=ct,this.setupFrameBufferTexture=we,this.useMultisampledRTT=Ve}function Fw(r,e){function i(a,l=Ka){let c;const f=Ut.getTransfer(l);if(a===ki)return r.UNSIGNED_BYTE;if(a===hp)return r.UNSIGNED_SHORT_4_4_4_4;if(a===dp)return r.UNSIGNED_SHORT_5_5_5_1;if(a===$v)return r.UNSIGNED_INT_5_9_9_9_REV;if(a===ex)return r.UNSIGNED_INT_10F_11F_11F_REV;if(a===Qv)return r.BYTE;if(a===Jv)return r.SHORT;if(a===nl)return r.UNSIGNED_SHORT;if(a===fp)return r.INT;if(a===Os)return r.UNSIGNED_INT;if(a===Ci)return r.FLOAT;if(a===ll)return r.HALF_FLOAT;if(a===tx)return r.ALPHA;if(a===nx)return r.RGB;if(a===vi)return r.RGBA;if(a===al)return r.DEPTH_COMPONENT;if(a===sl)return r.DEPTH_STENCIL;if(a===pp)return r.RED;if(a===mp)return r.RED_INTEGER;if(a===ix)return r.RG;if(a===gp)return r.RG_INTEGER;if(a===_p)return r.RGBA_INTEGER;if(a===Yc||a===Zc||a===Kc||a===Qc)if(f===jt)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(a===Yc)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(a===Zc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(a===Kc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(a===Qc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(a===Yc)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(a===Zc)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(a===Kc)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(a===Qc)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(a===Td||a===Ad||a===wd||a===Rd)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(a===Td)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(a===Ad)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(a===wd)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(a===Rd)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(a===Cd||a===Dd||a===Nd)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(a===Cd||a===Dd)return f===jt?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(a===Nd)return f===jt?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(a===Ud||a===Ld||a===Od||a===Pd||a===zd||a===Bd||a===Id||a===Fd||a===Hd||a===Vd||a===Gd||a===kd||a===jd||a===Xd)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(a===Ud)return f===jt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(a===Ld)return f===jt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(a===Od)return f===jt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(a===Pd)return f===jt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(a===zd)return f===jt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(a===Bd)return f===jt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(a===Id)return f===jt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(a===Fd)return f===jt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(a===Hd)return f===jt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(a===Vd)return f===jt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(a===Gd)return f===jt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(a===kd)return f===jt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(a===jd)return f===jt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(a===Xd)return f===jt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(a===Wd||a===qd||a===Yd)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(a===Wd)return f===jt?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(a===qd)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(a===Yd)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(a===Zd||a===Kd||a===Qd||a===Jd)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(a===Zd)return c.COMPRESSED_RED_RGTC1_EXT;if(a===Kd)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(a===Qd)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(a===Jd)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return a===il?r.UNSIGNED_INT_24_8:r[a]!==void 0?r[a]:null}return{convert:i}}const Hw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vw=`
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

}`;class Gw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const a=new yx(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=a}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,a=new es({vertexShader:Hw,fragmentShader:Vw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new mn(new cu(20,20),a)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class kw extends Xr{constructor(e,i){super();const a=this;let l=null,c=1,f=null,h="local-floor",m=1,p=null,v=null,_=null,x=null,y=null,E=null;const T=typeof XRWebGLBinding<"u",M=new Gw,g={},O=i.getContextAttributes();let U=null,N=null;const V=[],H=[],L=new At;let j=null;const b=new ai;b.viewport=new Ot;const A=new ai;A.viewport=new Ot;const F=[b,A],G=new tE;let J=null,ee=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let fe=V[ie];return fe===void 0&&(fe=new Kh,V[ie]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(ie){let fe=V[ie];return fe===void 0&&(fe=new Kh,V[ie]=fe),fe.getGripSpace()},this.getHand=function(ie){let fe=V[ie];return fe===void 0&&(fe=new Kh,V[ie]=fe),fe.getHandSpace()};function ce(ie){const fe=H.indexOf(ie.inputSource);if(fe===-1)return;const we=V[fe];we!==void 0&&(we.update(ie.inputSource,ie.frame,p||f),we.dispatchEvent({type:ie.type,data:ie.inputSource}))}function z(){l.removeEventListener("select",ce),l.removeEventListener("selectstart",ce),l.removeEventListener("selectend",ce),l.removeEventListener("squeeze",ce),l.removeEventListener("squeezestart",ce),l.removeEventListener("squeezeend",ce),l.removeEventListener("end",z),l.removeEventListener("inputsourceschange",$);for(let ie=0;ie<V.length;ie++){const fe=H[ie];fe!==null&&(H[ie]=null,V[ie].disconnect(fe))}J=null,ee=null,M.reset();for(const ie in g)delete g[ie];e.setRenderTarget(U),y=null,x=null,_=null,l=null,N=null,Ne.stop(),a.isPresenting=!1,e.setPixelRatio(j),e.setSize(L.width,L.height,!1),a.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){c=ie,a.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){h=ie,a.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||f},this.setReferenceSpace=function(ie){p=ie},this.getBaseLayer=function(){return x!==null?x:y},this.getBinding=function(){return _===null&&T&&(_=new XRWebGLBinding(l,i)),_},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function(ie){if(l=ie,l!==null){if(U=e.getRenderTarget(),l.addEventListener("select",ce),l.addEventListener("selectstart",ce),l.addEventListener("selectend",ce),l.addEventListener("squeeze",ce),l.addEventListener("squeezestart",ce),l.addEventListener("squeezeend",ce),l.addEventListener("end",z),l.addEventListener("inputsourceschange",$),O.xrCompatible!==!0&&await i.makeXRCompatible(),j=e.getPixelRatio(),e.getSize(L),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Be=null,ke=null;O.depth&&(ke=O.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,we=O.stencil?sl:al,Be=O.stencil?il:Os);const ct={colorFormat:i.RGBA8,depthFormat:ke,scaleFactor:c};_=this.getBinding(),x=_.createProjectionLayer(ct),l.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),N=new Ps(x.textureWidth,x.textureHeight,{format:vi,type:ki,depthTexture:new xx(x.textureWidth,x.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:O.stencil,colorSpace:e.outputColorSpace,samples:O.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}else{const we={antialias:O.antialias,alpha:!0,depth:O.depth,stencil:O.stencil,framebufferScaleFactor:c};y=new XRWebGLLayer(l,i,we),l.updateRenderState({baseLayer:y}),e.setPixelRatio(1),e.setSize(y.framebufferWidth,y.framebufferHeight,!1),N=new Ps(y.framebufferWidth,y.framebufferHeight,{format:vi,type:ki,colorSpace:e.outputColorSpace,stencilBuffer:O.stencil,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}N.isXRRenderTarget=!0,this.setFoveation(m),p=null,f=await l.requestReferenceSpace(h),Ne.setContext(l),Ne.start(),a.isPresenting=!0,a.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function $(ie){for(let fe=0;fe<ie.removed.length;fe++){const we=ie.removed[fe],Be=H.indexOf(we);Be>=0&&(H[Be]=null,V[Be].disconnect(we))}for(let fe=0;fe<ie.added.length;fe++){const we=ie.added[fe];let Be=H.indexOf(we);if(Be===-1){for(let ct=0;ct<V.length;ct++)if(ct>=H.length){H.push(we),Be=ct;break}else if(H[ct]===null){H[ct]=we,Be=ct;break}if(Be===-1)break}const ke=V[Be];ke&&ke.connect(we)}}const Y=new q,ve=new q;function Me(ie,fe,we){Y.setFromMatrixPosition(fe.matrixWorld),ve.setFromMatrixPosition(we.matrixWorld);const Be=Y.distanceTo(ve),ke=fe.projectionMatrix.elements,ct=we.projectionMatrix.elements,$t=ke[14]/(ke[10]-1),B=ke[14]/(ke[10]+1),at=(ke[9]+1)/ke[5],et=(ke[9]-1)/ke[5],Qe=(ke[8]-1)/ke[0],Fe=(ct[8]+1)/ct[0],wt=$t*Qe,Ve=$t*Fe,st=Be/(-Qe+Fe),nn=st*-Qe;if(fe.matrixWorld.decompose(ie.position,ie.quaternion,ie.scale),ie.translateX(nn),ie.translateZ(st),ie.matrixWorld.compose(ie.position,ie.quaternion,ie.scale),ie.matrixWorldInverse.copy(ie.matrixWorld).invert(),ke[10]===-1)ie.projectionMatrix.copy(fe.projectionMatrix),ie.projectionMatrixInverse.copy(fe.projectionMatrixInverse);else{const en=$t+st,P=B+st,w=wt-nn,ae=Ve+(Be-nn),pe=at*B/P*en,Se=et*B/P*en;ie.projectionMatrix.makePerspective(w,ae,pe,Se,en,P),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert()}}function I(ie,fe){fe===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(fe.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(l===null)return;let fe=ie.near,we=ie.far;M.texture!==null&&(M.depthNear>0&&(fe=M.depthNear),M.depthFar>0&&(we=M.depthFar)),G.near=A.near=b.near=fe,G.far=A.far=b.far=we,(J!==G.near||ee!==G.far)&&(l.updateRenderState({depthNear:G.near,depthFar:G.far}),J=G.near,ee=G.far),G.layers.mask=ie.layers.mask|6,b.layers.mask=G.layers.mask&3,A.layers.mask=G.layers.mask&5;const Be=ie.parent,ke=G.cameras;I(G,Be);for(let ct=0;ct<ke.length;ct++)I(ke[ct],Be);ke.length===2?Me(G,b,A):G.projectionMatrix.copy(b.projectionMatrix),se(ie,G,Be)};function se(ie,fe,we){we===null?ie.matrix.copy(fe.matrixWorld):(ie.matrix.copy(we.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(fe.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(fe.projectionMatrix),ie.projectionMatrixInverse.copy(fe.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=kr*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(x===null&&y===null))return m},this.setFoveation=function(ie){m=ie,x!==null&&(x.fixedFoveation=ie),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=ie)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(G)},this.getCameraTexture=function(ie){return g[ie]};let ye=null;function Ae(ie,fe){if(v=fe.getViewerPose(p||f),E=fe,v!==null){const we=v.views;y!==null&&(e.setRenderTargetFramebuffer(N,y.framebuffer),e.setRenderTarget(N));let Be=!1;we.length!==G.cameras.length&&(G.cameras.length=0,Be=!0);for(let B=0;B<we.length;B++){const at=we[B];let et=null;if(y!==null)et=y.getViewport(at);else{const Fe=_.getViewSubImage(x,at);et=Fe.viewport,B===0&&(e.setRenderTargetTextures(N,Fe.colorTexture,Fe.depthStencilTexture),e.setRenderTarget(N))}let Qe=F[B];Qe===void 0&&(Qe=new ai,Qe.layers.enable(B),Qe.viewport=new Ot,F[B]=Qe),Qe.matrix.fromArray(at.transform.matrix),Qe.matrix.decompose(Qe.position,Qe.quaternion,Qe.scale),Qe.projectionMatrix.fromArray(at.projectionMatrix),Qe.projectionMatrixInverse.copy(Qe.projectionMatrix).invert(),Qe.viewport.set(et.x,et.y,et.width,et.height),B===0&&(G.matrix.copy(Qe.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),Be===!0&&G.cameras.push(Qe)}const ke=l.enabledFeatures;if(ke&&ke.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&T){_=a.getBinding();const B=_.getDepthInformation(we[0]);B&&B.isValid&&B.texture&&M.init(B,l.renderState)}if(ke&&ke.includes("camera-access")&&T){e.state.unbindTexture(),_=a.getBinding();for(let B=0;B<we.length;B++){const at=we[B].camera;if(at){let et=g[at];et||(et=new yx,g[at]=et);const Qe=_.getCameraImage(at);et.sourceTexture=Qe}}}}for(let we=0;we<V.length;we++){const Be=H[we],ke=V[we];Be!==null&&ke!==void 0&&ke.update(Be,fe,p||f)}ye&&ye(ie,fe),fe.detectedPlanes&&a.dispatchEvent({type:"planesdetected",data:fe}),E=null}const Ne=new bx;Ne.setAnimationLoop(Ae),this.setAnimationLoop=function(ie){ye=ie},this.dispose=function(){}}}const ws=new Ni,jw=new Et;function Xw(r,e){function i(M,g){M.matrixAutoUpdate===!0&&M.updateMatrix(),g.value.copy(M.matrix)}function a(M,g){g.color.getRGB(M.fogColor.value,fx(r)),g.isFog?(M.fogNear.value=g.near,M.fogFar.value=g.far):g.isFogExp2&&(M.fogDensity.value=g.density)}function l(M,g,O,U,N){g.isMeshBasicMaterial||g.isMeshLambertMaterial?c(M,g):g.isMeshToonMaterial?(c(M,g),_(M,g)):g.isMeshPhongMaterial?(c(M,g),v(M,g)):g.isMeshStandardMaterial?(c(M,g),x(M,g),g.isMeshPhysicalMaterial&&y(M,g,N)):g.isMeshMatcapMaterial?(c(M,g),E(M,g)):g.isMeshDepthMaterial?c(M,g):g.isMeshDistanceMaterial?(c(M,g),T(M,g)):g.isMeshNormalMaterial?c(M,g):g.isLineBasicMaterial?(f(M,g),g.isLineDashedMaterial&&h(M,g)):g.isPointsMaterial?m(M,g,O,U):g.isSpriteMaterial?p(M,g):g.isShadowMaterial?(M.color.value.copy(g.color),M.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function c(M,g){M.opacity.value=g.opacity,g.color&&M.diffuse.value.copy(g.color),g.emissive&&M.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(M.map.value=g.map,i(g.map,M.mapTransform)),g.alphaMap&&(M.alphaMap.value=g.alphaMap,i(g.alphaMap,M.alphaMapTransform)),g.bumpMap&&(M.bumpMap.value=g.bumpMap,i(g.bumpMap,M.bumpMapTransform),M.bumpScale.value=g.bumpScale,g.side===Hn&&(M.bumpScale.value*=-1)),g.normalMap&&(M.normalMap.value=g.normalMap,i(g.normalMap,M.normalMapTransform),M.normalScale.value.copy(g.normalScale),g.side===Hn&&M.normalScale.value.negate()),g.displacementMap&&(M.displacementMap.value=g.displacementMap,i(g.displacementMap,M.displacementMapTransform),M.displacementScale.value=g.displacementScale,M.displacementBias.value=g.displacementBias),g.emissiveMap&&(M.emissiveMap.value=g.emissiveMap,i(g.emissiveMap,M.emissiveMapTransform)),g.specularMap&&(M.specularMap.value=g.specularMap,i(g.specularMap,M.specularMapTransform)),g.alphaTest>0&&(M.alphaTest.value=g.alphaTest);const O=e.get(g),U=O.envMap,N=O.envMapRotation;U&&(M.envMap.value=U,ws.copy(N),ws.x*=-1,ws.y*=-1,ws.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(ws.y*=-1,ws.z*=-1),M.envMapRotation.value.setFromMatrix4(jw.makeRotationFromEuler(ws)),M.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=g.reflectivity,M.ior.value=g.ior,M.refractionRatio.value=g.refractionRatio),g.lightMap&&(M.lightMap.value=g.lightMap,M.lightMapIntensity.value=g.lightMapIntensity,i(g.lightMap,M.lightMapTransform)),g.aoMap&&(M.aoMap.value=g.aoMap,M.aoMapIntensity.value=g.aoMapIntensity,i(g.aoMap,M.aoMapTransform))}function f(M,g){M.diffuse.value.copy(g.color),M.opacity.value=g.opacity,g.map&&(M.map.value=g.map,i(g.map,M.mapTransform))}function h(M,g){M.dashSize.value=g.dashSize,M.totalSize.value=g.dashSize+g.gapSize,M.scale.value=g.scale}function m(M,g,O,U){M.diffuse.value.copy(g.color),M.opacity.value=g.opacity,M.size.value=g.size*O,M.scale.value=U*.5,g.map&&(M.map.value=g.map,i(g.map,M.uvTransform)),g.alphaMap&&(M.alphaMap.value=g.alphaMap,i(g.alphaMap,M.alphaMapTransform)),g.alphaTest>0&&(M.alphaTest.value=g.alphaTest)}function p(M,g){M.diffuse.value.copy(g.color),M.opacity.value=g.opacity,M.rotation.value=g.rotation,g.map&&(M.map.value=g.map,i(g.map,M.mapTransform)),g.alphaMap&&(M.alphaMap.value=g.alphaMap,i(g.alphaMap,M.alphaMapTransform)),g.alphaTest>0&&(M.alphaTest.value=g.alphaTest)}function v(M,g){M.specular.value.copy(g.specular),M.shininess.value=Math.max(g.shininess,1e-4)}function _(M,g){g.gradientMap&&(M.gradientMap.value=g.gradientMap)}function x(M,g){M.metalness.value=g.metalness,g.metalnessMap&&(M.metalnessMap.value=g.metalnessMap,i(g.metalnessMap,M.metalnessMapTransform)),M.roughness.value=g.roughness,g.roughnessMap&&(M.roughnessMap.value=g.roughnessMap,i(g.roughnessMap,M.roughnessMapTransform)),g.envMap&&(M.envMapIntensity.value=g.envMapIntensity)}function y(M,g,O){M.ior.value=g.ior,g.sheen>0&&(M.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),M.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(M.sheenColorMap.value=g.sheenColorMap,i(g.sheenColorMap,M.sheenColorMapTransform)),g.sheenRoughnessMap&&(M.sheenRoughnessMap.value=g.sheenRoughnessMap,i(g.sheenRoughnessMap,M.sheenRoughnessMapTransform))),g.clearcoat>0&&(M.clearcoat.value=g.clearcoat,M.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(M.clearcoatMap.value=g.clearcoatMap,i(g.clearcoatMap,M.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,i(g.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(M.clearcoatNormalMap.value=g.clearcoatNormalMap,i(g.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Hn&&M.clearcoatNormalScale.value.negate())),g.dispersion>0&&(M.dispersion.value=g.dispersion),g.iridescence>0&&(M.iridescence.value=g.iridescence,M.iridescenceIOR.value=g.iridescenceIOR,M.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(M.iridescenceMap.value=g.iridescenceMap,i(g.iridescenceMap,M.iridescenceMapTransform)),g.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=g.iridescenceThicknessMap,i(g.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),g.transmission>0&&(M.transmission.value=g.transmission,M.transmissionSamplerMap.value=O.texture,M.transmissionSamplerSize.value.set(O.width,O.height),g.transmissionMap&&(M.transmissionMap.value=g.transmissionMap,i(g.transmissionMap,M.transmissionMapTransform)),M.thickness.value=g.thickness,g.thicknessMap&&(M.thicknessMap.value=g.thicknessMap,i(g.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=g.attenuationDistance,M.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(M.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(M.anisotropyMap.value=g.anisotropyMap,i(g.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=g.specularIntensity,M.specularColor.value.copy(g.specularColor),g.specularColorMap&&(M.specularColorMap.value=g.specularColorMap,i(g.specularColorMap,M.specularColorMapTransform)),g.specularIntensityMap&&(M.specularIntensityMap.value=g.specularIntensityMap,i(g.specularIntensityMap,M.specularIntensityMapTransform))}function E(M,g){g.matcap&&(M.matcap.value=g.matcap)}function T(M,g){const O=e.get(g).light;M.referencePosition.value.setFromMatrixPosition(O.matrixWorld),M.nearDistance.value=O.shadow.camera.near,M.farDistance.value=O.shadow.camera.far}return{refreshFogUniforms:a,refreshMaterialUniforms:l}}function Ww(r,e,i,a){let l={},c={},f=[];const h=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function m(O,U){const N=U.program;a.uniformBlockBinding(O,N)}function p(O,U){let N=l[O.id];N===void 0&&(E(O),N=v(O),l[O.id]=N,O.addEventListener("dispose",M));const V=U.program;a.updateUBOMapping(O,V);const H=e.render.frame;c[O.id]!==H&&(x(O),c[O.id]=H)}function v(O){const U=_();O.__bindingPointIndex=U;const N=r.createBuffer(),V=O.__size,H=O.usage;return r.bindBuffer(r.UNIFORM_BUFFER,N),r.bufferData(r.UNIFORM_BUFFER,V,H),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,U,N),N}function _(){for(let O=0;O<h;O++)if(f.indexOf(O)===-1)return f.push(O),O;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(O){const U=l[O.id],N=O.uniforms,V=O.__cache;r.bindBuffer(r.UNIFORM_BUFFER,U);for(let H=0,L=N.length;H<L;H++){const j=Array.isArray(N[H])?N[H]:[N[H]];for(let b=0,A=j.length;b<A;b++){const F=j[b];if(y(F,H,b,V)===!0){const G=F.__offset,J=Array.isArray(F.value)?F.value:[F.value];let ee=0;for(let ce=0;ce<J.length;ce++){const z=J[ce],$=T(z);typeof z=="number"||typeof z=="boolean"?(F.__data[0]=z,r.bufferSubData(r.UNIFORM_BUFFER,G+ee,F.__data)):z.isMatrix3?(F.__data[0]=z.elements[0],F.__data[1]=z.elements[1],F.__data[2]=z.elements[2],F.__data[3]=0,F.__data[4]=z.elements[3],F.__data[5]=z.elements[4],F.__data[6]=z.elements[5],F.__data[7]=0,F.__data[8]=z.elements[6],F.__data[9]=z.elements[7],F.__data[10]=z.elements[8],F.__data[11]=0):(z.toArray(F.__data,ee),ee+=$.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,G,F.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function y(O,U,N,V){const H=O.value,L=U+"_"+N;if(V[L]===void 0)return typeof H=="number"||typeof H=="boolean"?V[L]=H:V[L]=H.clone(),!0;{const j=V[L];if(typeof H=="number"||typeof H=="boolean"){if(j!==H)return V[L]=H,!0}else if(j.equals(H)===!1)return j.copy(H),!0}return!1}function E(O){const U=O.uniforms;let N=0;const V=16;for(let L=0,j=U.length;L<j;L++){const b=Array.isArray(U[L])?U[L]:[U[L]];for(let A=0,F=b.length;A<F;A++){const G=b[A],J=Array.isArray(G.value)?G.value:[G.value];for(let ee=0,ce=J.length;ee<ce;ee++){const z=J[ee],$=T(z),Y=N%V,ve=Y%$.boundary,Me=Y+ve;N+=ve,Me!==0&&V-Me<$.storage&&(N+=V-Me),G.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=N,N+=$.storage}}}const H=N%V;return H>0&&(N+=V-H),O.__size=N,O.__cache={},this}function T(O){const U={boundary:0,storage:0};return typeof O=="number"||typeof O=="boolean"?(U.boundary=4,U.storage=4):O.isVector2?(U.boundary=8,U.storage=8):O.isVector3||O.isColor?(U.boundary=16,U.storage=12):O.isVector4?(U.boundary=16,U.storage=16):O.isMatrix3?(U.boundary=48,U.storage=48):O.isMatrix4?(U.boundary=64,U.storage=64):O.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",O),U}function M(O){const U=O.target;U.removeEventListener("dispose",M);const N=f.indexOf(U.__bindingPointIndex);f.splice(N,1),r.deleteBuffer(l[U.id]),delete l[U.id],delete c[U.id]}function g(){for(const O in l)r.deleteBuffer(l[O]);f=[],l={},c={}}return{bind:m,update:p,dispose:g}}class qw{constructor(e={}){const{canvas:i=$1(),context:a=null,depth:l=!0,stencil:c=!1,alpha:f=!1,antialias:h=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:p=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:x=!1}=e;this.isWebGLRenderer=!0;let y;if(a!==null){if(typeof WebGLRenderingContext<"u"&&a instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=a.getContextAttributes().alpha}else y=f;const E=new Uint32Array(4),T=new Int32Array(4);let M=null,g=null;const O=[],U=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ja,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const N=this;let V=!1;this._outputColorSpace=_i;let H=0,L=0,j=null,b=-1,A=null;const F=new Ot,G=new Ot;let J=null;const ee=new mt(0);let ce=0,z=i.width,$=i.height,Y=1,ve=null,Me=null;const I=new Ot(0,0,z,$),se=new Ot(0,0,z,$);let ye=!1;const Ae=new Mp;let Ne=!1,ie=!1;const fe=new Et,we=new q,Be=new Ot,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ct=!1;function $t(){return j===null?Y:1}let B=a;function at(D,Z){return i.getContext(D,Z)}try{const D={alpha:!0,depth:l,stencil:c,antialias:h,premultipliedAlpha:m,preserveDrawingBuffer:p,powerPreference:v,failIfMajorPerformanceCaveat:_};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${cp}`),i.addEventListener("webglcontextlost",De,!1),i.addEventListener("webglcontextrestored",Ie,!1),i.addEventListener("webglcontextcreationerror",be,!1),B===null){const Z="webgl2";if(B=at(Z,D),B===null)throw at(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let et,Qe,Fe,wt,Ve,st,nn,en,P,w,ae,pe,Se,he,Ze,Re,qe,Ye,Ee,Ce,Ke,ze,Ue,lt;function W(){et=new i2(B),et.init(),ze=new Fw(B,et),Qe=new KA(B,et,e,ze),Fe=new Bw(B,et),Qe.reversedDepthBuffer&&x&&Fe.buffers.depth.setReversed(!0),wt=new r2(B),Ve=new Ew,st=new Iw(B,et,Fe,Ve,Qe,ze,wt),nn=new JA(N),en=new n2(N),P=new hE(B),Ue=new YA(B,P),w=new a2(B,P,wt,Ue),ae=new l2(B,w,P,wt),Ee=new o2(B,Qe,st),Re=new QA(Ve),pe=new bw(N,nn,en,et,Qe,Ue,Re),Se=new Xw(N,Ve),he=new Aw,Ze=new Uw(et),Ye=new qA(N,nn,en,Fe,ae,y,m),qe=new Pw(N,ae,Qe),lt=new Ww(B,wt,Qe,Fe),Ce=new ZA(B,et,wt),Ke=new s2(B,et,wt),wt.programs=pe.programs,N.capabilities=Qe,N.extensions=et,N.properties=Ve,N.renderLists=he,N.shadowMap=qe,N.state=Fe,N.info=wt}W();const Te=new kw(N,B);this.xr=Te,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const D=et.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=et.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(D){D!==void 0&&(Y=D,this.setSize(z,$,!1))},this.getSize=function(D){return D.set(z,$)},this.setSize=function(D,Z,oe=!0){if(Te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=D,$=Z,i.width=Math.floor(D*Y),i.height=Math.floor(Z*Y),oe===!0&&(i.style.width=D+"px",i.style.height=Z+"px"),this.setViewport(0,0,D,Z)},this.getDrawingBufferSize=function(D){return D.set(z*Y,$*Y).floor()},this.setDrawingBufferSize=function(D,Z,oe){z=D,$=Z,Y=oe,i.width=Math.floor(D*oe),i.height=Math.floor(Z*oe),this.setViewport(0,0,D,Z)},this.getCurrentViewport=function(D){return D.copy(F)},this.getViewport=function(D){return D.copy(I)},this.setViewport=function(D,Z,oe,le){D.isVector4?I.set(D.x,D.y,D.z,D.w):I.set(D,Z,oe,le),Fe.viewport(F.copy(I).multiplyScalar(Y).round())},this.getScissor=function(D){return D.copy(se)},this.setScissor=function(D,Z,oe,le){D.isVector4?se.set(D.x,D.y,D.z,D.w):se.set(D,Z,oe,le),Fe.scissor(G.copy(se).multiplyScalar(Y).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(D){Fe.setScissorTest(ye=D)},this.setOpaqueSort=function(D){ve=D},this.setTransparentSort=function(D){Me=D},this.getClearColor=function(D){return D.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor(...arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha(...arguments)},this.clear=function(D=!0,Z=!0,oe=!0){let le=0;if(D){let Q=!1;if(j!==null){const xe=j.texture.format;Q=xe===_p||xe===gp||xe===mp}if(Q){const xe=j.texture.type,Le=xe===ki||xe===Os||xe===nl||xe===il||xe===hp||xe===dp,je=Ye.getClearColor(),Pe=Ye.getClearAlpha(),Je=je.r,it=je.g,$e=je.b;Le?(E[0]=Je,E[1]=it,E[2]=$e,E[3]=Pe,B.clearBufferuiv(B.COLOR,0,E)):(T[0]=Je,T[1]=it,T[2]=$e,T[3]=Pe,B.clearBufferiv(B.COLOR,0,T))}else le|=B.COLOR_BUFFER_BIT}Z&&(le|=B.DEPTH_BUFFER_BIT),oe&&(le|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",De,!1),i.removeEventListener("webglcontextrestored",Ie,!1),i.removeEventListener("webglcontextcreationerror",be,!1),Ye.dispose(),he.dispose(),Ze.dispose(),Ve.dispose(),nn.dispose(),en.dispose(),ae.dispose(),Ue.dispose(),lt.dispose(),pe.dispose(),Te.dispose(),Te.removeEventListener("sessionstart",ri),Te.removeEventListener("sessionend",Kr),Li.stop()};function De(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),V=!0}function Ie(){console.log("THREE.WebGLRenderer: Context Restored."),V=!1;const D=wt.autoReset,Z=qe.enabled,oe=qe.autoUpdate,le=qe.needsUpdate,Q=qe.type;W(),wt.autoReset=D,qe.enabled=Z,qe.autoUpdate=oe,qe.needsUpdate=le,qe.type=Q}function be(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function _e(D){const Z=D.target;Z.removeEventListener("dispose",_e),He(Z)}function He(D){rt(D),Ve.remove(D)}function rt(D){const Z=Ve.get(D).programs;Z!==void 0&&(Z.forEach(function(oe){pe.releaseProgram(oe)}),D.isShaderMaterial&&pe.releaseShaderCache(D))}this.renderBufferDirect=function(D,Z,oe,le,Q,xe){Z===null&&(Z=ke);const Le=Q.isMesh&&Q.matrixWorld.determinant()<0,je=ya(D,Z,oe,le,Q);Fe.setMaterial(le,Le);let Pe=oe.index,Je=1;if(le.wireframe===!0){if(Pe=w.getWireframeAttribute(oe),Pe===void 0)return;Je=2}const it=oe.drawRange,$e=oe.attributes.position;let pt=it.start*Je,Pt=(it.start+it.count)*Je;xe!==null&&(pt=Math.max(pt,xe.start*Je),Pt=Math.min(Pt,(xe.start+xe.count)*Je)),Pe!==null?(pt=Math.max(pt,0),Pt=Math.min(Pt,Pe.count)):$e!=null&&(pt=Math.max(pt,0),Pt=Math.min(Pt,$e.count));const Wt=Pt-pt;if(Wt<0||Wt===1/0)return;Ue.setup(Q,le,je,oe,Pe);let zt,gt=Ce;if(Pe!==null&&(zt=P.get(Pe),gt=Ke,gt.setIndex(zt)),Q.isMesh)le.wireframe===!0?(Fe.setLineWidth(le.wireframeLinewidth*$t()),gt.setMode(B.LINES)):gt.setMode(B.TRIANGLES);else if(Q.isLine){let Xe=le.linewidth;Xe===void 0&&(Xe=1),Fe.setLineWidth(Xe*$t()),Q.isLineSegments?gt.setMode(B.LINES):Q.isLineLoop?gt.setMode(B.LINE_LOOP):gt.setMode(B.LINE_STRIP)}else Q.isPoints?gt.setMode(B.POINTS):Q.isSprite&&gt.setMode(B.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)ol("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),gt.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))gt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const Xe=Q._multiDrawStarts,Zt=Q._multiDrawCounts,Ct=Q._multiDrawCount,Tn=Pe?P.get(Pe).bytesPerElement:1,Xi=Ve.get(le).currentProgram.getUniforms();for(let yn=0;yn<Ct;yn++)Xi.setValue(B,"_gl_DrawID",yn),gt.render(Xe[yn]/Tn,Zt[yn])}else if(Q.isInstancedMesh)gt.renderInstances(pt,Wt,Q.count);else if(oe.isInstancedBufferGeometry){const Xe=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,Zt=Math.min(oe.instanceCount,Xe);gt.renderInstances(pt,Wt,Zt)}else gt.render(pt,Wt)};function Bt(D,Z,oe){D.transparent===!0&&D.side===ga&&D.forceSinglePass===!1?(D.side=Hn,D.needsUpdate=!0,Yn(D,Z,oe),D.side=$a,D.needsUpdate=!0,Yn(D,Z,oe),D.side=ga):Yn(D,Z,oe)}this.compile=function(D,Z,oe=null){oe===null&&(oe=D),g=Ze.get(oe),g.init(Z),U.push(g),oe.traverseVisible(function(Q){Q.isLight&&Q.layers.test(Z.layers)&&(g.pushLight(Q),Q.castShadow&&g.pushShadow(Q))}),D!==oe&&D.traverseVisible(function(Q){Q.isLight&&Q.layers.test(Z.layers)&&(g.pushLight(Q),Q.castShadow&&g.pushShadow(Q))}),g.setupLights();const le=new Set;return D.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const xe=Q.material;if(xe)if(Array.isArray(xe))for(let Le=0;Le<xe.length;Le++){const je=xe[Le];Bt(je,oe,Q),le.add(je)}else Bt(xe,oe,Q),le.add(xe)}),g=U.pop(),le},this.compileAsync=function(D,Z,oe=null){const le=this.compile(D,Z,oe);return new Promise(Q=>{function xe(){if(le.forEach(function(Le){Ve.get(Le).currentProgram.isReady()&&le.delete(Le)}),le.size===0){Q(D);return}setTimeout(xe,10)}et.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let Rt=null;function Pn(D){Rt&&Rt(D)}function ri(){Li.stop()}function Kr(){Li.start()}const Li=new bx;Li.setAnimationLoop(Pn),typeof self<"u"&&Li.setContext(self),this.setAnimationLoop=function(D){Rt=D,Te.setAnimationLoop(D),D===null?Li.stop():Li.start()},Te.addEventListener("sessionstart",ri),Te.addEventListener("sessionend",Kr),this.render=function(D,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Te.enabled===!0&&Te.isPresenting===!0&&(Te.cameraAutoUpdate===!0&&Te.updateCamera(Z),Z=Te.getCamera()),D.isScene===!0&&D.onBeforeRender(N,D,Z,j),g=Ze.get(D,U.length),g.init(Z),U.push(g),fe.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Ae.setFromProjectionMatrix(fe,Gi,Z.reversedDepth),ie=this.localClippingEnabled,Ne=Re.init(this.clippingPlanes,ie),M=he.get(D,O.length),M.init(),O.push(M),Te.enabled===!0&&Te.isPresenting===!0){const xe=N.xr.getDepthSensingMesh();xe!==null&&zs(xe,Z,-1/0,N.sortObjects)}zs(D,Z,0,N.sortObjects),M.finish(),N.sortObjects===!0&&M.sort(ve,Me),ct=Te.enabled===!1||Te.isPresenting===!1||Te.hasDepthSensing()===!1,ct&&Ye.addToRenderList(M,D),this.info.render.frame++,Ne===!0&&Re.beginShadows();const oe=g.state.shadowsArray;qe.render(oe,D,Z),Ne===!0&&Re.endShadows(),this.info.autoReset===!0&&this.info.reset();const le=M.opaque,Q=M.transmissive;if(g.setupLights(),Z.isArrayCamera){const xe=Z.cameras;if(Q.length>0)for(let Le=0,je=xe.length;Le<je;Le++){const Pe=xe[Le];Is(le,Q,D,Pe)}ct&&Ye.render(D);for(let Le=0,je=xe.length;Le<je;Le++){const Pe=xe[Le];Bs(M,D,Pe,Pe.viewport)}}else Q.length>0&&Is(le,Q,D,Z),ct&&Ye.render(D),Bs(M,D,Z);j!==null&&L===0&&(st.updateMultisampleRenderTarget(j),st.updateRenderTargetMipmap(j)),D.isScene===!0&&D.onAfterRender(N,D,Z),Ue.resetDefaultState(),b=-1,A=null,U.pop(),U.length>0?(g=U[U.length-1],Ne===!0&&Re.setGlobalState(N.clippingPlanes,g.state.camera)):g=null,O.pop(),O.length>0?M=O[O.length-1]:M=null};function zs(D,Z,oe,le){if(D.visible===!1)return;if(D.layers.test(Z.layers)){if(D.isGroup)oe=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(Z);else if(D.isLight)g.pushLight(D),D.castShadow&&g.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||Ae.intersectsSprite(D)){le&&Be.setFromMatrixPosition(D.matrixWorld).applyMatrix4(fe);const Le=ae.update(D),je=D.material;je.visible&&M.push(D,Le,je,oe,Be.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||Ae.intersectsObject(D))){const Le=ae.update(D),je=D.material;if(le&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Be.copy(D.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),Be.copy(Le.boundingSphere.center)),Be.applyMatrix4(D.matrixWorld).applyMatrix4(fe)),Array.isArray(je)){const Pe=Le.groups;for(let Je=0,it=Pe.length;Je<it;Je++){const $e=Pe[Je],pt=je[$e.materialIndex];pt&&pt.visible&&M.push(D,Le,pt,oe,Be.z,$e)}}else je.visible&&M.push(D,Le,je,oe,Be.z,null)}}const xe=D.children;for(let Le=0,je=xe.length;Le<je;Le++)zs(xe[Le],Z,oe,le)}function Bs(D,Z,oe,le){const Q=D.opaque,xe=D.transmissive,Le=D.transparent;g.setupLightsView(oe),Ne===!0&&Re.setGlobalState(N.clippingPlanes,oe),le&&Fe.viewport(F.copy(le)),Q.length>0&&is(Q,Z,oe),xe.length>0&&is(xe,Z,oe),Le.length>0&&is(Le,Z,oe),Fe.buffers.depth.setTest(!0),Fe.buffers.depth.setMask(!0),Fe.buffers.color.setMask(!0),Fe.setPolygonOffset(!1)}function Is(D,Z,oe,le){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[le.id]===void 0&&(g.state.transmissionRenderTarget[le.id]=new Ps(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?ll:ki,minFilter:Ls,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ut.workingColorSpace}));const xe=g.state.transmissionRenderTarget[le.id],Le=le.viewport||F;xe.setSize(Le.z*N.transmissionResolutionScale,Le.w*N.transmissionResolutionScale);const je=N.getRenderTarget(),Pe=N.getActiveCubeFace(),Je=N.getActiveMipmapLevel();N.setRenderTarget(xe),N.getClearColor(ee),ce=N.getClearAlpha(),ce<1&&N.setClearColor(16777215,.5),N.clear(),ct&&Ye.render(oe);const it=N.toneMapping;N.toneMapping=Ja;const $e=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),g.setupLightsView(le),Ne===!0&&Re.setGlobalState(N.clippingPlanes,le),is(D,oe,le),st.updateMultisampleRenderTarget(xe),st.updateRenderTargetMipmap(xe),et.has("WEBGL_multisampled_render_to_texture")===!1){let pt=!1;for(let Pt=0,Wt=Z.length;Pt<Wt;Pt++){const zt=Z[Pt],gt=zt.object,Xe=zt.geometry,Zt=zt.material,Ct=zt.group;if(Zt.side===ga&&gt.layers.test(le.layers)){const Tn=Zt.side;Zt.side=Hn,Zt.needsUpdate=!0,Qr(gt,oe,le,Xe,Zt,Ct),Zt.side=Tn,Zt.needsUpdate=!0,pt=!0}}pt===!0&&(st.updateMultisampleRenderTarget(xe),st.updateRenderTargetMipmap(xe))}N.setRenderTarget(je,Pe,Je),N.setClearColor(ee,ce),$e!==void 0&&(le.viewport=$e),N.toneMapping=it}function is(D,Z,oe){const le=Z.isScene===!0?Z.overrideMaterial:null;for(let Q=0,xe=D.length;Q<xe;Q++){const Le=D[Q],je=Le.object,Pe=Le.geometry,Je=Le.group;let it=Le.material;it.allowOverride===!0&&le!==null&&(it=le),je.layers.test(oe.layers)&&Qr(je,Z,oe,Pe,it,Je)}}function Qr(D,Z,oe,le,Q,xe){D.onBeforeRender(N,Z,oe,le,Q,xe),D.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),Q.onBeforeRender(N,Z,oe,le,D,xe),Q.transparent===!0&&Q.side===ga&&Q.forceSinglePass===!1?(Q.side=Hn,Q.needsUpdate=!0,N.renderBufferDirect(oe,Z,le,Q,D,xe),Q.side=$a,Q.needsUpdate=!0,N.renderBufferDirect(oe,Z,le,Q,D,xe),Q.side=ga):N.renderBufferDirect(oe,Z,le,Q,D,xe),D.onAfterRender(N,Z,oe,le,Q,xe)}function Yn(D,Z,oe){Z.isScene!==!0&&(Z=ke);const le=Ve.get(D),Q=g.state.lights,xe=g.state.shadowsArray,Le=Q.state.version,je=pe.getParameters(D,Q.state,xe,Z,oe),Pe=pe.getProgramCacheKey(je);let Je=le.programs;le.environment=D.isMeshStandardMaterial?Z.environment:null,le.fog=Z.fog,le.envMap=(D.isMeshStandardMaterial?en:nn).get(D.envMap||le.environment),le.envMapRotation=le.environment!==null&&D.envMap===null?Z.environmentRotation:D.envMapRotation,Je===void 0&&(D.addEventListener("dispose",_e),Je=new Map,le.programs=Je);let it=Je.get(Pe);if(it!==void 0){if(le.currentProgram===it&&le.lightsStateVersion===Le)return En(D,je),it}else je.uniforms=pe.getUniforms(D),D.onBeforeCompile(je,N),it=pe.acquireProgram(je,Pe),Je.set(Pe,it),le.uniforms=je.uniforms;const $e=le.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&($e.clippingPlanes=Re.uniform),En(D,je),le.needsLights=pu(D),le.lightsStateVersion=Le,le.needsLights&&($e.ambientLightColor.value=Q.state.ambient,$e.lightProbe.value=Q.state.probe,$e.directionalLights.value=Q.state.directional,$e.directionalLightShadows.value=Q.state.directionalShadow,$e.spotLights.value=Q.state.spot,$e.spotLightShadows.value=Q.state.spotShadow,$e.rectAreaLights.value=Q.state.rectArea,$e.ltc_1.value=Q.state.rectAreaLTC1,$e.ltc_2.value=Q.state.rectAreaLTC2,$e.pointLights.value=Q.state.point,$e.pointLightShadows.value=Q.state.pointShadow,$e.hemisphereLights.value=Q.state.hemi,$e.directionalShadowMap.value=Q.state.directionalShadowMap,$e.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,$e.spotShadowMap.value=Q.state.spotShadowMap,$e.spotLightMatrix.value=Q.state.spotLightMatrix,$e.spotLightMap.value=Q.state.spotLightMap,$e.pointShadowMap.value=Q.state.pointShadowMap,$e.pointShadowMatrix.value=Q.state.pointShadowMatrix),le.currentProgram=it,le.uniformsList=null,it}function cn(D){if(D.uniformsList===null){const Z=D.currentProgram.getUniforms();D.uniformsList=Jc.seqWithValue(Z.seq,D.uniforms)}return D.uniformsList}function En(D,Z){const oe=Ve.get(D);oe.outputColorSpace=Z.outputColorSpace,oe.batching=Z.batching,oe.batchingColor=Z.batchingColor,oe.instancing=Z.instancing,oe.instancingColor=Z.instancingColor,oe.instancingMorph=Z.instancingMorph,oe.skinning=Z.skinning,oe.morphTargets=Z.morphTargets,oe.morphNormals=Z.morphNormals,oe.morphColors=Z.morphColors,oe.morphTargetsCount=Z.morphTargetsCount,oe.numClippingPlanes=Z.numClippingPlanes,oe.numIntersection=Z.numClipIntersection,oe.vertexAlphas=Z.vertexAlphas,oe.vertexTangents=Z.vertexTangents,oe.toneMapping=Z.toneMapping}function ya(D,Z,oe,le,Q){Z.isScene!==!0&&(Z=ke),st.resetTextureUnits();const xe=Z.fog,Le=le.isMeshStandardMaterial?Z.environment:null,je=j===null?N.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Gr,Pe=(le.isMeshStandardMaterial?en:nn).get(le.envMap||Le),Je=le.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,it=!!oe.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),$e=!!oe.morphAttributes.position,pt=!!oe.morphAttributes.normal,Pt=!!oe.morphAttributes.color;let Wt=Ja;le.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Wt=N.toneMapping);const zt=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,gt=zt!==void 0?zt.length:0,Xe=Ve.get(le),Zt=g.state.lights;if(Ne===!0&&(ie===!0||D!==A)){const gn=D===A&&le.id===b;Re.setState(le,D,gn)}let Ct=!1;le.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==Zt.state.version||Xe.outputColorSpace!==je||Q.isBatchedMesh&&Xe.batching===!1||!Q.isBatchedMesh&&Xe.batching===!0||Q.isBatchedMesh&&Xe.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&Xe.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&Xe.instancing===!1||!Q.isInstancedMesh&&Xe.instancing===!0||Q.isSkinnedMesh&&Xe.skinning===!1||!Q.isSkinnedMesh&&Xe.skinning===!0||Q.isInstancedMesh&&Xe.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Xe.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Xe.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Xe.instancingMorph===!1&&Q.morphTexture!==null||Xe.envMap!==Pe||le.fog===!0&&Xe.fog!==xe||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==Re.numPlanes||Xe.numIntersection!==Re.numIntersection)||Xe.vertexAlphas!==Je||Xe.vertexTangents!==it||Xe.morphTargets!==$e||Xe.morphNormals!==pt||Xe.morphColors!==Pt||Xe.toneMapping!==Wt||Xe.morphTargetsCount!==gt)&&(Ct=!0):(Ct=!0,Xe.__version=le.version);let Tn=Xe.currentProgram;Ct===!0&&(Tn=Yn(le,Z,Q));let Xi=!1,yn=!1,ss=!1;const yt=Tn.getUniforms(),Nn=Xe.uniforms;if(Fe.useProgram(Tn.program)&&(Xi=!0,yn=!0,ss=!0),le.id!==b&&(b=le.id,yn=!0),Xi||A!==D){Fe.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),yt.setValue(B,"projectionMatrix",D.projectionMatrix),yt.setValue(B,"viewMatrix",D.matrixWorldInverse);const rn=yt.map.cameraPosition;rn!==void 0&&rn.setValue(B,we.setFromMatrixPosition(D.matrixWorld)),Qe.logarithmicDepthBuffer&&yt.setValue(B,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&yt.setValue(B,"isOrthographic",D.isOrthographicCamera===!0),A!==D&&(A=D,yn=!0,ss=!0)}if(Q.isSkinnedMesh){yt.setOptional(B,Q,"bindMatrix"),yt.setOptional(B,Q,"bindMatrixInverse");const gn=Q.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),yt.setValue(B,"boneTexture",gn.boneTexture,st))}Q.isBatchedMesh&&(yt.setOptional(B,Q,"batchingTexture"),yt.setValue(B,"batchingTexture",Q._matricesTexture,st),yt.setOptional(B,Q,"batchingIdTexture"),yt.setValue(B,"batchingIdTexture",Q._indirectTexture,st),yt.setOptional(B,Q,"batchingColorTexture"),Q._colorsTexture!==null&&yt.setValue(B,"batchingColorTexture",Q._colorsTexture,st));const zn=oe.morphAttributes;if((zn.position!==void 0||zn.normal!==void 0||zn.color!==void 0)&&Ee.update(Q,oe,Tn),(yn||Xe.receiveShadow!==Q.receiveShadow)&&(Xe.receiveShadow=Q.receiveShadow,yt.setValue(B,"receiveShadow",Q.receiveShadow)),le.isMeshGouraudMaterial&&le.envMap!==null&&(Nn.envMap.value=Pe,Nn.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),le.isMeshStandardMaterial&&le.envMap===null&&Z.environment!==null&&(Nn.envMapIntensity.value=Z.environmentIntensity),yn&&(yt.setValue(B,"toneMappingExposure",N.toneMappingExposure),Xe.needsLights&&Jr(Nn,ss),xe&&le.fog===!0&&Se.refreshFogUniforms(Nn,xe),Se.refreshMaterialUniforms(Nn,le,Y,$,g.state.transmissionRenderTarget[D.id]),Jc.upload(B,cn(Xe),Nn,st)),le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(Jc.upload(B,cn(Xe),Nn,st),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&yt.setValue(B,"center",Q.center),yt.setValue(B,"modelViewMatrix",Q.modelViewMatrix),yt.setValue(B,"normalMatrix",Q.normalMatrix),yt.setValue(B,"modelMatrix",Q.matrixWorld),le.isShaderMaterial||le.isRawShaderMaterial){const gn=le.uniformsGroups;for(let rn=0,Fs=gn.length;rn<Fs;rn++){const Oi=gn[rn];lt.update(Oi,Tn),lt.bind(Oi,Tn)}}return Tn}function Jr(D,Z){D.ambientLightColor.needsUpdate=Z,D.lightProbe.needsUpdate=Z,D.directionalLights.needsUpdate=Z,D.directionalLightShadows.needsUpdate=Z,D.pointLights.needsUpdate=Z,D.pointLightShadows.needsUpdate=Z,D.spotLights.needsUpdate=Z,D.spotLightShadows.needsUpdate=Z,D.rectAreaLights.needsUpdate=Z,D.hemisphereLights.needsUpdate=Z}function pu(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(D,Z,oe){const le=Ve.get(D);le.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,le.__autoAllocateDepthBuffer===!1&&(le.__useRenderToTexture=!1),Ve.get(D.texture).__webglTexture=Z,Ve.get(D.depthTexture).__webglTexture=le.__autoAllocateDepthBuffer?void 0:oe,le.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,Z){const oe=Ve.get(D);oe.__webglFramebuffer=Z,oe.__useDefaultFramebuffer=Z===void 0};const mu=B.createFramebuffer();this.setRenderTarget=function(D,Z=0,oe=0){j=D,H=Z,L=oe;let le=!0,Q=null,xe=!1,Le=!1;if(D){const Pe=Ve.get(D);if(Pe.__useDefaultFramebuffer!==void 0)Fe.bindFramebuffer(B.FRAMEBUFFER,null),le=!1;else if(Pe.__webglFramebuffer===void 0)st.setupRenderTarget(D);else if(Pe.__hasExternalTextures)st.rebindTextures(D,Ve.get(D.texture).__webglTexture,Ve.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const $e=D.depthTexture;if(Pe.__boundDepthTexture!==$e){if($e!==null&&Ve.has($e)&&(D.width!==$e.image.width||D.height!==$e.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");st.setupDepthRenderbuffer(D)}}const Je=D.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(Le=!0);const it=Ve.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(it[Z])?Q=it[Z][oe]:Q=it[Z],xe=!0):D.samples>0&&st.useMultisampledRTT(D)===!1?Q=Ve.get(D).__webglMultisampledFramebuffer:Array.isArray(it)?Q=it[oe]:Q=it,F.copy(D.viewport),G.copy(D.scissor),J=D.scissorTest}else F.copy(I).multiplyScalar(Y).floor(),G.copy(se).multiplyScalar(Y).floor(),J=ye;if(oe!==0&&(Q=mu),Fe.bindFramebuffer(B.FRAMEBUFFER,Q)&&le&&Fe.drawBuffers(D,Q),Fe.viewport(F),Fe.scissor(G),Fe.setScissorTest(J),xe){const Pe=Ve.get(D.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Pe.__webglTexture,oe)}else if(Le){const Pe=Z;for(let Je=0;Je<D.textures.length;Je++){const it=Ve.get(D.textures[Je]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Je,it.__webglTexture,oe,Pe)}}else if(D!==null&&oe!==0){const Pe=Ve.get(D.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Pe.__webglTexture,oe)}b=-1},this.readRenderTargetPixels=function(D,Z,oe,le,Q,xe,Le,je=0){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=Ve.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Le!==void 0&&(Pe=Pe[Le]),Pe){Fe.bindFramebuffer(B.FRAMEBUFFER,Pe);try{const Je=D.textures[je],it=Je.format,$e=Je.type;if(!Qe.textureFormatReadable(it)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Qe.textureTypeReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=D.width-le&&oe>=0&&oe<=D.height-Q&&(D.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+je),B.readPixels(Z,oe,le,Q,ze.convert(it),ze.convert($e),xe))}finally{const Je=j!==null?Ve.get(j).__webglFramebuffer:null;Fe.bindFramebuffer(B.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(D,Z,oe,le,Q,xe,Le,je=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=Ve.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Le!==void 0&&(Pe=Pe[Le]),Pe)if(Z>=0&&Z<=D.width-le&&oe>=0&&oe<=D.height-Q){Fe.bindFramebuffer(B.FRAMEBUFFER,Pe);const Je=D.textures[je],it=Je.format,$e=Je.type;if(!Qe.textureFormatReadable(it))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Qe.textureTypeReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const pt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,pt),B.bufferData(B.PIXEL_PACK_BUFFER,xe.byteLength,B.STREAM_READ),D.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+je),B.readPixels(Z,oe,le,Q,ze.convert(it),ze.convert($e),0);const Pt=j!==null?Ve.get(j).__webglFramebuffer:null;Fe.bindFramebuffer(B.FRAMEBUFFER,Pt);const Wt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await eb(B,Wt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,pt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,xe),B.deleteBuffer(pt),B.deleteSync(Wt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,Z=null,oe=0){const le=Math.pow(2,-oe),Q=Math.floor(D.image.width*le),xe=Math.floor(D.image.height*le),Le=Z!==null?Z.x:0,je=Z!==null?Z.y:0;st.setTexture2D(D,0),B.copyTexSubImage2D(B.TEXTURE_2D,oe,0,0,Le,je,Q,xe),Fe.unbindTexture()};const ul=B.createFramebuffer(),as=B.createFramebuffer();this.copyTextureToTexture=function(D,Z,oe=null,le=null,Q=0,xe=null){xe===null&&(Q!==0?(ol("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),xe=Q,Q=0):xe=0);let Le,je,Pe,Je,it,$e,pt,Pt,Wt;const zt=D.isCompressedTexture?D.mipmaps[xe]:D.image;if(oe!==null)Le=oe.max.x-oe.min.x,je=oe.max.y-oe.min.y,Pe=oe.isBox3?oe.max.z-oe.min.z:1,Je=oe.min.x,it=oe.min.y,$e=oe.isBox3?oe.min.z:0;else{const zn=Math.pow(2,-Q);Le=Math.floor(zt.width*zn),je=Math.floor(zt.height*zn),D.isDataArrayTexture?Pe=zt.depth:D.isData3DTexture?Pe=Math.floor(zt.depth*zn):Pe=1,Je=0,it=0,$e=0}le!==null?(pt=le.x,Pt=le.y,Wt=le.z):(pt=0,Pt=0,Wt=0);const gt=ze.convert(Z.format),Xe=ze.convert(Z.type);let Zt;Z.isData3DTexture?(st.setTexture3D(Z,0),Zt=B.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(st.setTexture2DArray(Z,0),Zt=B.TEXTURE_2D_ARRAY):(st.setTexture2D(Z,0),Zt=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,Z.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,Z.unpackAlignment);const Ct=B.getParameter(B.UNPACK_ROW_LENGTH),Tn=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Xi=B.getParameter(B.UNPACK_SKIP_PIXELS),yn=B.getParameter(B.UNPACK_SKIP_ROWS),ss=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,zt.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,zt.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Je),B.pixelStorei(B.UNPACK_SKIP_ROWS,it),B.pixelStorei(B.UNPACK_SKIP_IMAGES,$e);const yt=D.isDataArrayTexture||D.isData3DTexture,Nn=Z.isDataArrayTexture||Z.isData3DTexture;if(D.isDepthTexture){const zn=Ve.get(D),gn=Ve.get(Z),rn=Ve.get(zn.__renderTarget),Fs=Ve.get(gn.__renderTarget);Fe.bindFramebuffer(B.READ_FRAMEBUFFER,rn.__webglFramebuffer),Fe.bindFramebuffer(B.DRAW_FRAMEBUFFER,Fs.__webglFramebuffer);for(let Oi=0;Oi<Pe;Oi++)yt&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ve.get(D).__webglTexture,Q,$e+Oi),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ve.get(Z).__webglTexture,xe,Wt+Oi)),B.blitFramebuffer(Je,it,Le,je,pt,Pt,Le,je,B.DEPTH_BUFFER_BIT,B.NEAREST);Fe.bindFramebuffer(B.READ_FRAMEBUFFER,null),Fe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Q!==0||D.isRenderTargetTexture||Ve.has(D)){const zn=Ve.get(D),gn=Ve.get(Z);Fe.bindFramebuffer(B.READ_FRAMEBUFFER,ul),Fe.bindFramebuffer(B.DRAW_FRAMEBUFFER,as);for(let rn=0;rn<Pe;rn++)yt?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,zn.__webglTexture,Q,$e+rn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,zn.__webglTexture,Q),Nn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,gn.__webglTexture,xe,Wt+rn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,gn.__webglTexture,xe),Q!==0?B.blitFramebuffer(Je,it,Le,je,pt,Pt,Le,je,B.COLOR_BUFFER_BIT,B.NEAREST):Nn?B.copyTexSubImage3D(Zt,xe,pt,Pt,Wt+rn,Je,it,Le,je):B.copyTexSubImage2D(Zt,xe,pt,Pt,Je,it,Le,je);Fe.bindFramebuffer(B.READ_FRAMEBUFFER,null),Fe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Nn?D.isDataTexture||D.isData3DTexture?B.texSubImage3D(Zt,xe,pt,Pt,Wt,Le,je,Pe,gt,Xe,zt.data):Z.isCompressedArrayTexture?B.compressedTexSubImage3D(Zt,xe,pt,Pt,Wt,Le,je,Pe,gt,zt.data):B.texSubImage3D(Zt,xe,pt,Pt,Wt,Le,je,Pe,gt,Xe,zt):D.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,xe,pt,Pt,Le,je,gt,Xe,zt.data):D.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,xe,pt,Pt,zt.width,zt.height,gt,zt.data):B.texSubImage2D(B.TEXTURE_2D,xe,pt,Pt,Le,je,gt,Xe,zt);B.pixelStorei(B.UNPACK_ROW_LENGTH,Ct),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Tn),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Xi),B.pixelStorei(B.UNPACK_SKIP_ROWS,yn),B.pixelStorei(B.UNPACK_SKIP_IMAGES,ss),xe===0&&Z.generateMipmaps&&B.generateMipmap(Zt),Fe.unbindTexture()},this.initRenderTarget=function(D){Ve.get(D).__webglFramebuffer===void 0&&st.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?st.setTextureCube(D,0):D.isData3DTexture?st.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?st.setTexture2DArray(D,0):st.setTexture2D(D,0),Fe.unbindTexture()},this.resetState=function(){H=0,L=0,j=null,Fe.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Ut._getDrawingBufferColorSpace(e),i.unpackColorSpace=Ut._getUnpackColorSpace()}}class Yw extends px{constructor(){super();const e=new ns;e.deleteAttribute("uv");const i=new au({side:Hn}),a=new au,l=new $b(16777215,900,28,2);l.position.set(.418,16.199,.3),this.add(l);const c=new mn(e,i);c.position.set(-.757,13.219,.717),c.scale.set(31.713,28.305,28.591),this.add(c);const f=new Cb(e,a,6),h=new tn;h.position.set(-10.906,2.009,1.846),h.rotation.set(0,-.195,0),h.scale.set(2.328,7.905,4.651),h.updateMatrix(),f.setMatrixAt(0,h.matrix),h.position.set(-5.607,-.754,-.758),h.rotation.set(0,.994,0),h.scale.set(1.97,1.534,3.955),h.updateMatrix(),f.setMatrixAt(1,h.matrix),h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),h.updateMatrix(),f.setMatrixAt(2,h.matrix),h.position.set(-2.017,.018,6.124),h.rotation.set(0,.333,0),h.scale.set(2.002,4.566,2.064),h.updateMatrix(),f.setMatrixAt(3,h.matrix),h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),h.updateMatrix(),f.setMatrixAt(4,h.matrix),h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),h.updateMatrix(),f.setMatrixAt(5,h.matrix),this.add(f);const m=new mn(e,Or(50));m.position.set(-16.116,14.37,8.208),m.scale.set(.1,2.428,2.739),this.add(m);const p=new mn(e,Or(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);const v=new mn(e,Or(17));v.position.set(14.904,12.198,-1.832),v.scale.set(.15,4.265,6.331),this.add(v);const _=new mn(e,Or(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);const x=new mn(e,Or(20));x.position.set(3.235,11.486,-12.541),x.scale.set(2.5,2,.1),this.add(x);const y=new mn(e,Or(100));y.position.set(0,20,0),y.scale.set(1,.1,1),this.add(y)}dispose(){const e=new Set;this.traverse(i=>{i.isMesh&&(e.add(i.geometry),e.add(i.material))});for(const i of e)i.dispose()}}function Or(r){return new Pb({color:0,emissive:16777215,emissiveIntensity:r})}const Qo=new q;function gi(r,e,i,a,l,c){const f=2*Math.PI*l/4,h=Math.max(c-2*l,0),m=Math.PI/4;Qo.copy(e),Qo[a]=0,Qo.normalize();const p=.5*f/(f+h),v=1-Qo.angleTo(r)/m;return Math.sign(Qo[i])===1?v*p:h/(f+h)+p+p*(1-v)}class Np extends ns{constructor(e=1,i=1,a=1,l=2,c=.1){const f=l*2+1;if(c=Math.min(e/2,i/2,a/2,c),super(1,1,1,f,f,f),this.type="RoundedBoxGeometry",this.parameters={width:e,height:i,depth:a,segments:l,radius:c},f===1)return;const h=this.toNonIndexed();this.index=null,this.attributes.position=h.attributes.position,this.attributes.normal=h.attributes.normal,this.attributes.uv=h.attributes.uv;const m=new q,p=new q,v=new q(e,i,a).divideScalar(2).subScalar(c),_=this.attributes.position.array,x=this.attributes.normal.array,y=this.attributes.uv.array,E=_.length/6,T=new q,M=.5/f;for(let g=0,O=0;g<_.length;g+=3,O+=2)switch(m.fromArray(_,g),p.copy(m),p.x-=Math.sign(p.x)*M,p.y-=Math.sign(p.y)*M,p.z-=Math.sign(p.z)*M,p.normalize(),_[g+0]=v.x*Math.sign(m.x)+p.x*c,_[g+1]=v.y*Math.sign(m.y)+p.y*c,_[g+2]=v.z*Math.sign(m.z)+p.z*c,x[g+0]=p.x,x[g+1]=p.y,x[g+2]=p.z,Math.floor(g/E)){case 0:T.set(1,0,0),y[O+0]=gi(T,p,"z","y",c,a),y[O+1]=1-gi(T,p,"y","z",c,i);break;case 1:T.set(-1,0,0),y[O+0]=1-gi(T,p,"z","y",c,a),y[O+1]=1-gi(T,p,"y","z",c,i);break;case 2:T.set(0,1,0),y[O+0]=1-gi(T,p,"x","z",c,e),y[O+1]=gi(T,p,"z","x",c,a);break;case 3:T.set(0,-1,0),y[O+0]=1-gi(T,p,"x","z",c,e),y[O+1]=1-gi(T,p,"z","x",c,a);break;case 4:T.set(0,0,1),y[O+0]=1-gi(T,p,"x","y",c,e),y[O+1]=1-gi(T,p,"y","x",c,i);break;case 5:T.set(0,0,-1),y[O+0]=gi(T,p,"x","y",c,e),y[O+1]=1-gi(T,p,"y","x",c,i);break}}static fromJSON(e){return new Np(e.width,e.height,e.depth,e.segments,e.radius)}}const Pr=Math.PI,qn=[-1,1];function Zw(r,e=2){const i=new Jo,a=e*8+12;function l(b,A=.5,F=.32){return new au({color:b,metalness:A,roughness:F})}const c=l(14280430),f=l(2239810,.68),h=l(659488,.23,.55),m=l(1063505,.68,.1),p=l(16738084,.4),v=l(7440280,.84),_=l(143159),x=new Sp({color:15400959}),y={shell:c,carbon:f,black:h,glass:m,trim:p,steel:v,light:_,white:x},E=new Map;function T(b,A,F,G,J,ee=0,ce=0,z=0){const $=new mn(b,A);return $.position.set(F,G,J),$.rotation.set(ee,ce,z),i.add($),$}function M(b,A){return E.has(b)||E.set(b,A()),E.get(b)}function g(b,A,F,G,J,ee,ce,z=.045,...$){return T(M([J,ee,ce,z].join(),()=>z?new Np(J,ee,ce,e-1,z):new ns(J,ee,ce)),b,A,F,G,...$)}function O(b,A,F,G,J,ee,ce){const z=T(M("sphere",()=>new Ep(1,a,a/2)),b,A,F,G);return z.scale.set(J,ee,ce),z}function U(b,A,F,G,J,ee,ce="y",z=J){return T(M("c"+[J,ee,z].join(),()=>new bp(z,J,ee,a)),b,A,F,G,ce==="z"?Pr/2:0,0,ce==="x"?Pr/2:0)}function N(b,A,F,G,J,ee,ce="z"){return T(M("t"+[J,ee].join(),()=>new Tp(J,ee,8,a+12)),b,A,F,G,ce==="y"?Pr/2:0,ce==="x"?Pr/2:0)}function V(b,A,F,G){const J=new q(...A),ee=new q(...F),ce=J.clone().lerp(ee,.5);U(b,...ce.toArray(),G,J.distanceTo(ee)).quaternion.setFromUnitVectors(new q(0,1,0),ee.sub(J).normalize())}function H(b,A){const G=1.04*A;U(h,b,.53,G,.5,.43,"z");for(let J=0;J<22;J++){const ee=J*Pr/11;g(h,b+.498*Math.cos(ee),.53+.498*Math.sin(ee),G,.068,.114,.46,0,0,0,ee)}U(f,b,.53,1.27*A,.38,.06,"z"),N(v,b,.53,1.305*A,.338,.025),N(_,b,.53,1.31*A,.29,.014),U(v,b,.53,1.32*A,.16,.1,"z"),U(p,b,.53,1.38*A,.111,.035,"z");for(let J=0;J<6;J++){const ee=J*Pr/3;g(v,b+.22*Math.cos(ee),.53+.22*Math.sin(ee),A*1.312,.119,.052,.025,0,0,0,ee)}}function L(b){O(c,0,b,0,.92,1,.95),g(f,0,b-.34,.15,1.52,1.11,1.62,.42),g(h,0,b+.08,.52,1.67,.78,1.02,.33),g(m,0,b+.09,.58,1.62,.64,.98,.3),g(_,0,b+.14,1.075,1.11,.058,.035,.016),g(c,0,b-.69,.66,.98,.43,.65,.16);for(let A=-2;A<=2;A++)g(h,A*.12,b-.68,.985,.065,.18,.025,.009);for(const A of qn)U(f,A*.888,b,0,.413,.22,"x"),U(v,A*1.01,b,0,.305,.045,"x"),N(_,A*1.046,b,0,.225,.026,"x"),g(p,A*.62,b-.49,.81,.26,.65,.29,.065,0,0,-A*.47),g(f,A*.35,b+.89,-.04,.115,.16,.85,.05,-.04)}if(r==="rover"){g(f,0,.81,0,3.86,.55,1.83,.18),g(c,0,1.16,0,4.05,.48,1.94,.14),g(f,0,1.41,0,3.74,.105,1.78),g(c,.48,1.66,0,2.09,.64,1.66,.21),g(m,.65,1.68,0,1.98,.46,1.72,.16),g(c,.54,1.95,0,1.9,.15,1.74,.07),g(f,1.994,1.17,0,.11,.32,1.69),g(v,2.01,.85,0,.17,.135,2.05);for(const b of qn){for(const A of[-1.41,0,1.41])V(v,[A-.25,1.01,b*.71],[A,.5,1.04*b],.1),H(A,b),g(f,A,1.16,b*1.092,1.23,.126,.56),g(c,A,1.24,b*1.09,1.22,.105,.565),g(p,A+.31,1.245,b*1.376,.34,.055,.015,.004);g(x,2.06,1.19,b*.576,.04,.09,.42),g(_,1.645,1.67,b*.38,.04,.054,.65),g(v,.57,1.67,b*.865,.09,.46,.024),g(p,-.9,1.65,b*.67,.71,.42,.355);for(let A=0;A<5;A++)g(h,-1.77+A*.073,1.17,b*.984,.034,.24,.02,0);g(f,1.38,1.43,b*.94,.91,.09,.08),U(f,-1.68,1.78,b*.65,.035,.83),U(_,-1.68,2.19,b*.65,.05,.06)}g(v,-1.15,1.48,0,1.25,.22,1.17);for(let b=0;b<7;b++)g(f,-1.67+b*.17,1.61,0,.095,.052,1.09,.01);U(h,.16,2.08,0,.37,.14),U(v,.16,2.32,0,.1,.45),g(c,.16,2.58,0,.54,.37,1.06,.11);for(const b of qn)U(h,.43,2.58,b*.29,.151,.13,"x"),U(_,.51,2.58,b*.29,.098,.035,"x")}else if(r==="bike"){for(const b of qn){const A=b*1.49;N(h,A,.71,0,.54,.157);for(const F of qn)N(v,A,.71,F*.117,.487,.046),N(_,A,.71,F*.16,.441,.028),V(f,[b*.63,1.18,F*.22],[A,.71,F*.21],.079),V(p,[b*.76,1.26,F*.23],[b*1.22,.86,F*.23],.043);g(c,.17,.86,b*.24,1.84,.34,.26,.117,0,0,.23),g(_,.13,.85,b*.38,1.48,.051,.02,.01,0,0,.23),U(v,-.24,.71,b*.33,.277,.09,"z"),N(_,-.24,.71,b*.39,.18,.028),g(f,-1.14,1.26,b*.23,1.35,.105,.15,.04,0,0,-.25),V(v,[.7,1.44,0],[.57,1.76,.49*b],.033),U(h,.57,1.76,.5*b,.066,.25,"z")}g(f,.05,.71,0,1.67,.55,.57,.2),g(h,-.55,1.124,0,1.29,.19,.64,.09,0,0,-.175),O(c,.52,1.22,0,.683,.368,.373),g(c,1.22,1.378,0,1.24,.23,.61,.1,0,0,-.127),g(x,1.82,1.3,0,.07,.095,.45),g(m,1.14,1.6,0,.817,.18,.52,.075,0,0,-.39)}else if(r==="helmet"||r==="android"){if(L(0),r==="android"){U(v,0,-1,0,.47,.65);for(let b=0;b<5;b++)N(b===2?_:h,0,-.94-.086*b,0,.47,.038,"y");g(f,0,-1.59,0,2.44,.51,1.13,.23);for(const b of qn)g(c,b*.93,-1.62,0,1.47,.59,1.24,.23,0,0,-.28*b),g(_,b*.71,-1.57,.63,.87,.07,.035,.02,0,0,-.28*b);U(h,0,-1.99,0,.88,.24)}}else if(r==="mech"){for(let b=0;b<4;b++)g(v,0,1.09+b*.108,.389,.74,.065,.09,.015);for(const b of qn){for(let A=0;A<3;A++)g(h,.85*b,2.03+A*.067,.462,.286,.035,.025,0);g(_,.85*b,1.894,.46,.28,.061,.045),g(f,b*1.016,1.135,.471,.26,.477,.095);for(let A=0;A<3;A++)g(v,1.016*b+(A-1)*.133,.712,.464,.116,.22,.166);U(v,b*.41,.776,.481,.128,.079,"z"),g(p,b*.464,.17,.581,.387,.073,.048)}g(f,0,1.48,0,.97,1.29,.72,.16),g(c,0,1.85,.03,1.36,.61,.88,.165),g(h,0,2.37,.05,.69,.55,.68,.15),g(_,0,2.4,.399,.54,.09,.03),U(f,0,1.85,.469,.235,.14,"z"),N(_,0,1.85,.548,.159,.039);for(const b of qn)g(p,b*.85,1.99,0,.53,.55,.91,.125,0,0,-b*.22),g(v,b*.88,1.52,0,.37,.67,.41,.11),g(c,b*1.016,1.12,.16,.47,.68,.56,.089,-.33),g(h,b,.788,.29,.42,.32,.43,.06),g(v,b*.357,.91,0,.46,.67,.51,.07,0,0,b*.13),g(f,b*.428,.575,0,.52,.66,.624,.09),g(c,b*.426,.54,.255,.46,.56,.31,.1),g(_,b*.426,.616,.418,.28,.052,.022),g(h,b*.45,.163,.12,.65,.296,.94,.09)}else if(r==="chair"){U(f,0,.095,0,.95,.15,"y",.83),N(_,0,.086,0,.934,.03,"y"),U(v,0,.5,0,.185,.79),g(c,0,.934,0,2,.289,1.79,.14),g(f,0,1.146,.12,1.77,.317,1.611,.147),g(c,0,1.945,-.861,1.91,2.13,.32,.15,-.239);for(let b=0;b<5;b++)g(f,0,1.463+.322*b,-.47-.08*b,1.69,.303,.32,.13,-.239);for(const b of qn)g(c,b*.989,1.32,.032,.179,.81,1.55,.085),g(_,b*1.083,1.601,.032,.021,.043,1.31)}else if(r==="drone"){g(c,0,0,0,1.45,.541,1.8,.24),g(f,0,-.4,0,1.27,.43,1.32,.08);for(const b of qn){g(p,b*.397,-.41,0,.126,.47,1.346);for(const A of qn){V(v,[0,0,0],[b*1.33,.13,A*1.1],.105),N(f,b*1.33,.22,A*1.1,.694,.073,"y"),N(_,b*1.33,.26,A*1.1,.733,.017,"y"),U(h,b*1.33,.19,A*1.1,.153,.31);for(const F of[.7,2.27])g(v,1.33*b,.26,1.1*A,1.267,.048,.11,.02,0,F)}}g(_,0,0,.914,.78,.077,.05)}else if(r==="lounge"){g(f,0,0,0,4,.27,3,.07);for(let b=0;b<5;b++)g(v,0,.148,b*.578-1.16,3.92,.042,.559,0);g(m,0,1.24,-1.39,3.98,2.36,.101);for(let b=-3;b<=3;b++){const A=1.05+.54*Math.cos(b*2);g(f,b*.55,A/2+.14,-1.28,.513,A,.093);for(let F=0;F<5;F++)g(_,b*.55,A-.116*F,-1.217,.35,.035,.016,0)}for(const b of qn)g(c,b*1.933,1.3,-.05,.095,2.42,2.9);g(f,0,2.52,-.56,4.22,.18,2),g(_,0,2.47,.45,4.07,.04,.035),g(c,0,.67,-.77,3.3,.99,.31,.13),g(c,0,.413,-.513,3.31,.46,.922,.14);for(const b of qn){g(f,b*1.74,1.26,-.07,.19,2.47,2.75);for(let A=0;A<6;A++)g(_,b*1.63,1.28,A*.38-1.08,.047,2.18,.043);g(m,.805*b,.928,-.617,1.5,.48,.21,.092),g(c,1.47*b,.67,-.371,.26,.4,1.15,.119),g(_,b*1.927,1.229,1.414,.049,2.43,.058),U(f,1.32*b,2.18,-.12,.027,.67),O(_,1.32*b,1.86,-.12,.161,.161,.161)}g(f,0,.526,.086,2.65,.155,.18),g(_,0,.374,.039,2.65,.05,.127),U(h,0,.38,.652,.63,.427),N(_,0,.59,.652,.611,.03,"y")}else{g(f,0,0,0,1.85,.91,.643,.12),g(c,-.61,.16,0,1.7,.67,.777,.113),g(h,-.54,-.72,0,.504,1.26,.474,.08,0,0,-.304),U(v,1.348,.15,0,.374,1.53,"x");for(let b=0;b<6;b++)N(b%2?_:h,.935+.178*b,.15,0,.383,.061,"x");U(h,2.119,.15,0,.446,.338,"x"),U(_,2.3,.15,0,.3,.035,"x");for(const b of qn)g(_,-.61,.151,b*.39,1.315,.072,.03);g(p,-1.409,.15,0,.221,.739,.824)}const j=new ji().setFromObject(i);return i.position.sub(j.getCenter(new q)),{group:i,palette:y,cache:E}}let Hi,Rx;function Kw(){if(Hi)return;Hi=new qw({alpha:!0,antialias:!0}),Hi.toneMapping=Zv,Hi.toneMappingExposure=.96;const r=new np(Hi),e=new Yw;Rx=r.fromScene(e,.035).texture,e.dispose(),r.dispose()}const ud={emerald:65452,cyan:54783,purple:11955199},jv={rover:[.96,.37],bike:[.48,.24],helmet:[.48,.12],mech:[.48,.21],lounge:[.46,.38],drone:[.57,.61],chair:[.61,.26],android:[-.42,.19],blaster:[.56,.23]};function Up({kind:r,mini:e=!1,spin:i=!1,detail:a=2,wire:l=!1,finish:c="",metal:f=.65,rough:h=.29,hue:m="emerald",power:p=.6,onStats:v}){const _=bt.useRef(),x=bt.useRef({}),[y,E]=bt.useState(()=>i&&!matchMedia("(prefers-reduced-motion: reduce)").matches),[T,M]=bt.useState(!1),[g,O]=bt.useState(!1),[U,N]=bt.useState("");bt.useEffect(()=>{const L=matchMedia("(prefers-reduced-motion: reduce)"),j=()=>{L.matches&&E(!1)};return L.addEventListener("change",j),()=>L.removeEventListener("change",j)},[]);async function V(){const L=x.current.model;if(!(!L||g)){O(!0),N("Preparing GLB…");try{const{checkedGLB:j}=await YM(async()=>{const{checkedGLB:F}=await import("./checkExport-D3HZVeJB.js");return{checkedGLB:F}},[],import.meta.url);N("Checking geometry and materials…");const b=await j(L),A=document.createElement("a");A.href=URL.createObjectURL(new Blob([b],{type:"model/gltf-binary"})),A.download=r+".glb",A.click(),N("GLB ready. Download requested."),setTimeout(()=>URL.revokeObjectURL(A.href),3e3)}catch{N("GLB export failed. Please retry.")}finally{O(!1)}}}if(bt.useEffect(()=>{try{Kw()}catch{M(!0);return}const L=_.current,j=L.getContext("2d"),b=new px,A=new wp(-1,1,1,-1,.1,100);b.environment=Rx;const{group:F,palette:G,cache:J}=Zw(r,a);b.add(F);const ee=new xv(16773596,2.25);ee.position.set(3,6,4);const ce=new xv(6933247,4);ce.position.set(-4,3,-3),b.add(ee,ce,new Kb(14808063,4738177,.92));const $=new ji().setFromObject(F).getSize(new q);let[Y,ve]=jv[r],Me=1,I=!1,se=!1,ye=0,Ae=0,Ne=!0,ie;const fe=()=>{I&&!ye&&(ye=requestAnimationFrame(Be))},we=()=>{Ne=!0,fe()};function Be(B){if(ye=0,!I)return;if(se&&!Ne&&B-Ae<32){fe();return}se&&!ie&&(Y+=Math.min(B-Ae,65)*28e-5),Ae=B,Ne=!1;const at=L.width,et=L.height,Qe=Math.hypot($.x,$.z),Fe=Math.abs(Math.cos(ve))*$.y+Math.abs(Math.sin(ve))*Qe,wt=Math.max(Fe*.87,$.y,Qe*et/at)*.596/Me;Object.assign(A,{left:-wt*at/et,right:wt*at/et,top:wt,bottom:-wt}),A.position.set(10*Math.sin(Y)*Math.cos(ve),10*Math.sin(ve),10*Math.cos(Y)*Math.cos(ve)),A.lookAt(0,0,0),A.updateProjectionMatrix(),(Hi.domElement.width!==at||Hi.domElement.height!==et)&&Hi.setSize(at,et,!1),Hi.render(b,A),j.clearRect(0,0,at,et),j.drawImage(Hi.domElement,0,0),se&&fe()}const ke=new IntersectionObserver(B=>{I=B[0].isIntersecting,I&&we()});ke.observe(L);const ct=new ResizeObserver(()=>{const B=Math.min(devicePixelRatio,e?1.4:2);L.width=Math.max(1,Math.round(L.clientWidth*B)),L.height=Math.max(1,Math.round(L.clientHeight*B)),we()});ct.observe(L);function $t(B,at){Y+=B,ve=z_.clamp(ve+at,-1.35,1.35),we()}return x.current={model:F,play(B){se=B,we()},reset(){[Y,ve]=jv[r],Me=1,we()},zoom(B){Me=z_.clamp(Me*B,.65,2.5),we()},start(B){ie=[B.clientX,B.clientY],L.setPointerCapture(B.pointerId),E(!1)},move(B){ie&&($t((ie[0]-B.clientX)*.012,(B.clientY-ie[1])*.009),ie=[B.clientX,B.clientY])},end(){ie=null},rotate:$t,update({finish:B,metal:at,rough:et,power:Qe,hue:Fe,wire:wt}){const Ve=B==="Holographic Neon";G.shell.color.set({"Carbon Fiber":3753562,"Organic Obsidian":3943253,"Holographic Neon":3189434}[B]??14477037),G.shell.metalness=at,G.shell.roughness=Math.max(.055,et),G.shell.emissive.set(Ve?ud[Fe]:0),G.shell.emissiveIntensity=.24,G.light.emissive.set(ud[Fe]),G.light.emissiveIntensity=Qe*3.5,ce.color.set(ud[Fe]),Object.values(G).forEach(st=>{st.wireframe=wt}),we()}},N(""),v&&v({parts:F.children.length,triangles:F.children.reduce((B,{geometry:at})=>B+(at.index??at.attributes.position).count/3,0)}),()=>{cancelAnimationFrame(ye),ke.disconnect(),ct.disconnect(),J.forEach(B=>B.dispose()),Object.values(G).forEach(B=>B.dispose())}},[r,a,v]),bt.useEffect(()=>{var L,j;return(j=(L=x.current).play)==null?void 0:j.call(L,y)},[y,r,a]),bt.useEffect(()=>{var L,j;return(j=(L=x.current).update)==null?void 0:j.call(L,{finish:c,metal:f,rough:h,power:p,hue:m,wire:l})},[c,f,h,p,m,l,r,a]),T)return R.jsxs("div",{className:"relative h-full w-full",children:[R.jsx("img",{src:"./models/"+r+".webp",alt:r+" preview",className:"object-contain w-full h-full"}),R.jsx("small",{className:"absolute bottom-1 left-2 text-slate-400",children:"Static preview · WebGL unavailable"})]});function H(L){if(["+","=","-","0"].includes(L.key)){L.preventDefault(),L.key==="0"?x.current.reset():x.current.zoom(L.key==="-"?1/1.2:1.2);return}const j={ArrowLeft:[.2,0],ArrowRight:[-.2,0],ArrowUp:[0,.14],ArrowDown:[0,-.14]}[L.key];j&&(L.preventDefault(),E(!1),x.current.rotate(...j))}return R.jsxs("div",{className:"model-window "+(e?"mini":""),children:[R.jsx("canvas",{ref:_,tabIndex:0,"aria-label":r+" 3D model. Drag or use arrow keys to rotate. Use plus and minus to zoom and zero to reset.",onPointerDown:L=>x.current.start(L),onPointerMove:L=>x.current.move(L),onLostPointerCapture:()=>x.current.end(),onKeyDown:H}),R.jsx("span",{className:"export-notice",role:"status","aria-live":"polite",children:U}),R.jsxs("div",{className:"model-tools",role:"group","aria-label":r+" view controls","aria-busy":g,children:[R.jsx("button",{title:y?"Pause rotation":"Start rotation","aria-label":y?"Pause rotation":"Start rotation",onClick:()=>E(!y),children:y?R.jsx(TM,{}):R.jsx(wM,{})}),!e&&R.jsxs(R.Fragment,{children:[R.jsx("button",{title:"Zoom out","aria-label":"Zoom out",onClick:()=>x.current.zoom(1/1.2),children:R.jsx(bM,{})}),R.jsx("button",{title:"Zoom in","aria-label":"Zoom in",onClick:()=>x.current.zoom(1.2),children:R.jsx(CM,{})})]}),R.jsx("button",{title:"Download GLB","aria-label":"Download "+r+" GLB",disabled:g,onClick:V,children:g?R.jsx("span",{"aria-hidden":"true",children:"…"}):R.jsx(op,{})}),R.jsx("button",{title:"Reset view","aria-label":"Reset view",onClick:()=>x.current.reset(),children:R.jsx(LM,{})})]})]})}function Qw(){return R.jsxs("section",{className:"relative overflow-hidden pt-12 pb-24 lg:pt-20 lg:pb-32",children:[R.jsx("div",{className:"absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[140px] pointer-events-none animate-pulse-emerald"}),R.jsx("div",{className:"absolute top-1/3 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none"}),R.jsx("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10",children:R.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-12 items-center",children:[R.jsxs("div",{className:"lg:col-span-7 text-center lg:text-left",children:[R.jsxs("div",{className:"inline-flex items-center space-x-2 px-4 py-2 rounded-full glass-cyber border border-emerald-500/30 text-emerald-400 text-xs font-semibold tracking-wide uppercase shadow-lg shadow-emerald-500/10 mb-6",children:[R.jsx("span",{className:"w-2 h-2 rounded-full bg-emerald-400 animate-ping"}),R.jsx("span",{children:"Interactive 3D demo"})]}),R.jsxs("h1",{className:"text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.1] font-heading",children:["Explore 3D models ",R.jsx("br",{}),R.jsx("span",{className:"bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent",children:"from every angle."})]}),R.jsx("p",{className:"mt-6 text-slate-300 text-base sm:text-xl max-w-2xl mx-auto lg:mx-0 font-light leading-relaxed",children:"Explore interactive 3D models, switch materials and fine-tune lighting in a real-time browser studio."}),R.jsxs("div",{className:"mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4",children:[R.jsxs("a",{href:"#playground",className:"w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 rounded-2xl shadow-xl shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all",children:[R.jsx(lp,{className:"w-5 h-5 mr-2"}),R.jsx("span",{children:"Open demo studio"})]}),R.jsxs("a",{href:"#gallery",className:"w-full sm:w-auto inline-flex items-center justify-center px-7 py-4 text-base font-semibold text-slate-300 hover:text-white glass-cyber rounded-2xl hover:border-emerald-500/40 transition-all",children:[R.jsx(qv,{className:"w-5 h-5 mr-2 text-emerald-400"}),R.jsx("span",{children:"Explore Asset Library"})]})]}),R.jsxs("div",{className:"mt-12 pt-8 border-t border-slate-800/80 grid grid-cols-3 gap-6 max-w-lg mx-auto lg:mx-0",children:[R.jsxs("div",{children:[R.jsx("div",{className:"text-2xl sm:text-3xl font-extrabold text-white font-heading",children:"09"}),R.jsx("div",{className:"text-xs text-slate-400 mt-1",children:"Original models"})]}),R.jsxs("div",{children:[R.jsx("div",{className:"text-2xl sm:text-3xl font-extrabold text-emerald-400 font-heading",children:"04"}),R.jsx("div",{className:"text-xs text-slate-400 mt-1",children:"Studio presets"})]}),R.jsxs("div",{children:[R.jsx("div",{className:"text-2xl sm:text-3xl font-extrabold text-cyan-400 font-heading",children:"GLB"}),R.jsx("div",{className:"text-xs text-slate-400 mt-1",children:"3D export"})]})]})]}),R.jsx("div",{className:"lg:col-span-5",children:R.jsxs("div",{className:"glass-cyber rounded-3xl p-6 border border-emerald-500/20 shadow-2xl relative group overflow-hidden",children:[R.jsxs("div",{className:"flex items-center justify-between pb-4 border-b border-slate-800 text-xs text-slate-400",children:[R.jsxs("div",{className:"flex items-center space-x-2",children:[R.jsx("span",{className:"w-3 h-3 rounded-full bg-emerald-500"}),R.jsx("span",{className:"w-3 h-3 rounded-full bg-teal-500"}),R.jsx("span",{className:"w-3 h-3 rounded-full bg-cyan-500"}),R.jsx("span",{className:"ml-2 font-mono text-slate-300",children:"Cyber Rover"})]}),R.jsx("span",{className:"px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-mono text-[10px]",children:"LIVE 3D"})]}),R.jsxs("div",{className:"mt-4 relative h-72 sm:h-80 rounded-2xl bg-gradient-to-b from-[#080d1a] to-[#04060d] border border-slate-800/80 flex items-center justify-center overflow-hidden",children:[R.jsx("div",{className:"absolute inset-0 bg-[linear-gradient(to_right,#10b98110_1px,transparent_1px),linear-gradient(to_bottom,#10b98110_1px,transparent_1px)] bg-[size:24px_24px]"}),R.jsx(Up,{kind:"rover",spin:!0})]}),R.jsxs("div",{className:"mt-5 grid grid-cols-2 gap-3 text-xs",children:[R.jsxs("div",{className:"p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-center space-x-2 text-slate-300",children:[R.jsx(fd,{className:"w-4 h-4 text-emerald-400 shrink-0"}),R.jsx("span",{children:"Drag to rotate"})]}),R.jsxs("div",{className:"p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-center space-x-2 text-slate-300",children:[R.jsx(fd,{className:"w-4 h-4 text-teal-400 shrink-0"}),R.jsx("span",{children:"WebGL preview"})]})]})]})})]})})]})}function Cx(r,e,i){const a=i==="JSON",l=a?JSON.stringify(e,null,2):Object.entries(e).map(([f,h])=>f+" = "+h).join(`
`),c=document.createElement("a");c.download=r+"."+i.toLowerCase(),c.href=URL.createObjectURL(new Blob([l],{type:a?"application/json":"text/plain"})),c.click(),setTimeout(()=>URL.revokeObjectURL(c.href),3e3)}function Jw(){var A,F;const[r,e]=bt.useState("generator"),[i,a]=bt.useState("Cyberpunk Hoverbike"),[l,c]=bt.useState(2),[f,h]=bt.useState({}),[m,p]=bt.useState("Metallic Chrome"),[v,_]=bt.useState(!1),[x,y]=bt.useState(null),[E,T]=bt.useState(.85),[M,g]=bt.useState(.15),[O,U]=bt.useState(.6),[N,V]=bt.useState("emerald"),H=["Cyberpunk Hoverbike","Bio-Luminescent Mech","Luxury Futuristic Chair","Sci-Fi Quantum Helmet"],L=["bike","mech","chair","helmet"][H.indexOf(i)],j=R.jsx(Up,{kind:L,detail:l,finish:m,wire:v,metal:E,rough:M,hue:N,power:O,onStats:h}),b=G=>{const J={selectedPrompt:i,detail:l,...f,shaderPreset:m,wireframeMode:v,metallic:E,roughness:M,emissive:O,glowColor:N};Cx("studio-preset",J,G),y(G),setTimeout(()=>y(null),2500)};return R.jsx("section",{id:"playground",className:"py-20 relative bg-[#050811]",children:R.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",children:[R.jsxs("div",{className:"text-center max-w-3xl mx-auto",children:[R.jsx("span",{className:"text-xs font-bold tracking-widest text-emerald-400 uppercase px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30",children:"Interactive studio demo"}),R.jsx("h2",{className:"mt-4 text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-heading",children:"Explore the 3D studio"}),R.jsx("p",{className:"mt-4 text-slate-400 text-base sm:text-lg",children:"Choose a sample scene, adjust the shader and save your settings as a preset."})]}),R.jsxs("div",{className:"mt-12 glass-cyber rounded-3xl border border-emerald-500/20 shadow-2xl overflow-hidden",children:[R.jsxs("div",{className:"bg-slate-950/90 px-6 py-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4",children:[R.jsxs("div",{className:"studio-tabs flex flex-wrap gap-2 items-center bg-slate-900 p-1.5 rounded-2xl border border-slate-800",children:[R.jsxs("button",{"aria-pressed":r==="generator",onClick:()=>e("generator"),className:`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${r==="generator"?"bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-500/20":"text-slate-400 hover:text-white"}`,children:[R.jsx(sp,{className:"w-4 h-4"}),R.jsx("span",{children:"Model studio"})]}),R.jsxs("button",{"aria-pressed":r==="materials",onClick:()=>e("materials"),className:`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${r==="materials"?"bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-500/20":"text-slate-400 hover:text-white"}`,children:[R.jsx(BM,{className:"w-4 h-4"}),R.jsx("span",{children:"PBR Shader & Lighting"})]}),R.jsxs("button",{"aria-pressed":r==="telemetry",onClick:()=>e("telemetry"),className:`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${r==="telemetry"?"bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-500/20":"text-slate-400 hover:text-white"}`,children:[R.jsx($S,{className:"w-4 h-4"}),R.jsx("span",{children:"Mesh details"})]})]}),R.jsxs("button",{"aria-pressed":v,onClick:()=>_(!v),className:`inline-flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all border ${v?"bg-cyan-500/20 text-cyan-300 border-cyan-500/40":"bg-slate-900 text-slate-400 border-slate-800 hover:text-white"}`,children:[R.jsx(qv,{className:"w-4 h-4"}),R.jsxs("span",{children:["Wireframe: ",v?"ON":"OFF"]})]})]}),r==="generator"&&R.jsxs("div",{className:"p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8",children:[R.jsxs("div",{className:"lg:col-span-5 space-y-6",children:[R.jsxs("div",{children:[R.jsx("label",{className:"block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2",children:"Select a model"}),R.jsx("div",{className:"grid grid-cols-2 gap-2",children:H.map(G=>R.jsx("button",{"aria-pressed":i===G,onClick:()=>a(G),className:`px-3.5 py-2.5 rounded-xl text-xs font-semibold text-left transition-all border ${i===G?"bg-emerald-500/10 text-emerald-300 border-emerald-500/50 shadow-sm":"bg-slate-950/60 text-slate-400 border-slate-800 hover:text-white"}`,children:G},G))})]}),R.jsxs("div",{children:[R.jsxs("label",{className:"flex justify-between text-xs text-slate-300",htmlFor:"mesh-detail",children:["Geometry detail ",R.jsxs("span",{className:"text-emerald-300",children:[(A=f.triangles)==null?void 0:A.toLocaleString()," triangles"]})]}),R.jsx("input",{id:"mesh-detail",className:"w-full accent-emerald-400",type:"range",min:"1",max:"4",value:l,onChange:G=>c(+G.target.value)}),R.jsxs("div",{className:"flex justify-between text-xs text-slate-400",children:[R.jsx("span",{children:"Low poly"}),R.jsx("span",{children:"High detail"})]})]}),R.jsxs("div",{children:[R.jsx("label",{className:"block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2",children:"Surface Material Finish:"}),R.jsx("div",{className:"grid grid-cols-2 gap-2",children:["Metallic Chrome","Carbon Fiber","Holographic Neon","Organic Obsidian"].map(G=>R.jsx("button",{"aria-pressed":m===G,onClick:()=>{p(G)},className:`py-2 px-3 rounded-xl text-xs font-semibold text-left border ${m===G?"bg-cyan-500/20 text-cyan-300 border-cyan-500/50":"bg-slate-950/60 text-slate-400 border-slate-800 hover:text-white"}`,children:G},G))})]})]}),R.jsx("div",{className:"lg:col-span-7 flex flex-col",children:R.jsxs("div",{className:"relative flex-1 min-h-[320px] rounded-2xl bg-gradient-to-b from-[#090e1f] to-[#04060d] border border-slate-800 p-6 flex flex-col justify-between overflow-hidden",children:[R.jsx("div",{className:"absolute inset-0 bg-[linear-gradient(to_right,#10b98115_1px,transparent_1px),linear-gradient(to_bottom,#10b98115_1px,transparent_1px)] bg-[size:32px_32px]"}),R.jsxs("div",{className:"relative z-10 flex items-center justify-between text-xs",children:[R.jsx("span",{className:"font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-md border border-emerald-500/20",children:i}),R.jsx("span",{className:"text-slate-400 font-mono",children:m})]}),R.jsx("div",{className:"relative h-80 my-3",children:j}),R.jsxs("div",{className:"relative z-10 pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3",children:[R.jsx("span",{className:"text-xs text-slate-400",children:"Save studio settings"}),R.jsx("div",{className:"flex items-center space-x-2",children:["JSON","TXT"].map(G=>R.jsxs("button",{onClick:()=>b(G),className:"px-3 py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-mono font-bold transition-all",children:[R.jsx(op,{className:"w-3.5 h-3.5 inline mr-1"}),R.jsx("span",{children:G})]},G))})]}),x&&R.jsxs("div",{className:"absolute bottom-16 left-1/2 -translate-x-1/2 bg-emerald-500 text-slate-950 font-bold px-4 py-2 rounded-xl text-xs shadow-xl flex items-center space-x-2 animate-bounce",children:[R.jsx(rp,{className:"w-4 h-4"}),R.jsxs("span",{children:["Studio settings saved as ",x]})]})]})})]}),r==="materials"&&R.jsxs("div",{className:"p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-3 gap-8",children:[R.jsx("div",{className:"lg:col-span-3 h-72",children:j}),R.jsxs("div",{className:"glass-cyber p-6 rounded-2xl border border-slate-800",children:[R.jsxs("div",{className:"flex justify-between items-center text-xs text-slate-400 mb-2",children:[R.jsx("span",{children:"METALLIC REFLECTIVITY"}),R.jsxs("span",{className:"text-emerald-400 font-mono font-bold",children:[(E*100).toFixed(0),"%"]})]}),R.jsx("input",{type:"range",min:"0",max:"1",step:"0.05","aria-label":"Metallic reflectivity",value:E,onChange:G=>T(Number(G.target.value)),className:"w-full h-2 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-emerald-500"}),R.jsx("p",{className:"text-xs text-slate-400 mt-4",children:"Controls specular reflectivity and metallic conductor response for specular highlights."})]}),R.jsxs("div",{className:"glass-cyber p-6 rounded-2xl border border-slate-800",children:[R.jsxs("div",{className:"flex justify-between items-center text-xs text-slate-400 mb-2",children:[R.jsx("span",{children:"SURFACE ROUGHNESS"}),R.jsxs("span",{className:"text-teal-400 font-mono font-bold",children:[(M*100).toFixed(0),"%"]})]}),R.jsx("input",{type:"range",min:"0",max:"1",step:"0.05","aria-label":"Surface roughness",value:M,onChange:G=>g(Number(G.target.value)),className:"w-full h-2 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-teal-500"}),R.jsx("p",{className:"text-xs text-slate-400 mt-4",children:"Micro-facet scatter density. Lower values yield mirror-smooth reflections."})]}),R.jsxs("div",{className:"glass-cyber p-6 rounded-2xl border border-slate-800",children:[R.jsxs("div",{className:"flex justify-between items-center text-xs text-slate-400 mb-2",children:[R.jsx("span",{children:"NEON EMISSIVE INTENSITY"}),R.jsxs("span",{className:"text-cyan-400 font-mono font-bold",children:[(O*100).toFixed(0),"%"]})]}),R.jsx("input",{type:"range",min:"0",max:"1",step:"0.05","aria-label":"Glow intensity",value:O,onChange:G=>U(Number(G.target.value)),className:"w-full h-2 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-cyan-500"}),R.jsxs("div",{className:"mt-4 flex items-center space-x-3",children:[R.jsx("span",{className:"text-xs text-slate-400",children:"Glow Hue:"}),["emerald","cyan","purple"].map(G=>R.jsx("button",{"aria-label":G,"aria-pressed":N===G,onClick:()=>V(G),className:`w-6 h-6 rounded-full border-2 ${G==="emerald"?"bg-emerald-500":G==="cyan"?"bg-cyan-500":"bg-purple-500"} ${N===G?"border-white scale-110":"border-transparent"}`},G))]})]})]}),r==="telemetry"&&R.jsxs("div",{className:"p-6 grid gap-4 sm:grid-cols-2",children:[R.jsx("div",{className:"h-72",children:j}),R.jsx("dl",{className:"self-center",children:Object.entries({Model:i,Parts:f.parts,Triangles:(F=f.triangles)==null?void 0:F.toLocaleString(),Finish:m,Mode:v?"Wireframe":"Solid"}).map(([G,J])=>R.jsxs("div",{className:"flex justify-between gap-3 py-3 border-b border-slate-800 text-sm",children:[R.jsx("dt",{children:G}),R.jsx("dd",{className:"text-emerald-300",children:J})]},G))})]})]})]})})}function $w(){const r=[{icon:fM,title:"Neural Mesh Topology",desc:"Generates clean quad-dominant meshes with zero non-manifold edges. Optimized instantly for real-time physics and subdivision deformation.",badge:"AI Geometry"},{icon:xM,title:"Auto 8K PBR Shader Synthesis",desc:"Simultaneously bakes Normal, Metallic, Roughness, Ambient Occlusion, and Height maps using neural material diffusion models.",badge:"8K Materials"},{icon:mM,title:"WebXR & Apple Vision Pro USDZ",desc:"Export spatial computing objects in one click. Fully compatible with Safari QuickLook, WebXR, Meta Quest 3, and VisionOS.",badge:"Spatial Computing"},{icon:jM,title:"Unreal Engine 5 & Unity Bridge",desc:"Direct live-link plugin imports generated assets directly into your UE5 content browser with Nanite and Lumen configuration.",badge:"Game Engine Ready"},{icon:PM,title:"Enterprise IP & Commercial License",desc:"100% full commercial copyright ownership. Zero training data leaks with private enterprise tenant cloud encryption.",badge:"100% IP Secure"},{icon:_M,title:"Multi-User Collaborative Canvas",desc:"Invite team 3D artists, game directors, and clients to inspect, review, and tweak 3D spatial prompts in real time.",badge:"Real-time Cloud"}];return R.jsx("section",{id:"features",className:"py-20 relative",children:R.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",children:[R.jsxs("div",{className:"text-center max-w-3xl mx-auto",children:[R.jsx("span",{className:"text-xs font-bold tracking-widest text-emerald-400 uppercase px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30",children:"Product concept"}),R.jsx("h2",{className:"mt-4 text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-heading",children:"Proposed studio features"}),R.jsx("p",{className:"mt-4 text-slate-400 text-base sm:text-lg",children:"These features illustrate a possible future product. The working demo includes model viewing, material controls and GLB export."})]}),R.jsx("div",{className:"mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8",children:r.map((e,i)=>{const a=e.icon;return R.jsxs("div",{className:"glass-cyber glass-cyber-hover rounded-3xl p-8 border border-emerald-500/15 relative flex flex-col justify-between group",children:[R.jsxs("div",{children:[R.jsxs("div",{className:"flex items-center justify-between mb-6",children:[R.jsx("div",{className:"w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-500/20 to-cyan-500/20 border border-emerald-500/30 flex items-center justify-center group-hover:scale-110 transition-transform",children:R.jsx(a,{className:"w-6 h-6 text-emerald-400"})}),R.jsx("span",{className:"text-[11px] font-mono font-bold text-emerald-400 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20",children:e.badge})]}),R.jsx("h3",{className:"text-xl font-bold text-white font-heading group-hover:text-emerald-300 transition-colors",children:e.title}),R.jsx("p",{className:"mt-3 text-slate-400 text-sm leading-relaxed font-light",children:e.desc})]}),R.jsxs("div",{className:"mt-6 pt-4 border-t border-slate-800/80 flex items-center space-x-2 text-xs font-semibold text-emerald-400",children:[R.jsx(fd,{className:"w-4 h-4"}),R.jsx("span",{children:"Production Ready Spec"})]})]},i)})})]})})}function eR(){const[r,e]=bt.useState("all"),[i,a]=bt.useState(null),l=[{id:1,kind:"bike",title:"Cyberpunk Hover-Bike X1",category:"vehicles",glow:"emerald"},{id:2,kind:"mech",title:"Quantum Exo-Suit Mech",category:"characters",glow:"cyan"},{id:3,kind:"lounge",title:"Neo-Tokyo Skylight Lounge",category:"architecture",glow:"purple"},{id:4,kind:"blaster",title:"Plasma Particle Blaster",category:"sci-fi",glow:"emerald"},{id:5,kind:"drone",title:"Autonomous Cargo Drone",category:"vehicles",glow:"cyan"},{id:6,kind:"android",title:"Cybernetic Android Sculpt",category:"characters",glow:"purple"}],c=r==="all"?l:l.filter(h=>h.category===r),f=h=>{Cx("asset-"+h,l.find(m=>m.id===h),"JSON"),a(h),setTimeout(()=>a(null),2e3)};return R.jsx("section",{id:"gallery",className:"py-20 relative bg-[#050811]/60",children:R.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",children:[R.jsxs("div",{className:"flex flex-col md:flex-row md:items-end justify-between gap-6",children:[R.jsxs("div",{children:[R.jsx("span",{className:"text-xs font-bold tracking-widest text-cyan-400 uppercase px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30",children:"Community & Studio Library"}),R.jsx("h2",{className:"mt-4 text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-heading",children:"Explore the model library"})]}),R.jsx("div",{className:"flex flex-wrap items-center gap-2 bg-slate-950 p-1.5 rounded-2xl border border-slate-800",children:["all","vehicles","characters","architecture","sci-fi"].map(h=>R.jsx("button",{"aria-pressed":r===h,onClick:()=>e(h),className:`px-4 py-2 rounded-xl text-xs font-bold capitalize transition-all ${r===h?"bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-md":"text-slate-400 hover:text-white"}`,children:h},h))})]}),R.jsx("div",{className:"mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8",children:c.map(h=>R.jsxs("div",{className:"glass-cyber rounded-3xl overflow-hidden border border-slate-800 hover:border-emerald-500/40 transition-all duration-300 group",children:[R.jsxs("div",{className:"relative h-56 bg-gradient-to-b from-[#0a1122] to-[#050811] flex items-center justify-center border-b border-slate-800",children:[R.jsx("div",{className:"absolute inset-0 bg-[linear-gradient(to_right,#10b98110_1px,transparent_1px),linear-gradient(to_bottom,#10b98110_1px,transparent_1px)] bg-[size:20px_20px]"}),R.jsx(Up,{kind:h.kind,mini:!0,hue:h.glow}),R.jsx("span",{className:"pointer-events-none absolute top-4 left-4 text-[10px] font-mono font-bold uppercase px-2.5 py-1 rounded-full bg-slate-900/90 text-slate-300 border border-slate-800",children:h.category}),R.jsx("span",{className:"pointer-events-none absolute top-4 right-4 text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded border border-emerald-500/20",children:"3D"})]}),R.jsxs("div",{className:"p-6",children:[R.jsx("h3",{className:"font-bold text-lg text-white font-heading group-hover:text-emerald-300 transition-colors",children:h.title}),R.jsx("p",{className:"mt-2 text-xs text-slate-400",children:"Drag to rotate · Play for a turntable view"}),R.jsx("div",{className:"mt-6 flex items-center space-x-3",children:R.jsx("button",{onClick:()=>f(h.id),className:"flex-1 inline-flex items-center justify-center space-x-2 py-2.5 px-4 rounded-xl text-xs font-bold text-white bg-slate-900 border border-slate-800 hover:bg-emerald-500 hover:border-emerald-500 hover:text-slate-950 transition-all",children:i===h.id?R.jsxs(R.Fragment,{children:[R.jsx(rp,{className:"w-4 h-4 text-emerald-950"}),R.jsx("span",{children:"Specs saved"})]}):R.jsxs(R.Fragment,{children:[R.jsx(op,{className:"w-4 h-4"}),R.jsx("span",{children:"Save specs · JSON"})]})})})]})]},h.id))})]})})}function tR(){const[r,e]=bt.useState(!0),[i,a]=bt.useState(null),l=[{name:"Creator Starter",desc:"Ideal for indie game developers & hobbyists exploring generative 3D.",monthlyPrice:0,annualPrice:0,badge:"Free Forever",popular:!1,features:["50 Generative 3D Meshes / Month","2K PBR Material Shader Export","Standard OBJ & GLTF Formats","WebXR & Browser Viewport Preview","Community Discord Support"]},{name:"Pro Studio",desc:"For professional 3D artists, game studios & AR spatial creators.",monthlyPrice:39,annualPrice:29,badge:"Most Popular",popular:!0,features:["Unlimited Generative 3D Meshes","8K Ultra PBR Texture Maps (All Layers)","Apple Vision Pro USDZ & Unreal Engine 5 Nanite","Quad Topology Optimization Engine","Direct Live-Link Unity & UE5 Plugins","Priority GPU Inference Pipeline (18ms)"]},{name:"Enterprise Studio",desc:"Dedicated cloud clusters & private custom model training.",monthlyPrice:129,annualPrice:99,badge:"Custom Cloud",popular:!1,features:["Everything in Pro Studio","Private Tenant Dedicated GPU Nodes","Custom Fine-Tuned 3D Diffusion Weights","Zero Training Data Leaks & SSO SAML","SLA 99.99% Uptime Guarantee","24/7 Dedicated Technical Account Manager"]}];return R.jsxs("section",{id:"pricing",className:"py-20 relative",children:[R.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",children:[R.jsxs("div",{className:"text-center max-w-3xl mx-auto",children:[R.jsx("span",{className:"text-xs font-bold tracking-widest text-emerald-400 uppercase px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30",children:"Demo pricing"}),R.jsx("h2",{className:"mt-4 text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-heading",children:"Compare sample plans"}),R.jsx("p",{className:"mt-4 text-slate-400 text-base sm:text-lg",children:"Prices and features are illustrative. Each plan opens the same browser demo without creating an account or starting a subscription."}),R.jsxs("div",{className:"mt-10 inline-flex items-center space-x-4 bg-slate-950 p-1.5 rounded-2xl border border-slate-800",children:[R.jsx("button",{"aria-pressed":!r,onClick:()=>e(!1),className:`px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${r?"text-slate-400 hover:text-white":"bg-emerald-500 text-slate-950 shadow-md"}`,children:"Monthly Billing"}),R.jsxs("button",{"aria-pressed":r,onClick:()=>e(!0),className:`flex items-center space-x-2 px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${r?"bg-emerald-500 text-slate-950 shadow-md":"text-slate-400 hover:text-white"}`,children:[R.jsx("span",{children:"Annual Billing"}),R.jsx("span",{className:"text-[10px] uppercase tracking-wider font-extrabold bg-slate-950 text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-500/30",children:"Save 25%"})]})]})]}),R.jsx("div",{className:"mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch",children:l.map((c,f)=>{const h=r?c.annualPrice:c.monthlyPrice;return R.jsxs("div",{className:`glass-cyber rounded-3xl p-8 border relative flex flex-col justify-between transition-all duration-300 ${c.popular?"border-emerald-500 ring-2 ring-emerald-500/30 bg-emerald-950/20 shadow-[0_0_50px_rgba(16,185,129,0.25)]":"border-slate-800 hover:border-slate-700"}`,children:[R.jsxs("div",{children:[R.jsxs("div",{className:"flex justify-between items-center mb-6",children:[R.jsx("span",{className:`text-xs font-mono font-bold px-3 py-1 rounded-full border ${c.popular?"bg-emerald-500 text-slate-950 border-emerald-400 font-extrabold":"bg-slate-900 text-slate-300 border-slate-800"}`,children:c.badge}),r&&h>0&&R.jsx("span",{className:"text-[11px] text-emerald-400 font-mono",children:"Billed annually"})]}),R.jsx("h3",{className:"text-2xl font-extrabold text-white font-heading",children:c.name}),R.jsx("p",{className:"mt-2 text-xs text-slate-400 leading-relaxed font-light",children:c.desc}),R.jsxs("div",{className:"mt-6 flex items-baseline",children:[R.jsxs("span",{className:"text-5xl font-extrabold text-white font-heading",children:["$",h]}),R.jsx("span",{className:"text-slate-400 text-sm font-medium ml-2",children:"/ month"})]}),R.jsx("ul",{className:"mt-8 space-y-3.5 border-t border-slate-800/80 pt-6",children:c.features.map((m,p)=>R.jsxs("li",{className:"flex items-start text-xs text-slate-300",children:[R.jsx(rp,{className:"w-4 h-4 text-emerald-400 mr-2.5 shrink-0 mt-0.5"}),R.jsx("span",{children:m})]},p))})]}),R.jsx("div",{className:"mt-10",children:R.jsxs("button",{onClick:()=>a(c.name),className:`w-full py-4 px-6 rounded-2xl font-bold text-sm transition-all ${c.popular?"bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/30 hover:scale-[1.02] active:scale-[0.98]":"bg-slate-900 text-slate-200 border border-slate-800 hover:bg-emerald-500 hover:text-slate-950 hover:border-emerald-500"}`,children:["Preview ",c.name]})})]},f)})})]}),i&&R.jsx("dialog",{"aria-label":"Demo plan preview",ref:c=>{c&&!c.open&&c.showModal()},onClose:()=>a(null),onClick:c=>{c.target===c.currentTarget&&c.currentTarget.close()},className:"plan-confirmation fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md",children:R.jsxs("div",{className:"glass-cyber rounded-3xl p-8 max-w-md w-full border border-emerald-500/40 text-center shadow-2xl animate-in fade-in zoom-in duration-200",children:[R.jsx("div",{className:"w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center border border-emerald-500/30 mb-4",children:R.jsx(lp,{className:"w-8 h-8"})}),R.jsx("h3",{className:"text-2xl font-bold text-white font-heading",children:"Demo plan preview"}),R.jsxs("p",{className:"mt-2 text-sm text-slate-300",children:["Previewing the ",R.jsx("strong",{className:"text-emerald-400",children:i})," plan with ",r?"annual":"monthly"," billing."]}),R.jsx("p",{className:"mt-3 text-xs text-slate-400",children:"The demo uses preset models. No trial, payment or AI generation is started."}),R.jsx("button",{onClick:c=>{var f;c.currentTarget.closest("dialog").close(),(f=document.getElementById("playground"))==null||f.scrollIntoView()},className:"mt-6 w-full py-3 rounded-xl bg-emerald-500 text-slate-950 font-bold text-sm hover:bg-emerald-400 transition-colors",children:"Open demo studio"}),R.jsx("button",{className:"mt-3 px-4 py-3 text-slate-200",onClick:c=>c.currentTarget.closest("dialog").close(),children:"Close preview"})]})})]})}function nR(){const r=[{quote:"HyperRender 3D completely transformed our indie game pipeline. What used to take our 3D modeling team 3 days now takes 15 seconds. The quad topology output in Unreal Engine 5 is spotless.",name:"Marcus Vance",role:"Lead 3D Tech Artist at CyberForge Games",rating:5},{quote:"The 8K PBR shader diffusion quality is unbelievable. Having normal maps and roughness pre-baked for Apple Vision Pro USDZ format saved us hundreds of production hours.",name:"Elena Rostova",role:"Spatial AR Architect at Lumina VR",rating:5},{quote:"Private tenant cloud deployment was essential for our enterprise studio. Zero IP leakage, lightning fast 18ms GPU inference, and native Unity Nanite integration.",name:"David K. Chen",role:"VP of Interactive Media at Nexon Spatial Labs",rating:5}];return R.jsx("section",{className:"py-20 relative bg-[#050811]",children:R.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",children:[R.jsxs("div",{className:"text-center max-w-3xl mx-auto",children:[R.jsx("span",{className:"text-xs font-bold tracking-widest text-teal-400 uppercase px-3.5 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/30",children:"Portfolio concept"}),R.jsx("h2",{className:"mt-4 text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-heading",children:"Sample studio testimonials"})]}),R.jsx("div",{className:"mt-16 grid grid-cols-1 md:grid-cols-3 gap-8",children:r.map((e,i)=>R.jsxs("div",{className:"glass-cyber rounded-3xl p-8 border border-slate-800 relative flex flex-col justify-between",children:[R.jsxs("div",{children:[R.jsx("div",{className:"flex items-center space-x-1 text-amber-400 mb-6",children:[...Array(e.rating)].map((a,l)=>R.jsx(HM,{className:"w-4 h-4 fill-amber-400"},l))}),R.jsx(NM,{className:"w-8 h-8 text-emerald-500/20 mb-4"}),R.jsxs("p",{className:"text-slate-300 text-sm leading-relaxed font-light italic",children:['"',e.quote,'"']})]}),R.jsxs("div",{className:"mt-8 pt-6 border-t border-slate-800 flex items-center space-x-3",children:[R.jsx("div",{className:"w-10 h-10 rounded-full bg-gradient-to-tr from-emerald-500 to-cyan-500 flex items-center justify-center text-slate-950 font-bold font-mono text-sm",children:e.name.charAt(0)}),R.jsxs("div",{children:[R.jsx("h4",{className:"text-sm font-bold text-white",children:e.name}),R.jsx("p",{className:"text-xs text-slate-400",children:e.role})]})]})]},i))})]})})}function iR(){const[r,e]=bt.useState(0),i=[{q:"What can I do in the studio demo?",a:"Choose a preset model, adjust the finish and lighting, switch to wireframe and export a GLB. The demo runs locally in your browser."},{q:"How do I open a downloaded model?",a:"Import the GLB into a glTF 2.0 viewer or Blender. The JSON and TXT downloads contain settings or model information only."},{q:"How do I control a model?",a:"Drag horizontally to rotate or focus the model and use the arrow keys. The main viewers also support zoom with the plus and minus buttons or keys."},{q:"Why do I see a still image?",a:"Interactive previews require WebGL. If it is unavailable, the demo displays a static image."},{q:"Does choosing a plan start a trial?",a:"The pricing cards are examples. All previews open the same demo. There is no account, billing or cloud generation."}];return R.jsx("section",{id:"faq",className:"py-20 relative bg-[#050811]",children:R.jsxs("div",{className:"max-w-4xl mx-auto px-4 sm:px-6 lg:px-8",children:[R.jsxs("div",{className:"text-center",children:[R.jsx("span",{className:"text-xs font-bold tracking-widest text-emerald-400 uppercase px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30",children:"Frequently Asked Questions"}),R.jsx("h2",{className:"mt-4 text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-heading",children:"Got Questions? We Have Answers."})]}),R.jsx("div",{className:"mt-12 space-y-4",children:i.map((a,l)=>{const c=r===l;return R.jsxs("div",{"data-question":!0,className:"glass-cyber rounded-2xl border border-slate-800 overflow-hidden transition-all duration-200",children:[R.jsxs("button",{"aria-expanded":c,"aria-controls":`answer-${l}`,onClick:()=>e(c?null:l),className:"w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none",children:[R.jsxs("span",{className:"font-bold text-base text-white font-heading flex items-center space-x-3",children:[R.jsx(cM,{className:"w-5 h-5 text-emerald-400 shrink-0"}),R.jsx("span",{children:a.q})]}),R.jsx(aM,{className:`w-5 h-5 text-slate-400 transition-transform duration-300 ${c?"rotate-180 text-emerald-400":""}`})]}),R.jsx("div",{hidden:!c,id:`answer-${l}`,className:"px-6 pb-6 pt-1 text-sm text-slate-300 leading-relaxed border-t border-slate-800/80 font-light",children:a.a})]},l)})})]})})}function aR(){return R.jsx("footer",{className:"bg-[#03050b] border-t border-slate-800/80 pt-16 pb-12 relative",children:R.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",children:[R.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-slate-800/80",children:[R.jsxs("div",{className:"md:col-span-5 space-y-4",children:[R.jsxs("div",{className:"flex items-center space-x-3",children:[R.jsx("div",{className:"w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-cyan-500 p-0.5",children:R.jsx("div",{className:"w-full h-full bg-[#050811] rounded-[10px] flex items-center justify-center",children:R.jsx(sp,{className:"w-4 h-4 text-emerald-400"})})}),R.jsxs("span",{className:"font-bold text-xl text-white font-heading",children:["Hyper",R.jsx("span",{className:"text-emerald-400",children:"Render"})," 3D"]})]}),R.jsx("p",{className:"text-xs text-slate-400 max-w-sm leading-relaxed",children:"A portfolio demo for exploring 3D models, materials and lighting in the browser."}),R.jsxs("div",{className:"inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono",children:[R.jsx("span",{className:"w-2 h-2 rounded-full bg-emerald-400 animate-pulse"}),R.jsx("span",{children:"All Systems Operational (99.99%)"})]})]}),R.jsxs("div",{className:"md:col-span-3 space-y-3 text-xs",children:[R.jsx("h4",{className:"font-bold text-white uppercase tracking-wider font-heading mb-4",children:"Platform"}),R.jsx("a",{href:"#playground",className:"block text-slate-400 hover:text-emerald-400 transition-colors",children:"3D Mesh Studio"}),R.jsx("a",{href:"#features",className:"block text-slate-400 hover:text-emerald-400 transition-colors",children:"Concept features"}),R.jsx("a",{href:"#gallery",className:"block text-slate-400 hover:text-emerald-400 transition-colors",children:"Asset Library"}),R.jsx("a",{href:"#pricing",className:"block text-slate-400 hover:text-emerald-400 transition-colors",children:"Pricing & Plans"})]}),R.jsxs("div",{className:"md:col-span-4 space-y-4",children:[R.jsx("h4",{className:"font-bold text-white uppercase tracking-wider font-heading",children:"Developer Portfolio"}),R.jsx("p",{className:"text-xs text-slate-400",children:"Built as a flagship showcase for modern React 19 + Tailwind CSS v4 spatial web applications."}),R.jsxs("a",{href:"../index.html",className:"inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/20 text-xs font-bold transition-all",children:[R.jsx(Wv,{className:"w-4 h-4"}),R.jsx("span",{children:"Return to Portfolio Hub"})]})]})]}),R.jsxs("div",{className:"mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500",children:[R.jsx("div",{children:"© 2026 HyperRender 3D AI. Built with React 19 & Tailwind CSS v4."}),R.jsxs("div",{className:"flex items-center space-x-4",children:[R.jsx("a",{href:"#faq",children:"FAQ"}),R.jsx("span",{children:"•"}),R.jsx("a",{href:"#root",children:"Back to top ↑"})]})]})]})})}function sR(){return XS(),R.jsxs("div",{className:"min-h-screen bg-[#050811] text-slate-100 font-sans selection:bg-emerald-500/30 selection:text-emerald-200",children:[R.jsx(XM,{}),R.jsxs("main",{children:[R.jsx(Qw,{}),R.jsx(Jw,{}),R.jsx($w,{}),R.jsx(eR,{}),R.jsx(tR,{}),R.jsx(nR,{}),R.jsx(iR,{})]}),R.jsx(aR,{})]})}jS.createRoot(document.getElementById("root")).render(R.jsx(bt.StrictMode,{children:R.jsx(sR,{})}));export{Ab as $,uR as A,xi as B,mt as C,xv as D,mn as E,_R as F,fR as G,vx as H,Cb as I,hR as J,dR as K,cl as L,mR as M,yc as N,tn as O,$b as P,Wr as Q,bd as R,_i as S,rR as T,Jo as U,At as V,ai as W,z_ as X,wp as Y,_x as Z,gR as _,lR as a,$c as a0,$d as a1,mx as a2,Dn as a3,ru as a4,su as a5,fu as a6,Ut as a7,$a as a8,uu as a9,ji as aa,xa as ab,YM as ac,cp as ad,pR as ae,yp as af,Ka as ag,vi as ah,nb as ai,px as aj,oR as b,yR as c,Gr as d,xR as e,Et as f,q as g,rv as h,vR as i,SR as j,cR as k,Ls as l,Rh as m,T1 as n,Vi as o,si as p,Ed as q,Us as r,Ob as s,ts as t,Lb as u,au as v,ga as w,Sp as x,Xt as y,yi as z};
