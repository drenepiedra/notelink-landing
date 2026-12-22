(function dartProgram(){function copyProperties(a,b){var t=Object.keys(a)
for(var s=0;s<t.length;s++){var r=t[s]
b[r]=a[r]}}function mixinPropertiesHard(a,b){var t=Object.keys(a)
for(var s=0;s<t.length;s++){var r=t[s]
if(!b.hasOwnProperty(r)){b[r]=a[r]}}}function mixinPropertiesEasy(a,b){Object.assign(b,a)}var z=function(){var t=function(){}
t.prototype={p:{}}
var s=new t()
if(!(Object.getPrototypeOf(s)&&Object.getPrototypeOf(s).p===t.prototype.p))return false
try{if(typeof navigator!="undefined"&&typeof navigator.userAgent=="string"&&navigator.userAgent.indexOf("Chrome/")>=0)return true
if(typeof version=="function"&&version.length==0){var r=version()
if(/^\d+\.\d+\.\d+\.\d+$/.test(r))return true}}catch(q){}return false}()
function inherit(a,b){a.prototype.constructor=a
a.prototype["$i"+a.name]=a
if(b!=null){if(z){Object.setPrototypeOf(a.prototype,b.prototype)
return}var t=Object.create(b.prototype)
copyProperties(a.prototype,t)
a.prototype=t}}function inheritMany(a,b){for(var t=0;t<b.length;t++){inherit(b[t],a)}}function mixinEasy(a,b){mixinPropertiesEasy(b.prototype,a.prototype)
a.prototype.constructor=a}function mixinHard(a,b){mixinPropertiesHard(b.prototype,a.prototype)
a.prototype.constructor=a}function lazy(a,b,c,d){var t=a
a[b]=t
a[c]=function(){if(a[b]===t){a[b]=d()}a[c]=function(){return this[b]}
return a[b]}}function lazyFinal(a,b,c,d){var t=a
a[b]=t
a[c]=function(){if(a[b]===t){var s=d()
if(a[b]!==t){A.iZ(b)}a[b]=s}var r=a[b]
a[c]=function(){return r}
return r}}function makeConstList(a,b){if(b!=null)A.m(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var t=0;t<a.length;++t){convertToFastObject(a[t])}}var y=0
function instanceTearOffGetter(a,b){var t=null
return a?function(c){if(t===null)t=A.dA(b)
return new t(c,this)}:function(){if(t===null)t=A.dA(b)
return new t(this,null)}}function staticTearOffGetter(a){var t=null
return function(){if(t===null)t=A.dA(a).prototype
return t}}var x=0
function tearOffParameters(a,b,c,d,e,f,g,h,i,j){if(typeof h=="number"){h+=x}return{co:a,iS:b,iI:c,rC:d,dV:e,cs:f,fs:g,fT:h,aI:i||0,nDA:j}}function installStaticTearOff(a,b,c,d,e,f,g,h){var t=tearOffParameters(a,true,false,c,d,e,f,g,h,false)
var s=staticTearOffGetter(t)
a[b]=s}function installInstanceTearOff(a,b,c,d,e,f,g,h,i,j){c=!!c
var t=tearOffParameters(a,false,c,d,e,f,g,h,i,!!j)
var s=instanceTearOffGetter(c,t)
a[b]=s}function setOrUpdateInterceptorsByTag(a){var t=v.interceptorsByTag
if(!t){v.interceptorsByTag=a
return}copyProperties(a,t)}function setOrUpdateLeafTags(a){var t=v.leafTags
if(!t){v.leafTags=a
return}copyProperties(a,t)}function updateTypes(a){var t=v.types
var s=t.length
t.push.apply(t,a)
return s}function updateHolder(a,b){copyProperties(b,a)
return a}var hunkHelpers=function(){var t=function(a,b,c,d,e){return function(f,g,h,i){return installInstanceTearOff(f,g,a,b,c,d,[h],i,e,false)}},s=function(a,b,c,d){return function(e,f,g,h){return installStaticTearOff(e,f,a,b,c,[g],h,d)}}
return{inherit:inherit,inheritMany:inheritMany,mixin:mixinEasy,mixinHard:mixinHard,installStaticTearOff:installStaticTearOff,installInstanceTearOff:installInstanceTearOff,_instance_0u:t(0,0,null,["$0"],0),_instance_1u:t(0,1,null,["$1"],0),_instance_2u:t(0,2,null,["$2"],0),_instance_0i:t(1,0,null,["$0"],0),_instance_1i:t(1,1,null,["$1"],0),_instance_2i:t(1,2,null,["$2"],0),_static_0:s(0,null,["$0"],0),_static_1:s(1,null,["$1"],0),_static_2:s(2,null,["$2"],0),makeConstList:makeConstList,lazy:lazy,lazyFinal:lazyFinal,updateHolder:updateHolder,convertToFastObject:convertToFastObject,updateTypes:updateTypes,setOrUpdateInterceptorsByTag:setOrUpdateInterceptorsByTag,setOrUpdateLeafTags:setOrUpdateLeafTags}}()
function initializeDeferredHunk(a){x=v.types.length
a(hunkHelpers,v,w,$)}var J={
fN(a,b){if(a>4294967295)throw A.f(A.X(a,0,4294967295,"length",null))
return J.fP(new Array(a),b)},
fO(a,b){return A.m(new Array(a),b.h("j<0>"))},
fP(a,b){var t=A.m(a,b.h("j<0>"))
t.$flags=1
return t},
fQ(a,b){var t=u.U
return J.fw(t.a(a),t.a(b))},
e0(a){if(a<256)switch(a){case 9:case 10:case 11:case 12:case 13:case 32:case 133:case 160:return!0
default:return!1}switch(a){case 5760:case 8192:case 8193:case 8194:case 8195:case 8196:case 8197:case 8198:case 8199:case 8200:case 8201:case 8202:case 8232:case 8233:case 8239:case 8287:case 12288:case 65279:return!0
default:return!1}},
fR(a,b){var t,s
for(t=a.length;b<t;){s=a.charCodeAt(b)
if(s!==32&&s!==13&&!J.e0(s))break;++b}return b},
fS(a,b){var t,s,r
for(t=a.length;b>0;b=s){s=b-1
if(!(s<t))return A.b(a,s)
r=a.charCodeAt(s)
if(r!==32&&r!==13&&!J.e0(r))break}return b},
aw(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.aW.prototype
return J.bF.prototype}if(typeof a=="string")return J.W.prototype
if(a==null)return J.aX.prototype
if(typeof a=="boolean")return J.bE.prototype
if(Array.isArray(a))return J.j.prototype
if(typeof a=="function")return J.aY.prototype
if(typeof a=="object"){if(a instanceof A.l){return a}else{return J.aE.prototype}}if(!(a instanceof A.l))return J.a_.prototype
return a},
dF(a){if(a==null)return a
if(Array.isArray(a))return J.j.prototype
if(!(a instanceof A.l))return J.a_.prototype
return a},
br(a){if(typeof a=="string")return J.W.prototype
if(a==null)return a
if(Array.isArray(a))return J.j.prototype
if(!(a instanceof A.l))return J.a_.prototype
return a},
iG(a){if(typeof a=="number")return J.aC.prototype
if(typeof a=="string")return J.W.prototype
if(a==null)return a
if(!(a instanceof A.l))return J.a_.prototype
return a},
iH(a){if(typeof a=="string")return J.W.prototype
if(a==null)return a
if(!(a instanceof A.l))return J.a_.prototype
return a},
c2(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.aw(a).S(a,b)},
dP(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string")if(b>>>0===b&&b<a.length)return a[b]
return J.br(a).n(a,b)},
db(a,b){return J.iH(a).N(a,b)},
fv(a,b){return J.dF(a).a_(a,b)},
fw(a,b){return J.iG(a).J(a,b)},
fx(a,b){return J.dF(a).K(a,b)},
a0(a){return J.aw(a).gD(a)},
fy(a){return J.br(a).gA(a)},
fz(a){return J.br(a).gO(a)},
dc(a){return J.dF(a).gt(a)},
aR(a){return J.br(a).gj(a)},
fA(a){return J.aw(a).gR(a)},
a1(a){return J.aw(a).i(a)},
bC:function bC(){},
bE:function bE(){},
aX:function aX(){},
aE:function aE(){},
a5:function a5(){},
ck:function ck(){},
a_:function a_(){},
aY:function aY(){},
j:function j(a){this.$ti=a},
bD:function bD(){},
c9:function c9(a){this.$ti=a},
ac:function ac(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
aC:function aC(){},
aW:function aW(){},
bF:function bF(){},
W:function W(){}},A={dg:function dg(){},
fE(a,b,c){if(u.O.b(a))return new A.bc(a,b.h("@<0>").G(c).h("bc<1,2>"))
return new A.ad(a,b.h("@<0>").G(c).h("ad<1,2>"))},
a8(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
dn(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
dG(a){var t,s
for(t=$.G.length,s=0;s<t;++s)if(a===$.G[s])return!0
return!1},
fV(a,b,c,d){if(u.O.b(a))return new A.aV(a,b,c.h("@<0>").G(d).h("aV<1,2>"))
return new A.ak(a,b,c.h("@<0>").G(d).h("ak<1,2>"))},
e_(){return new A.b8("No element")},
a9:function a9(){},
aS:function aS(a,b){this.a=a
this.$ti=b},
ad:function ad(a,b){this.a=a
this.$ti=b},
bc:function bc(a,b){this.a=a
this.$ti=b},
bb:function bb(){},
U:function U(a,b){this.a=a
this.$ti=b},
bI:function bI(a){this.a=a},
cm:function cm(){},
n:function n(){},
P:function P(){},
aj:function aj(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
ak:function ak(a,b,c){this.a=a
this.b=b
this.$ti=c},
aV:function aV(a,b,c){this.a=a
this.b=b
this.$ti=c},
b0:function b0(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
al:function al(a,b,c){this.a=a
this.b=b
this.$ti=c},
bn:function bn(){},
eT(a){var t=A.eS(a)
if(t!=null)return t
return"minified:"+a},
i(a){var t
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
t=J.a1(a)
return t},
bL(a){var t,s=$.e5
if(s==null)s=$.e5=Symbol("identityHashCode")
t=a[s]
if(t==null){t=Math.random()*0x3fffffff|0
a[s]=t}return t},
h0(a,b){var t,s=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
if(s==null)return null
if(3>=s.length)return A.b(s,3)
t=s[3]
if(t!=null)return parseInt(a,10)
if(s[2]!=null)return parseInt(a,16)
return null},
bN(a){var t,s
if(!/^\s*[+-]?(?:Infinity|NaN|(?:\.\d+|\d+(?:\.\d*)?)(?:[eE][+-]?\d+)?)\s*$/.test(a))return null
t=parseFloat(a)
if(isNaN(t)){s=B.a.B(a)
if(s==="NaN"||s==="+NaN"||s==="-NaN")return t
return null}return t},
bM(a){var t,s,r,q
if(a instanceof A.l)return A.F(A.c0(a),null)
t=J.aw(a)
if(t===B.ao||t===B.ap||u.o.b(a)){s=B.G(a)
if(s!=="Object"&&s!=="")return s
r=a.constructor
if(typeof r=="function"){q=r.name
if(typeof q=="string"&&q!=="Object"&&q!=="")return q}}return A.F(A.c0(a),null)},
e6(a){var t,s,r
if(a==null||typeof a=="number"||A.dx(a))return J.a1(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.a3)return a.i(0)
if(a instanceof A.M)return a.aB(!0)
t=$.fo()
for(s=0;s<1;++s){r=t[s].b5(a)
if(r!=null)return r}return"Instance of '"+A.bM(a)+"'"},
u(a){var t
if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){t=a-65536
return String.fromCharCode((B.d.aA(t,10)|55296)>>>0,t&1023|56320)}throw A.f(A.X(a,0,1114111,null,null))},
h1(a,b,c,d,e,f,g,h,i){var t,s,r,q=b-1
if(0<=a&&a<100){a+=400
q-=4800}t=B.d.V(h,1000)
s=new Date(a,q,c,d,e,f,g+B.d.ad(h-t,1000)).valueOf()
r=!0
if(!isNaN(s))if(!(s<-864e13))if(!(s>864e13))r=s===864e13&&t!==0
if(r)return null
return s},
ao(a){if(a.date===void 0)a.date=new Date(a.a)
return a.date},
b3(a){var t=A.ao(a).getFullYear()+0
return t},
bK(a){var t=A.ao(a).getMonth()+1
return t},
cl(a){var t=A.ao(a).getDate()+0
return t},
fW(a){var t=A.ao(a).getHours()+0
return t},
fY(a){var t=A.ao(a).getMinutes()+0
return t},
fZ(a){var t=A.ao(a).getSeconds()+0
return t},
fX(a){var t=A.ao(a).getMilliseconds()+0
return t},
h_(a){var t=A.ao(a).getDay()+0
return B.d.V(t+6,7)+1},
b(a,b){if(a==null)J.aR(a)
throw A.f(A.dC(a,b))},
dC(a,b){var t,s="index"
if(!A.ew(b))return new A.a2(!0,b,s,null)
t=J.aR(a)
if(b<0||b>=t)return A.dZ(b,t,a,s)
return A.dk(b,s)},
f(a){return A.v(a,new Error())},
v(a,b){var t
if(a==null)a=new A.b9()
b.dartException=a
t=A.j_
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:t})
b.name=""}else b.toString=t
return b},
j_(){return J.a1(this.dartException)},
aQ(a,b){throw A.v(a,b==null?new Error():b)},
dI(a,b,c){var t
if(b==null)b=0
if(c==null)c=0
t=Error()
A.aQ(A.hC(a,b,c),t)},
hC(a,b,c){var t,s,r,q,p,o,n,m,l
if(typeof b=="string")t=b
else{s="[]=;add;removeWhere;retainWhere;removeRange;setRange;setInt8;setInt16;setInt32;setUint8;setUint16;setUint32;setFloat32;setFloat64".split(";")
r=s.length
q=b
if(q>r){c=q/r|0
q%=r}t=s[q]}p=typeof c=="string"?c:"modify;remove from;add to".split(";")[c]
o=u.j.b(a)?"list":"ByteData"
n=a.$flags|0
m="a "
if((n&4)!==0)l="constant "
else if((n&2)!==0){l="unmodifiable "
m="an "}else l=(n&1)!==0?"fixed-length ":""
return new A.ba("'"+t+"': Cannot "+p+" "+m+l+o)},
aP(a){throw A.f(A.a4(a))},
Z(a){var t,s,r,q,p,o
a=A.c1(a.replace(String({}),"$receiver$"))
t=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(t==null)t=A.m([],u.s)
s=t.indexOf("\\$arguments\\$")
r=t.indexOf("\\$argumentsExpr\\$")
q=t.indexOf("\\$expr\\$")
p=t.indexOf("\\$method\\$")
o=t.indexOf("\\$receiver\\$")
return new A.cn(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),s,r,q,p,o)},
co(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(t){return t.message}}(a)},
ea(a){return function($expr$){try{$expr$.$method$}catch(t){return t.message}}(a)},
dh(a,b){var t=b==null,s=t?null:b.method
return new A.bG(a,s,t?null:b.receiver)},
eU(a){if(a==null)return new A.cj(a)
if(typeof a!=="object")return a
if("dartException" in a)return A.ay(a,a.dartException)
return A.is(a)},
ay(a,b){if(u.C.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
is(a){var t,s,r,q,p,o,n,m,l,k,j,i,h
if(!("message" in a))return a
t=a.message
if("number" in a&&typeof a.number=="number"){s=a.number
r=s&65535
if((B.d.aA(s,16)&8191)===10)switch(r){case 438:return A.ay(a,A.dh(A.i(t)+" (Error "+r+")",null))
case 445:case 5007:A.i(t)
return A.ay(a,new A.b2())}}if(a instanceof TypeError){q=$.eW()
p=$.eX()
o=$.eY()
n=$.eZ()
m=$.f1()
l=$.f2()
k=$.f0()
$.f_()
j=$.f4()
i=$.f3()
h=q.M(t)
if(h!=null)return A.ay(a,A.dh(A.p(t),h))
else{h=p.M(t)
if(h!=null){h.method="call"
return A.ay(a,A.dh(A.p(t),h))}else if(o.M(t)!=null||n.M(t)!=null||m.M(t)!=null||l.M(t)!=null||k.M(t)!=null||n.M(t)!=null||j.M(t)!=null||i.M(t)!=null){A.p(t)
return A.ay(a,new A.b2())}}return A.ay(a,new A.bS(typeof t=="string"?t:""))}if(a instanceof RangeError){if(typeof t=="string"&&t.indexOf("call stack")!==-1)return new A.b7()
t=function(b){try{return String(b)}catch(g){}return null}(a)
return A.ay(a,new A.a2(!1,null,null,typeof t=="string"?t.replace(/^RangeError:\s*/,""):t))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof t=="string"&&t==="too much recursion")return new A.b7()
return a},
eN(a){if(a==null)return J.a0(a)
if(typeof a=="object")return A.bL(a)
return J.a0(a)},
iE(a,b){var t,s,r,q=a.length
for(t=0;t<q;t=r){s=t+1
r=s+1
b.k(0,a[t],a[s])}return b},
hT(a,b,c,d,e,f){u.Z.a(a)
switch(A.bo(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.f(new A.cq("Unsupported number of arguments for wrapped closure"))},
iy(a,b){var t=a.$identity
if(!!t)return t
t=A.iz(a,b)
a.$identity=t
return t},
iz(a,b){var t
switch(b){case 0:t=a.$0
break
case 1:t=a.$1
break
case 2:t=a.$2
break
case 3:t=a.$3
break
case 4:t=a.$4
break
default:t=null}if(t!=null)return t.bind(a)
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.hT)},
fJ(a1){var t,s,r,q,p,o,n,m,l,k,j=a1.co,i=a1.iS,h=a1.iI,g=a1.nDA,f=a1.aI,e=a1.fs,d=a1.cs,c=e[0],b=d[0],a=j[c],a0=a1.fT
a0.toString
t=i?Object.create(new A.bP().constructor.prototype):Object.create(new A.aB(null,null).constructor.prototype)
t.$initialize=t.constructor
s=i?function static_tear_off(){this.$initialize()}:function tear_off(a2,a3){this.$initialize(a2,a3)}
t.constructor=s
s.prototype=t
t.$_name=c
t.$_target=a
r=!i
if(r)q=A.dW(c,a,h,g)
else{t.$static_name=c
q=a}t.$S=A.fF(a0,i,h)
t[b]=q
for(p=q,o=1;o<e.length;++o){n=e[o]
if(typeof n=="string"){m=j[n]
l=n
n=m}else l=""
k=d[o]
if(k!=null){if(r)n=A.dW(l,n,h,g)
t[k]=n}if(o===f)p=n}t.$C=p
t.$R=a1.rC
t.$D=a1.dV
return s},
fF(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.f("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.fC)}throw A.f("Error in functionType of tearoff")},
fG(a,b,c,d){var t=A.dT
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,t)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,t)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,t)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,t)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,t)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,t)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,t)}},
dW(a,b,c,d){if(c)return A.fI(a,b,d)
return A.fG(b.length,d,a,b)},
fH(a,b,c,d){var t=A.dT,s=A.fD
switch(b?-1:a){case 0:throw A.f(new A.bO("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,s,t)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,s,t)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,s,t)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,s,t)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,s,t)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,s,t)
default:return function(e,f,g){return function(){var r=[g(this)]
Array.prototype.push.apply(r,arguments)
return e.apply(f(this),r)}}(d,s,t)}},
fI(a,b,c){var t,s
if($.dR==null)$.dR=A.dQ("interceptor")
if($.dS==null)$.dS=A.dQ("receiver")
t=b.length
s=A.fH(t,c,a,b)
return s},
dA(a){return A.fJ(a)},
fC(a,b){return A.bm(v.typeUniverse,A.c0(a.a),b)},
dT(a){return a.a},
fD(a){return a.b},
dQ(a){var t,s,r,q=new A.aB("receiver","interceptor"),p=Object.getOwnPropertyNames(q)
p.$flags=1
t=p
for(p=t.length,s=0;s<p;++s){r=t[s]
if(q[r]===a)return r}throw A.f(A.dd("Field name "+a+" not found."))},
eK(a){return v.getIsolateTag(a)},
iB(a,b){var t=b.length,s=v.rttc[""+t+";"+a]
if(s==null)return null
if(t===0)return s
if(t===s.length)return s.apply(null,b)
return s(b)},
e1(a,b,c,d,e,f){var t=b?"m":"",s=c?"":"i",r=d?"u":"",q=e?"s":"",p=function(g,h){try{return new RegExp(g,h)}catch(o){return o}}(a,t+s+r+q+f)
if(p instanceof RegExp)return p
throw A.f(A.c8("Illegal RegExp pattern ("+String(p)+")",a))},
eO(a,b,c){var t
if(typeof b=="string")return a.indexOf(b,c)>=0
else if(b instanceof A.af){t=B.a.E(a,c)
return b.b.test(t)}else return!J.db(b,B.a.E(a,c)).gA(0)},
dD(a){if(a.indexOf("$",0)>=0)return a.replace(/\$/g,"$$$$")
return a},
iW(a,b,c,d){var t=b.ao(a,d)
if(t==null)return a
return A.eQ(a,t.b.index,t.gI(),c)},
c1(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
d(a,b,c){var t
if(typeof b=="string")return A.iV(a,b,c)
if(b instanceof A.af){t=b.gar()
t.lastIndex=0
return a.replace(t,A.dD(c))}return A.iU(a,b,c)},
iU(a,b,c){var t,s,r,q
for(t=J.db(b,a),t=t.gt(t),s=0,r="";t.l();){q=t.gp()
r=r+a.substring(s,q.ga4())+c
s=q.gI()}t=r+a.substring(s)
return t.charCodeAt(0)==0?t:t},
iV(a,b,c){var t,s,r
if(b===""){if(a==="")return c
t=a.length
for(s=c,r=0;r<t;++r)s=s+a[r]+c
return s.charCodeAt(0)==0?s:s}if(a.indexOf(b,0)<0)return a
if(a.length<500||c.indexOf("$",0)>=0)return a.split(b).join(c)
return a.replace(new RegExp(A.c1(b),"g"),A.dD(c))},
i7(a){var t=a.n(0,0)
t.toString
return t},
eC(a){return a},
w(a,b,c,d){var t,s,r,q,p,o,n
if(c==null)c=A.i5()
for(t=b.N(0,a),t=new A.aq(t.a,t.b,t.c),s=u.F,r=0,q="";t.l();){p=t.d
if(p==null)p=s.a(p)
o=p.b
n=o.index
q=q+A.i(A.eC(B.a.u(a,r,n)))+A.i(c.$1(p))
r=n+o[0].length}t=q+A.i(A.eC(B.a.E(a,r)))
return t.charCodeAt(0)==0?t:t},
eP(a,b,c,d){return d===0?a.replace(b.b,A.dD(c)):A.iW(a,b,c,d)},
eQ(a,b,c,d){return a.substring(0,b)+d+a.substring(c)},
bf:function bf(a,b){this.a=a
this.b=b},
N:function N(a,b){this.a=a
this.b=b},
bg:function bg(a,b){this.a=a
this.b=b},
bh:function bh(a,b){this.a=a
this.b=b},
aI:function aI(a,b){this.a=a
this.b=b},
aT:function aT(){},
x:function x(a,b,c){this.a=a
this.b=b
this.$ti=c},
bd:function bd(a,b){this.a=a
this.$ti=b},
ar:function ar(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
aU:function aU(){},
O:function O(a,b,c){this.a=a
this.b=b
this.$ti=c},
b6:function b6(){},
cn:function cn(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
b2:function b2(){},
bG:function bG(a,b,c){this.a=a
this.b=b
this.c=c},
bS:function bS(a){this.a=a},
cj:function cj(a){this.a=a},
a3:function a3(){},
bu:function bu(){},
bv:function bv(){},
bR:function bR(){},
bP:function bP(){},
aB:function aB(a,b){this.a=a
this.b=b},
bO:function bO(a){this.a=a},
ag:function ag(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
ca:function ca(a){this.a=a},
ce:function ce(a,b){this.a=a
this.b=b
this.c=null},
C:function C(a,b){this.a=a
this.$ti=b},
ai:function ai(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
M:function M(){},
R:function R(){},
af:function af(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=null},
be:function be(a){this.b=a},
bT:function bT(a,b,c){this.a=a
this.b=b
this.c=c},
aq:function aq(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
bQ:function bQ(a,b){this.a=a
this.c=b},
bY:function bY(a,b,c){this.a=a
this.b=b
this.c=c},
bZ:function bZ(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
dm(a,b){var t=b.c
return t==null?b.c=A.bk(a,"dY",[b.x]):t},
e8(a){var t=a.w
if(t===6||t===7)return A.e8(a.x)
return t===11||t===12},
h4(a){return a.as},
T(a){return A.cy(v.typeUniverse,a,!1)},
au(a0,a1,a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=a1.w
switch(a){case 5:case 1:case 2:case 3:case 4:return a1
case 6:t=a1.x
s=A.au(a0,t,a2,a3)
if(s===t)return a1
return A.ei(a0,s,!0)
case 7:t=a1.x
s=A.au(a0,t,a2,a3)
if(s===t)return a1
return A.eh(a0,s,!0)
case 8:r=a1.y
q=A.aL(a0,r,a2,a3)
if(q===r)return a1
return A.bk(a0,a1.x,q)
case 9:p=a1.x
o=A.au(a0,p,a2,a3)
n=a1.y
m=A.aL(a0,n,a2,a3)
if(o===p&&m===n)return a1
return A.dq(a0,o,m)
case 10:l=a1.x
k=a1.y
j=A.aL(a0,k,a2,a3)
if(j===k)return a1
return A.ej(a0,l,j)
case 11:i=a1.x
h=A.au(a0,i,a2,a3)
g=a1.y
f=A.ik(a0,g,a2,a3)
if(h===i&&f===g)return a1
return A.eg(a0,h,f)
case 12:e=a1.y
a3+=e.length
d=A.aL(a0,e,a2,a3)
p=a1.x
o=A.au(a0,p,a2,a3)
if(d===e&&o===p)return a1
return A.dr(a0,o,d,!0)
case 13:c=a1.x
if(c<a3)return a1
b=a2[c-a3]
if(b==null)return a1
return b
default:throw A.f(A.bt("Attempted to substitute unexpected RTI kind "+a))}},
aL(a,b,c,d){var t,s,r,q,p=b.length,o=A.cz(p)
for(t=!1,s=0;s<p;++s){r=b[s]
q=A.au(a,r,c,d)
if(q!==r)t=!0
o[s]=q}return t?o:b},
im(a,b,c,d){var t,s,r,q,p,o,n=b.length,m=A.cz(n)
for(t=!1,s=0;s<n;s+=3){r=b[s]
q=b[s+1]
p=b[s+2]
o=A.au(a,p,c,d)
if(o!==p)t=!0
m.splice(s,3,r,q,o)}return t?m:b},
ik(a,b,c,d){var t,s=b.a,r=A.aL(a,s,c,d),q=b.b,p=A.aL(a,q,c,d),o=b.c,n=A.im(a,o,c,d)
if(r===s&&p===q&&n===o)return b
t=new A.bV()
t.a=r
t.b=p
t.c=n
return t},
m(a,b){a[v.arrayRti]=b
return a},
eH(a){var t=a.$S
if(t!=null){if(typeof t=="number")return A.iJ(t)
return a.$S()}return null},
iL(a,b){var t
if(A.e8(b))if(a instanceof A.a3){t=A.eH(a)
if(t!=null)return t}return A.c0(a)},
c0(a){if(a instanceof A.l)return A.q(a)
if(Array.isArray(a))return A.S(a)
return A.dw(J.aw(a))},
S(a){var t=a[v.arrayRti],s=u.b
if(t==null)return s
if(t.constructor!==s.constructor)return s
return t},
q(a){var t=a.$ti
return t!=null?t:A.dw(a)},
dw(a){var t=a.constructor,s=t.$ccache
if(s!=null)return s
return A.hR(a,t)},
hR(a,b){var t=a instanceof A.a3?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,s=A.ho(v.typeUniverse,t.name)
b.$ccache=s
return s},
iJ(a){var t,s=v.types,r=s[a]
if(typeof r=="string"){t=A.cy(v.typeUniverse,r,!1)
s[a]=t
return t}return r},
iI(a){return A.av(A.q(a))},
dy(a){var t
if(a instanceof A.M)return A.iD(a.$r,a.ap())
t=a instanceof A.a3?A.eH(a):null
if(t!=null)return t
if(u.R.b(a))return J.fA(a).a
if(Array.isArray(a))return A.S(a)
return A.c0(a)},
av(a){var t=a.r
return t==null?a.r=new A.cx(a):t},
iD(a,b){var t,s,r=b,q=r.length
if(q===0)return u.e
if(0>=q)return A.b(r,0)
t=A.bm(v.typeUniverse,A.dy(r[0]),"@<0>")
for(s=1;s<q;++s){if(!(s<r.length))return A.b(r,s)
t=A.el(v.typeUniverse,t,A.dy(r[s]))}return A.bm(v.typeUniverse,t,a)},
j0(a){return A.av(A.cy(v.typeUniverse,a,!1))},
hQ(a){var t=this
t.b=A.ig(t)
return t.b(a)},
ig(a){var t,s,r,q,p
if(a===u.K)return A.i_
if(A.ax(a))return A.i3
t=a.w
if(t===6)return A.hN
if(t===1)return A.ey
if(t===7)return A.hU
s=A.ie(a)
if(s!=null)return s
if(t===8){r=a.x
if(a.y.every(A.ax)){a.f="$i"+r
if(r==="K")return A.hY
if(a===u.m)return A.hW
return A.i2}}else if(t===10){q=A.iB(a.x,a.y)
p=q==null?A.ey:q
return p==null?A.ds(p):p}return A.hL},
ie(a){if(a.w===8){if(a===u.S)return A.ew
if(a===u.i||a===u.H)return A.hZ
if(a===u.N)return A.i1
if(a===u.y)return A.dx}return null},
hP(a){var t=this,s=A.hK
if(A.ax(t))s=A.hy
else if(t===u.K)s=A.ds
else if(A.aO(t)){s=A.hM
if(t===u.x)s=A.hu
else if(t===u.u)s=A.hx
else if(t===u.l)s=A.hr
else if(t===u.q)s=A.eq
else if(t===u.t)s=A.ht
else if(t===u.B)s=A.hw}else if(t===u.S)s=A.bo
else if(t===u.N)s=A.p
else if(t===u.y)s=A.hq
else if(t===u.H)s=A.ep
else if(t===u.i)s=A.hs
else if(t===u.m)s=A.hv
t.a=s
return t.a(a)},
hL(a){var t=this
if(a==null)return A.aO(t)
return A.iN(v.typeUniverse,A.iL(a,t),t)},
hN(a){if(a==null)return!0
return this.x.b(a)},
i2(a){var t,s=this
if(a==null)return A.aO(s)
t=s.f
if(a instanceof A.l)return!!a[t]
return!!J.aw(a)[t]},
hY(a){var t,s=this
if(a==null)return A.aO(s)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
t=s.f
if(a instanceof A.l)return!!a[t]
return!!J.aw(a)[t]},
hW(a){var t=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.l)return!!a[t.f]
return!0}if(typeof a=="function")return!0
return!1},
ex(a){if(typeof a=="object"){if(a instanceof A.l)return u.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
hK(a){var t=this
if(a==null){if(A.aO(t))return a}else if(t.b(a))return a
throw A.v(A.er(a,t),new Error())},
hM(a){var t=this
if(a==null||t.b(a))return a
throw A.v(A.er(a,t),new Error())},
er(a,b){return new A.bi("TypeError: "+A.eb(a,A.F(b,null)))},
eb(a,b){return A.bA(a)+": type '"+A.F(A.dy(a),null)+"' is not a subtype of type '"+b+"'"},
I(a,b){return new A.bi("TypeError: "+A.eb(a,b))},
hU(a){var t=this
return t.x.b(a)||A.dm(v.typeUniverse,t).b(a)},
i_(a){return a!=null},
ds(a){if(a!=null)return a
throw A.v(A.I(a,"Object"),new Error())},
i3(a){return!0},
hy(a){return a},
ey(a){return!1},
dx(a){return!0===a||!1===a},
hq(a){if(!0===a)return!0
if(!1===a)return!1
throw A.v(A.I(a,"bool"),new Error())},
hr(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.v(A.I(a,"bool?"),new Error())},
hs(a){if(typeof a=="number")return a
throw A.v(A.I(a,"double"),new Error())},
ht(a){if(typeof a=="number")return a
if(a==null)return a
throw A.v(A.I(a,"double?"),new Error())},
ew(a){return typeof a=="number"&&Math.floor(a)===a},
bo(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.v(A.I(a,"int"),new Error())},
hu(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.v(A.I(a,"int?"),new Error())},
hZ(a){return typeof a=="number"},
ep(a){if(typeof a=="number")return a
throw A.v(A.I(a,"num"),new Error())},
eq(a){if(typeof a=="number")return a
if(a==null)return a
throw A.v(A.I(a,"num?"),new Error())},
i1(a){return typeof a=="string"},
p(a){if(typeof a=="string")return a
throw A.v(A.I(a,"String"),new Error())},
hx(a){if(typeof a=="string")return a
if(a==null)return a
throw A.v(A.I(a,"String?"),new Error())},
hv(a){if(A.ex(a))return a
throw A.v(A.I(a,"JSObject"),new Error())},
hw(a){if(a==null)return a
if(A.ex(a))return a
throw A.v(A.I(a,"JSObject?"),new Error())},
eB(a,b){var t,s,r
for(t="",s="",r=0;r<a.length;++r,s=", ")t+=s+A.F(a[r],b)
return t},
ic(a,b){var t,s,r,q,p,o,n=a.x,m=a.y
if(""===n)return"("+A.eB(m,b)+")"
t=m.length
s=n.split(",")
r=s.length-t
for(q="(",p="",o=0;o<t;++o,p=", "){q+=p
if(r===0)q+="{"
q+=A.F(m[o],b)
if(r>=0)q+=" "+s[r];++r}return q+"})"},
et(a2,a3,a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=", ",a1=null
if(a4!=null){t=a4.length
if(a3==null)a3=A.m([],u.s)
else a1=a3.length
s=a3.length
for(r=t;r>0;--r)B.b.m(a3,"T"+(s+r))
for(q=u.X,p="<",o="",r=0;r<t;++r,o=a0){n=a3.length
m=n-1-r
if(!(m>=0))return A.b(a3,m)
p=p+o+a3[m]
l=a4[r]
k=l.w
if(!(k===2||k===3||k===4||k===5||l===q))p+=" extends "+A.F(l,a3)}p+=">"}else p=""
q=a2.x
j=a2.y
i=j.a
h=i.length
g=j.b
f=g.length
e=j.c
d=e.length
c=A.F(q,a3)
for(b="",a="",r=0;r<h;++r,a=a0)b+=a+A.F(i[r],a3)
if(f>0){b+=a+"["
for(a="",r=0;r<f;++r,a=a0)b+=a+A.F(g[r],a3)
b+="]"}if(d>0){b+=a+"{"
for(a="",r=0;r<d;r+=3,a=a0){b+=a
if(e[r+1])b+="required "
b+=A.F(e[r+2],a3)+" "+e[r]}b+="}"}if(a1!=null){a3.toString
a3.length=a1}return p+"("+b+") => "+c},
F(a,b){var t,s,r,q,p,o,n,m=a.w
if(m===5)return"erased"
if(m===2)return"dynamic"
if(m===3)return"void"
if(m===1)return"Never"
if(m===4)return"any"
if(m===6){t=a.x
s=A.F(t,b)
r=t.w
return(r===11||r===12?"("+s+")":s)+"?"}if(m===7)return"FutureOr<"+A.F(a.x,b)+">"
if(m===8){q=A.ir(a.x)
p=a.y
return p.length>0?q+("<"+A.eB(p,b)+">"):q}if(m===10)return A.ic(a,b)
if(m===11)return A.et(a,b,null)
if(m===12)return A.et(a.x,b,a.y)
if(m===13){o=a.x
n=b.length
o=n-1-o
if(!(o>=0&&o<n))return A.b(b,o)
return b[o]}return"?"},
ir(a){var t=A.eS(a)
if(t!=null)return t
return"minified:"+a},
hp(a,b){var t=a.tR[b]
while(typeof t=="string")t=a.tR[t]
return t},
ho(a,b){var t,s,r,q,p,o=a.eT,n=o[b]
if(n==null)return A.cy(a,b,!1)
else if(typeof n=="number"){t=n
s=A.bl(a,5,"#")
r=A.cz(t)
for(q=0;q<t;++q)r[q]=s
p=A.bk(a,b,r)
o[b]=p
return p}else return n},
hn(a,b){return A.em(a.tR,b)},
hm(a,b){return A.em(a.eT,b)},
cy(a,b,c){var t,s=a.eC,r=s.get(b)
if(r!=null)return r
t=A.ek(a,null,b,!1)
s.set(b,t)
return t},
bm(a,b,c){var t,s,r=b.z
if(r==null)r=b.z=new Map()
t=r.get(c)
if(t!=null)return t
s=A.ek(a,b,c,!0)
r.set(c,s)
return s},
el(a,b,c){var t,s,r,q=b.Q
if(q==null)q=b.Q=new Map()
t=c.as
s=q.get(t)
if(s!=null)return s
r=A.dq(a,b,c.w===9?c.y:[c])
q.set(t,r)
return r},
ek(a,b,c,d){return A.hf(A.h9(a,b,c,d))},
aa(a,b){b.a=A.hP
b.b=A.hQ
return b},
bl(a,b,c){var t,s,r=a.eC.get(c)
if(r!=null)return r
t=new A.L(null,null)
t.w=b
t.as=c
s=A.aa(a,t)
a.eC.set(c,s)
return s},
ei(a,b,c){var t,s=b.as+"?",r=a.eC.get(s)
if(r!=null)return r
t=A.hk(a,b,s,c)
a.eC.set(s,t)
return t},
hk(a,b,c,d){var t,s,r
if(d){t=b.w
s=!0
if(!A.ax(b))if(!(b===u.P||b===u.T))if(t!==6)s=t===7&&A.aO(b.x)
if(s)return b
else if(t===1)return u.P}r=new A.L(null,null)
r.w=6
r.x=b
r.as=c
return A.aa(a,r)},
eh(a,b,c){var t,s=b.as+"/",r=a.eC.get(s)
if(r!=null)return r
t=A.hi(a,b,s,c)
a.eC.set(s,t)
return t},
hi(a,b,c,d){var t,s
if(d){t=b.w
if(A.ax(b)||b===u.K)return b
else if(t===1)return A.bk(a,"dY",[b])
else if(b===u.P||b===u.T)return u.Q}s=new A.L(null,null)
s.w=7
s.x=b
s.as=c
return A.aa(a,s)},
hl(a,b){var t,s,r=""+b+"^",q=a.eC.get(r)
if(q!=null)return q
t=new A.L(null,null)
t.w=13
t.x=b
t.as=r
s=A.aa(a,t)
a.eC.set(r,s)
return s},
bj(a){var t,s,r,q=a.length
for(t="",s="",r=0;r<q;++r,s=",")t+=s+a[r].as
return t},
hh(a){var t,s,r,q,p,o=a.length
for(t="",s="",r=0;r<o;r+=3,s=","){q=a[r]
p=a[r+1]?"!":":"
t+=s+q+p+a[r+2].as}return t},
bk(a,b,c){var t,s,r,q=b
if(c.length>0)q+="<"+A.bj(c)+">"
t=a.eC.get(q)
if(t!=null)return t
s=new A.L(null,null)
s.w=8
s.x=b
s.y=c
if(c.length>0)s.c=c[0]
s.as=q
r=A.aa(a,s)
a.eC.set(q,r)
return r},
dq(a,b,c){var t,s,r,q,p,o
if(b.w===9){t=b.x
s=b.y.concat(c)}else{s=c
t=b}r=t.as+(";<"+A.bj(s)+">")
q=a.eC.get(r)
if(q!=null)return q
p=new A.L(null,null)
p.w=9
p.x=t
p.y=s
p.as=r
o=A.aa(a,p)
a.eC.set(r,o)
return o},
ej(a,b,c){var t,s,r="+"+(b+"("+A.bj(c)+")"),q=a.eC.get(r)
if(q!=null)return q
t=new A.L(null,null)
t.w=10
t.x=b
t.y=c
t.as=r
s=A.aa(a,t)
a.eC.set(r,s)
return s},
eg(a,b,c){var t,s,r,q,p,o=b.as,n=c.a,m=n.length,l=c.b,k=l.length,j=c.c,i=j.length,h="("+A.bj(n)
if(k>0){t=m>0?",":""
h+=t+"["+A.bj(l)+"]"}if(i>0){t=m>0?",":""
h+=t+"{"+A.hh(j)+"}"}s=o+(h+")")
r=a.eC.get(s)
if(r!=null)return r
q=new A.L(null,null)
q.w=11
q.x=b
q.y=c
q.as=s
p=A.aa(a,q)
a.eC.set(s,p)
return p},
dr(a,b,c,d){var t,s=b.as+("<"+A.bj(c)+">"),r=a.eC.get(s)
if(r!=null)return r
t=A.hj(a,b,c,s,d)
a.eC.set(s,t)
return t},
hj(a,b,c,d,e){var t,s,r,q,p,o,n,m
if(e){t=c.length
s=A.cz(t)
for(r=0,q=0;q<t;++q){p=c[q]
if(p.w===1){s[q]=p;++r}}if(r>0){o=A.au(a,b,s,0)
n=A.aL(a,c,s,0)
return A.dr(a,o,n,c!==n)}}m=new A.L(null,null)
m.w=12
m.x=b
m.y=c
m.as=d
return A.aa(a,m)},
h9(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
hf(a){var t,s,r,q,p,o,n,m=a.r,l=a.s
for(t=m.length,s=0;s<t;){r=m.charCodeAt(s)
if(r>=48&&r<=57)s=A.hb(s+1,r,m,l)
else if((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124)s=A.ed(a,s,m,l,!1)
else if(r===46)s=A.ed(a,s,m,l,!0)
else{++s
switch(r){case 44:break
case 58:l.push(!1)
break
case 33:l.push(!0)
break
case 59:l.push(A.as(a.u,a.e,l.pop()))
break
case 94:l.push(A.hl(a.u,l.pop()))
break
case 35:l.push(A.bl(a.u,5,"#"))
break
case 64:l.push(A.bl(a.u,2,"@"))
break
case 126:l.push(A.bl(a.u,3,"~"))
break
case 60:l.push(a.p)
a.p=l.length
break
case 62:A.hd(a,l)
break
case 38:A.hc(a,l)
break
case 63:q=a.u
l.push(A.ei(q,A.as(q,a.e,l.pop()),a.n))
break
case 47:q=a.u
l.push(A.eh(q,A.as(q,a.e,l.pop()),a.n))
break
case 40:l.push(-3)
l.push(a.p)
a.p=l.length
break
case 41:A.ha(a,l)
break
case 91:l.push(a.p)
a.p=l.length
break
case 93:p=l.splice(a.p)
A.ee(a.u,a.e,p)
a.p=l.pop()
l.push(p)
l.push(-1)
break
case 123:l.push(a.p)
a.p=l.length
break
case 125:p=l.splice(a.p)
A.hg(a.u,a.e,p)
a.p=l.pop()
l.push(p)
l.push(-2)
break
case 43:o=m.indexOf("(",s)
l.push(m.substring(s,o))
l.push(-4)
l.push(a.p)
a.p=l.length
s=o+1
break
default:throw"Bad character "+r}}}n=l.pop()
return A.as(a.u,a.e,n)},
hb(a,b,c,d){var t,s,r=b-48
for(t=c.length;a<t;++a){s=c.charCodeAt(a)
if(!(s>=48&&s<=57))break
r=r*10+(s-48)}d.push(r)
return a},
ed(a,b,c,d,e){var t,s,r,q,p,o,n=b+1
for(t=c.length;n<t;++n){s=c.charCodeAt(n)
if(s===46){if(e)break
e=!0}else{if(!((((s|32)>>>0)-97&65535)<26||s===95||s===36||s===124))r=s>=48&&s<=57
else r=!0
if(!r)break}}q=c.substring(b,n)
if(e){t=a.u
p=a.e
if(p.w===9)p=p.x
o=A.hp(t,p.x)[q]
if(o==null)A.aQ('No "'+q+'" in "'+A.h4(p)+'"')
d.push(A.bm(t,p,o))}else d.push(q)
return n},
hd(a,b){var t,s=a.u,r=A.ec(a,b),q=b.pop()
if(typeof q=="string")b.push(A.bk(s,q,r))
else{t=A.as(s,a.e,q)
switch(t.w){case 11:b.push(A.dr(s,t,r,a.n))
break
default:b.push(A.dq(s,t,r))
break}}},
ha(a,b){var t,s,r,q=a.u,p=b.pop(),o=null,n=null
if(typeof p=="number")switch(p){case-1:o=b.pop()
break
case-2:n=b.pop()
break
default:b.push(p)
break}else b.push(p)
t=A.ec(a,b)
p=b.pop()
switch(p){case-3:p=b.pop()
if(o==null)o=q.sEA
if(n==null)n=q.sEA
s=A.as(q,a.e,p)
r=new A.bV()
r.a=t
r.b=o
r.c=n
b.push(A.eg(q,s,r))
return
case-4:b.push(A.ej(q,b.pop(),t))
return
default:throw A.f(A.bt("Unexpected state under `()`: "+A.i(p)))}},
hc(a,b){var t=b.pop()
if(0===t){b.push(A.bl(a.u,1,"0&"))
return}if(1===t){b.push(A.bl(a.u,4,"1&"))
return}throw A.f(A.bt("Unexpected extended operation "+A.i(t)))},
ec(a,b){var t=b.splice(a.p)
A.ee(a.u,a.e,t)
a.p=b.pop()
return t},
as(a,b,c){if(typeof c=="string")return A.bk(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.he(a,b,c)}else return c},
ee(a,b,c){var t,s=c.length
for(t=0;t<s;++t)c[t]=A.as(a,b,c[t])},
hg(a,b,c){var t,s=c.length
for(t=2;t<s;t+=3)c[t]=A.as(a,b,c[t])},
he(a,b,c){var t,s,r=b.w
if(r===9){if(c===0)return b.x
t=b.y
s=t.length
if(c<=s)return t[c-1]
c-=s
b=b.x
r=b.w}else if(c===0)return b
if(r!==8)throw A.f(A.bt("Indexed base must be an interface type"))
t=b.y
if(c<=t.length)return t[c-1]
throw A.f(A.bt("Bad index "+c+" for "+b.i(0)))},
iN(a,b,c){var t,s=b.d
if(s==null)s=b.d=new Map()
t=s.get(c)
if(t==null){t=A.r(a,b,null,c,null)
s.set(c,t)}return t},
r(a,b,c,d,e){var t,s,r,q,p,o,n,m,l,k,j
if(b===d)return!0
if(A.ax(d))return!0
t=b.w
if(t===4)return!0
if(A.ax(b))return!1
if(b.w===1)return!0
s=t===13
if(s)if(A.r(a,c[b.x],c,d,e))return!0
r=d.w
q=u.P
if(b===q||b===u.T){if(r===7)return A.r(a,b,c,d.x,e)
return d===q||d===u.T||r===6}if(d===u.K){if(t===7)return A.r(a,b.x,c,d,e)
return t!==6}if(t===7){if(!A.r(a,b.x,c,d,e))return!1
return A.r(a,A.dm(a,b),c,d,e)}if(t===6)return A.r(a,q,c,d,e)&&A.r(a,b.x,c,d,e)
if(r===7){if(A.r(a,b,c,d.x,e))return!0
return A.r(a,b,c,A.dm(a,d),e)}if(r===6)return A.r(a,b,c,q,e)||A.r(a,b,c,d.x,e)
if(s)return!1
q=t!==11
if((!q||t===12)&&d===u.Z)return!0
p=t===10
if(p&&d===u.J)return!0
if(r===12){if(b===u.g)return!0
if(t!==12)return!1
o=b.y
n=d.y
m=o.length
if(m!==n.length)return!1
c=c==null?o:o.concat(c)
e=e==null?n:n.concat(e)
for(l=0;l<m;++l){k=o[l]
j=n[l]
if(!A.r(a,k,c,j,e)||!A.r(a,j,e,k,c))return!1}return A.ev(a,b.x,c,d.x,e)}if(r===11){if(b===u.g)return!0
if(q)return!1
return A.ev(a,b,c,d,e)}if(t===8){if(r!==8)return!1
return A.hV(a,b,c,d,e)}if(p&&r===10)return A.i0(a,b,c,d,e)
return!1},
ev(a2,a3,a4,a5,a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1
if(!A.r(a2,a3.x,a4,a5.x,a6))return!1
t=a3.y
s=a5.y
r=t.a
q=s.a
p=r.length
o=q.length
if(p>o)return!1
n=o-p
m=t.b
l=s.b
k=m.length
j=l.length
if(p+k<o+j)return!1
for(i=0;i<p;++i){h=r[i]
if(!A.r(a2,q[i],a6,h,a4))return!1}for(i=0;i<n;++i){h=m[i]
if(!A.r(a2,q[p+i],a6,h,a4))return!1}for(i=0;i<j;++i){h=m[n+i]
if(!A.r(a2,l[i],a6,h,a4))return!1}g=t.c
f=s.c
e=g.length
d=f.length
for(c=0,b=0;b<d;b+=3){a=f[b]
for(;;){if(c>=e)return!1
a0=g[c]
c+=3
if(a<a0)return!1
a1=g[c-2]
if(a0<a){if(a1)return!1
continue}h=f[b+1]
if(a1&&!h)return!1
h=g[c-1]
if(!A.r(a2,f[b+2],a6,h,a4))return!1
break}}while(c<e){if(g[c+1])return!1
c+=3}return!0},
hV(a,b,c,d,e){var t,s,r,q,p,o=b.x,n=d.x
while(o!==n){t=a.tR[o]
if(t==null)return!1
if(typeof t=="string"){o=t
continue}s=t[n]
if(s==null)return!1
r=s.length
q=r>0?new Array(r):v.typeUniverse.sEA
for(p=0;p<r;++p)q[p]=A.bm(a,b,s[p])
return A.eo(a,q,null,c,d.y,e)}return A.eo(a,b.y,null,c,d.y,e)},
eo(a,b,c,d,e,f){var t,s=b.length
for(t=0;t<s;++t)if(!A.r(a,b[t],d,e[t],f))return!1
return!0},
i0(a,b,c,d,e){var t,s=b.y,r=d.y,q=s.length
if(q!==r.length)return!1
if(b.x!==d.x)return!1
for(t=0;t<q;++t)if(!A.r(a,s[t],c,r[t],e))return!1
return!0},
aO(a){var t=a.w,s=!0
if(!(a===u.P||a===u.T))if(!A.ax(a))if(t!==6)s=t===7&&A.aO(a.x)
return s},
ax(a){var t=a.w
return t===2||t===3||t===4||t===5||a===u.X},
em(a,b){var t,s,r=Object.keys(b),q=r.length
for(t=0;t<q;++t){s=r[t]
a[s]=b[s]}},
cz(a){return a>0?new Array(a):v.typeUniverse.sEA},
L:function L(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
bV:function bV(){this.c=this.b=this.a=null},
cx:function cx(a){this.a=a},
bU:function bU(){},
bi:function bi(a){this.a=a},
ef(a,b,c){return 0},
cw:function cw(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
di(a,b,c){return b.h("@<0>").G(c).h("e3<1,2>").a(A.iE(a,new A.ag(b.h("@<0>").G(c).h("ag<1,2>"))))},
b_(a,b){return new A.ag(a.h("@<0>").G(b).h("ag<1,2>"))},
dj(a){var t,s
if(A.dG(a))return"{...}"
t=new A.ap("")
try{s={}
B.b.m($.G,a)
t.a+="{"
s.a=!0
a.P(0,new A.cf(s,t))
t.a+="}"}finally{if(0>=$.G.length)return A.b($.G,-1)
$.G.pop()}s=t.a
return s.charCodeAt(0)==0?s:s},
a6:function a6(){},
E:function E(){},
cf:function cf(a,b){this.a=a
this.b=b},
aH:function aH(){},
ia(a,b){var t,s,r,q=null
try{q=JSON.parse(a)}catch(s){t=A.eU(s)
r=A.c8(String(t),null)
throw A.f(r)}r=A.cE(q)
return r},
cE(a){var t
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.bW(a,Object.create(null))
for(t=0;t<a.length;++t)a[t]=A.cE(a[t])
return a},
e2(a,b,c){return new A.aZ(a,b)},
hB(a){return a.ak()},
h7(a,b){return new A.cr(a,[],A.iA())},
h8(a,b,c){var t,s=new A.ap(""),r=A.h7(s,b)
r.a3(a)
t=s.a
return t.charCodeAt(0)==0?t:t},
bW:function bW(a,b){this.a=a
this.b=b
this.c=null},
bX:function bX(a){this.a=a},
bw:function bw(){},
by:function by(){},
aZ:function aZ(a,b){this.a=a
this.b=b},
bH:function bH(a,b){this.a=a
this.b=b},
cb:function cb(){},
cd:function cd(a){this.b=a},
cc:function cc(a){this.a=a},
cs:function cs(){},
ct:function ct(a,b){this.a=a
this.b=b},
cr:function cr(a,b,c){this.c=a
this.a=b
this.b=c},
aN(a){var t=A.h0(a,null)
if(t!=null)return t
throw A.f(A.c8(a,null))},
bp(a){var t=A.bN(a)
if(t!=null)return t
throw A.f(A.c8("Invalid double",a))},
a7(a,b,c,d){var t,s=c?J.fO(a,d):J.fN(a,d)
if(a!==0&&b!=null)for(t=0;t<s.length;++t)s[t]=b
return s},
fT(a,b,c){var t,s,r=A.m([],c.h("j<0>"))
for(t=a.length,s=0;s<a.length;a.length===t||(0,A.aP)(a),++s)B.b.m(r,c.a(a[s]))
r.$flags=1
return r},
fU(a,b,c){var t=A.aG(a,c)
return t},
aG(a,b){var t,s
if(Array.isArray(a))return A.m(a.slice(0),b.h("j<0>"))
t=A.m([],b.h("j<0>"))
for(s=J.dc(a);s.l();)B.b.m(t,s.gp())
return t},
a(a,b){return new A.af(a,A.e1(a,!1,b,!1,!1,""))},
h3(a){return A.c1(A.p(a))},
e9(a,b,c){var t=J.dc(b)
if(!t.l())return a
if(c.length===0){do a+=A.i(t.gp())
while(t.l())}else{a+=A.i(t.gp())
while(t.l())a=a+c+A.i(t.gp())}return a},
c4(a,b,c){var t=A.h1(a,b,c,0,0,0,0,0,!1)
return new A.V(t==null?new A.c5(a,b,c,0,0,0,0,0).$0():t,0,!1)},
fK(a){var t=Math.abs(a),s=a<0?"-":""
if(t>=1000)return""+a
if(t>=100)return s+"0"+t
if(t>=10)return s+"00"+t
return s+"000"+t},
dX(a){if(a>=100)return""+a
if(a>=10)return"0"+a
return"00"+a},
bz(a){if(a>=10)return""+a
return"0"+a},
bA(a){if(typeof a=="number"||A.dx(a)||a==null)return J.a1(a)
if(typeof a=="string")return JSON.stringify(a)
return A.e6(a)},
bt(a){return new A.bs(a)},
dd(a){return new A.a2(!1,null,null,a)},
fB(a,b,c){return new A.a2(!0,a,b,c)},
dk(a,b){return new A.b4(null,null,!0,a,b,"Value not in range")},
X(a,b,c,d,e){return new A.b4(b,c,!0,a,d,"Invalid value")},
e7(a,b,c){if(0>a||a>c)throw A.f(A.X(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.f(A.X(b,a,c,"end",null))
return b}return c},
h2(a,b){if(a<0)throw A.f(A.X(a,0,null,b,null))
return a},
dZ(a,b,c,d){return new A.bB(b,!0,a,d,"Index out of range")},
dp(a){return new A.ba(a)},
h5(a){return new A.b8(a)},
a4(a){return new A.bx(a)},
c8(a,b){return new A.c7(a,b)},
fM(a,b,c){var t,s
if(A.dG(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}t=A.m([],u.s)
B.b.m($.G,a)
try{A.i4(a,t)}finally{if(0>=$.G.length)return A.b($.G,-1)
$.G.pop()}s=A.e9(b,u.V.a(t),", ")+c
return s.charCodeAt(0)==0?s:s},
df(a,b,c){var t,s
if(A.dG(a))return b+"..."+c
t=new A.ap(b)
B.b.m($.G,a)
try{s=t
s.a=A.e9(s.a,a,", ")}finally{if(0>=$.G.length)return A.b($.G,-1)
$.G.pop()}t.a+=c
s=t.a
return s.charCodeAt(0)==0?s:s},
i4(a,b){var t,s,r,q,p,o,n,m=a.gt(a),l=0,k=0
for(;;){if(!(l<80||k<3))break
if(!m.l())return
t=A.i(m.gp())
B.b.m(b,t)
l+=t.length+2;++k}if(!m.l()){if(k<=5)return
if(0>=b.length)return A.b(b,-1)
s=b.pop()
if(0>=b.length)return A.b(b,-1)
r=b.pop()}else{q=m.gp();++k
if(!m.l()){if(k<=4){B.b.m(b,A.i(q))
return}s=A.i(q)
if(0>=b.length)return A.b(b,-1)
r=b.pop()
l+=s.length+2}else{p=m.gp();++k
for(;m.l();q=p,p=o){o=m.gp();++k
if(k>100){for(;;){if(!(l>75&&k>3))break
if(0>=b.length)return A.b(b,-1)
l-=b.pop().length+2;--k}B.b.m(b,"...")
return}}r=A.i(q)
s=A.i(p)
l+=s.length+r.length+4}}if(k>b.length+2){l+=5
n="..."}else n=null
for(;;){if(!(l>80&&b.length>3))break
if(0>=b.length)return A.b(b,-1)
l-=b.pop().length+2
if(n==null){l+=5
n="..."}}if(n!=null)B.b.m(b,n)
B.b.m(b,r)
B.b.m(b,s)},
e4(a,b,c,d){var t
if(B.f===c){t=B.d.gD(a)
b=J.a0(b)
return A.dn(A.a8(A.a8($.d9(),t),b))}if(B.f===d){t=B.d.gD(a)
b=J.a0(b)
c=J.a0(c)
return A.dn(A.a8(A.a8(A.a8($.d9(),t),b),c))}t=B.d.gD(a)
b=J.a0(b)
c=J.a0(c)
d=J.a0(d)
d=A.dn(A.a8(A.a8(A.a8(A.a8($.d9(),t),b),c),d))
return d},
c5:function c5(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
V:function V(a,b,c){this.a=a
this.b=b
this.c=c},
cp:function cp(){},
o:function o(){},
bs:function bs(a){this.a=a},
b9:function b9(){},
a2:function a2(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
b4:function b4(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
bB:function bB(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
ba:function ba(a){this.a=a},
b8:function b8(a){this.a=a},
bx:function bx(a){this.a=a},
b7:function b7(){},
cq:function cq(a){this.a=a},
c7:function c7(a,b){this.a=a
this.b=b},
e:function e(){},
b1:function b1(){},
l:function l(){},
ap:function ap(a){this.a=a},
aM(a){var t,s,r
if(a==null)return null
t=A.a("[^\\d.]",!0)
s=A.d(a,t,"")
if(s.length===0)return null
r=A.bN(s)
return r!=null&&isFinite(r)?r:null},
es(a){var t,s=A.a("[\\d][\\d.,]*",!0).v(a)
if(s==null)t=null
else{t=s.b
if(0>=t.length)return A.b(t,0)
t=A.aM(t[0])}return t},
eA(a){var t,s=A.a("^\\s*(\\d[\\d.,]*)",!0).v(a)
if(s==null)t=null
else{t=s.b
if(1>=t.length)return A.b(t,1)
t=A.aM(t[1])}return t},
eG(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=A.eL(a)
if(e.length===0)return B.m
for(t=$.fm(),s=0;s<4;++s){r=t[s].v(e)
if(r!=null){q=r.b
if(1>=q.length)return A.b(q,1)
p=A.aM(q[1])
if(2>=q.length)return A.b(q,2)
o=A.aM(q[2])
if(p!=null&&o!=null){t=p<o
q=t?p:o
return new A.H(B.q,f,f,f,new A.c3(q,t?o:p))}}}t=A.dB(e)==null
n=!t?A.dH(e):e
m=A.d3(n)
if(t){t=$.fg()
t=t.b.test(e)}else t=!0
if(t){l=A.bq(e,b)
if(l!=null){t=A.eA(e)
q=A.d3(e)
return new A.H(B.e,B.c.C(l*100)/100,t,q,f)}}if(m!=null){l=A.bq(n,b)
if(l!=null){k=A.eA(n)
if(k==null)k=A.es(n)
return new A.H(B.e,B.c.C(l*100)/100,k,m,f)}k=A.es(n)
if(k!=null)return new A.H(B.l,f,k,m,f)
return B.m}j=$.fa().v(n)
if(j!=null){t=j.b
if(1>=t.length)return A.b(t,1)
k=A.aM(t[1])
if(2>=t.length)return A.b(t,2)
t=t[2]
t.toString
i=A.bq(t,b)
if(k!=null&&i!=null)return new A.H(B.e,B.c.C(k*i*100)/100,k,f,f)}h=$.fd().v(n)
if(h!=null){t=h.b
if(1>=t.length)return A.b(t,1)
k=A.aM(t[1])
if(2>=t.length)return A.b(t,2)
t=t[2]
t.toString
l=A.bq(t,b)
if(k!=null&&l!=null)return new A.H(B.e,B.c.C(l*100)/100,k,f,f)}g=A.ib(n)
if(g!=null)return new A.H(B.l,f,g.a,g.b,f)
l=A.bq(n,b)
if(l!=null)return new A.H(B.e,B.c.C(l*100)/100,f,f,f)
return B.m},
ib(a){var t,s,r,q,p=null,o=$.fc().v(a)
if(o==null)return p
t=o.b
if(2>=t.length)return A.b(t,2)
s=t[2]
s.toString
r=A.a("^(?:de|of)\\b",!1)
if(r.b.test(s))return p
r=A.a("[+\\-*/\xd7]",!0)
if(!r.b.test(s)){r=A.a("\\d",!0)
s=r.b.test(s)}else s=!0
if(s)return p
if(A.d3(a)==null)return p
if(1>=t.length)return A.b(t,1)
q=A.aM(t[1])
if(q==null)return p
return new A.bh(q,A.d3(a))},
c3:function c3(a,b){this.a=a
this.b=b},
aA:function aA(a,b){this.a=a
this.b=b},
H:function H(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
aK(a){var t=A.d(a.toLowerCase(),"\xe1","a")
t=A.d(t,"\xe9","e")
t=A.d(t,"\xed","i")
t=A.d(t,"\xf3","o")
t=A.d(t,"\xfa","u")
return A.d(t,"\xfc","u")},
hA(a,b){var t=A.a("(?:^|[^a-z0-9\xf1])"+A.c1(A.aK(b))+"(?![a-z0-9\xf1])",!0)
return t.b.test(a)},
eF(a){var t=A.aK(a),s=A.a("#\\S+",!0)
t=A.d(t,s," ")
s=A.a("[^a-z0-9\xf1\\s]",!0)
t=A.d(t,s," ")
s=A.a("\\s+",!0)
return B.a.B(A.d(t,s," "))},
iK(a){var t=A.eF(a)
if(t.length===0)return!1
return B.b.X(B.aT,new A.d4(t))},
i6(a){var t,s,r,q,p,o,n,m,l,k
if(a.length===0)return null
for(t=null,s=0,r=0;r<10;++r){q=B.x[r]
for(p=q.e,o=p.length,n=0;n<o;++n){m=p[n]
l=m.length
if(l>s){k=A.d(m.toLowerCase(),"\xe1","a")
k=A.d(k,"\xe9","e")
k=A.d(k,"\xed","i")
k=A.d(k,"\xf3","o")
k=A.d(k,"\xfa","u")
k=A.a("(?:^|[^a-z0-9\xf1])"+A.c1(A.d(k,"\xfc","u"))+"(?![a-z0-9\xf1])",!0)
k=k.b.test(a)}else k=!1
if(k){s=l
t=q}}}return t},
iv(a,b){var t,s,r,q,p,o=A.a("#([A-Za-z\\u00c0-\\u024f][\\w\\u00c0-\\u024f-]*)",!0).v(a)
if(o==null)t=null
else{s=o.b
if(1>=s.length)return A.b(s,1)
t=s[1]}if(t!=null){r=$.f6().n(0,A.aK(t))
if(r!=null)return r
if(0>=t.length)return A.b(t,0)
q=t[0].toUpperCase()+B.a.E(t,1)
return new A.t("tag:"+A.aK(t),q,q,B.n)}if(b)return B.u
p=A.eF(a)
s=A.i6(p)
return s==null?B.v:s},
t:function t(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.e=d},
d4:function d4(a){this.a=a},
az(){var t=B.o.n(0,$.dV.toUpperCase())
return t==null?B.t:t},
iS(a){var t,s
if(a==null)return A.az()
t=B.a.B(a).toUpperCase()
if(t.length===0)return A.az()
s=B.o.n(0,t)
return s==null?new A.h(t,t,2):s},
iC(a){if(a.a===A.az().a&&B.a.af(a.b,"$"))return"$"
return a.b},
iY(a){return null},
dB(a){var t,s,r,q,p,o,n
if(a.length===0)return null
t=$.dK().v(a)
if(t!=null){s=t.b
if(1>=s.length)return A.b(s,1)
return s[1].toUpperCase()}for(r=0;r<11;++r){q=B.w[r]
s=q[0]
if(A.eO(a,s,0))return q[1]}p=$.dN().v(a)
if(p!=null){s=p.b
if(0>=s.length)return A.b(s,0)
s=s[0]
s.toString
if(s==="$")s=B.a.af(A.az().b,"$")?A.az().a:"USD"
else s=B.A.n(0,s)
return s}o=$.f7().v(a)
if(o!=null){s=o.b
if(1>=s.length)return A.b(s,1)
n=s[1].toLowerCase()
if(B.a.a5(n,"peso"))return A.az().a==="USD"||!B.a.af(A.az().b,"$")?null:A.az().a
return B.y.n(0,n)}return null},
dH(a){var t,s,r,q
for(t=u.s,s=a,r=0;r<11;++r)s=B.b.L(A.m(s.split(B.w[r][0]),t),"")
t=$.dK()
t=A.d(s,t,"")
q=$.dN()
s=A.d(t,q,"")
t=A.a("\\s+",!0)
return B.a.B(A.d(s,t," "))},
h:function h(a,b,c){this.a=a
this.b=b
this.c=c},
iw(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
$.de=b
$.dU=b==="es"
$.dV="USD"
t=u.N
s=J.fv(u.j.a(B.r.aX(a,null)),t)
r=A.m([],u.D)
for(q=s.a,p=J.br(q),o=s.$ti.y[1],n=0;n<p.gj(q);++n)r.push(new A.am(""+n,B.h,o.a(p.n(q,n))))
m=A.ix(new A.cg("n","n",r,0),A.b_(t,u.c))
l=new A.d2(m)
r=A.m([],u.d)
for(k=m.c,j=k.length,i=m.b,h=i.length,g=u.X,n=0;n<p.gj(q);++n){f=A.iO(m,n,!0)
if(!(n<j))return A.b(k,n)
e=k[n]
if(!(n<h))return A.b(i,n)
r.push(A.di(["value",f.a,"income",e,"total",i[n],"category",A.iv(o.a(p.n(q,n)),k[n]).a],t,g))}return B.r.aZ(A.di(["lines",r,"spent",l.$1(m.x),"income",l.$1(m.y),"balance",l.$1(m.z)],t,g),null)},
iP(){var t,s=new A.d5()
if(typeof s=="function")A.aQ(A.dd("Attempting to rewrap a JS function."))
t=function(a,b){return function(c,d){return a(b,c,d,arguments.length)}}(A.hz,s)
t[$.dJ()]=s
v.G.notelinkCompute=t},
d2:function d2(a){this.a=a},
d5:function d5(){},
fL(){return new A.c6(A.b_(u.N,u.i))},
eR(a){var t,s,r,q=A.a("^\\s*total\\b(.*)$",!1).v(a)
if(q==null)return null
t=q.b
if(1>=t.length)return A.b(t,1)
t=t[1]
t.toString
s=B.a.B(t)
if(s.length===0)return""
t=A.a("\\d",!0)
if(!t.b.test(s))return null
r=A.ii(A.dH(s))
t=A.a("[a-z]",!1)
if(t.b.test(r))return null
return s},
iM(a){var t,s=A.a("^\\s*\\+",!0)
if(s.b.test(a))return!0
s=A.a("^\\s*[-\u2212\u2013\u2014?]",!0)
if(s.b.test(a))return!1
s=A.a("^\\s*\\/\\/",!0)
if(s.b.test(a))return!1
s=A.a("\\btotal\\b",!1)
if(s.b.test(a))return!1
s=A.a("\\d",!0)
t=A.eM(a)
if(!s.b.test(t))return!1
return A.iK(a)},
eL(a){var t,s=A.a("(^|\\s)#[A-Za-z\\u00c0-\\u024f][\\w\\u00c0-\\u024f-]*",!0),r=A.iX(A.eM(B.a.B(A.d(a,s," "))))
s=$.fi()
s=A.d(r,s," ")
t=$.fj()
r=A.d(s,t," ")
s=A.a("[ \\t]+",!0)
return B.a.B(A.d(r,s," "))},
iQ(a){var t,s=A.a("^\\s*total\\s+([a-z]+)\\s*$",!1).v(a)
if(s==null)return null
t=s.b
if(1>=t.length)return A.b(t,1)
switch(t[1].toLowerCase()){case"gasto":case"gastos":case"spent":case"expense":case"expenses":return"spent"
case"ingreso":case"ingresos":case"income":return"income"
case"balance":return"balance"}return null},
i9(a){var t,s,r,q=A.a("[\xd7\u2715]",!0)
q=A.d(a,q,"*")
q=A.d(q,"\xf7","/")
t=A.a("[\u2212\u2013\u2014]",!0)
s=u.L
r=u.A
return A.eE(A.w(A.w(A.d(q,t,"-"),A.a("(?<=\\d)\\s*[xX]\\s*(?=[\\d(])",!0),r.a(s.a(new A.cM())),null),A.a("\\bx\\b",!1),r.a(s.a(new A.cN())),null))},
eE(a){var t=null,s=u.L,r=u.A
return A.w(A.w(A.w(A.w(A.w(a,A.a("(?<=[\\d)])\\s+(?:dividido\\s+(?:entre|por|en)|divided\\s+by|entre|between)\\s+(?=[\\d(])",!1),r.a(s.a(new A.cW())),t),A.a("(?<=[\\d)])\\s+(?:por|times)\\s+(?=[\\d(])",!1),r.a(s.a(new A.cX())),t),A.a("(?<=[\\d)])\\s+(?:menos|minus)\\s+",!1),r.a(s.a(new A.cY())),t),A.a("(?<=[\\d)])\\s+(?:y|and|m[a\xe1]s|plus)\\s+",!1),r.a(s.a(new A.cZ())),t),A.a("(?<=[\\d)])\\s*[,;]\\s+(?=[A-Za-z\\u00c0-\\u024f\\d])",!0),r.a(s.a(new A.d_())),t)},
dt(a){if(a===B.c.aG(a)&&Math.abs(a)<1e21)return B.d.i(B.c.aj(a))
return B.c.i(a)},
hG(a){return A.w(a,$.dL(),u.A.a(u.L.a(new A.cH())),null)},
ii(a){return A.w(a,$.dL(),u.A.a(u.L.a(new A.cR())),null)},
ij(a){var t,s,r,q,p
for(t=u.L,s=u.A,r=a,q="";r!==q;q=r,r=p)p=A.w(r,A.a("(\\d),(\\d)",!0),s.a(t.a(new A.cS())),null)
return r},
du(a){return A.w(a,A.a("[.*+?^${}()|\\[\\]\\\\]",!0),u.A.a(u.L.a(new A.cG())),null)},
iT(a,b){var t,s,r,q,p,o,n,m,l,k,j="^total\\b",i=B.a.B(a)
if(i.length===0)return new A.N("","")
t=A.q(b).h("C<1>")
s=A.aG(new A.C(b,t),t.h("e.E"))
B.b.W(s,new A.d6())
r=new A.d8(i)
t=A.a(j,!1)
if(t.b.test(i))return new A.N(i,B.b.gY(B.a.T(i,A.a("\\s+",!0))))
t=s.length
p=0
for(;;){if(!(p<s.length)){q=null
break}o=s[p]
if(r.$1(o)){q=o
break}s.length===t||(0,A.aP)(s);++p}if(q!=null){n=B.a.E(i,q.length)
t=A.a("^\\s*[+\\-*/\u2212\u2013\u2014]",!0)
if(t.b.test(n))return new A.N(i,B.b.gY(B.a.T(i,A.a("\\s+",!0))))}m=A.hI(i)
if(m===-1){l=B.a.B(B.a.a2(i,A.a("^\\+(?=\\s*[A-Za-z\\u00c0-\\u024f])",!0),""))
t=A.a(j,!1)
if(t.b.test(l)||B.b.X(s,new A.d7(l)))return new A.N(i,B.b.gY(B.a.T(l,A.a("\\s+",!0))))
return new A.N("",i)}t=A.a("^[+\\-\u2212\u2013\u2014\\s]+$",!0)
k=B.a.u(i,0,m)
if(t.b.test(k))return new A.N(i,"")
t=B.a.B(k)
return new A.N(B.a.B(B.a.E(i,m)),t)},
hI(a){var t,s,r
for(t=a.length,s=0;s<t;++s){r=a[s]
if(0>=r.length)return A.b(r,0)
if(r.charCodeAt(0)>=48&&r.charCodeAt(0)<=57||r==="(")return s}return-1},
iq(a){var t,s,r,q,p,o,n,m=A.m([],u._)
for(t=a.length,s=0;s<t;){if(!(s>=0))return A.b(a,s)
r=a[s]
if(r===" "||r==="\t"){++s
continue}if(r==="("){B.b.m(m,B.c0);++s
continue}if(r===")"){B.b.m(m,B.c1);++s
continue}if(r==="+"||r==="-"||r==="*"||r==="/"){B.b.m(m,new A.at(B.k,0,r));++s
continue}if(0>=r.length)return A.b(r,0)
if(r.charCodeAt(0)>=48&&r.charCodeAt(0)<=57||r==="."){q=s
p=0
for(;;){if(q<t){o=a[q]
if(0>=o.length)return A.b(o,0)
o=o.charCodeAt(0)>=48&&o.charCodeAt(0)<=57||o==="."}else o=!1
if(!o)break
if(!(q<t))return A.b(a,q)
if(a[q]===".")++p;++q}if(p>1)return null
n=A.bN(B.a.u(a,s,q))
if(n==null||!isFinite(n))return null
B.b.m(m,new A.at(B.C,n,""))
s=q
continue}return null}return m},
hE(a){var t,s=A.iq(a)
if(s==null||s.length===0)return null
t=new A.cu(s).b3()
if(t==null||!isFinite(t))return null
return t},
il(a,b){var t,s,r,q,p,o,n,m="\\btotal\\b",l=A.a(m,!1)
if(l.b.test(a)){if(b.a==null)return null
t=A.w(a,A.a(m,!1),u.A.a(u.L.a(new A.cT(b))),null)}else t=a
l=b.b
s=A.q(l).h("C<1>")
r=A.aG(new A.C(l,s),s.h("e.E"))
B.b.W(r,new A.cU())
for(l=r.length,s=u.L,q=u.A,p=0;p<r.length;r.length===l||(0,A.aP)(r),++p){o=r[p]
if(o.length===0)continue
n=A.a("\\b"+A.du(o)+"\\b",!1)
if(n.b.test(t))t=A.w(t,n,q.a(s.a(new A.cV(b,o))),null)}return t},
dv(a,b){var t,s,r,q,p,o,n,m,l=null,k=A.hG(A.dH(A.ij(A.i9(A.iu(a)))))
if(k.length===0)return l
t=A.a("^(-?\\d+(?:\\.\\d+)?)\\s*%\\s*(of|de)\\s+(.+)$",!1).v(k)
if(t!=null){s=t.b
if(1>=s.length)return A.b(s,1)
r=s[1]
r.toString
r=A.bp(r)
if(3>=s.length)return A.b(s,3)
s=s[3]
s.toString
q=A.dv(s,b)
if(q==null)return l
return r/100*q}s=A.a("^-?\\d+(?:\\.\\d+)?\\s*%$",!0)
if(s.b.test(k))return A.bp(A.d(k,"%",""))/100
p=A.a("^(.*)([+\\-*/])\\s*(\\d+(?:\\.\\d+)?)\\s*%\\s*$",!0).v(k)
if(p!=null){s=p.b
if(1>=s.length)return A.b(s,1)
r=s[1]
r.toString
o=A.dv(r,b)
if(o==null)return l
if(3>=s.length)return A.b(s,3)
r=s[3]
r.toString
n=A.bp(r)/100
if(2>=s.length)return A.b(s,2)
switch(s[2]){case"+":return o+o*n
case"-":return o-o*n
case"*":return o*n
case"/":if(n===0)return l
return o/n
default:return l}}m=A.il(k,b)
if(m==null)return l
s=A.a("^[\\d+\\-*/().\\s]+$",!0)
if(!s.b.test(m))return l
return A.hE(m)},
hX(a,b,c){var t,s=a.toLowerCase()
if(B.bx.q(0,s)||B.by.q(0,s))return!1
if($.da().a0(a.toLowerCase()))return!1
if(!c)for(t=b.b,t=new A.ai(t,t.r,t.e,A.q(t).h("ai<1>"));t.l();)if(B.b.q(B.a.T(t.d.toLowerCase(),A.a("\\s+",!0)),s))return!1
return!0},
eD(a,b,c){return A.w(a,$.fb(),u.A.a(u.L.a(new A.cQ(b,c))),null)},
ih(a){var t
if(B.a.q(a,"%"))return a
t=A.a("\\b(?:de|of)\\b",!1)
return A.d(a,t," ")},
hF(a,b){var t,s,r
for(t=a;;t=r){s=A.dv(t,b)
if(s!=null)return s
r=A.eD(t,b,!1)
if(r===t)r=A.eD(t,b,!0)
if(r===t)r=A.ih(t)
if(r===t)return null}},
hJ(a){var t=a.toLowerCase()
if(B.a.a5(t,"mitad")||t==="half")return 2
if(B.a.a5(t,"ter")||t==="third")return 3
return 4},
bq(a,b){var t,s,r,q,p,o,n=null
if(B.a.B(a).length===0)return n
t=A.a("^\\s*\\/\\/",!0)
if(t.b.test(a))return n
t=A.a("^\\s*\\?",!0)
s=A.eE(A.eL(t.b.test(a)?B.a.a2(a,A.a("^\\s*\\?\\s?",!0),""):a))
r=$.f9().v(s)
if(r!=null){t=A.a("\\d",!0)
t=t.b.test(s)}else t=!1
if(t){t=r.b
if(1>=t.length)return A.b(t,1)
q=t[1]
q.toString
p=A.hJ(q)
t=B.a.b4(s,t.index,r.gI()," ")
q=A.a("\\s+",!0)
s=B.a.B(A.d(t,q," "))}else p=1
t=A.iT(s,b.b).a
if(t.length===0)return n
o=A.hF(t,b)
if(o==null||!isFinite(o))return n
return B.c.C(o/p*100)/100},
eu(a){var t,s,r,q,p,o,n=a.split("."),m=n.length
if(0>=m)return A.b(n,0)
t=n[0]
s=$.dU
r=s?".":","
q=s?",":"."
for(s=t.length,p=0,o="";p<s;++p){if(p>0&&B.d.V(s-p,3)===0)o+=r
o+=t[p]}m=m>1?o+(q+n[1]):o
return m.charCodeAt(0)==0?m:m},
eJ(a,b,c){var t=A.iS(b),s=A.eu(B.c.al(Math.abs(a),t.c)),r=a<0?"\u2212":""
return A.iC(t)+r+s},
dE(a){var t=B.c.C(a*100)/100
return A.eu(t===(t<0?Math.ceil(t):Math.floor(t))?B.d.i(B.c.aj(t)):B.c.al(t,2))},
c6:function c6(a){this.a=null
this.b=a},
cM:function cM(){},
cN:function cN(){},
cW:function cW(){},
cX:function cX(){},
cY:function cY(){},
cZ:function cZ(){},
d_:function d_(){},
cH:function cH(){},
cR:function cR(){},
cS:function cS(){},
cG:function cG(){},
d6:function d6(){},
d8:function d8(a){this.a=a},
d7:function d7(a){this.a=a},
aJ:function aJ(a,b){this.a=a
this.b=b},
at:function at(a,b,c){this.a=a
this.b=b
this.c=c},
cu:function cu(a){this.a=a
this.b=0},
cT:function cT(a){this.a=a},
cU:function cU(){},
cV:function cV(a,b){this.a=a
this.b=b},
cQ:function cQ(a,b){this.a=a
this.b=b},
c_(a,b,c){var t
if(b<1||b>12||c<1||c>31)return null
t=A.c4(a,b,c)
if(A.bK(t)!==b)return null
return t},
dz(a,b,c){var t,s,r,q=A.c_(A.b3(c),a,b)
if(q==null)return null
t=A.c4(A.b3(c),A.bK(c),A.cl(c))
s=q.a
r=t.a
if(s<=r)t=s===r&&q.b>t.b
else t=!0
return t?A.c_(A.b3(c)-1,a,b):q},
hO(a,b,c){var t=A.a("\\d",!0),s=B.a.u(a,0,b),r=B.a.E(a,c)
return t.b.test(s+r)},
iF(a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=null,a2=new A.V(Date.now(),0,!1),a3=$.fn().v(a4)
if(a3!=null){t=a3.b
if(0>=t.length)return A.b(t,0)
s=t[0].toLowerCase()
if(s==="hoy"||s==="today")r=0
else r=s==="ayer"||s==="yesterday"?1:2
A.c4(A.b3(a2),A.bK(a2),A.cl(a2)).an(0-864e8*r)
return new A.ah(t.index,a3.gI())}q=$.f8().v(a4)
if(q!=null){t=q.b
if(1>=t.length)return A.b(t,1)
p=t[1]
p.toString
o=A.aN(p)
if(2>=t.length)return A.b(t,2)
p=B.p.n(0,t[2].toLowerCase())
p.toString
if(3>=t.length)return A.b(t,3)
n=t[3]
if(n!=null){n=n
n.toString
m=A.aN(n)}else m=a1
if((m!=null?A.c_(m,p,o):A.dz(p,o,a2))!=null)return new A.ah(t.index,q.gI())}l=$.fh().v(a4)
if(l!=null){t=l.b
if(1>=t.length)return A.b(t,1)
p=B.p.n(0,t[1].toLowerCase())
p.toString
if(2>=t.length)return A.b(t,2)
n=t[2]
n.toString
o=A.aN(n)
if(3>=t.length)return A.b(t,3)
n=t[3]
if(n!=null){n=n
n.toString
m=A.aN(n)}else m=a1
if((m!=null?A.c_(m,p,o):A.dz(p,o,a2))!=null&&A.hO(a4,t.index,l.gI()))return new A.ah(t.index,l.gI())}for(t=$.fp().N(0,a4),t=new A.aq(t.a,t.b,t.c),p=u.F;t.l();){k=t.d
n=(k==null?p.a(k):k).b
j=n.index
i=j+n[0].length
h=A.a("\\d",!0)
g=B.a.u(a4,0,j)
f=B.a.E(a4,i)
if(!h.b.test(g+f))continue
if(1>=n.length)return A.b(n,1)
h=n[1]
h.toString
e=A.aN(h)
if(2>=n.length)return A.b(n,2)
h=n[2]
h.toString
d=A.aN(h)
c=$.de!=="en"
o=c?e:d
b=c?d:e
if(3>=n.length)return A.b(n,3)
n=n[3]
if(n!=null){n=n
n.toString
m=A.aN(n)
if(m<100)m+=2000}else m=a1
if((m!=null?A.c_(m,b,o):A.dz(b,o,a2))!=null)return new A.ah(j,i)}a=$.ft().v(a4)
if(a!=null){t=a.b
if(1>=t.length)return A.b(t,1)
p=B.z.n(0,t[1].toLowerCase())
p.toString
a0=A.c4(A.b3(a2),A.bK(a2),A.cl(a2))
while(A.h_(a0)!==p)a0=a0.an(-864e8)
return new A.ah(t.index,a.gI())}return a1},
iX(a){var t,s,r,q=A.iF(a)
if(q==null)return a
t=B.a.u(a,0,q.b)
s=B.a.E(a,q.c)
r=A.a("\\s+",!0)
return B.a.B(A.d(t+" "+s,r," "))},
ah:function ah(a,b){this.b=a
this.c=b},
cK:function cK(){},
bJ:function bJ(a,b){this.a=a
this.b=b},
am:function am(a,b,c){this.a=a
this.b=b
this.c=c},
cg:function cg(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ci:function ci(){},
ix(d0,d1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2=null,c3=d0.c,c4=c3.length,c5=A.a7(c4,c2,!1,u.t),c6=u.y,c7=A.a7(c4,!1,!1,c6),c8=A.a7(c4,!1,!1,c6),c9=A.a7(c4,!1,!1,c6)
c6=u.u
t=A.a7(c4,c2,!1,c6)
s=A.a7(c4,c2,!1,c6)
r=A.a7(c4,c2,!1,u.p)
c6=u.n
q=A.m([],c6)
p=A.m([],c6)
o=A.m([],u.a)
n=A.m([],u.v)
m=A.m([],u.Y)
l=A.fL()
k=new A.d1(l)
j=new A.d0(d1)
for(c6=l.b,i=c2,h=0,g=0,f=0,e=0,d=0;d<c4;++d){if(!(d<c3.length))return A.b(c3,d)
c=c3[d]
if(d===0)continue
b=c.b
a=b===B.h
if(a){a0=A.a("^\\s*\\/\\/",!0)
a0=a0.b.test(c.c)}else a0=!1
if(a0)continue
if(a){a0=A.a("^\\s*#\\s*\\S",!0)
a0=a0.b.test(c.c)}else a0=!1
if(a0)continue
if(a){a1=A.iQ(c.c)
if(a1!=null){B.b.k(c7,d,!0)
B.b.k(t,d,a1)
B.b.m(m,new A.bg(d,a1))
continue}}if(a){a0=A.a("^\\s*\\?",!0)
a0=a0.b.test(c.c)}else a0=!1
if(a0){B.b.k(c9,d,!0)
b=c.c
a2=A.dB(b)
if(a2!=null){B.b.k(s,d,a2)
i=a2}a3=A.eG(b,l)
B.b.k(r,d,a3)
B.b.k(c5,d,a3.b)
continue}if(b===B.at){d1.n(0,c2)
a4=j.$1("")
B.b.k(s,d,A.iY(c2))
B.b.k(c5,d,a4)
if(a4!=null){h+=a4;++g}continue}if(!a)continue
b=c.c
if(A.eR(b)!=null){B.b.k(c7,d,!0)
a5=A.eR(b)
if(a5==null)a5=""
if(a5.length!==0){b=A.bq(a5,l)
a6=b==null?0:b}else a6=0
B.b.m(p,B.c.C(h*100)/100)
B.b.m(o,g)
B.b.m(n,new A.bf(a6,d))
a7=a6!==0||g>0?B.c.C((a6+h)*100)/100:c2
B.b.k(c5,d,a7)
if(a7!=null)l.a=a7
h=0
g=0
continue}a2=A.dB(b)
if(a2!=null){B.b.k(s,d,a2)
i=a2}a3=A.eG(b,l)
B.b.k(r,d,a3)
a8=a3.b
B.b.k(c5,d,a8)
if(a8!=null)if(A.iM(b)){B.b.k(c8,d,!0)
f+=a8;++e
a=A.a("^\\s*\\+\\s?",!0)
k.$2(A.ez(A.eP(b,a,"",0),c6),a8)}else{h+=a8;++g
k.$2(A.ez(b,c6),a8)}}B.b.m(p,B.c.C(h*100)/100)
B.b.m(o,g)
for(a9=0;a9<n.length;a9=b2){b0=n[a9]
c6=p.length
if(!(a9<c6))return A.b(p,a9)
b1=p[a9]
b2=a9+1
if(!(b2<c6))return A.b(p,b2)
b3=p[b2]
c6=o.length
if(!(a9<c6))return A.b(o,a9)
b4=o[a9]
if(!(b2<c6))return A.b(o,b2)
b5=o[b2]
c6=b0.b
b6=c6===1
b=b0.a
a=!1
if(b===0)if(b4===0)a=!b6||b5===0
if(a){B.b.k(c5,c6,c2)
continue}a=b6?b3:0
a8=B.c.C((b+b1-a)*100)/100
B.b.k(c5,c6,a8)
B.b.m(q,a8)}b7=q.length!==0?B.b.gb2(q):A.io(c5,c8,c9)
b8=e>0?B.c.C(f*100)/100:c2
if(b8!=null)b9=B.c.C((b8-(b7==null?0:b7))*100)/100
else{c0=c3.length-1
for(;;){if(!(c0>=1)){b9=c2
break}A:{if(!(c0<c3.length))return A.b(c3,c0)
c=c3[c0]
if(c.b===B.h){if(!(c0<c4))return A.b(c5,c0)
c6=c5[c0]==null}else c6=!0
if(c6)break A
c6=c.c
if(!B.b.X(B.aX,B.a.gaW(B.a.B(c6).toLowerCase())))break A
if(!(c0<c4))return A.b(c5,c0)
c3=c5[c0]
c3.toString
b=A.a("\\btotal\\b",!1)
if(b.b.test(c6)||b7==null)b9=c3
else b9=B.c.C((c3-b7)*100)/100
break}--c0}}for(c3=m.length,c1=0;c1<m.length;m.length===c3||(0,A.aP)(m),++c1){a1=m[c1]
c6=a1.b
if(c6==="spent")c6=b7
else c6=c6==="income"?b8:b9
B.b.k(c5,a1.a,c6)}return new A.ch(c5,c7,c8,s,r,i,b7,b8,b9)},
hD(a){return A.w(a,A.a("[.*+?^${}()|\\[\\]\\\\]",!0),u.A.a(u.L.a(new A.cF())),null)},
ez(a,b){var t,s=B.a.B(a),r=A.q(b).h("C<1>"),q=A.aG(new A.C(b,r),r.h("e.E"))
B.b.W(q,new A.cI())
r=A.a("^total\\b",!1)
if(r.b.test(s)||B.b.X(q,new A.cJ(s)))return B.b.gY(B.a.T(s,A.a("\\s+",!0)))
t=A.hH(s)
return t===-1?s:B.a.B(B.a.u(s,0,t))},
hH(a){var t,s,r
for(t=a.length,s=0;s<t;++s){r=a[s]
if(0>=r.length)return A.b(r,0)
if(r.charCodeAt(0)>=48&&r.charCodeAt(0)<=57||r==="(")return s}return-1},
io(a,b,c){var t,s,r,q,p,o,n,m
for(t=a.length,s=b.length,r=c.length,q=0,p=0,o=0;o<t;++o){n=a[o]
m=!1
if(n!=null){if(!(o<s))return A.b(b,o)
if(!b[o]){if(!(o<r))return A.b(c,o)
m=!c[o]}}if(m){q+=n;++p}}return p>0?B.c.C(q*100)/100:null},
iO(a,b,c){var t,s,r,q=a.a
if(!(b<q.length))return A.b(q,b)
t=q[b]
if(t!=null){q=a.f
if(!(b<q.length))return A.b(q,b)
return new A.aF(A.eJ(t,q[b],!0))}q=a.r
if(!(b<q.length))return A.b(q,b)
s=q[b]
q=s!=null
if(q&&s.a===B.l&&s.c!=null){q=s.d
r=q!=null?" "+q:""
q=s.c
q.toString
return new A.aF("\xd7"+A.dE(q)+r)}if(q&&s.a===B.q&&s.e!=null){q=s.e
return new A.aF(A.dE(q.a)+"\u2013"+A.dE(q.b))}return B.as},
ch:function ch(a,b,c,d,e,f,g,h,i){var _=this
_.a=a
_.b=b
_.c=c
_.f=d
_.r=e
_.w=f
_.x=g
_.y=h
_.z=i},
d1:function d1(a){this.a=a},
d0:function d0(a){this.a=a},
cF:function cF(){},
cI:function cI(){},
cJ:function cJ(a){this.a=a},
aF:function aF(a){this.a=a},
eM(a){if(a.length===0)return a
return A.en(A.id(A.en(A.i8(a))))},
cD(a){if(a===B.c.aG(a)&&Math.abs(a)<1e15)return B.d.i(B.c.aj(a))
return B.a.a2(B.a.a2(B.c.al(a,6),A.a("0+$",!0),""),A.a("\\.$",!0),"")},
i8(a){return A.w(a,$.fe(),u.A.a(u.L.a(new A.cL())),null)},
en(a){var t=u.L,s=u.A
return A.w(A.w(a,$.ff(),s.a(t.a(new A.cB())),null),$.fq(),s.a(t.a(new A.cC())),null)},
cP(a){var t,s=B.bi.n(0,a)
if(s!=null)t=!(a==="once"&&$.de==="en")
else t=!1
if(t)return s
return B.bh.n(0,a)},
id(a0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d="u",c="^[\\s-]+$",b=$.fu().N(0,a0),a=A.aG(b,A.q(b).h("e.E"))
if(a.length===0)return a0
t=new A.ap("")
for(b=u.s,s=0,r=0;q=a.length,r<q;){if(!(r>=0))return A.b(a,r)
q=a[r].b
if(0>=q.length)return A.b(q,0)
q=q[0].toLowerCase()
q=A.d(q,"\xe1","a")
q=A.d(q,"\xe9","e")
q=A.d(q,"\xed","i")
q=A.d(q,"\xf3","o")
q=A.d(q,"\xfa",d)
p=A.d(q,"\xfc",d)
if(!(A.cP(p)!=null||p==="hundred"||B.i.q(0,p)||B.j.q(0,p))){++r
continue}o=A.m([p],b)
for(n=r;m=n+1,q=a.length,m<q;){if(!(n<q))return A.b(a,n)
q=a[n].b
l=B.a.u(a0,q.index+q[0].length,a[m].b.index)
q=A.a(c,!0)
if(!q.b.test(l))break
if(!(m<a.length))return A.b(a,m)
q=a[m].b
if(0>=q.length)return A.b(q,0)
q=q[0].toLowerCase()
q=A.d(q,"\xe1","a")
q=A.d(q,"\xe9","e")
q=A.d(q,"\xed","i")
q=A.d(q,"\xf3","o")
q=A.d(q,"\xfa",d)
k=A.d(q,"\xfc",d)
if(A.cP(k)!=null||k==="hundred"||B.i.q(0,k)||B.j.q(0,k)){B.b.m(o,k)
n=m
continue}if(B.bw.q(0,k)&&n+2<a.length){q=a.length
if(!(m<q))return A.b(a,m)
j=a[m].b
i=j[0].length
h=n+2
if(!(h<q))return A.b(a,h)
q=a[h].b
g=B.a.u(a0,j.index+i,q.index)
if(0>=q.length)return A.b(q,0)
q=q[0].toLowerCase()
q=A.d(q,"\xe1","a")
q=A.d(q,"\xe9","e")
q=A.d(q,"\xed","i")
q=A.d(q,"\xf3","o")
q=A.d(q,"\xfa",d)
f=A.d(q,"\xfc",d)
q=A.a(c,!0)
if(q.b.test(g))q=A.cP(f)!=null||f==="hundred"||B.i.q(0,f)||B.j.q(0,f)
else q=!1
if(q){B.b.m(o,f)
n=h
continue}}break}e=B.b.X(o,new A.cO())?A.it(o):null
if(e!=null){if(!(r<a.length))return A.b(a,r)
t.a=(t.a+=B.a.u(a0,s,a[r].b.index))+A.cD(e)
if(!(n<a.length))return A.b(a,n)
q=a[n].b
s=q.index+q[0].length}r=m}b=t.a+=B.a.E(a0,s)
return b.charCodeAt(0)==0?b:b},
it(a){var t,s,r,q,p,o,n,m
for(t=a.length,s=0,r=0,q=!1,p=0;p<a.length;a.length===t||(0,A.aP)(a),++p,q=!0){o=a[p]
if(o==="hundred")r=(r===0?1:r)*100
else{n=0
if(B.i.q(0,o)){s+=(r===0?1:r)*1000
r=n}else if(B.j.q(0,o)){s=(s+(r===0?1:r))*1e6
r=n}else{m=A.cP(o)
if(m==null)return null
r+=m}}}return q?s+r:null},
cL:function cL(){},
cB:function cB(){},
cC:function cC(){},
cO:function cO(){},
d3(a){var t,s,r,q,p,o,n
if(a.length===0)return null
for(t=$.fr().N(0,a),t=new A.aq(t.a,t.b,t.c),s=u.F;t.l();){r=t.d
q=(r==null?s.a(r):r).b
if(1>=q.length)return A.b(q,1)
p=q[1].toLowerCase()
if(p==="m"){o=$.fk()
q=B.a.E(a,q.index+q[0].length)
q=!o.b.test(q)}else q=!1
if(q)continue
q=$.da().n(0,p)
n=q==null?null:q.a
if(n!=null)return n}return null},
ip(a){var t,s,r,q,p
for(t=a.length,s=0,r=0;r<t;++r){q=a[r]
if(q==="(")++s
else if(q===")")s=s>0?s-1:0
else{p=!1
if(s===0)if(r>0)p=q==="+"||q==="-"
if(p){t=B.a.u(a,0,r)
return new A.aI(B.a.E(a,r),t)}}}return new A.aI("",a)},
iu(a){var t,s,r,q,p,o,n
if(a.length===0)return a
t=$.fl().v(a)
if(t==null)return a
s=t.b
r=s.length
if(1>=r)return A.b(s,1)
q=s[1]
q.toString
if(3>=r)return A.b(s,3)
r=s[3]
p=r==null?s[2]:r
o=A.ip(p==null?"":p)
r=A.a("\\s*(?:c\\/u|cada|each)\\s*$",!1)
n=B.a.B(A.d(o.b,r,""))
if(n.length===0)return a
return B.a.u(a,0,s.index)+"("+q+") * ("+n+")"+o.a},
k:function k(a,b){this.a=a
this.d=b},
cA:function cA(){},
eS(a){return v.mangledGlobalNames[a]},
iZ(a){throw A.v(new A.bI("Field '"+a+"' has been assigned during initialization."),new Error())},
hz(a,b,c,d){u.Z.a(a)
A.bo(d)
if(d>=2)return a.$2(b,c)
if(d===1)return a.$1(b)
return a.$0()},
iR(a){var t,s,r,q,p,o,n,m,l=".",k=A.a("[^0-9.,]",!0),j=A.d(a,k,"")
if(j.length===0)return null
t=B.a.N(l,j).gj(0)
s=B.a.N(",",j).gj(0)
k=t>0
if(k&&s>0){if(B.a.aF(j,",")>B.a.aF(j,l)){k=A.d(j,l,"")
j=A.d(k,",",l)}else j=A.d(j,",","")
r=B.a.b0(j,l)
if(r>=0){k=B.a.E(j,r+1)
q=A.d(k,l,"")
j=B.a.u(j,0,r)+"."+q}}else if(k||s>0){p=A.m(j.split(k?l:","),u.s)
if(p.length>2)j=B.b.ah(p)
else{o=p[0]
n=p[1]
k=n.length
if(k===0)j=o
else j=k===3&&o.length!==0&&o!=="0"?o+n:o+"."+n}}m=A.bN(j)
return m!=null&&isFinite(m)?m:null}},B={}
var w=[A,J,B]
var $={}
A.dg.prototype={}
J.bC.prototype={
S(a,b){return a===b},
gD(a){return A.bL(a)},
i(a){return"Instance of '"+A.bM(a)+"'"},
gR(a){return A.av(A.dw(this))}}
J.bE.prototype={
i(a){return String(a)},
gD(a){return a?519018:218159},
gR(a){return A.av(u.y)},
$iY:1,
$iab:1}
J.aX.prototype={
S(a,b){return null==b},
i(a){return"null"},
gD(a){return 0},
$iY:1}
J.aE.prototype={$iaD:1}
J.a5.prototype={
gD(a){return 0},
i(a){return String(a)}}
J.ck.prototype={}
J.a_.prototype={}
J.aY.prototype={
i(a){var t=a[$.eV()]
if(t==null)t=a[$.dJ()]
if(t==null)return this.aK(a)
return"JavaScript function for "+J.a1(t)},
$iae:1}
J.j.prototype={
a_(a,b){return new A.U(a,A.S(a).h("@<1>").G(b).h("U<1,2>"))},
m(a,b){A.S(a).c.a(b)
a.$flags&1&&A.dI(a,29)
a.push(b)},
ai(a,b,c){var t=A.S(a)
return new A.al(a,t.G(c).h("1(2)").a(b),t.h("@<1>").G(c).h("al<1,2>"))},
L(a,b){var t,s=A.a7(a.length,"",!1,u.N)
for(t=0;t<a.length;++t)this.k(s,t,A.i(a[t]))
return s.join(b)},
ah(a){return this.L(a,"")},
K(a,b){if(!(b>=0&&b<a.length))return A.b(a,b)
return a[b]},
gY(a){if(a.length>0)return a[0]
throw A.f(A.e_())},
gb2(a){var t=a.length
if(t>0)return a[t-1]
throw A.f(A.e_())},
X(a,b){var t,s
A.S(a).h("ab(1)").a(b)
t=a.length
for(s=0;s<t;++s){if(b.$1(a[s]))return!0
if(a.length!==t)throw A.f(A.a4(a))}return!1},
W(a,b){var t,s,r,q,p,o=A.S(a)
o.h("A(1,1)?").a(b)
a.$flags&2&&A.dI(a,"sort")
t=a.length
if(t<2)return
if(b==null)b=J.hS()
if(t===2){s=a[0]
r=a[1]
o=b.$2(s,r)
if(typeof o!=="number")return o.b9()
if(o>0){a[0]=r
a[1]=s}return}q=0
if(o.c.b(null))for(p=0;p<a.length;++p)if(a[p]===void 0){a[p]=null;++q}a.sort(A.iy(b,2))
if(q>0)this.aR(a,q)},
aR(a,b){var t,s=a.length
for(;t=s-1,s>0;s=t)if(a[t]===null){a[t]=void 0;--b
if(b===0)break}},
q(a,b){var t
for(t=0;t<a.length;++t)if(J.c2(a[t],b))return!0
return!1},
gA(a){return a.length===0},
gO(a){return a.length!==0},
i(a){return A.df(a,"[","]")},
gt(a){return new J.ac(a,a.length,A.S(a).h("ac<1>"))},
gD(a){return A.bL(a)},
gj(a){return a.length},
n(a,b){if(!(b>=0&&b<a.length))throw A.f(A.dC(a,b))
return a[b]},
k(a,b,c){A.S(a).c.a(c)
a.$flags&2&&A.dI(a)
if(!(b>=0&&b<a.length))throw A.f(A.dC(a,b))
a[b]=c},
$in:1,
$ie:1,
$iK:1}
J.bD.prototype={
b5(a){var t,s,r
if(!Array.isArray(a))return null
t=a.$flags|0
if((t&4)!==0)s="const, "
else if((t&2)!==0)s="unmodifiable, "
else s=(t&1)!==0?"fixed, ":""
r="Instance of '"+A.bM(a)+"'"
if(s==="")return r
return r+" ("+s+"length: "+a.length+")"}}
J.c9.prototype={}
J.ac.prototype={
gp(){var t=this.d
return t==null?this.$ti.c.a(t):t},
l(){var t,s=this,r=s.a,q=r.length
if(s.b!==q){r=A.aP(r)
throw A.f(r)}t=s.c
if(t>=q){s.d=null
return!1}s.d=r[t]
s.c=t+1
return!0},
$iy:1}
J.aC.prototype={
J(a,b){var t
A.ep(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){t=this.ga1(b)
if(this.ga1(a)===t)return 0
if(this.ga1(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
ga1(a){return a===0?1/a<0:a<0},
aj(a){var t
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){t=a<0?Math.ceil(a):Math.floor(a)
return t+0}throw A.f(A.dp(""+a+".toInt()"))},
C(a){if(a>0){if(a!==1/0)return Math.round(a)}else if(a>-1/0)return 0-Math.round(0-a)
throw A.f(A.dp(""+a+".round()"))},
aG(a){if(a<0)return-Math.round(-a)
else return Math.round(a)},
al(a,b){var t
if(b>20)throw A.f(A.X(b,0,20,"fractionDigits",null))
t=a.toFixed(b)
if(a===0&&this.ga1(a))return"-"+t
return t},
i(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gD(a){var t,s,r,q,p=a|0
if(a===p)return p&536870911
t=Math.abs(a)
s=Math.log(t)/0.6931471805599453|0
r=Math.pow(2,s)
q=t<1?t/r:r/t
return((q*9007199254740992|0)+(q*3542243181176521|0))*599197+s*1259&536870911},
V(a,b){var t=a%b
if(t===0)return 0
if(t>0)return t
return t+b},
ad(a,b){return(a|0)===a?a/b|0:this.aU(a,b)},
aU(a,b){var t=a/b
if(t>=-2147483648&&t<=2147483647)return t|0
if(t>0){if(t!==1/0)return Math.floor(t)}else if(t>-1/0)return Math.ceil(t)
throw A.f(A.dp("Result of truncating division is "+A.i(t)+": "+A.i(a)+" ~/ "+b))},
aA(a,b){var t
if(a>0)t=this.aT(a,b)
else{t=b>31?31:b
t=a>>t>>>0}return t},
aT(a,b){return b>31?0:a>>>b},
gR(a){return A.av(u.H)},
$iJ:1,
$iz:1,
$iB:1}
J.aW.prototype={
gR(a){return A.av(u.S)},
$iY:1,
$iA:1}
J.bF.prototype={
gR(a){return A.av(u.i)},
$iY:1}
J.W.prototype={
ae(a,b,c){var t=b.length
if(c>t)throw A.f(A.X(c,0,t,null,null))
return new A.bY(b,a,c)},
N(a,b){return this.ae(a,b,0)},
af(a,b){var t=b.length,s=a.length
if(t>s)return!1
return b===this.E(a,s-t)},
a2(a,b,c){return A.eP(a,b,c,0)},
T(a,b){var t
if(typeof b=="string")return A.m(a.split(b),u.s)
else{if(b instanceof A.af){t=b.e
t=!(t==null?b.e=b.aM():t)}else t=!1
if(t)return A.m(a.split(b.b),u.s)
else return this.aN(a,b)}},
b4(a,b,c,d){var t=A.e7(b,c,a.length)
return A.eQ(a,b,t,d)},
aN(a,b){var t,s,r,q,p,o,n=A.m([],u.s)
for(t=J.db(b,a),t=t.gt(t),s=0,r=1;t.l();){q=t.gp()
p=q.ga4()
o=q.gI()
r=o-p
if(r===0&&s===p)continue
B.b.m(n,this.u(a,s,p))
s=o}if(s<a.length||r>0)B.b.m(n,this.E(a,s))
return n},
a5(a,b){var t=b.length
if(t>a.length)return!1
return b===a.substring(0,t)},
u(a,b,c){return a.substring(b,A.e7(b,c,a.length))},
E(a,b){return this.u(a,b,null)},
B(a){var t,s,r,q=a.trim(),p=q.length
if(p===0)return q
if(0>=p)return A.b(q,0)
if(q.charCodeAt(0)===133){t=J.fR(q,1)
if(t===p)return""}else t=0
s=p-1
if(!(s>=0))return A.b(q,s)
r=q.charCodeAt(s)===133?J.fS(q,s):p
if(t===0&&r===p)return q
return q.substring(t,r)},
b0(a,b){var t=a.indexOf(b,0)
return t},
aF(a,b){var t=a.length,s=b.length
if(t+s>t)t-=s
return a.lastIndexOf(b,t)},
aC(a,b,c){var t
u.E.a(b)
t=a.length
if(c>t)throw A.f(A.X(c,0,t,null,null))
return A.eO(a,b,c)},
q(a,b){return this.aC(a,b,0)},
J(a,b){var t
A.p(b)
if(a===b)t=0
else t=a<b?-1:1
return t},
i(a){return a},
gD(a){var t,s,r
for(t=a.length,s=0,r=0;r<t;++r){s=s+a.charCodeAt(r)&536870911
s=s+((s&524287)<<10)&536870911
s^=s>>6}s=s+((s&67108863)<<3)&536870911
s^=s>>11
return s+((s&16383)<<15)&536870911},
gR(a){return A.av(u.N)},
gj(a){return a.length},
$iY:1,
$iJ:1,
$ian:1,
$ic:1}
A.a9.prototype={
gt(a){return new A.aS(J.dc(this.gU()),A.q(this).h("aS<1,2>"))},
gj(a){return J.aR(this.gU())},
gA(a){return J.fy(this.gU())},
gO(a){return J.fz(this.gU())},
i(a){return J.a1(this.gU())}}
A.aS.prototype={
l(){return this.a.l()},
gp(){return this.$ti.y[1].a(this.a.gp())},
$iy:1}
A.ad.prototype={
gU(){return this.a}}
A.bc.prototype={$in:1}
A.bb.prototype={
n(a,b){return this.$ti.y[1].a(J.dP(this.a,b))},
$in:1,
$iK:1}
A.U.prototype={
a_(a,b){return new A.U(this.a,this.$ti.h("@<1>").G(b).h("U<1,2>"))},
gU(){return this.a}}
A.bI.prototype={
i(a){return"LateInitializationError: "+this.a}}
A.cm.prototype={}
A.n.prototype={}
A.P.prototype={
gt(a){var t=this
return new A.aj(t,t.gj(t),A.q(t).h("aj<P.E>"))},
gA(a){return this.gj(this)===0},
L(a,b){var t,s,r,q=this,p=q.gj(q)
if(b.length!==0){if(p===0)return""
t=A.i(q.K(0,0))
if(p!==q.gj(q))throw A.f(A.a4(q))
for(s=t,r=1;r<p;++r){s=s+b+A.i(q.K(0,r))
if(p!==q.gj(q))throw A.f(A.a4(q))}return s.charCodeAt(0)==0?s:s}else{for(r=0,s="";r<p;++r){s+=A.i(q.K(0,r))
if(p!==q.gj(q))throw A.f(A.a4(q))}return s.charCodeAt(0)==0?s:s}}}
A.aj.prototype={
gp(){var t=this.d
return t==null?this.$ti.c.a(t):t},
l(){var t,s=this,r=s.a,q=r.gj(r)
if(s.b!==q)throw A.f(A.a4(r))
t=s.c
if(t>=q){s.d=null
return!1}s.d=r.K(0,t);++s.c
return!0},
$iy:1}
A.ak.prototype={
gt(a){var t=this.a
return new A.b0(t.gt(t),this.b,A.q(this).h("b0<1,2>"))},
gj(a){var t=this.a
return t.gj(t)},
gA(a){var t=this.a
return t.gA(t)}}
A.aV.prototype={$in:1}
A.b0.prototype={
l(){var t=this,s=t.b
if(s.l()){t.a=t.c.$1(s.gp())
return!0}t.a=null
return!1},
gp(){var t=this.a
return t==null?this.$ti.y[1].a(t):t},
$iy:1}
A.al.prototype={
gj(a){return J.aR(this.a)},
K(a,b){return this.b.$1(J.fx(this.a,b))}}
A.bn.prototype={}
A.bf.prototype={$r:"+base,index(1,2)",$s:1}
A.N.prototype={$r:"+expr,label(1,2)",$s:2}
A.bg.prototype={$r:"+index,kind(1,2)",$s:3}
A.bh.prototype={$r:"+quantity,unit(1,2)",$s:4}
A.aI.prototype={$r:"+tail,term(1,2)",$s:5}
A.aT.prototype={
gA(a){return this.gj(this)===0},
i(a){return A.dj(this)},
$iD:1}
A.x.prototype={
gj(a){return this.b.length},
gaq(){var t=this.$keys
if(t==null){t=Object.keys(this.a)
this.$keys=t}return t},
a0(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
n(a,b){if(!this.a0(b))return null
return this.b[this.a[b]]},
P(a,b){var t,s,r,q
this.$ti.h("~(1,2)").a(b)
t=this.gaq()
s=this.b
for(r=t.length,q=0;q<r;++q)b.$2(t[q],s[q])},
gH(){return new A.bd(this.gaq(),this.$ti.h("bd<1>"))}}
A.bd.prototype={
gj(a){return this.a.length},
gA(a){return 0===this.a.length},
gO(a){return 0!==this.a.length},
gt(a){var t=this.a
return new A.ar(t,t.length,this.$ti.h("ar<1>"))}}
A.ar.prototype={
gp(){var t=this.d
return t==null?this.$ti.c.a(t):t},
l(){var t=this,s=t.c
if(s>=t.b){t.d=null
return!1}t.d=t.a[s]
t.c=s+1
return!0},
$iy:1}
A.aU.prototype={}
A.O.prototype={
gj(a){return this.b},
gA(a){return this.b===0},
gO(a){return this.b!==0},
gt(a){var t,s=this,r=s.$keys
if(r==null){r=Object.keys(s.a)
s.$keys=r}t=r
return new A.ar(t,t.length,s.$ti.h("ar<1>"))},
q(a,b){if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)}}
A.b6.prototype={}
A.cn.prototype={
M(a){var t,s,r=this,q=new RegExp(r.a).exec(a)
if(q==null)return null
t=Object.create(null)
s=r.b
if(s!==-1)t.arguments=q[s+1]
s=r.c
if(s!==-1)t.argumentsExpr=q[s+1]
s=r.d
if(s!==-1)t.expr=q[s+1]
s=r.e
if(s!==-1)t.method=q[s+1]
s=r.f
if(s!==-1)t.receiver=q[s+1]
return t}}
A.b2.prototype={
i(a){return"Null check operator used on a null value"}}
A.bG.prototype={
i(a){var t,s=this,r="NoSuchMethodError: method not found: '",q=s.b
if(q==null)return"NoSuchMethodError: "+s.a
t=s.c
if(t==null)return r+q+"' ("+s.a+")"
return r+q+"' on '"+t+"' ("+s.a+")"}}
A.bS.prototype={
i(a){var t=this.a
return t.length===0?"Error":"Error: "+t}}
A.cj.prototype={
i(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.a3.prototype={
i(a){var t=this.constructor,s=t==null?null:t.name
return"Closure '"+A.eT(s==null?"unknown":s)+"'"},
$iae:1,
gb8(){return this},
$C:"$1",
$R:1,
$D:null}
A.bu.prototype={$C:"$0",$R:0}
A.bv.prototype={$C:"$2",$R:2}
A.bR.prototype={}
A.bP.prototype={
i(a){var t=this.$static_name
if(t==null)return"Closure of unknown static method"
return"Closure '"+A.eT(t)+"'"}}
A.aB.prototype={
S(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.aB))return!1
return this.$_target===b.$_target&&this.a===b.a},
gD(a){return(A.eN(this.a)^A.bL(this.$_target))>>>0},
i(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.bM(this.a)+"'")}}
A.bO.prototype={
i(a){return"RuntimeError: "+this.a}}
A.ag.prototype={
gj(a){return this.a},
gA(a){return this.a===0},
gH(){return new A.C(this,A.q(this).h("C<1>"))},
a0(a){var t=this.b
if(t==null)return!1
return t[a]!=null},
aV(a,b){A.q(this).h("D<1,2>").a(b).P(0,new A.ca(this))},
n(a,b){var t,s,r,q,p=null
if(typeof b=="string"){t=this.b
if(t==null)return p
s=t[b]
r=s==null?p:s.b
return r}else if(typeof b=="number"&&(b&0x3fffffff)===b){q=this.c
if(q==null)return p
s=q[b]
r=s==null?p:s.b
return r}else return this.b1(b)},
b1(a){var t,s,r=this.d
if(r==null)return null
t=this.aP(r,a)
s=this.aE(t,a)
if(s<0)return null
return t[s].b},
k(a,b,c){var t,s,r,q,p,o,n=this,m=A.q(n)
m.c.a(b)
m.y[1].a(c)
if(typeof b=="string"){t=n.b
n.am(t==null?n.b=n.aa():t,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){s=n.c
n.am(s==null?n.c=n.aa():s,b,c)}else{r=n.d
if(r==null)r=n.d=n.aa()
q=n.aD(b)
p=r[q]
if(p==null)r[q]=[n.ab(b,c)]
else{o=n.aE(p,b)
if(o>=0)p[o].b=c
else p.push(n.ab(b,c))}}},
P(a,b){var t,s,r=this
A.q(r).h("~(1,2)").a(b)
t=r.e
s=r.r
while(t!=null){b.$2(t.a,t.b)
if(s!==r.r)throw A.f(A.a4(r))
t=t.c}},
am(a,b,c){var t,s=A.q(this)
s.c.a(b)
s.y[1].a(c)
t=a[b]
if(t==null)a[b]=this.ab(b,c)
else t.b=c},
ab(a,b){var t=this,s=A.q(t),r=new A.ce(s.c.a(a),s.y[1].a(b))
if(t.e==null)t.e=t.f=r
else t.f=t.f.c=r;++t.a
t.r=t.r+1&1073741823
return r},
aD(a){return J.a0(a)&1073741823},
aP(a,b){return a[this.aD(b)]},
aE(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.c2(a[s].a,b))return s
return-1},
i(a){return A.dj(this)},
aa(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
$ie3:1}
A.ca.prototype={
$2(a,b){var t=this.a,s=A.q(t)
t.k(0,s.c.a(a),s.y[1].a(b))},
$S(){return A.q(this.a).h("~(1,2)")}}
A.ce.prototype={}
A.C.prototype={
gj(a){return this.a.a},
gA(a){return this.a.a===0},
gt(a){var t=this.a
return new A.ai(t,t.r,t.e,this.$ti.h("ai<1>"))}}
A.ai.prototype={
gp(){return this.d},
l(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.f(A.a4(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=t.a
s.c=t.c
return!0}},
$iy:1}
A.M.prototype={
i(a){return this.aB(!1)},
aB(a){var t,s,r,q,p,o=this.aO(),n=this.ap(),m=(a?"Record ":"")+"("
for(t=o.length,s="",r=0;r<t;++r,s=", "){m+=s
q=o[r]
if(typeof q=="string")m=m+q+": "
if(!(r<n.length))return A.b(n,r)
p=n[r]
m=a?m+A.e6(p):m+A.i(p)}m+=")"
return m.charCodeAt(0)==0?m:m},
aO(){var t,s=this.$s
while($.cv.length<=s)B.b.m($.cv,null)
t=$.cv[s]
if(t==null){t=this.aL()
B.b.k($.cv,s,t)}return t},
aL(){var t,s,r,q=this.$r,p=q.indexOf("("),o=q.substring(1,p),n=q.substring(p),m=n==="()"?0:n.replace(/[^,]/g,"").length+1,l=A.m(new Array(m),u.f)
for(t=0;t<m;++t)l[t]=t
if(o!==""){s=o.split(",")
t=s.length
for(r=m;t>0;){--r;--t
B.b.k(l,r,s[t])}}l=A.fT(l,!1,u.K)
l.$flags=3
return l}}
A.R.prototype={
ap(){return[this.a,this.b]},
S(a,b){if(b==null)return!1
return b instanceof A.R&&this.$s===b.$s&&J.c2(this.a,b.a)&&J.c2(this.b,b.b)},
gD(a){return A.e4(this.$s,this.a,this.b,B.f)}}
A.af.prototype={
i(a){return"RegExp/"+this.a+"/"+this.b.flags},
gar(){var t=this,s=t.c
if(s!=null)return s
s=t.b
return t.c=A.e1(t.a,s.multiline,!s.ignoreCase,s.unicode,s.dotAll,"g")},
aM(){var t,s=this.a
if(!B.a.q(s,"("))return!1
t=this.b.unicode?"u":""
return new RegExp("(?:)|"+s,t).exec("").length>1},
v(a){var t=this.b.exec(a)
if(t==null)return null
return new A.be(t)},
ae(a,b,c){var t=b.length
if(c>t)throw A.f(A.X(c,0,t,null,null))
return new A.bT(this,b,c)},
N(a,b){return this.ae(0,b,0)},
ao(a,b){var t,s=this.gar()
if(s==null)s=A.ds(s)
s.lastIndex=b
t=s.exec(a)
if(t==null)return null
return new A.be(t)},
$ian:1,
$idl:1}
A.be.prototype={
ga4(){return this.b.index},
gI(){var t=this.b
return t.index+t[0].length},
F(a){var t=this.b
if(!(a<t.length))return A.b(t,a)
return t[a]},
n(a,b){var t=this.b
if(!(b<t.length))return A.b(t,b)
return t[b]},
$iQ:1,
$ib5:1}
A.bT.prototype={
gt(a){return new A.aq(this.a,this.b,this.c)}}
A.aq.prototype={
gp(){var t=this.d
return t==null?u.F.a(t):t},
l(){var t,s,r,q,p,o,n=this,m=n.b
if(m==null)return!1
t=n.c
s=m.length
if(t<=s){r=n.a
q=r.ao(m,t)
if(q!=null){n.d=q
p=q.gI()
if(q.b.index===p){t=!1
if(r.b.unicode){r=n.c
o=r+1
if(o<s){if(!(r>=0&&r<s))return A.b(m,r)
r=m.charCodeAt(r)
if(r>=55296&&r<=56319){if(!(o>=0))return A.b(m,o)
t=m.charCodeAt(o)
t=t>=56320&&t<=57343}}}p=(t?p+1:p)+1}n.c=p
return!0}}n.b=n.d=null
return!1},
$iy:1}
A.bQ.prototype={
gI(){return this.a+this.c.length},
n(a,b){if(b!==0)throw A.f(A.dk(b,null))
return this.c},
F(a){if(a!==0)A.aQ(A.dk(a,null))
return this.c},
$iQ:1,
ga4(){return this.a}}
A.bY.prototype={
gt(a){return new A.bZ(this.a,this.b,this.c)}}
A.bZ.prototype={
l(){var t,s,r=this,q=r.c,p=r.b,o=p.length,n=r.a,m=n.length
if(q+o>m){r.d=null
return!1}t=n.indexOf(p,q)
if(t<0){r.c=m+1
r.d=null
return!1}s=t+o
r.d=new A.bQ(t,p)
r.c=s===r.c?s+1:s
return!0},
gp(){var t=this.d
t.toString
return t},
$iy:1}
A.L.prototype={
h(a){return A.bm(v.typeUniverse,this,a)},
G(a){return A.el(v.typeUniverse,this,a)}}
A.bV.prototype={}
A.cx.prototype={
i(a){return A.F(this.a,null)}}
A.bU.prototype={
i(a){return this.a}}
A.bi.prototype={}
A.cw.prototype={
gp(){var t=this.b
return t==null?this.$ti.c.a(t):t},
aS(a,b){var t,s,r
a=A.bo(a)
b=b
t=this.a
for(;;)try{s=t(this,a,b)
return s}catch(r){b=r
a=1}},
l(){var t,s,r,q,p=this,o=null,n=0
for(;;){t=p.d
if(t!=null)try{if(t.l()){p.b=t.gp()
return!0}else p.d=null}catch(s){o=s
n=1
p.d=null}r=p.aS(n,o)
if(1===r)return!0
if(0===r){p.b=null
q=p.e
if(q==null||q.length===0){p.a=A.ef
return!1}if(0>=q.length)return A.b(q,-1)
p.a=q.pop()
n=0
o=null
continue}if(2===r){n=0
o=null
continue}if(3===r){o=p.c
p.c=null
q=p.e
if(q==null||q.length===0){p.b=null
p.a=A.ef
throw o
return!1}if(0>=q.length)return A.b(q,-1)
p.a=q.pop()
n=1
continue}throw A.f(A.h5("sync*"))}return!1},
$iy:1}
A.a6.prototype={
gt(a){return new A.aj(this,this.gj(0),this.$ti.h("aj<a6.E>"))},
K(a,b){return this.$ti.y[1].a(J.dP(this.a,b))},
gA(a){return J.aR(this.a)===0},
gO(a){return J.aR(this.a)!==0},
a_(a,b){return new A.U(this,this.$ti.h("@<a6.E>").G(b).h("U<1,2>"))},
i(a){return A.df(this,"[","]")}}
A.E.prototype={
P(a,b){var t,s,r,q=A.q(this)
q.h("~(E.K,E.V)").a(b)
for(t=this.gH(),t=t.gt(t),q=q.h("E.V");t.l();){s=t.gp()
r=this.n(0,s)
b.$2(s,r==null?q.a(r):r)}},
gj(a){var t=this.gH()
return t.gj(t)},
gA(a){var t=this.gH()
return t.gA(t)},
i(a){return A.dj(this)},
$iD:1}
A.cf.prototype={
$2(a,b){var t,s=this.a
if(!s.a)this.b.a+=", "
s.a=!1
s=this.b
t=A.i(a)
s.a=(s.a+=t)+": "
t=A.i(b)
s.a+=t},
$S:3}
A.aH.prototype={
gA(a){return this.gj(this)===0},
gO(a){return this.gj(this)!==0},
i(a){return A.df(this,"{","}")},
$in:1,
$ie:1}
A.bW.prototype={
n(a,b){var t,s=this.b
if(s==null)return this.c.n(0,b)
else if(typeof b!="string")return null
else{t=s[b]
return typeof t=="undefined"?this.aQ(b):t}},
gj(a){return this.b==null?this.c.a:this.Z().length},
gA(a){return this.gj(0)===0},
gH(){if(this.b==null){var t=this.c
return new A.C(t,A.q(t).h("C<1>"))}return new A.bX(this)},
P(a,b){var t,s,r,q,p=this
u.r.a(b)
if(p.b==null)return p.c.P(0,b)
t=p.Z()
for(s=0;s<t.length;++s){r=t[s]
q=p.b[r]
if(typeof q=="undefined"){q=A.cE(p.a[r])
p.b[r]=q}b.$2(r,q)
if(t!==p.c)throw A.f(A.a4(p))}},
Z(){var t=u.h.a(this.c)
if(t==null)t=this.c=A.m(Object.keys(this.a),u.s)
return t},
aQ(a){var t
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
t=A.cE(this.a[a])
return this.b[a]=t}}
A.bX.prototype={
gj(a){return this.a.gj(0)},
K(a,b){var t=this.a
if(t.b==null)t=t.gH().K(0,b)
else{t=t.Z()
if(!(b>=0&&b<t.length))return A.b(t,b)
t=t[b]}return t},
gt(a){var t=this.a
if(t.b==null){t=t.gH()
t=t.gt(t)}else{t=t.Z()
t=new J.ac(t,t.length,A.S(t).h("ac<1>"))}return t}}
A.bw.prototype={}
A.by.prototype={}
A.aZ.prototype={
i(a){var t=A.bA(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+t}}
A.bH.prototype={
i(a){return"Cyclic error in JSON stringify"}}
A.cb.prototype={
aX(a,b){var t=A.ia(a,this.gaY().a)
return t},
aZ(a,b){var t=A.h8(a,this.gb_().b,null)
return t},
gb_(){return B.ar},
gaY(){return B.aq}}
A.cd.prototype={}
A.cc.prototype={}
A.cs.prototype={
aJ(a){var t,s,r,q,p,o,n=a.length
for(t=this.c,s=0,r=0;r<n;++r){q=a.charCodeAt(r)
if(q>92){if(q>=55296){p=q&64512
if(p===55296){o=r+1
o=!(o<n&&(a.charCodeAt(o)&64512)===56320)}else o=!1
if(!o)if(p===56320){p=r-1
p=!(p>=0&&(a.charCodeAt(p)&64512)===55296)}else p=!1
else p=!0
if(p){if(r>s)t.a+=B.a.u(a,s,r)
s=r+1
p=A.u(92)
t.a+=p
p=A.u(117)
t.a+=p
p=A.u(100)
t.a+=p
p=q>>>8&15
p=A.u(p<10?48+p:87+p)
t.a+=p
p=q>>>4&15
p=A.u(p<10?48+p:87+p)
t.a+=p
p=q&15
p=A.u(p<10?48+p:87+p)
t.a+=p}}continue}if(q<32){if(r>s)t.a+=B.a.u(a,s,r)
s=r+1
p=A.u(92)
t.a+=p
switch(q){case 8:p=A.u(98)
t.a+=p
break
case 9:p=A.u(116)
t.a+=p
break
case 10:p=A.u(110)
t.a+=p
break
case 12:p=A.u(102)
t.a+=p
break
case 13:p=A.u(114)
t.a+=p
break
default:p=A.u(117)
t.a+=p
p=A.u(48)
t.a=(t.a+=p)+p
p=q>>>4&15
p=A.u(p<10?48+p:87+p)
t.a+=p
p=q&15
p=A.u(p<10?48+p:87+p)
t.a+=p
break}}else if(q===34||q===92){if(r>s)t.a+=B.a.u(a,s,r)
s=r+1
p=A.u(92)
t.a+=p
p=A.u(q)
t.a+=p}}if(s===0)t.a+=a
else if(s<n)t.a+=B.a.u(a,s,n)},
a6(a){var t,s,r,q
for(t=this.a,s=t.length,r=0;r<s;++r){q=t[r]
if(a==null?q==null:a===q)throw A.f(new A.bH(a,null))}B.b.m(t,a)},
a3(a){var t,s,r,q,p=this
if(p.aI(a))return
p.a6(a)
try{t=p.b.$1(a)
if(!p.aI(t)){r=A.e2(a,null,p.gaw())
throw A.f(r)}r=p.a
if(0>=r.length)return A.b(r,-1)
r.pop()}catch(q){s=A.eU(q)
r=A.e2(a,s,p.gaw())
throw A.f(r)}},
aI(a){var t,s,r=this
if(typeof a=="number"){if(!isFinite(a))return!1
r.c.a+=B.c.i(a)
return!0}else if(a===!0){r.c.a+="true"
return!0}else if(a===!1){r.c.a+="false"
return!0}else if(a==null){r.c.a+="null"
return!0}else if(typeof a=="string"){t=r.c
t.a+='"'
r.aJ(a)
t.a+='"'
return!0}else if(u.j.b(a)){r.a6(a)
r.b6(a)
t=r.a
if(0>=t.length)return A.b(t,-1)
t.pop()
return!0}else if(u.G.b(a)){r.a6(a)
s=r.b7(a)
t=r.a
if(0>=t.length)return A.b(t,-1)
t.pop()
return s}else return!1},
b6(a){var t,s,r=this.c
r.a+="["
t=J.br(a)
if(t.gO(a)){this.a3(t.n(a,0))
for(s=1;s<t.gj(a);++s){r.a+=","
this.a3(t.n(a,s))}}r.a+="]"},
b7(a){var t,s,r,q,p,o,n=this,m={}
if(a.gA(a)){n.c.a+="{}"
return!0}t=a.gj(a)*2
s=A.a7(t,null,!1,u.X)
r=m.a=0
m.b=!0
a.P(0,new A.ct(m,s))
if(!m.b)return!1
q=n.c
q.a+="{"
for(p='"';r<t;r+=2,p=',"'){q.a+=p
n.aJ(A.p(s[r]))
q.a+='":'
o=r+1
if(!(o<t))return A.b(s,o)
n.a3(s[o])}q.a+="}"
return!0}}
A.ct.prototype={
$2(a,b){var t,s
if(typeof a!="string")this.a.b=!1
t=this.b
s=this.a
B.b.k(t,s.a++,a)
B.b.k(t,s.a++,b)},
$S:3}
A.cr.prototype={
gaw(){var t=this.c.a
return t.charCodeAt(0)==0?t:t}}
A.c5.prototype={
$0(){var t=this
return A.aQ(A.dd("("+t.a+", "+t.b+", "+t.c+", "+t.d+", "+t.e+", "+t.f+", "+t.r+", "+t.w+")"))},
$S:5}
A.V.prototype={
an(a){var t=1000,s=B.d.V(a,t),r=B.d.ad(a-s,t),q=this.b+s,p=B.d.V(q,t),o=this.a+B.d.ad(q-p,t)+r
if(o<-864e13||o>864e13)A.aQ(A.X(o,-864e13,864e13,"millisecondsSinceEpoch",null))
if(o===864e13&&p!==0)A.aQ(A.fB(p,"microsecond","Time including microseconds is outside valid range"))
return new A.V(o,p,!1)},
S(a,b){var t
if(b==null)return!1
t=!1
if(b instanceof A.V)if(this.a===b.a)t=this.b===b.b
return t},
gD(a){return A.e4(this.a,this.b,B.f,B.f)},
J(a,b){var t
u.k.a(b)
t=B.d.J(this.a,b.a)
if(t!==0)return t
return B.d.J(this.b,b.b)},
i(a){var t=this,s=A.fK(A.b3(t)),r=A.bz(A.bK(t)),q=A.bz(A.cl(t)),p=A.bz(A.fW(t)),o=A.bz(A.fY(t)),n=A.bz(A.fZ(t)),m=A.dX(A.fX(t)),l=t.b,k=l===0?"":A.dX(l)
return s+"-"+r+"-"+q+" "+p+":"+o+":"+n+"."+m+k},
$iJ:1}
A.cp.prototype={
i(a){return this.a7()}}
A.o.prototype={}
A.bs.prototype={
i(a){var t=this.a
if(t!=null)return"Assertion failed: "+A.bA(t)
return"Assertion failed"}}
A.b9.prototype={}
A.a2.prototype={
ga9(){return"Invalid argument"+(!this.a?"(s)":"")},
ga8(){return""},
i(a){var t=this,s=t.c,r=s==null?"":" ("+s+")",q=t.d,p=q==null?"":": "+q,o=t.ga9()+r+p
if(!t.a)return o
return o+t.ga8()+": "+A.bA(t.gag())},
gag(){return this.b}}
A.b4.prototype={
gag(){return A.eq(this.b)},
ga9(){return"RangeError"},
ga8(){var t,s=this.e,r=this.f
if(s==null)t=r!=null?": Not less than or equal to "+A.i(r):""
else if(r==null)t=": Not greater than or equal to "+A.i(s)
else if(r>s)t=": Not in inclusive range "+A.i(s)+".."+A.i(r)
else t=r<s?": Valid value range is empty":": Only valid value is "+A.i(s)
return t}}
A.bB.prototype={
gag(){return A.bo(this.b)},
ga9(){return"RangeError"},
ga8(){if(A.bo(this.b)<0)return": index must not be negative"
var t=this.f
if(t===0)return": no indices are valid"
return": index should be less than "+t},
gj(a){return this.f}}
A.ba.prototype={
i(a){return"Unsupported operation: "+this.a}}
A.b8.prototype={
i(a){return"Bad state: "+this.a}}
A.bx.prototype={
i(a){var t=this.a
if(t==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.bA(t)+"."}}
A.b7.prototype={
i(a){return"Stack Overflow"},
$io:1}
A.cq.prototype={
i(a){return"Exception: "+this.a}}
A.c7.prototype={
i(a){var t=this.a,s=""!==t?"FormatException: "+t:"FormatException",r=this.b
if(typeof r=="string"){if(r.length>78)r=B.a.u(r,0,75)+"..."
return s+"\n"+r}else return s}}
A.e.prototype={
a_(a,b){return A.fE(this,A.q(this).h("e.E"),b)},
ai(a,b,c){var t=A.q(this)
return A.fV(this,t.G(c).h("1(e.E)").a(b),t.h("e.E"),c)},
L(a,b){var t,s,r=this.gt(this)
if(!r.l())return""
t=J.a1(r.gp())
if(!r.l())return t
if(b.length===0){s=t
do s+=J.a1(r.gp())
while(r.l())}else{s=t
do s=s+b+J.a1(r.gp())
while(r.l())}return s.charCodeAt(0)==0?s:s},
ah(a){return this.L(0,"")},
aH(a){var t=A.aG(this,A.q(this).h("e.E"))
return t},
gj(a){var t,s=this.gt(this)
for(t=0;s.l();)++t
return t},
gA(a){return!this.gt(this).l()},
gO(a){return!this.gA(this)},
K(a,b){var t,s
A.h2(b,"index")
t=this.gt(this)
for(s=b;t.l();){if(s===0)return t.gp();--s}throw A.f(A.dZ(b,b-s,this,"index"))},
i(a){return A.fM(this,"(",")")}}
A.b1.prototype={
gD(a){return A.l.prototype.gD.call(this,0)},
i(a){return"null"}}
A.l.prototype={$il:1,
S(a,b){return this===b},
gD(a){return A.bL(this)},
i(a){return"Instance of '"+A.bM(this)+"'"},
gR(a){return A.iI(this)},
toString(){return this.i(this)}}
A.ap.prototype={
gj(a){return this.a.length},
i(a){var t=this.a
return t.charCodeAt(0)==0?t:t},
$ih6:1}
A.c3.prototype={}
A.aA.prototype={
a7(){return"AmountKind."+this.b}}
A.H.prototype={}
A.t.prototype={}
A.d4.prototype={
$1(a){return A.hA(this.a,A.p(a))},
$S:1}
A.h.prototype={}
A.d2.prototype={
$1(a){return a==null?null:A.eJ(a,this.a.w,!0)},
$S:6}
A.d5.prototype={
$2(a,b){return A.iw(A.p(a),A.p(b))},
$S:7}
A.c6.prototype={}
A.cM.prototype={
$1(a){return" * "},
$S:0}
A.cN.prototype={
$1(a){return"*"},
$S:0}
A.cW.prototype={
$1(a){return" / "},
$S:0}
A.cX.prototype={
$1(a){return" * "},
$S:0}
A.cY.prototype={
$1(a){return" - "},
$S:0}
A.cZ.prototype={
$1(a){return" + "},
$S:0}
A.d_.prototype={
$1(a){return" + "},
$S:0}
A.cH.prototype={
$1(a){var t,s=a.F(1)
s.toString
t=A.bp(s)
return A.dt(B.c.C(t*(a.F(2).toLowerCase()==="k"?1000:1e6)*100)/100)},
$S:0}
A.cR.prototype={
$1(a){var t=a.F(1)
t.toString
return t},
$S:0}
A.cS.prototype={
$1(a){return A.i(a.F(1))+A.i(a.F(2))},
$S:0}
A.cG.prototype={
$1(a){return"\\"+A.i(a.F(0))},
$S:0}
A.d6.prototype={
$2(a,b){A.p(a)
return B.d.J(A.p(b).length,a.length)},
$S:2}
A.d8.prototype={
$1(a){var t=A.a("^"+A.du(a)+"\\b",!1)
return t.b.test(this.a)},
$S:1}
A.d7.prototype={
$1(a){var t=A.a("^"+A.du(A.p(a))+"\\b",!1)
return t.b.test(this.a)},
$S:1}
A.aJ.prototype={
a7(){return"_TokKind."+this.b}}
A.at.prototype={}
A.cu.prototype={
b3(){var t=this.au()
if(t==null||this.b!==this.a.length)return null
return t},
gaz(){var t=this.b,s=this.a
return t<s.length?s[t]:null},
au(){var t,s,r,q,p,o=this,n=o.av()
if(n==null)return null
for(t=o.a;;){s=o.b
r=s<t.length?t[s]:null
q=!1
if(r!=null)if(r.a===B.k){q=r.c
q=q==="+"||q==="-"}if(q){o.b=s+1
p=o.av()
if(p==null)return null
n=r.c==="+"?n+p:n-p}else return n}},
av(){var t,s,r,q,p,o=this,n=null,m=o.ac()
if(m==null)return n
for(t=o.a;;){s=o.b
r=s<t.length?t[s]:n
q=!1
if(r!=null)if(r.a===B.k){q=r.c
q=q==="*"||q==="/"}if(q){o.b=s+1
p=o.ac()
if(p==null)return n
s=r.c
if(s==="/"&&p===0)return n
m=s==="*"?m*p:m/p}else return m}},
ac(){var t,s,r,q,p=this,o=null,n=p.gaz()
if(n==null)return o
t=n.a
if(t===B.k){s=n.c
s=s==="+"||s==="-"}else s=!1
if(s){++p.b
r=p.ac()
if(r==null)return o
return n.c==="-"?-r:r}if(t===B.C){++p.b
return n.b}if(t===B.D){++p.b
r=p.au()
q=p.gaz()
if(r==null||q==null||q.a!==B.E)return o;++p.b
return r}return o}}
A.cT.prototype={
$1(a){var t=this.a.a
t.toString
return"("+A.dt(t)+")"},
$S:0}
A.cU.prototype={
$2(a,b){A.p(a)
return B.d.J(A.p(b).length,a.length)},
$S:2}
A.cV.prototype={
$1(a){var t=this.a.b.n(0,this.b)
t.toString
return"("+A.dt(t)+")"},
$S:0}
A.cQ.prototype={
$1(a){var t,s,r=a.F(1)
if(r==null)r=""
t=a.F(2)
if(t==null)t=""
if(A.hX(t,this.a,this.b))s=r
else{s=a.F(0)
s.toString}return s},
$S:0}
A.ah.prototype={}
A.cK.prototype={
$2(a,b){A.p(a)
return B.d.J(A.p(b).length,a.length)},
$S:2}
A.bJ.prototype={
a7(){return"LineKind."+this.b}}
A.am.prototype={
ak(){var t,s=A.b_(u.N,u.z)
s.k(0,"id",this.a)
t=this.b===B.h
s.k(0,"kind",t?"text":"link")
if(t)s.k(0,"text",this.c)
return s}}
A.cg.prototype={
ak(){var t,s,r,q=this,p=A.b_(u.N,u.z)
p.k(0,"id",q.a)
p.k(0,"name",q.b)
t=q.c
s=A.S(t)
r=s.h("al<1,D<c,@>>")
t=A.aG(new A.al(t,s.h("D<c,@>(1)").a(new A.ci()),r),r.h("P.E"))
p.k(0,"lines",t)
p.k(0,"createdAt",q.d)
return p}}
A.ci.prototype={
$1(a){return u.W.a(a).ak()},
$S:8}
A.ch.prototype={}
A.d1.prototype={
$2(a,b){var t,s,r=B.a.B(a).toLowerCase()
if(r.length===0)return
t=this.a.b
t.k(0,r,b)
s=B.b.gY(B.a.T(r,A.a("\\s+",!0)))
if(s.length!==0&&!t.a0(s))t.k(0,s,b)},
$S:9}
A.d0.prototype={
$1(a){this.a.n(0,a)
return null},
$S:10}
A.cF.prototype={
$1(a){return"\\"+A.i(a.F(0))},
$S:0}
A.cI.prototype={
$2(a,b){A.p(a)
return B.d.J(A.p(b).length,a.length)},
$S:2}
A.cJ.prototype={
$1(a){var t=A.a("^"+A.hD(A.p(a))+"\\b",!1)
return t.b.test(this.a)},
$S:1}
A.aF.prototype={}
A.cL.prototype={
$1(a){var t,s=a.F(0)
s.toString
if(B.a.q(s,"..")||B.a.q(s,",,")||B.a.q(s,".,")||B.a.q(s,",."))return s
t=A.iR(s)
if(t==null)return s
if(A.bN(s)===t)return s
return A.cD(t)},
$S:0}
A.cB.prototype={
$1(a){var t=a.F(1)
t.toString
return A.cD(B.c.C(A.bp(t)*1e6*100)/100)},
$S:0}
A.cC.prototype={
$1(a){var t=a.F(1)
t.toString
return A.cD(B.c.C(A.bp(t)*1000*100)/100)},
$S:0}
A.cO.prototype={
$1(a){return!B.bz.q(0,A.p(a))},
$S:1}
A.k.prototype={}
A.cA.prototype={
$2(a,b){A.p(a)
return B.d.J(A.p(b).length,a.length)},
$S:2};(function aliases(){var t=J.a5.prototype
t.aK=t.i})();(function installTearOffs(){var t=hunkHelpers._static_2,s=hunkHelpers.installInstanceTearOff,r=hunkHelpers._static_1
t(J,"hS","fQ",11)
s(J.W.prototype,"gaW",1,1,null,["$2","$1"],["aC","q"],4,0,0)
r(A,"i5","i7",0)
r(A,"iA","hB",12)
r(A,"eI","h3",13)})();(function inheritance(){var t=hunkHelpers.mixin,s=hunkHelpers.inherit,r=hunkHelpers.inheritMany
s(A.l,null)
r(A.l,[A.dg,J.bC,A.b6,J.ac,A.e,A.aS,A.o,A.cm,A.aj,A.b0,A.M,A.aT,A.ar,A.aH,A.cn,A.cj,A.a3,A.E,A.ce,A.ai,A.af,A.be,A.aq,A.bQ,A.bZ,A.L,A.bV,A.cx,A.cw,A.a6,A.bw,A.by,A.cs,A.V,A.cp,A.b7,A.cq,A.c7,A.b1,A.ap,A.c3,A.H,A.t,A.h,A.c6,A.at,A.cu,A.ah,A.am,A.cg,A.ch,A.aF,A.k])
r(J.bC,[J.bE,J.aX,J.aE,J.aC,J.W])
r(J.aE,[J.a5,J.j])
r(J.a5,[J.ck,J.a_,J.aY])
s(J.bD,A.b6)
s(J.c9,J.j)
r(J.aC,[J.aW,J.bF])
r(A.e,[A.a9,A.n,A.ak,A.bd,A.bT,A.bY])
r(A.a9,[A.ad,A.bn])
s(A.bc,A.ad)
s(A.bb,A.bn)
s(A.U,A.bb)
r(A.o,[A.bI,A.b9,A.bG,A.bS,A.bO,A.bU,A.aZ,A.bs,A.a2,A.ba,A.b8,A.bx])
r(A.n,[A.P,A.C])
s(A.aV,A.ak)
r(A.P,[A.al,A.bX])
s(A.R,A.M)
r(A.R,[A.bf,A.N,A.bg,A.bh,A.aI])
s(A.x,A.aT)
s(A.aU,A.aH)
s(A.O,A.aU)
s(A.b2,A.b9)
r(A.a3,[A.bu,A.bv,A.bR,A.d4,A.d2,A.cM,A.cN,A.cW,A.cX,A.cY,A.cZ,A.d_,A.cH,A.cR,A.cS,A.cG,A.d8,A.d7,A.cT,A.cV,A.cQ,A.ci,A.d0,A.cF,A.cJ,A.cL,A.cB,A.cC,A.cO])
r(A.bR,[A.bP,A.aB])
r(A.E,[A.ag,A.bW])
r(A.bv,[A.ca,A.cf,A.ct,A.d5,A.d6,A.cU,A.cK,A.d1,A.cI,A.cA])
s(A.bi,A.bU)
s(A.bH,A.aZ)
s(A.cb,A.bw)
r(A.by,[A.cd,A.cc])
s(A.cr,A.cs)
s(A.c5,A.bu)
r(A.a2,[A.b4,A.bB])
r(A.cp,[A.aA,A.aJ,A.bJ])
t(A.bn,A.a6)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{A:"int",z:"double",B:"num",c:"String",ab:"bool",b1:"Null",K:"List",l:"Object",D:"Map",aD:"JSObject"},mangledNames:{},types:["c(Q)","ab(c)","A(c,c)","~(l?,l?)","ab(an[A])","0&()","c?(z?)","c(c,c)","D<c,@>(am)","~(c,z)","z?(c)","A(@,@)","@(@)","c(c)"],arrayRti:Symbol("$ti"),rttc:{"2;base,index":(a,b)=>c=>c instanceof A.bf&&a.b(c.a)&&b.b(c.b),"2;expr,label":(a,b)=>c=>c instanceof A.N&&a.b(c.a)&&b.b(c.b),"2;index,kind":(a,b)=>c=>c instanceof A.bg&&a.b(c.a)&&b.b(c.b),"2;quantity,unit":(a,b)=>c=>c instanceof A.bh&&a.b(c.a)&&b.b(c.b),"2;tail,term":(a,b)=>c=>c instanceof A.aI&&a.b(c.a)&&b.b(c.b)}}
A.hn(v.typeUniverse,JSON.parse('{"aY":"a5","ck":"a5","a_":"a5","bE":{"ab":[],"Y":[]},"aX":{"Y":[]},"aE":{"aD":[]},"a5":{"aD":[]},"j":{"K":["1"],"n":["1"],"aD":[],"e":["1"]},"bD":{"b6":[]},"c9":{"j":["1"],"K":["1"],"n":["1"],"aD":[],"e":["1"]},"ac":{"y":["1"]},"aC":{"z":[],"B":[],"J":["B"]},"aW":{"z":[],"A":[],"B":[],"J":["B"],"Y":[]},"bF":{"z":[],"B":[],"J":["B"],"Y":[]},"W":{"c":[],"J":["c"],"an":[],"Y":[]},"a9":{"e":["2"]},"aS":{"y":["2"]},"ad":{"a9":["1","2"],"e":["2"],"e.E":"2"},"bc":{"ad":["1","2"],"a9":["1","2"],"n":["2"],"e":["2"],"e.E":"2"},"bb":{"a6":["2"],"K":["2"],"a9":["1","2"],"n":["2"],"e":["2"]},"U":{"bb":["1","2"],"a6":["2"],"K":["2"],"a9":["1","2"],"n":["2"],"e":["2"],"e.E":"2","a6.E":"2"},"bI":{"o":[]},"n":{"e":["1"]},"P":{"n":["1"],"e":["1"]},"aj":{"y":["1"]},"ak":{"e":["2"],"e.E":"2"},"aV":{"ak":["1","2"],"n":["2"],"e":["2"],"e.E":"2"},"b0":{"y":["2"]},"al":{"P":["2"],"n":["2"],"e":["2"],"e.E":"2","P.E":"2"},"bf":{"R":[],"M":[]},"N":{"R":[],"M":[]},"bg":{"R":[],"M":[]},"bh":{"R":[],"M":[]},"aI":{"R":[],"M":[]},"aT":{"D":["1","2"]},"x":{"aT":["1","2"],"D":["1","2"]},"bd":{"e":["1"],"e.E":"1"},"ar":{"y":["1"]},"aU":{"aH":["1"],"n":["1"],"e":["1"]},"O":{"aU":["1"],"aH":["1"],"n":["1"],"e":["1"]},"b2":{"o":[]},"bG":{"o":[]},"bS":{"o":[]},"a3":{"ae":[]},"bu":{"ae":[]},"bv":{"ae":[]},"bR":{"ae":[]},"bP":{"ae":[]},"aB":{"ae":[]},"bO":{"o":[]},"ag":{"E":["1","2"],"e3":["1","2"],"D":["1","2"],"E.K":"1","E.V":"2"},"C":{"n":["1"],"e":["1"],"e.E":"1"},"ai":{"y":["1"]},"R":{"M":[]},"af":{"dl":[],"an":[]},"be":{"b5":[],"Q":[]},"bT":{"e":["b5"],"e.E":"b5"},"aq":{"y":["b5"]},"bQ":{"Q":[]},"bY":{"e":["Q"],"e.E":"Q"},"bZ":{"y":["Q"]},"bU":{"o":[]},"bi":{"o":[]},"cw":{"y":["1"]},"E":{"D":["1","2"]},"aH":{"n":["1"],"e":["1"]},"bW":{"E":["c","@"],"D":["c","@"],"E.K":"c","E.V":"@"},"bX":{"P":["c"],"n":["c"],"e":["c"],"e.E":"c","P.E":"c"},"aZ":{"o":[]},"bH":{"o":[]},"V":{"J":["V"]},"z":{"B":[],"J":["B"]},"A":{"B":[],"J":["B"]},"K":{"n":["1"],"e":["1"]},"B":{"J":["B"]},"dl":{"an":[]},"b5":{"Q":[]},"c":{"J":["c"],"an":[]},"bs":{"o":[]},"b9":{"o":[]},"a2":{"o":[]},"b4":{"o":[]},"bB":{"o":[]},"ba":{"o":[]},"b8":{"o":[]},"bx":{"o":[]},"b7":{"o":[]},"ap":{"h6":[]}}'))
A.hm(v.typeUniverse,JSON.parse('{"bn":2,"bw":2,"by":2}'))
var u=(function rtii(){var t=A.T
return{U:t("J<@>"),w:t("x<c,c>"),I:t("x<c,A>"),M:t("O<c>"),k:t("V"),O:t("n<@>"),C:t("o"),Z:t("ae"),V:t("e<@>"),d:t("j<D<c,l?>>"),D:t("j<am>"),f:t("j<l>"),v:t("j<+base,index(z,A)>"),Y:t("j<+index,kind(A,c)>"),s:t("j<c>"),_:t("j<at>"),n:t("j<z>"),b:t("j<@>"),a:t("j<A>"),T:t("aX"),m:t("aD"),g:t("aY"),j:t("K<@>"),G:t("D<@,@>"),W:t("am"),P:t("b1"),K:t("l"),E:t("an"),J:t("j3"),e:t("+()"),F:t("b5"),c:t("j4"),N:t("c"),L:t("c(Q)"),R:t("Y"),o:t("a_"),y:t("ab"),i:t("z"),z:t("@"),S:t("A"),Q:t("dY<b1>?"),B:t("aD?"),p:t("H?"),h:t("K<@>?"),X:t("l?"),u:t("c?"),A:t("c(Q)?"),l:t("ab?"),t:t("z?"),x:t("A?"),q:t("B?"),H:t("B"),r:t("~(c,@)")}})();(function constants(){var t=hunkHelpers.makeConstList
B.ao=J.bC.prototype
B.b=J.j.prototype
B.d=J.aW.prototype
B.c=J.aC.prototype
B.a=J.W.prototype
B.ap=J.aE.prototype
B.e=new A.aA(0,"money")
B.l=new A.aA(1,"quantity")
B.q=new A.aA(2,"range")
B.G=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.r=new A.cb()
B.f=new A.cm()
B.t=new A.h("USD","$",2)
B.n=t([],u.s)
B.u=new A.t("income","Ingresos","Income",B.n)
B.v=new A.t("other","Otros","Other",B.n)
B.aq=new A.cc(null)
B.ar=new A.cd(null)
B.F=new A.aA(3,"none")
B.m=new A.H(B.F,null,null,null,null)
B.as=new A.aF(null)
B.h=new A.bJ(0,"text")
B.at=new A.bJ(1,"link")
B.aw=t(["lb","lbs","libra","libras","pound","pounds"],u.s)
B.bY=new A.k("lb",B.aw)
B.b_=t(["oz","onza","onzas","ounce","ounces"],u.s)
B.bS=new A.k("oz",B.b_)
B.aW=t(["kg","kgs","kilo","kilos","kilogramo","kilogramos","kilogram","kilograms"],u.s)
B.bB=new A.k("kg",B.aW)
B.b4=t(["g","gr","gramo","gramos","gram","grams"],u.s)
B.bI=new A.k("g",B.b4)
B.aS=t(["mg","miligramo","miligramos","milligram","milligrams"],u.s)
B.c_=new A.k("mg",B.aS)
B.be=t(["tonelada","toneladas","ton","tons"],u.s)
B.bX=new A.k("t",B.be)
B.av=t(["l","lt","litro","litros","liter","liters","litre","litres"],u.s)
B.bM=new A.k("l",B.av)
B.aO=t(["ml","mililitro","mililitros","milliliter","milliliters"],u.s)
B.bG=new A.k("ml",B.aO)
B.b3=t(["gal","galon","gal\xf3n","galones","gallon","gallons"],u.s)
B.bT=new A.k("gal",B.b3)
B.bb=t(["qt","quart","quarts"],u.s)
B.bP=new A.k("qt",B.bb)
B.bd=t(["taza","tazas","cup","cups"],u.s)
B.bE=new A.k("taza",B.bd)
B.aZ=t(["cda","cucharada","cucharadas","tbsp"],u.s)
B.bF=new A.k("cda",B.aZ)
B.b8=t(["u","unidad","unidades","und","pza","pieza","piezas","unit","units"],u.s)
B.bD=new A.k("u",B.b8)
B.b0=t(["docena","docenas","dozen","dozens"],u.s)
B.bC=new A.k("docena",B.b0)
B.bg=t(["m","metro","metros","meter","meters","metre","metres"],u.s)
B.bQ=new A.k("m",B.bg)
B.aY=t(["cm","centimetro","cent\xedmetro","centimetros","cent\xedmetros","centimeter","centimeters"],u.s)
B.bO=new A.k("cm",B.aY)
B.b2=t(["mm","milimetro","mil\xedmetro","milimetros","mil\xedmetros","millimeter","millimeters"],u.s)
B.bW=new A.k("mm",B.b2)
B.bf=t(["km","kilometro","kil\xf3metro","kilometros","kil\xf3metros","kilometer","kilometers"],u.s)
B.bK=new A.k("km",B.bf)
B.b6=t(["in","inch","inches","pulgada","pulgadas"],u.s)
B.bJ=new A.k("in",B.b6)
B.aJ=t(["ft","foot","feet","pie","pies"],u.s)
B.bN=new A.k("ft",B.aJ)
B.aH=t(["yd","yard","yards","yarda","yardas"],u.s)
B.bU=new A.k("yd",B.aH)
B.au=t(["mi","milla","millas","mile","miles"],u.s)
B.bZ=new A.k("mi",B.au)
B.b7=t(["m2","metro2","metros2"],u.s)
B.bV=new A.k("m2",B.b7)
B.b1=t(["ft2","pie2","pies2"],u.s)
B.bH=new A.k("ft2",B.b1)
B.ba=t(["ha","hectarea","hect\xe1rea","hectareas","hect\xe1reas","hectare","hectares"],u.s)
B.bL=new A.k("ha",B.ba)
B.aU=t(["acre","acres"],u.s)
B.bR=new A.k("acre",B.aU)
B.az=t([B.bY,B.bS,B.bB,B.bI,B.c_,B.bX,B.bM,B.bG,B.bT,B.bP,B.bE,B.bF,B.bD,B.bC,B.bQ,B.bO,B.bW,B.bK,B.bJ,B.bN,B.bU,B.bZ,B.bV,B.bH,B.bL,B.bR],A.T("j<k>"))
B.aF=t(["CLP$","CLP"],u.s)
B.aG=t(["COL$","COP"],u.s)
B.aK=t(["MX$","MXN"],u.s)
B.aD=t(["AR$","ARS"],u.s)
B.aL=t(["NZ$","NZD"],u.s)
B.aI=t(["HK$","HKD"],u.s)
B.aR=t(["UY$","UYU"],u.s)
B.aP=t(["R$","BRL"],u.s)
B.aE=t(["C$","CAD"],u.s)
B.aB=t(["A$","AUD"],u.s)
B.aQ=t(["S$","SGD"],u.s)
B.w=t([B.aF,B.aG,B.aK,B.aD,B.aL,B.aI,B.aR,B.aP,B.aE,B.aB,B.aQ],A.T("j<K<c>>"))
B.aT=t(["sueldo","salario","nomina","n\xf3mina","quincena","me pagaron","pagaron","cobre","cobr\xe9","venta","ventas","vendi","vend\xed","reembolso","devolucion","devoluci\xf3n","me devolvieron","ingreso","ingresos","bono","aguinaldo","prima","honorarios","freelance","gane","gan\xe9","recibi","recib\xed","transferencia recibida","salary","paycheck","payday","income","refund","sold","bonus","earned","got paid","received"],u.s)
B.aX=t(["budget","salary","presupuesto","sueldo"],u.s)
B.aC=t(["almuerzo","desayuno","cena","comida","cafe","caf\xe9","restaurante","pizza","hamburguesa","empanada","empanadas","arepa","arepas","panaderia","panader\xeda","helado","postre","pie","tinto","jugo","gaseosa","refresco","snack","mecato","onces","merienda","domicilio","rappi","ifood","pedidosya","didi food","uber eats","lunch","dinner","breakfast","coffee","food","restaurant","burger","sushi","tacos","pollo","cerveza","cervezas","trago","tragos","bar","starbucks","mcdonalds","kfc","subway","frisby","corral","crepes"],u.s)
B.ak=new A.t("food","Comida","Food",B.aC)
B.b9=t(["mercado","super","s\xfaper","supermercado","tienda","abarrotes","despensa","verduras","frutas","pan","carne","leche","huevos","arroz","papa","papas","queso","groceries","grocery","market","exito","\xe9xito","olimpica","ol\xedmpica","carulla","d1","ara","jumbo","walmart","costco","mercadona","lider","l\xedder","tottus","plaza vea","oxxo","soriana","chedraui","aldi","lidl"],u.s)
B.ah=new A.t("groceries","Mercado","Groceries",B.b9)
B.ax=t(["uber","taxi","didi","cabify","indriver","bus","buseta","metro","transmilenio","pasaje","pasajes","gasolina","gas station","combustible","diesel","peaje","peajes","parqueadero","parqueo","estacionamiento","parking","tren","vuelo","avion","avi\xf3n","aerolinea","moto","carro","auto","coche","mecanico","mec\xe1nico","taller","llantas","soat","lavado","fuel","gas","train","flight","toll","subte","colectivo","micro","bici","scooter"],u.s)
B.am=new A.t("transport","Transporte","Transport",B.ax)
B.b5=t(["arriendo","alquiler","renta","rent","hipoteca","mortgage","administracion","administraci\xf3n","condominio","expensas","luz","agua","energia","energ\xeda","electricidad","gas natural","internet","wifi","telefono","tel\xe9fono","celular","claro","movistar","tigo","entel","aseo","limpieza","muebles","ferreteria","ferreter\xeda","reparacion","reparaci\xf3n","electricity","water","utilities","phone","cable"],u.s)
B.ai=new A.t("home","Hogar","Home",B.b5)
B.aA=t(["farmacia","drogueria","droguer\xeda","medicina","medicinas","medicamento","medicamentos","doctor","medico","m\xe9dico","consulta","cita","odontologo","odont\xf3logo","dentista","eps","seguro medico","laboratorio","examen","examenes","ex\xe1menes","psicologo","psic\xf3logo","terapia","gimnasio","gym","pharmacy","medicine","hospital","clinica","cl\xednica","lentes","optica","\xf3ptica","vitaminas"],u.s)
B.ae=new A.t("health","Salud","Health",B.aA)
B.aN=t(["cine","netflix","spotify","disney","hbo","prime","youtube","concierto","fiesta","rumba","juego","juegos","videojuego","playstation","xbox","steam","viaje","vacaciones","hotel","airbnb","paseo","teatro","museo","boletas","entradas","movie","movies","trip","travel","party","games","tickets"],u.s)
B.aj=new A.t("fun","Ocio","Leisure",B.aN)
B.ay=t(["ropa","zapatos","tenis","camisa","pantalon","pantal\xf3n","vestido","chaqueta","regalo","regalos","amazon","mercadolibre","mercado libre","shein","temu","aliexpress","falabella","zara","celular nuevo","audifonos","aud\xedfonos","computador","laptop","clothes","shoes","gift","gifts","shopping","maquillaje","perfume","peluqueria","peluquer\xeda","barberia","barber\xeda","corte","u\xf1as"],u.s)
B.al=new A.t("shopping","Compras","Shopping",B.ay)
B.aM=t(["colegio","universidad","matricula","matr\xedcula","pension","pensi\xf3n","curso","cursos","libro","libros","utiles","\xfatiles","clase","clases","udemy","platzi","school","college","tuition","course","books"],u.s)
B.af=new A.t("education","Educaci\xf3n","Education",B.aM)
B.bc=t(["tarjeta","credito","cr\xe9dito","prestamo","pr\xe9stamo","cuota","deuda","banco","interes","intereses","comision","comisi\xf3n","seguro","impuesto","impuestos","predial","multa","ahorro","inversion","inversi\xf3n","card","loan","debt","bank","insurance","tax","taxes","savings"],u.s)
B.ag=new A.t("debt","Deudas y finanzas","Debt & finance",B.bc)
B.aV=t(["perro","gato","mascota","mascotas","veterinario","veterinaria","concentrado","croquetas","arena","pet","pets","dog","cat","vet"],u.s)
B.an=new A.t("pets","Mascotas","Pets",B.aV)
B.x=t([B.ak,B.ah,B.am,B.ai,B.ae,B.aj,B.al,B.af,B.ag,B.an],A.T("j<t>"))
B.bk={dolar:0,dolares:1,"d\xf3lar":2,"d\xf3lares":3,dollar:4,dollars:5,bucks:6,euro:7,euros:8,sol:9,soles:10,reales:11,"libras esterlinas":12,yenes:13}
B.y=new A.x(B.bk,["USD","USD","USD","USD","USD","USD","USD","EUR","EUR","PEN","PEN","BRL","GBP","JPY"],u.w)
B.bn={lunes:0,monday:1,martes:2,tuesday:3,miercoles:4,"mi\xe9rcoles":5,wednesday:6,jueves:7,thursday:8,viernes:9,friday:10,sabado:11,"s\xe1bado":12,saturday:13,domingo:14,sunday:15}
B.z=new A.x(B.bn,[1,1,2,2,3,3,3,4,4,5,5,6,6,6,7,7],u.I)
B.bv={$:0,"\u20ac":1,"\xa3":2,"\xa5":3,"\u20b9":4,"\u20a9":5,"\u20bd":6,"\u20ba":7,"\u20aa":8,"\u0e3f":9,"\u20ab":10,"\u20b1":11,"\ufdfc":12}
B.A=new A.x(B.bv,["USD","EUR","GBP","JPY","INR","KRW","RUB","TRY","ILS","THB","VND","PHP","SAR"],u.w)
B.bo={USD:0,EUR:1,GBP:2,JPY:3,CNY:4,CAD:5,AUD:6,CHF:7,MXN:8,BRL:9,ARS:10,CLP:11,COP:12,PEN:13,UYU:14,KRW:15,INR:16,RUB:17,ZAR:18,SEK:19,NOK:20,DKK:21,PLN:22,TRY:23,AED:24,SAR:25,ILS:26,THB:27,VND:28,IDR:29,PHP:30,MYR:31,SGD:32,HKD:33,NZD:34}
B.a9=new A.h("EUR","\u20ac",2)
B.V=new A.h("GBP","\xa3",2)
B.ad=new A.h("JPY","\xa5",0)
B.H=new A.h("CNY","\xa5",2)
B.M=new A.h("CAD","C$",2)
B.K=new A.h("AUD","A$",2)
B.N=new A.h("CHF","CHF",2)
B.W=new A.h("MXN","MX$",2)
B.L=new A.h("BRL","R$",2)
B.J=new A.h("ARS","AR$",2)
B.O=new A.h("CLP","CLP$",0)
B.P=new A.h("COP","COL$",0)
B.a8=new A.h("PEN","S/",2)
B.a5=new A.h("UYU","UY$",2)
B.a_=new A.h("KRW","\u20a9",0)
B.a0=new A.h("INR","\u20b9",2)
B.T=new A.h("RUB","\u20bd",2)
B.a7=new A.h("ZAR","R",2)
B.a1=new A.h("SEK","kr",2)
B.Y=new A.h("NOK","kr",2)
B.Q=new A.h("DKK","kr",2)
B.a3=new A.h("PLN","z\u0142",2)
B.U=new A.h("TRY","\u20ba",2)
B.I=new A.h("AED","AED",2)
B.ab=new A.h("SAR","\ufdfc",2)
B.a4=new A.h("ILS","\u20aa",2)
B.aa=new A.h("THB","\u0e3f",2)
B.a6=new A.h("VND","\u20ab",0)
B.S=new A.h("IDR","Rp",0)
B.ac=new A.h("PHP","\u20b1",2)
B.X=new A.h("MYR","RM",2)
B.a2=new A.h("SGD","S$",2)
B.R=new A.h("HKD","HK$",2)
B.Z=new A.h("NZD","NZ$",2)
B.o=new A.x(B.bo,[B.t,B.a9,B.V,B.ad,B.H,B.M,B.K,B.N,B.W,B.L,B.J,B.O,B.P,B.a8,B.a5,B.a_,B.a0,B.T,B.a7,B.a1,B.Y,B.Q,B.a3,B.U,B.I,B.ab,B.a4,B.aa,B.a6,B.S,B.ac,B.X,B.a2,B.R,B.Z],A.T("x<c,h>"))
B.bj={zero:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,sixteen:16,seventeen:17,eighteen:18,nineteen:19,twenty:20,thirty:21,forty:22,fifty:23,sixty:24,seventy:25,eighty:26,ninety:27}
B.bh=new A.x(B.bj,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,30,40,50,60,70,80,90],u.I)
B.B={}
B.c2=new A.x(B.B,[],u.w)
B.c3=new A.x(B.B,[],A.T("x<c,z>"))
B.bp={cero:0,uno:1,un:2,una:3,dos:4,tres:5,cuatro:6,cinco:7,seis:8,siete:9,ocho:10,nueve:11,diez:12,once:13,doce:14,trece:15,catorce:16,quince:17,dieciseis:18,diecisiete:19,dieciocho:20,diecinueve:21,veinte:22,veintiuno:23,veintiun:24,veintiuna:25,veintidos:26,veintitres:27,veinticuatro:28,veinticinco:29,veintiseis:30,veintisiete:31,veintiocho:32,veintinueve:33,treinta:34,cuarenta:35,cincuenta:36,sesenta:37,setenta:38,ochenta:39,noventa:40,cien:41,ciento:42,doscientos:43,doscientas:44,trescientos:45,trescientas:46,cuatrocientos:47,cuatrocientas:48,quinientos:49,quinientas:50,seiscientos:51,seiscientas:52,setecientos:53,setecientas:54,ochocientos:55,ochocientas:56,novecientos:57,novecientas:58}
B.bi=new A.x(B.bp,[0,1,1,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,21,21,22,23,24,25,26,27,28,29,30,40,50,60,70,80,90,100,100,200,200,300,300,400,400,500,500,600,600,700,700,800,800,900,900],u.I)
B.bs={enero:0,ene:1,january:2,jan:3,febrero:4,feb:5,february:6,marzo:7,mar:8,march:9,abril:10,abr:11,april:12,apr:13,mayo:14,may:15,junio:16,jun:17,june:18,julio:19,jul:20,july:21,agosto:22,ago:23,august:24,aug:25,septiembre:26,setiembre:27,sep:28,sept:29,september:30,octubre:31,oct:32,october:33,noviembre:34,nov:35,november:36,diciembre:37,dic:38,december:39,dec:40}
B.p=new A.x(B.bs,[1,1,1,1,2,2,2,3,3,3,4,4,4,4,5,5,6,6,6,7,7,7,8,8,8,8,9,9,9,9,9,10,10,10,11,11,11,12,12,12,12],u.I)
B.bu={y:0,and:1}
B.bw=new A.O(B.bu,2,u.M)
B.bt={mil:0,thousand:1}
B.i=new A.O(B.bt,2,u.M)
B.bl={millon:0,millones:1,million:2,millions:3}
B.j=new A.O(B.bl,4,u.M)
B.bm={total:0,of:1,de:2,x:3}
B.bx=new A.O(B.bm,4,u.M)
B.br={a:0,at:1,cada:2,por:3,"c/u":4,each:5}
B.by=new A.O(B.br,6,u.M)
B.bq={un:0,una:1,uno:2,one:3}
B.bz=new A.O(B.bq,4,u.M)
B.bA=A.j0("l")
B.C=new A.aJ(0,"num")
B.k=new A.aJ(1,"op")
B.D=new A.aJ(2,"lparen")
B.E=new A.aJ(3,"rparen")
B.c0=new A.at(B.D,0,"")
B.c1=new A.at(B.E,0,"")})();(function staticFields(){$.G=A.m([],u.f)
$.e5=null
$.dS=null
$.dR=null
$.cv=A.m([],A.T("j<K<l>?>"))
$.dV="USD"
$.dU=!1
$.de="es"})();(function lazyInitializers(){var t=hunkHelpers.lazyFinal
t($,"j2","eV",()=>A.eK("_$dart_dartClosure"))
t($,"j1","dJ",()=>A.eK("_$dart_dartClosure_dartJSInterop"))
t($,"jC","fo",()=>A.m([new J.bD()],A.T("j<b6>")))
t($,"j5","eW",()=>A.Z(A.co({
toString:function(){return"$receiver$"}})))
t($,"j6","eX",()=>A.Z(A.co({$method$:null,
toString:function(){return"$receiver$"}})))
t($,"j7","eY",()=>A.Z(A.co(null)))
t($,"j8","eZ",()=>A.Z(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(s){return s.message}}()))
t($,"jb","f1",()=>A.Z(A.co(void 0)))
t($,"jc","f2",()=>A.Z(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(s){return s.message}}()))
t($,"ja","f0",()=>A.Z(A.ea(null)))
t($,"j9","f_",()=>A.Z(function(){try{null.$method$}catch(s){return s.message}}()))
t($,"je","f4",()=>A.Z(A.ea(void 0)))
t($,"jd","f3",()=>A.Z(function(){try{(void 0).$method$}catch(s){return s.message}}()))
t($,"jm","d9",()=>A.eN(B.bA))
t($,"jt","fg",()=>A.a("\\b(?:cuesta|cuestan|cost\xf3|costo|costaron|vale|valen|precio|price|cost|pagu\xe9|pague|gast\xe9|gaste)\\b",!1))
t($,"jA","fm",()=>A.m([A.a("\\bentre\\s+([$\u20ac\xa3]?\\s*[\\d.,]+)\\s+(?:y|and|a)\\s+([$\u20ac\xa3]?\\s*[\\d.,]+)",!1),A.a("\\bde\\s+([$\u20ac\xa3]?\\s*[\\d.,]+)\\s+(?:a|hasta|to)\\s+([$\u20ac\xa3]?\\s*[\\d.,]+)",!1),A.a("^\\s*([$\u20ac\xa3]?\\s*[\\d.,]+)\\s*[-\u2013\u2014]\\s*([$\u20ac\xa3]?\\s*[\\d.,]+)\\s*$",!0),A.a("^\\s*([$\u20ac\xa3]?\\s*[\\d.,]+)\\s+(?:a|o|hasta|to)\\s+([$\u20ac\xa3]?\\s*[\\d.,]+)\\s*$",!1)],A.T("j<dl>")))
t($,"jl","fa",()=>A.a("^\\s*(\\d[\\d.,]*)\\s+.+?\\s+(?:a|at|@|cada|c/u|por|\xd7|x|\\*)\\s+(.+)$",!1))
t($,"jo","fc",()=>A.a("^\\s*(\\d[\\d.,]*)\\s+(\\S.*)$",!0))
t($,"jp","fd",()=>A.a("^\\s*(\\d[\\d.,]*)\\s+[^\\d+\\-*/\xd7x]+?\\s+([$\u20ac\xa3]?\\s*\\d[\\d.,]*(?:\\s*[+\\-*/]\\s*[\\d.,]+)*)\\s*$",!0))
t($,"jg","f6",()=>{var s,r,q,p,o=u.N,n=A.T("t"),m=A.b_(o,n)
for(s=A.fU(B.x,!0,n),s.push(B.v),s.push(B.u),r=s.length,q=0;q<s.length;s.length===r||(0,A.aP)(s),++q){p=s[q]
m.aV(0,A.di([A.aK(p.a),p,A.aK(p.b),p,A.aK(p.c),p],o,n))}return m})
t($,"jh","dK",()=>A.a("\\b("+B.o.gH().L(0,"|")+")\\b",!1))
t($,"jD","dN",()=>A.a("["+B.A.gH().ai(0,A.eI(),u.N).ah(0)+"]",!0))
t($,"ji","f7",()=>A.a("(?<![A-Za-z\\u00c0-\\u024f])("+B.y.gH().L(0,"|")+"|pesos?)(?![A-Za-z\\u00c0-\\u024f])",!1))
t($,"jw","fi",()=>A.a("\\s*(?:\\b(?:x|por|al|a\\s+la|cada|per|a|each)\\s*|/\\s*)(?:mes|semana|d[i\xed]a|a[\xf1n]o|quincena|month|week|day|year)\\b",!1))
t($,"jx","fj",()=>A.a("\\b(?:mensual(?:es)?|semanal(?:es)?|diari[oa]s?|anual(?:es)?|quincenal(?:es)?|monthly|weekly|daily|yearly)\\b",!1))
t($,"jr","dL",()=>A.a("(\\d+(?:\\.\\d+)?)([kKmM])\\b",!0))
t($,"jn","fb",()=>A.a("(^|\\s)([A-Za-z\\u00c0-\\u024f][A-Za-z\\u00c0-\\u024f'\u2019]*)[.,;:!?]?(?=\\s|$)",!0))
t($,"jk","f9",()=>A.a("\\(?\\s*\\b(?:(?:la|a|the|one)\\s+)?(mitad|half|tercio|tercera\\s+parte|third|cuarto|cuarta\\s+parte|quarter)\\b(?:\\s+(?:de|of)\\b)?\\s*\\)?",!1))
t($,"ju","dM",()=>{var s=B.p.gH().aH(0)
B.b.W(s,new A.cK())
return B.b.L(s,"|")})
t($,"jJ","fs",()=>B.z.gH().L(0,"|"))
t($,"jB","fn",()=>A.a("(?<![A-Za-z\\u00c0-\\u024f])(?:anteayer|antier|antes de ayer|ayer|hoy|day before yesterday|yesterday|today)(?![A-Za-z\\u00c0-\\u024f])",!1))
t($,"jK","ft",()=>A.a("(?<![A-Za-z\\u00c0-\\u024f])(?:(?:el|este|on|last|el pasado)\\s+)?("+$.fs()+")(?:\\s+pasado)?(?![A-Za-z\\u00c0-\\u024f])",!1))
t($,"jj","f8",()=>A.a("(?<![A-Za-z\\u00c0-\\u024f0-9])(?:el\\s+)?([0-3]?[0-9])\\s*(?:de\\s+)?("+$.dM()+")\\.?(?:\\s+(?:de\\s+)?(20[0-9]{2}))?(?![A-Za-z\\u00c0-\\u024f])",!1))
t($,"jv","fh",()=>A.a("(?<![A-Za-z\\u00c0-\\u024f])("+$.dM()+")\\.?\\s+([0-3]?[0-9])(?:st|nd|rd|th)?(?:,?\\s+(20[0-9]{2}))?(?![A-Za-z\\u00c0-\\u024f0-9])",!1))
t($,"jE","fp",()=>A.a("(?<![\\d.,/])([0-3]?\\d)[/-]([01]?\\d)(?:[/-](\\d{2}|\\d{4}))?(?![\\d.,/])",!0))
t($,"jq","fe",()=>A.a("(?<![\\d.,])\\d+(?:[.,]\\d+)+(?![\\d])",!0))
t($,"jF","fq",()=>A.a("(\\d+(?:\\.\\d+)?)\\s*(?:mil|lucas?|thousand)(?![A-Za-z\\u00c0-\\u024f])",!1))
t($,"js","ff",()=>A.a("(\\d+(?:\\.\\d+)?)\\s*(?:millones|mill[o\xf3]n|palos?|millions?)(?![A-Za-z\\u00c0-\\u024f])",!1))
t($,"jL","fu",()=>A.a("[A-Za-z\\u00c0-\\u024f]+",!0))
t($,"jH","da",()=>{var s,r,q,p,o,n=A.b_(u.N,A.T("k"))
for(s=0;s<26;++s){r=B.az[s]
for(q=r.d,p=q.length,o=0;o<p;++o)n.k(0,q[o],r)}return n})
t($,"jf","f5",()=>{var s=$.da().gH().aH(0)
B.b.W(s,new A.cA())
return s})
t($,"jG","dO",()=>B.b.ai($.f5(),A.eI(),u.N).L(0,"|"))
t($,"jI","fr",()=>A.a("[0-9]\\s*("+$.dO()+")(?![A-Za-z\\u00c0-\\u024f])",!1))
t($,"jy","fk",()=>A.a("^\\s*(?:a|at|@|cada|c\\/u|por|x|\xd7|\\*)\\s*[$\u20ac\xa3]?\\s*[0-9]",!1))
t($,"jz","fl",()=>A.a("([0-9][0-9.,]*)\\s*("+$.dO()+")(?![A-Za-z\\u00c0-\\u024f])\\s*(?:(?:a|at|@|cada|c\\/u|por|x|\xd7|\\*)\\s*)?(.+)",!1))})();(function nativeSupport(){!function(){var t=function(a){var n={}
n[a]=1
return Object.keys(hunkHelpers.convertToFastObject(n))[0]}
v.getIsolateTag=function(a){return t("___dart_"+a+v.isolateTag)}
var s="___dart_isolate_tags_"
var r=Object[s]||(Object[s]=Object.create(null))
var q="_ZxYxX"
for(var p=0;;p++){var o=t(q+"_"+p+"_")
if(!(o in r)){r[o]=1
v.isolateTag=o
break}}}()
hunkHelpers.setOrUpdateInterceptorsByTag({})
hunkHelpers.setOrUpdateLeafTags({})})()
Function.prototype.$0=function(){return this()}
Function.prototype.$2=function(a,b){return this(a,b)}
Function.prototype.$1=function(a){return this(a)}
Function.prototype.$1$0=function(){return this()}
Function.prototype.$3=function(a,b,c){return this(a,b,c)}
Function.prototype.$4=function(a,b,c,d){return this(a,b,c,d)}
convertAllToFastObject(w)
convertToFastObject($);(function(a){if(typeof document==="undefined"){a(null)
return}if(typeof document.currentScript!="undefined"){a(document.currentScript)
return}var t=document.scripts
function onLoad(b){for(var r=0;r<t.length;++r){t[r].removeEventListener("load",onLoad,false)}a(b.target)}for(var s=0;s<t.length;++s){t[s].addEventListener("load",onLoad,false)}})(function(a){v.currentScript=a
var t=A.iP
if(typeof dartMainRunner==="function"){dartMainRunner(t,[])}else{t([])}})})()