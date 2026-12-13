"use strict";var s=function(r,e){return function(){try{return e||r((e={exports:{}}).exports,e),e.exports}catch(a){throw e=0,a}}};var c=s(function(N,h){"use strict";var v=require("@stdlib/assert-is-array"),d=require("@stdlib/assert-is-plain-object"),f=require("@stdlib/assert-deep-equal"),m=require("@stdlib/utils-copy"),n=require("@stdlib/string-format"),p=require("@stdlib/utils-json-patch-validate"),y=require("@stdlib/utils-json-patch-ops-add"),q=require("@stdlib/utils-json-patch-ops-remove"),w=require("@stdlib/utils-json-patch-ops-replace"),b=require("@stdlib/utils-json-patch-ops-move"),E=require("@stdlib/utils-json-patch-ops-copy"),g=require("@stdlib/utils-json-patch-ops-assert"),V={add:x,remove:A,replace:O,move:j,copy:D,assert:l};function x(r,e){return y(r,e.path,e.value)}function A(r,e){return q(r,e.path)}function O(r,e){return w(r,e.path,e.value)}function j(r,e){return b(r,e.from,e.path)}function D(r,e){return E(r,e.from,e.path)}function l(r,e){var a;if(e.path===""?a=f(r,e.value):a=g(r,e.path,e.value),!a)throw new Error(n("invalid operation. Value at the target location does not equal the expected value. Path: `%s`. Value: `%s`.",e.path,JSON.stringify(e.value)));return r}function P(r,e){if(e.path!=="")throw new Error(n("invalid operation. Document is neither an object nor an array, and, thus, only the document root can be referenced. Value: `%s`.",e.path));if((e.op==="move"||e.op==="copy")&&e.from!=="")throw new Error(n("invalid operation. Document is neither an object nor an array, and, thus, only the document root can be referenced. Value: `%s`.",e.from));if(e.op==="remove")throw new Error("invalid operation. Cannot remove the root of the document.");return e.op==="assert"?l(r,e):e.op==="add"||e.op==="replace"?m(e.value):r}function R(r,e){var a,u,i,t;if(!v(e))throw new TypeError(n("invalid argument. Second argument must be an array. Value: `%s`.",e));if(u=p(e),u)throw u;a=r;try{for(t=0;t<e.length;t++)i=e[t],d(a)||v(a)?a=V[i.op](a,i):a=P(a,i)}catch(o){throw new o.constructor(n("%s Operation index: `%u`.",o.message,t))}return a}h.exports=R});var S=c();module.exports=S;
/**
* @license Apache-2.0
*
* Copyright (c) 2026 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
//# sourceMappingURL=index.js.map
