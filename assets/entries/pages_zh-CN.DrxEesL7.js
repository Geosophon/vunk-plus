import{n as e}from"../chunks/chunk-9C0vUP4u.js";import{$ as t,A as n,B as r,C as i,D as a,F as o,G as s,H as c,I as l,J as u,K as d,L as f,M as p,N as m,O as h,P as g,Q as _,R as v,S as y,T as b,U as x,V as S,W as C,X as w,Y as T,Z as ee,_ as E,a as te,b as D,c as ne,d as re,et as O,f as k,g as A,h as j,i as ie,j as ae,k as oe,l as M,m as N,n as se,nt as P,o as ce,p as F,q as I,r as le,s as ue,t as de,tt as fe,u as pe,v as me,w as he,x as L,y as R,z}from"../chunks/chunk-BI4q_Yig.js";import{t as ge}from"../chunks/chunk-DZGNAxmP.js";/* empty css                      *//* empty css                      */import{c as _e,s as ve}from"../chunks/chunk-BosTgifi.js";function ye(e,t,n={}){let r={};for(let i in e){if(i===`$`)continue;let a=e[i],o=i.charCodeAt(0)===58;if(n.parseJson&&o){if(typeof a==`string`){try{r[i.slice(1)]=JSON.parse(a);continue}catch{}r[i.slice(1)]=ve(t,a);continue}r[i.slice(1)]=a}else{if(o&&typeof a==`string`){let e=ve(t,a);if(e!==void 0){r[i.slice(1)]=e;continue}}r[i]=a}}return r}var be=e({onHydrationEnd:()=>xe});async function xe(e){let{urlOriginal:t}=e;t.endsWith(`/`)&&ge(t.slice(0,-1))}var Se=`vvc-locale`,Ce=`vvc-content-demos`,we=`vvc-content-sources`,Te=`vvc-content-parsed-sources`,Ee=`vvc-content-components`,De={name:`en-US`,vvc:{cmd:{placeholder:`Search docs...`,emptyHint:`Type to search docs`,noResults:`No matching results`,navHint:`Navigate`,selectHint:`Select`,closeHint:`Close`,ariaLabel:`Search docs`},toc:{heading:`On this page`},search:{buttonLabel:`Search docs...`},surround:{prev:`Previous page`,next:`Next page`},page:{notFound:`Page not found: {path}`},codePreview:{showSource:`View source`,hideSource:`Hide source`},demo:{showSource:`View source`,hideSource:`Hide source`}}},Oe={name:`zh-CN`,vvc:{cmd:{placeholder:`搜索文档...`,emptyHint:`输入关键词搜索文档`,noResults:`没有匹配结果`,navHint:`导航`,selectHint:`选择`,closeHint:`关闭`,ariaLabel:`搜索文档`},toc:{heading:`本页目录`},search:{buttonLabel:`搜索文档...`},surround:{prev:`上一页`,next:`下一页`},page:{notFound:`找不到内容：{path}`},codePreview:{showSource:`查看源代码`,hideSource:`隐藏源代码`},demo:{showSource:`查看源代码`,hideSource:`隐藏源代码`}}},ke=L({__name:`index`,props:{locale:{type:Object,default:void 0}},emits:{},setup(e){return ae(Se,ee(e,`locale`)),(e,t)=>m(e.$slots,`default`)}});function Ae(e){let t=e?._baseServer;return t?je(t):`/`}function je(e){return e.length>1&&e.endsWith(`/`)?e.slice(0,-1):e||`/`}var Me=L({__name:`index`,props:{open:{type:Boolean,default:!1},direction:{type:String,default:`left`},to:{type:String,default:`body`},dismissible:{type:Boolean,default:!0},width:{type:String,default:`75vw`}},emits:{"update:open":e=>!0},setup(e,{emit:t}){let r=e,i=t,a=I(!1);oe(()=>{a.value=!0});function o(){r.dismissible&&i(`update:open`,!1)}return(e,t)=>a.value?(n(),N(re,{key:0,to:e.to},[R(ce,{name:`vvc-drawer-fade`},{default:z(()=>[e.open?(n(),A(`div`,{key:0,class:`vvc-drawer-overlay`,onClick:o},[R(ce,{name:`vvc-drawer-${e.direction}`},{default:z(()=>[e.open?(n(),A(`div`,{key:0,class:O([`vvc-drawer-panel`,`vvc-drawer-panel--${e.direction}`]),style:fe({width:e.width,maxWidth:`360px`}),onClick:t[0]||=ne(()=>{},[`stop`])},[m(e.$slots,`default`)],6)):j(``,!0)]),_:3},8,[`name`])])):j(``,!0)]),_:3})],8,[`to`])):j(``,!0)}}),Ne={href:{type:String,default:``},target:{type:String,default:void 0},rel:{type:String,default:void 0}},Pe={},Fe=[`href`,`target`,`rel`],Ie=L({__name:`index`,props:Ne,emits:Pe,setup(e,{emit:t}){let r=e,i=te(),a=k(()=>/^(https?:)?\/\//i.test(r.href)),o=k(()=>r.target===void 0?a.value?`_blank`:void 0:r.target),s=k(()=>r.rel===void 0?a.value?`noopener noreferrer`:void 0:r.rel);function c(e,t){let n=t;return n.endsWith(`/`)&&n!==`/`&&(n=n.slice(0,-1)),n===`/`?e:`${n}${e}`}let l=k(()=>{let e=r.href;return!e||!e.startsWith(`/`)?e:c(e,Ae(i))});return(e,t)=>(n(),A(`a`,{href:l.value,target:o.value,rel:s.value},[m(e.$slots,`default`)],8,Fe))}}),Le={key:0,class:`vvc-layout-nav-caret`,viewBox:`0 0 16 16`,width:`14`,height:`14`,fill:`none`,"aria-hidden":`true`},Re={key:0,class:`vvc-layout-nav-panel`},ze={class:`vvc-layout-nav-list`},Be=L({name:`LayoutNavNode`,__name:`LayoutNavNode`,props:{item:{},currentPath:{},depth:{}},setup(e){let r=e,i=k(()=>r.depth??0),a=k(()=>!!r.item.children?.length),o=k(()=>r.item.matchPath??r.item.path),s=k(()=>r.currentPath===o.value||r.currentPath.startsWith(`${o.value}/`));return(r,o)=>{let c=g(`LayoutNavNode`,!0);return n(),A(`li`,{class:O([`vvc-layout-nav-node`,{"vvc-layout-nav-node--nested":i.value>0,"vvc-layout-nav-node--branch":a.value}])},[R(t(Ie),{href:e.item.path,class:O([`vvc-layout-nav-link`,{"is-active":s.value,"has-children":a.value}]),"data-vike":`false`},{default:z(()=>[me(P(e.item.title)+` `,1),a.value?(n(),A(`svg`,Le,[...o[0]||=[F(`path`,{d:`M4.75 6.5 8 9.75l3.25-3.25`,stroke:`currentColor`,"stroke-width":`1.6`,"stroke-linecap":`round`,"stroke-linejoin":`round`},null,-1)]])):j(``,!0)]),_:1},8,[`href`,`class`]),a.value?(n(),A(`div`,Re,[F(`ul`,ze,[(n(!0),A(M,null,p(e.item.children,t=>(n(),N(c,{key:t.matchPath??t.path,item:t,"current-path":e.currentPath,depth:i.value+1},null,8,[`item`,`current-path`,`depth`]))),128))])])):j(``,!0)],2)}}}),Ve={class:`vvc-layout-nav-mobile-node`},He={class:`vvc-layout-nav-mobile-row`},Ue=[`aria-expanded`],We={key:0,class:`vvc-layout-nav-mobile-children`},Ge=L({name:`LayoutNavMobileNode`,__name:`LayoutNavMobileNode`,props:{item:{},currentPath:{}},emits:[`navigate`],setup(e,{emit:r}){let i=e,a=r;function o(e,t){return t===e||t.startsWith(`${e}/`)}function s(e,t){return o(e.matchPath??e.path,t)?!0:e.children?.some(e=>s(e,t))??!1}let c=k(()=>!!i.item.children?.length),l=k(()=>i.item.matchPath??i.item.path),u=k(()=>o(l.value,i.currentPath)),d=k(()=>i.item.children?.some(e=>s(e,i.currentPath))??!1),f=I(u.value||d.value);return v([u,d],([e,t])=>{(e||t)&&(f.value=!0)}),(r,i)=>{let o=g(`LayoutNavMobileNode`,!0);return n(),A(`li`,Ve,[F(`div`,He,[R(t(Ie),{href:e.item.path,class:O([`vvc-layout-nav-mobile-link`,{"is-active":u.value}]),"data-vike":`false`,onClick:i[0]||=e=>a(`navigate`)},{default:z(()=>[me(P(e.item.title),1)]),_:1},8,[`href`,`class`]),c.value?(n(),A(`button`,{key:0,type:`button`,class:O([`vvc-layout-nav-mobile-toggle`,{"is-open":f.value}]),"aria-expanded":f.value,"aria-label":`Toggle section`,onClick:i[1]||=e=>f.value=!f.value},[...i[3]||=[F(`svg`,{viewBox:`0 0 16 16`,width:`16`,height:`16`,fill:`none`,"aria-hidden":`true`},[F(`path`,{d:`M4.75 6.5 8 9.75l3.25-3.25`,stroke:`currentColor`,"stroke-width":`1.6`,"stroke-linecap":`round`,"stroke-linejoin":`round`})],-1)]],10,Ue)):j(``,!0)]),R(ce,{name:`vvc-layout-nav-mobile-children`},{default:z(()=>[c.value&&f.value?(n(),A(`ul`,We,[(n(!0),A(M,null,p(e.item.children,t=>(n(),N(o,{key:t.matchPath??t.path,item:t,"current-path":e.currentPath,onNavigate:i[2]||=e=>a(`navigate`)},null,8,[`item`,`current-path`]))),128))])):j(``,!0)]),_:1})])}}}),Ke={items:{type:Array,default:()=>[]},currentPath:{type:String,default:``}},qe={key:0,class:`vvc-layout-nav`,"aria-label":`Primary`},Je={class:`vvc-layout-nav-root`},Ye={key:1,class:`vvc-layout-nav-mobile`},Xe=[`aria-expanded`],Ze={class:`vvc-layout-nav-mobile-header`},Qe={class:`vvc-layout-nav-mobile-panel`,"aria-label":`Primary`},$e={class:`vvc-layout-nav-mobile-list`},et=L({__name:`index`,props:Ke,setup(e){let r=e,i=te(),a=k(()=>{if(r.items.length)return r.items;let e=i.data;return e?.headerNav?.length?e.headerNav:i.headerNav??[]}),o=k(()=>{if(r.currentPath)return r.currentPath;let e=i.urlPathname??(typeof window>`u`?`/`:window.location.pathname),t=Ae(i);if(t===`/`||!e.startsWith(t))return e;let n=e.slice(t.length);return n.startsWith(`/`)?n:`/${n}`}),s=I(!1);return v(o,()=>{s.value=!1}),(e,r)=>(n(),A(M,null,[a.value.length?(n(),A(`nav`,qe,[F(`ul`,Je,[(n(!0),A(M,null,p(a.value,e=>(n(),N(Be,{key:e.matchPath??e.path,item:e,"current-path":o.value},null,8,[`item`,`current-path`]))),128))])])):j(``,!0),a.value.length?(n(),A(`div`,Ye,[F(`button`,{type:`button`,class:`vvc-layout-nav-mobile-trigger`,"aria-label":`Open navigation`,"aria-expanded":s.value,onClick:r[0]||=e=>s.value=!0},[...r[4]||=[F(`svg`,{viewBox:`0 0 16 16`,width:`18`,height:`18`,fill:`currentColor`,"aria-hidden":`true`},[F(`path`,{d:`M2 3h12a1 1 0 0 1 0 2H2a1 1 0 1 1 0-2zm0 4h12a1 1 0 0 1 0 2H2a1 1 0 0 1 0-2zm0 4h12a1 1 0 0 1 0 2H2a1 1 0 0 1 0-2z`})],-1)]],8,Xe),R(t(Me),{open:s.value,"onUpdate:open":r[3]||=e=>s.value=e,direction:`left`,width:`min(22rem, 86vw)`},{default:z(()=>[F(`div`,Ze,[r[6]||=F(`span`,{class:`vvc-layout-nav-mobile-title`},`Menu`,-1),F(`button`,{type:`button`,class:`vvc-layout-nav-mobile-close`,"aria-label":`Close navigation`,onClick:r[1]||=e=>s.value=!1},[...r[5]||=[F(`svg`,{viewBox:`0 0 16 16`,width:`20`,height:`20`,fill:`currentColor`,"aria-hidden":`true`},[F(`path`,{d:`M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708z`})],-1)]])]),F(`nav`,Qe,[F(`ul`,$e,[(n(!0),A(M,null,p(a.value,e=>(n(),N(Ge,{key:e.matchPath??e.path,item:e,"current-path":o.value,onNavigate:r[2]||=e=>s.value=!1},null,8,[`item`,`current-path`]))),128))])])]),_:1},8,[`open`])])):j(``,!0)],64))}}),tt=[{label:`light`,icon:`☀️`},{label:`dark`,icon:`🌙`},{label:`system`,icon:`💻`}],nt={black:{500:`#000000`,400:`#334155`,600:`#000000`},red:{500:`#ef4444`,400:`#f87171`,600:`#dc2626`},orange:{500:`#f97316`,400:`#fb923c`,600:`#ea580c`},amber:{500:`#f59e0b`,400:`#fbbf24`,600:`#d97706`},yellow:{500:`#eab308`,400:`#facc15`,600:`#ca8a04`},lime:{500:`#84cc16`,400:`#a3e635`,600:`#65a30d`},green:{500:`#22c55e`,400:`#4ade80`,600:`#16a34a`},emerald:{500:`#10b981`,400:`#34d399`,600:`#059669`},teal:{500:`#14b8a6`,400:`#2dd4bf`,600:`#0d9488`},cyan:{500:`#06b6d4`,400:`#22d3ee`,600:`#0891b2`},sky:{500:`#0ea5e9`,400:`#38bdf8`,600:`#0284c7`},blue:{500:`#3b82f6`,400:`#60a5fa`,600:`#2563eb`},indigo:{500:`#6366f1`,400:`#818cf8`,600:`#4f46e5`},violet:{500:`#8b5cf6`,400:`#a78bfa`,600:`#7c3aed`},purple:{500:`#a855f7`,400:`#c084fc`,600:`#9333ea`},fuchsia:{500:`#d946ef`,400:`#e879f9`,600:`#c026d3`},pink:{500:`#ec4899`,400:`#f472b6`,600:`#db2777`},rose:{500:`#f43f5e`,400:`#fb7185`,600:`#e11d48`}},rt={black:{500:`#ffffff`,400:`#e2e8f0`,600:`#cbd5e1`}},it={slate:{500:`#64748b`,400:`#94a3b8`,600:`#475569`},gray:{500:`#6b7280`,400:`#9ca3af`,600:`#4b5563`},zinc:{500:`#71717a`,400:`#a1a1aa`,600:`#52525b`},neutral:{500:`#737373`,400:`#a3a3a3`,600:`#525252`},stone:{500:`#78716c`,400:`#a8a29e`,600:`#57534e`}},{min:at,max:ot}=Math,st=(e,t=0,n=1)=>at(ot(t,e),n),ct=e=>{e._clipped=!1,e._unclipped=e.slice(0);for(let t=0;t<=3;t++)t<3?((e[t]<0||e[t]>255)&&(e._clipped=!0),e[t]=st(e[t],0,255)):t===3&&(e[t]=st(e[t],0,1));return e},lt={};for(let e of[`Boolean`,`Number`,`String`,`Function`,`Array`,`Date`,`RegExp`,`Undefined`,`Null`])lt[`[object ${e}]`]=e.toLowerCase();function B(e){return lt[Object.prototype.toString.call(e)]||`object`}var V=(e,t=null)=>e.length>=3?Array.prototype.slice.call(e):B(e[0])==`object`&&t?t.split(``).filter(t=>e[0][t]!==void 0).map(t=>e[0][t]):e[0].slice(0),ut=e=>{if(e.length<2)return null;let t=e.length-1;return B(e[t])==`string`?e[t].toLowerCase():null},{PI:dt,min:ft,max:pt}=Math,H=e=>Math.round(e*100)/100,mt=e=>Math.round(e*100)/100,ht=dt*2,gt=dt/3,_t=dt/180,vt=180/dt;function yt(e){return[...e.slice(0,3).reverse(),...e.slice(3)]}var U={format:{},autodetect:[]},W=class{constructor(...e){let t=this;if(B(e[0])===`object`&&e[0].constructor&&e[0].constructor===this.constructor)return e[0];let n=ut(e),r=!1;if(!n){r=!0,U.sorted||=(U.autodetect=U.autodetect.sort((e,t)=>t.p-e.p),!0);for(let t of U.autodetect)if(n=t.test(...e),n)break}if(U.format[n])t._rgb=ct(U.format[n].apply(null,r?e:e.slice(0,-1)));else throw Error(`unknown format: `+e);t._rgb.length===3&&t._rgb.push(1)}toString(){return B(this.hex)==`function`?this.hex():`[${this._rgb.join(`,`)}]`}},bt=`3.2.0`,G=(...e)=>new W(...e);G.version=bt;var xt={aliceblue:`#f0f8ff`,antiquewhite:`#faebd7`,aqua:`#00ffff`,aquamarine:`#7fffd4`,azure:`#f0ffff`,beige:`#f5f5dc`,bisque:`#ffe4c4`,black:`#000000`,blanchedalmond:`#ffebcd`,blue:`#0000ff`,blueviolet:`#8a2be2`,brown:`#a52a2a`,burlywood:`#deb887`,cadetblue:`#5f9ea0`,chartreuse:`#7fff00`,chocolate:`#d2691e`,coral:`#ff7f50`,cornflowerblue:`#6495ed`,cornsilk:`#fff8dc`,crimson:`#dc143c`,cyan:`#00ffff`,darkblue:`#00008b`,darkcyan:`#008b8b`,darkgoldenrod:`#b8860b`,darkgray:`#a9a9a9`,darkgreen:`#006400`,darkgrey:`#a9a9a9`,darkkhaki:`#bdb76b`,darkmagenta:`#8b008b`,darkolivegreen:`#556b2f`,darkorange:`#ff8c00`,darkorchid:`#9932cc`,darkred:`#8b0000`,darksalmon:`#e9967a`,darkseagreen:`#8fbc8f`,darkslateblue:`#483d8b`,darkslategray:`#2f4f4f`,darkslategrey:`#2f4f4f`,darkturquoise:`#00ced1`,darkviolet:`#9400d3`,deeppink:`#ff1493`,deepskyblue:`#00bfff`,dimgray:`#696969`,dimgrey:`#696969`,dodgerblue:`#1e90ff`,firebrick:`#b22222`,floralwhite:`#fffaf0`,forestgreen:`#228b22`,fuchsia:`#ff00ff`,gainsboro:`#dcdcdc`,ghostwhite:`#f8f8ff`,gold:`#ffd700`,goldenrod:`#daa520`,gray:`#808080`,green:`#008000`,greenyellow:`#adff2f`,grey:`#808080`,honeydew:`#f0fff0`,hotpink:`#ff69b4`,indianred:`#cd5c5c`,indigo:`#4b0082`,ivory:`#fffff0`,khaki:`#f0e68c`,laserlemon:`#ffff54`,lavender:`#e6e6fa`,lavenderblush:`#fff0f5`,lawngreen:`#7cfc00`,lemonchiffon:`#fffacd`,lightblue:`#add8e6`,lightcoral:`#f08080`,lightcyan:`#e0ffff`,lightgoldenrod:`#fafad2`,lightgoldenrodyellow:`#fafad2`,lightgray:`#d3d3d3`,lightgreen:`#90ee90`,lightgrey:`#d3d3d3`,lightpink:`#ffb6c1`,lightsalmon:`#ffa07a`,lightseagreen:`#20b2aa`,lightskyblue:`#87cefa`,lightslategray:`#778899`,lightslategrey:`#778899`,lightsteelblue:`#b0c4de`,lightyellow:`#ffffe0`,lime:`#00ff00`,limegreen:`#32cd32`,linen:`#faf0e6`,magenta:`#ff00ff`,maroon:`#800000`,maroon2:`#7f0000`,maroon3:`#b03060`,mediumaquamarine:`#66cdaa`,mediumblue:`#0000cd`,mediumorchid:`#ba55d3`,mediumpurple:`#9370db`,mediumseagreen:`#3cb371`,mediumslateblue:`#7b68ee`,mediumspringgreen:`#00fa9a`,mediumturquoise:`#48d1cc`,mediumvioletred:`#c71585`,midnightblue:`#191970`,mintcream:`#f5fffa`,mistyrose:`#ffe4e1`,moccasin:`#ffe4b5`,navajowhite:`#ffdead`,navy:`#000080`,oldlace:`#fdf5e6`,olive:`#808000`,olivedrab:`#6b8e23`,orange:`#ffa500`,orangered:`#ff4500`,orchid:`#da70d6`,palegoldenrod:`#eee8aa`,palegreen:`#98fb98`,paleturquoise:`#afeeee`,palevioletred:`#db7093`,papayawhip:`#ffefd5`,peachpuff:`#ffdab9`,peru:`#cd853f`,pink:`#ffc0cb`,plum:`#dda0dd`,powderblue:`#b0e0e6`,purple:`#800080`,purple2:`#7f007f`,purple3:`#a020f0`,rebeccapurple:`#663399`,red:`#ff0000`,rosybrown:`#bc8f8f`,royalblue:`#4169e1`,saddlebrown:`#8b4513`,salmon:`#fa8072`,sandybrown:`#f4a460`,seagreen:`#2e8b57`,seashell:`#fff5ee`,sienna:`#a0522d`,silver:`#c0c0c0`,skyblue:`#87ceeb`,slateblue:`#6a5acd`,slategray:`#708090`,slategrey:`#708090`,snow:`#fffafa`,springgreen:`#00ff7f`,steelblue:`#4682b4`,tan:`#d2b48c`,teal:`#008080`,thistle:`#d8bfd8`,tomato:`#ff6347`,turquoise:`#40e0d0`,violet:`#ee82ee`,wheat:`#f5deb3`,white:`#ffffff`,whitesmoke:`#f5f5f5`,yellow:`#ffff00`,yellowgreen:`#9acd32`},St=/^#?([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/,Ct=/^#?([A-Fa-f0-9]{8}|[A-Fa-f0-9]{4})$/,wt=e=>{if(e.match(St)){(e.length===4||e.length===7)&&(e=e.substr(1)),e.length===3&&(e=e.split(``),e=e[0]+e[0]+e[1]+e[1]+e[2]+e[2]);let t=parseInt(e,16);return[t>>16,t>>8&255,t&255,1]}if(e.match(Ct)){(e.length===5||e.length===9)&&(e=e.substr(1)),e.length===4&&(e=e.split(``),e=e[0]+e[0]+e[1]+e[1]+e[2]+e[2]+e[3]+e[3]);let t=parseInt(e,16);return[t>>24&255,t>>16&255,t>>8&255,Math.round((t&255)/255*100)/100]}throw Error(`unknown hex color: ${e}`)},{round:Tt}=Math,Et=(...e)=>{let[t,n,r,i]=V(e,`rgba`),a=ut(e)||`auto`;i===void 0&&(i=1),a===`auto`&&(a=i<1?`rgba`:`rgb`),t=Tt(t),n=Tt(n),r=Tt(r);let o=`000000`+(t<<16|n<<8|r).toString(16);o=o.substr(o.length-6);let s=`0`+Tt(i*255).toString(16);switch(s=s.substr(s.length-2),a.toLowerCase()){case`rgba`:return`#${o}${s}`;case`argb`:return`#${s}${o}`;default:return`#${o}`}};W.prototype.name=function(){let e=Et(this._rgb,`rgb`);for(let t of Object.keys(xt))if(xt[t]===e)return t.toLowerCase();return e},U.format.named=e=>{if(e=e.toLowerCase(),xt[e])return wt(xt[e]);throw Error(`unknown color name: `+e)},U.autodetect.push({p:5,test:(e,...t)=>{if(!t.length&&B(e)===`string`&&xt[e.toLowerCase()])return`named`}}),W.prototype.alpha=function(e,t=!1){return e!==void 0&&B(e)===`number`?t?(this._rgb[3]=e,this):new W([this._rgb[0],this._rgb[1],this._rgb[2],e],`rgb`):this._rgb[3]},W.prototype.clipped=function(){return this._rgb._clipped||!1};var Dt={Kn:18,labWhitePoint:`d65`,Xn:.95047,Yn:1,Zn:1.08883,t0:.137931034,t1:.206896552,t2:.12841855,t3:.008856452,kE:216/24389,kKE:8,kK:24389/27,RefWhiteRGB:{X:.95047,Y:1,Z:1.08883},MtxRGB2XYZ:{m00:.4124564390896922,m01:.21267285140562253,m02:.0193338955823293,m10:.357576077643909,m11:.715152155287818,m12:.11919202588130297,m20:.18043748326639894,m21:.07217499330655958,m22:.9503040785363679},MtxXYZ2RGB:{m00:3.2404541621141045,m01:-.9692660305051868,m02:.055643430959114726,m10:-1.5371385127977166,m11:1.8760108454466942,m12:-.2040259135167538,m20:-.498531409556016,m21:.041556017530349834,m22:1.0572251882231791},As:.9414285350000001,Bs:1.040417467,Cs:1.089532651,MtxAdaptMa:{m00:.8951,m01:-.7502,m02:.0389,m10:.2664,m11:1.7135,m12:-.0685,m20:-.1614,m21:.0367,m22:1.0296},MtxAdaptMaI:{m00:.9869929054667123,m01:.43230526972339456,m02:-.008528664575177328,m10:-.14705425642099013,m11:.5183602715367776,m12:.04004282165408487,m20:.15996265166373125,m21:.0492912282128556,m22:.9684866957875502}},Ot=new Map([[`a`,[1.0985,.35585]],[`b`,[1.0985,.35585]],[`c`,[.98074,1.18232]],[`d50`,[.96422,.82521]],[`d55`,[.95682,.92149]],[`d65`,[.95047,1.08883]],[`e`,[1,1,1]],[`f2`,[.99186,.67393]],[`f7`,[.95041,1.08747]],[`f11`,[1.00962,.6435]],[`icc`,[.96422,.82521]]]);function kt(e){let t=Ot.get(String(e).toLowerCase());if(!t)throw Error(`unknown Lab illuminant `+e);Dt.labWhitePoint=e,Dt.Xn=t[0],Dt.Zn=t[1]}function At(){return Dt.labWhitePoint}var jt=(...e)=>{e=V(e,`lab`);let[t,n,r]=e,[i,a,o]=Mt(t,n,r),[s,c,l]=Pt(i,a,o);return[s,c,l,e.length>3?e[3]:1]},Mt=(e,t,n)=>{let{kE:r,kK:i,kKE:a,Xn:o,Yn:s,Zn:c}=Dt,l=(e+16)/116,u=.002*t+l,d=l-.005*n,f=u*u*u,p=d*d*d,m=f>r?f:(116*u-16)/i,h=e>a?((e+16)/116)**3:e/i,g=p>r?p:(116*d-16)/i;return[m*o,h*s,g*c]},Nt=e=>{let t=Math.sign(e);return e=Math.abs(e),(e<=.0031308?e*12.92:1.055*e**(1/2.4)-.055)*t},Pt=(e,t,n)=>{let{MtxAdaptMa:r,MtxAdaptMaI:i,MtxXYZ2RGB:a,RefWhiteRGB:o,Xn:s,Yn:c,Zn:l}=Dt,u=s*r.m00+c*r.m10+l*r.m20,d=s*r.m01+c*r.m11+l*r.m21,f=s*r.m02+c*r.m12+l*r.m22,p=o.X*r.m00+o.Y*r.m10+o.Z*r.m20,m=o.X*r.m01+o.Y*r.m11+o.Z*r.m21,h=o.X*r.m02+o.Y*r.m12+o.Z*r.m22,g=(e*r.m00+t*r.m10+n*r.m20)*(p/u),_=(e*r.m01+t*r.m11+n*r.m21)*(m/d),v=(e*r.m02+t*r.m12+n*r.m22)*(h/f),y=g*i.m00+_*i.m10+v*i.m20,b=g*i.m01+_*i.m11+v*i.m21,x=g*i.m02+_*i.m12+v*i.m22,S=Nt(y*a.m00+b*a.m10+x*a.m20),C=Nt(y*a.m01+b*a.m11+x*a.m21),w=Nt(y*a.m02+b*a.m12+x*a.m22);return[S*255,C*255,w*255]},Ft=(...e)=>{let[t,n,r,...i]=V(e,`rgb`),[a,o,s]=Rt(t,n,r),[c,l,u]=It(a,o,s);return[c,l,u,...i.length>0&&i[0]<1?[i[0]]:[]]};function It(e,t,n){let{Xn:r,Yn:i,Zn:a,kE:o,kK:s}=Dt,c=e/r,l=t/i,u=n/a,d=c>o?c**(1/3):(s*c+16)/116,f=l>o?l**(1/3):(s*l+16)/116,p=u>o?u**(1/3):(s*u+16)/116;return[116*f-16,500*(d-f),200*(f-p)]}function Lt(e){let t=Math.sign(e);return e=Math.abs(e),(e<=.04045?e/12.92:((e+.055)/1.055)**2.4)*t}var Rt=(e,t,n)=>{e=Lt(e/255),t=Lt(t/255),n=Lt(n/255);let{MtxRGB2XYZ:r,MtxAdaptMa:i,MtxAdaptMaI:a,Xn:o,Yn:s,Zn:c,As:l,Bs:u,Cs:d}=Dt,f=e*r.m00+t*r.m10+n*r.m20,p=e*r.m01+t*r.m11+n*r.m21,m=e*r.m02+t*r.m12+n*r.m22,h=o*i.m00+s*i.m10+c*i.m20,g=o*i.m01+s*i.m11+c*i.m21,_=o*i.m02+s*i.m12+c*i.m22,v=f*i.m00+p*i.m10+m*i.m20,y=f*i.m01+p*i.m11+m*i.m21,b=f*i.m02+p*i.m12+m*i.m22;return v*=h/l,y*=g/u,b*=_/d,f=v*a.m00+y*a.m10+b*a.m20,p=v*a.m01+y*a.m11+b*a.m21,m=v*a.m02+y*a.m12+b*a.m22,[f,p,m]};W.prototype.lab=function(){return Ft(this._rgb)},Object.assign(G,{lab:(...e)=>new W(...e,`lab`),getLabWhitePoint:At,setLabWhitePoint:kt}),U.format.lab=jt,U.autodetect.push({p:2,test:(...e)=>{if(e=V(e,`lab`),B(e)===`array`&&e.length===3)return`lab`}}),W.prototype.darken=function(e=1){let t=this,n=t.lab();return n[0]-=Dt.Kn*e,new W(n,`lab`).alpha(t.alpha(),!0)},W.prototype.brighten=function(e=1){return this.darken(-e)},W.prototype.darker=W.prototype.darken,W.prototype.brighter=W.prototype.brighten,W.prototype.get=function(e){let[t,n]=e.split(`.`),r=this[t]();if(n){let e=t.indexOf(n)-(t.substr(0,2)===`ok`?2:0);if(e>-1)return r[e];throw Error(`unknown channel ${n} in mode ${t}`)}return r};var{pow:zt}=Math,Bt=1e-7,Vt=20;W.prototype.luminance=function(e,t=`rgb`){if(e!==void 0&&B(e)===`number`){if(e===0)return new W([0,0,0,this._rgb[3]],`rgb`);if(e===1)return new W([255,255,255,this._rgb[3]],`rgb`);let n=this.luminance(),r=Vt,i=(n,a)=>{let o=n.interpolate(a,.5,t),s=o.luminance();return Math.abs(e-s)<Bt||!r--?o:s>e?i(n,o):i(o,a)};return new W([...(n>e?i(new W([0,0,0]),this):i(this,new W([255,255,255]))).rgb(),this._rgb[3]])}return Ht(...this._rgb.slice(0,3))};var Ht=(e,t,n)=>(e=Ut(e),t=Ut(t),n=Ut(n),.2126*e+.7152*t+.0722*n),Ut=e=>(e/=255,e<=.03928?e/12.92:zt((e+.055)/1.055,2.4)),K={},Wt=(e,t,n=.5,...r)=>{let i=r[0]||`lrgb`;if(!K[i]&&!r.length&&(i=Object.keys(K)[0]),!K[i])throw Error(`interpolation mode ${i} is not defined`);return B(e)!==`object`&&(e=new W(e)),B(t)!==`object`&&(t=new W(t)),K[i](e,t,n).alpha(e.alpha()+n*(t.alpha()-e.alpha()))};W.prototype.mix=W.prototype.interpolate=function(e,t=.5,...n){return Wt(this,e,t,...n)},W.prototype.premultiply=function(e=!1){let t=this._rgb,n=t[3];return e?(this._rgb=[t[0]*n,t[1]*n,t[2]*n,n],this):new W([t[0]*n,t[1]*n,t[2]*n,n],`rgb`)};var{sin:Gt,cos:Kt}=Math,qt=(...e)=>{let[t,n,r]=V(e,`lch`);return isNaN(r)&&(r=0),r*=_t,[t,Kt(r)*n,Gt(r)*n]},Jt=(...e)=>{e=V(e,`lch`);let[t,n,r]=e,[i,a,o]=qt(t,n,r),[s,c,l]=jt(i,a,o);return[s,c,l,e.length>3?e[3]:1]},Yt=(...e)=>Jt(...yt(V(e,`hcl`))),{sqrt:Xt,atan2:Zt,round:Qt}=Math,$t=(...e)=>{let[t,n,r]=V(e,`lab`),i=Xt(n*n+r*r),a=(Zt(r,n)*vt+360)%360;return Qt(i*1e4)===0&&(a=NaN),[t,i,a]},en=(...e)=>{let[t,n,r,...i]=V(e,`rgb`),[a,o,s]=Ft(t,n,r),[c,l,u]=$t(a,o,s);return[c,l,u,...i.length>0&&i[0]<1?[i[0]]:[]]};W.prototype.lch=function(){return en(this._rgb)},W.prototype.hcl=function(){return yt(en(this._rgb))},Object.assign(G,{lch:(...e)=>new W(...e,`lch`),hcl:(...e)=>new W(...e,`hcl`)}),U.format.lch=Jt,U.format.hcl=Yt,[`lch`,`hcl`].forEach(e=>U.autodetect.push({p:2,test:(...t)=>{if(t=V(t,e),B(t)===`array`&&t.length===3)return e}})),W.prototype.saturate=function(e=1){let t=this,n=t.lch();return n[1]+=Dt.Kn*e,n[1]<0&&(n[1]=0),new W(n,`lch`).alpha(t.alpha(),!0)},W.prototype.desaturate=function(e=1){return this.saturate(-e)},W.prototype.set=function(e,t,n=!1){let[r,i]=e.split(`.`),a=this[r]();if(i){let e=r.indexOf(i)-(r.substr(0,2)===`ok`?2:0);if(e>-1){if(B(t)==`string`)switch(t.charAt(0)){case`+`:case`-`:a[e]+=+t;break;case`*`:a[e]*=+t.substr(1);break;case`/`:a[e]/=+t.substr(1);break;default:a[e]=+t}else if(B(t)===`number`)a[e]=t;else throw Error(`unsupported value for Color.set`);let i=new W(a,r);return n?(this._rgb=i._rgb,this):i}throw Error(`unknown channel ${i} in mode ${r}`)}return a},W.prototype.tint=function(e=.5,...t){return Wt(this,`white`,e,...t)},W.prototype.shade=function(e=.5,...t){return Wt(this,`black`,e,...t)},K.rgb=(e,t,n)=>{let r=e._rgb,i=t._rgb;return new W(r[0]+n*(i[0]-r[0]),r[1]+n*(i[1]-r[1]),r[2]+n*(i[2]-r[2]),`rgb`)};var{sqrt:tn,pow:nn}=Math;K.lrgb=(e,t,n)=>{let[r,i,a]=e._rgb,[o,s,c]=t._rgb;return new W(tn(nn(r,2)*(1-n)+nn(o,2)*n),tn(nn(i,2)*(1-n)+nn(s,2)*n),tn(nn(a,2)*(1-n)+nn(c,2)*n),`rgb`)},K.lab=(e,t,n)=>{let r=e.lab(),i=t.lab();return new W(r[0]+n*(i[0]-r[0]),r[1]+n*(i[1]-r[1]),r[2]+n*(i[2]-r[2]),`lab`)};var rn=(e,t,n,r)=>{let i,a;r===`hsl`?(i=e.hsl(),a=t.hsl()):r===`hsv`?(i=e.hsv(),a=t.hsv()):r===`hcg`?(i=e.hcg(),a=t.hcg()):r===`hsi`?(i=e.hsi(),a=t.hsi()):r===`lch`||r===`hcl`?(r=`hcl`,i=e.hcl(),a=t.hcl()):r===`oklch`&&(i=e.oklch().reverse(),a=t.oklch().reverse());let o,s,c,l,u,d;(r.substr(0,1)===`h`||r===`oklch`)&&([o,c,u]=i,[s,l,d]=a);let f,p,m,h;return!isNaN(o)&&!isNaN(s)?(h=s>o&&s-o>180?s-(o+360):s<o&&o-s>180?s+360-o:s-o,p=o+n*h):isNaN(o)?isNaN(s)?p=NaN:(p=s,(u==1||u==0)&&r!=`hsv`&&(f=l)):(p=o,(d==1||d==0)&&r!=`hsv`&&(f=c)),f===void 0&&(f=c+n*(l-c)),m=u+n*(d-u),r===`oklch`?new W([m,f,p],r):new W([p,f,m],r)},an=(e,t,n)=>rn(e,t,n,`lch`);K.lch=an,K.hcl=an;var on=e=>{if(B(e)==`number`&&e>=0&&e<=0xffffff)return[e>>16,e>>8&255,e&255,1];throw Error(`unknown num color: `+e)},sn=(...e)=>{let[t,n,r]=V(e,`rgb`);return(t<<16)+(n<<8)+r};W.prototype.num=function(){return sn(this._rgb)},Object.assign(G,{num:(...e)=>new W(...e,`num`)}),U.format.num=on,U.autodetect.push({p:5,test:(...e)=>{if(e.length===1&&B(e[0])===`number`&&e[0]>=0&&e[0]<=0xffffff)return`num`}}),K.num=(e,t,n)=>{let r=e.num();return new W(r+n*(t.num()-r),`num`)};var{floor:cn}=Math,ln=(...e)=>{e=V(e,`hcg`);let[t,n,r]=e,i,a,o;r*=255;let s=n*255;if(n===0)i=a=o=r;else{t===360&&(t=0),t>360&&(t-=360),t<0&&(t+=360),t/=60;let e=cn(t),c=t-e,l=r*(1-n),u=l+s*(1-c),d=l+s*c,f=l+s;switch(e){case 0:[i,a,o]=[f,d,l];break;case 1:[i,a,o]=[u,f,l];break;case 2:[i,a,o]=[l,f,d];break;case 3:[i,a,o]=[l,u,f];break;case 4:[i,a,o]=[d,l,f];break;case 5:[i,a,o]=[f,l,u]}}return[i,a,o,e.length>3?e[3]:1]},un=(...e)=>{let[t,n,r]=V(e,`rgb`),i=ft(t,n,r),a=pt(t,n,r),o=a-i,s=o*100/255,c=i/(255-o)*100,l;return o===0?l=NaN:(t===a&&(l=(n-r)/o),n===a&&(l=2+(r-t)/o),r===a&&(l=4+(t-n)/o),l*=60,l<0&&(l+=360)),[l,s,c]};W.prototype.hcg=function(){return un(this._rgb)},G.hcg=(...e)=>new W(...e,`hcg`),U.format.hcg=ln,U.autodetect.push({p:1,test:(...e)=>{if(e=V(e,`hcg`),B(e)===`array`&&e.length===3)return`hcg`}}),K.hcg=(e,t,n)=>rn(e,t,n,`hcg`);var{cos:dn}=Math,fn=(...e)=>{e=V(e,`hsi`);let[t,n,r]=e,i,a,o;return isNaN(t)&&(t=0),isNaN(n)&&(n=0),t>360&&(t-=360),t<0&&(t+=360),t/=360,t<1/3?(o=(1-n)/3,i=(1+n*dn(ht*t)/dn(gt-ht*t))/3,a=1-(o+i)):t<2/3?(t-=1/3,i=(1-n)/3,a=(1+n*dn(ht*t)/dn(gt-ht*t))/3,o=1-(i+a)):(t-=2/3,a=(1-n)/3,o=(1+n*dn(ht*t)/dn(gt-ht*t))/3,i=1-(a+o)),i=st(r*i*3),a=st(r*a*3),o=st(r*o*3),[i*255,a*255,o*255,e.length>3?e[3]:1]},{min:pn,sqrt:mn,acos:hn}=Math,gn=(...e)=>{let[t,n,r]=V(e,`rgb`);t/=255,n/=255,r/=255;let i,a=pn(t,n,r),o=(t+n+r)/3,s=o>0?1-a/o:0;return s===0?i=NaN:(i=(t-n+(t-r))/2,i/=mn((t-n)*(t-n)+(t-r)*(n-r)),i=hn(i),r>n&&(i=ht-i),i/=ht),[i*360,s,o]};W.prototype.hsi=function(){return gn(this._rgb)},G.hsi=(...e)=>new W(...e,`hsi`),U.format.hsi=fn,U.autodetect.push({p:2,test:(...e)=>{if(e=V(e,`hsi`),B(e)===`array`&&e.length===3)return`hsi`}}),K.hsi=(e,t,n)=>rn(e,t,n,`hsi`);var _n=(...e)=>{e=V(e,`hsl`);let[t,n,r]=e,i,a,o;if(n===0)i=a=o=r*255;else{let e=[0,0,0],s=[0,0,0],c=r<.5?r*(1+n):r+n-r*n,l=2*r-c,u=t/360;e[0]=u+1/3,e[1]=u,e[2]=u-1/3;for(let t=0;t<3;t++)e[t]<0&&(e[t]+=1),e[t]>1&&--e[t],6*e[t]<1?s[t]=l+(c-l)*6*e[t]:2*e[t]<1?s[t]=c:3*e[t]<2?s[t]=l+(c-l)*(2/3-e[t])*6:s[t]=l;[i,a,o]=[s[0]*255,s[1]*255,s[2]*255]}return e.length>3?[i,a,o,e[3]]:[i,a,o,1]},vn=(...e)=>{e=V(e,`rgba`);let[t,n,r]=e;t/=255,n/=255,r/=255;let i=ft(t,n,r),a=pt(t,n,r),o=(a+i)/2,s,c;return a===i?(s=0,c=NaN):s=o<.5?(a-i)/(a+i):(a-i)/(2-a-i),t==a?c=(n-r)/(a-i):n==a?c=2+(r-t)/(a-i):r==a&&(c=4+(t-n)/(a-i)),c*=60,c<0&&(c+=360),e.length>3&&e[3]!==void 0?[c,s,o,e[3]]:[c,s,o]};W.prototype.hsl=function(){return vn(this._rgb)},G.hsl=(...e)=>new W(...e,`hsl`),U.format.hsl=_n,U.autodetect.push({p:2,test:(...e)=>{if(e=V(e,`hsl`),B(e)===`array`&&e.length===3)return`hsl`}}),K.hsl=(e,t,n)=>rn(e,t,n,`hsl`);var{floor:yn}=Math,bn=(...e)=>{e=V(e,`hsv`);let[t,n,r]=e,i,a,o;if(r*=255,n===0)i=a=o=r;else{t===360&&(t=0),t>360&&(t-=360),t<0&&(t+=360),t/=60;let e=yn(t),s=t-e,c=r*(1-n),l=r*(1-n*s),u=r*(1-n*(1-s));switch(e){case 0:[i,a,o]=[r,u,c];break;case 1:[i,a,o]=[l,r,c];break;case 2:[i,a,o]=[c,r,u];break;case 3:[i,a,o]=[c,l,r];break;case 4:[i,a,o]=[u,c,r];break;case 5:[i,a,o]=[r,c,l]}}return[i,a,o,e.length>3?e[3]:1]},{min:xn,max:Sn}=Math,Cn=(...e)=>{e=V(e,`rgb`);let[t,n,r]=e,i=xn(t,n,r),a=Sn(t,n,r),o=a-i,s,c,l;return l=a/255,a===0?(s=NaN,c=0):(c=o/a,t===a&&(s=(n-r)/o),n===a&&(s=2+(r-t)/o),r===a&&(s=4+(t-n)/o),s*=60,s<0&&(s+=360)),[s,c,l]};W.prototype.hsv=function(){return Cn(this._rgb)},G.hsv=(...e)=>new W(...e,`hsv`),U.format.hsv=bn,U.autodetect.push({p:2,test:(...e)=>{if(e=V(e,`hsv`),B(e)===`array`&&e.length===3)return`hsv`}}),K.hsv=(e,t,n)=>rn(e,t,n,`hsv`);function wn(e,t){let n=e.length;Array.isArray(e[0])||(e=[e]),Array.isArray(t[0])||(t=t.map(e=>[e]));let r=t[0].length,i=t[0].map((e,n)=>t.map(e=>e[n])),a=e.map(e=>i.map(t=>Array.isArray(e)?e.reduce((e,n,r)=>e+n*(t[r]||0),0):t.reduce((t,n)=>t+n*e,0)));return n===1&&(a=a[0]),r===1?a.map(e=>e[0]):a}var Tn=(...e)=>{e=V(e,`lab`);let[t,n,r,...i]=e,[a,o,s]=En([t,n,r]),[c,l,u]=Pt(a,o,s);return[c,l,u,...i.length>0&&i[0]<1?[i[0]]:[]]};function En(e){return wn([[1.2268798758459243,-.5578149944602171,.2813910456659647],[-.0405757452148008,1.112286803280317,-.0717110580655164],[-.0763729366746601,-.4214933324022432,1.5869240198367816]],wn([[1,.3963377773761749,.2158037573099136],[1,-.1055613458156586,-.0638541728258133],[1,-.0894841775298119,-1.2914855480194092]],e).map(e=>e**3))}var Dn=(...e)=>{let[t,n,r,...i]=V(e,`rgb`);return[...On(Rt(t,n,r)),...i.length>0&&i[0]<1?[i[0]]:[]]};function On(e){return wn([[.210454268309314,.7936177747023054,-.0040720430116193],[1.9779985324311684,-2.42859224204858,.450593709617411],[.0259040424655478,.7827717124575296,-.8086757549230774]],wn([[.819022437996703,.3619062600528904,-.1288737815209879],[.0329836539323885,.9292868615863434,.0361446663506424],[.0481771893596242,.2642395317527308,.6335478284694309]],e).map(e=>Math.cbrt(e)))}W.prototype.oklab=function(){return Dn(this._rgb)},Object.assign(G,{oklab:(...e)=>new W(...e,`oklab`)}),U.format.oklab=Tn,U.autodetect.push({p:2,test:(...e)=>{if(e=V(e,`oklab`),B(e)===`array`&&e.length===3)return`oklab`}}),K.oklab=(e,t,n)=>{let r=e.oklab(),i=t.oklab();return new W(r[0]+n*(i[0]-r[0]),r[1]+n*(i[1]-r[1]),r[2]+n*(i[2]-r[2]),`oklab`)},K.oklch=(e,t,n)=>rn(e,t,n,`oklch`);var{pow:kn,sqrt:An,PI:jn,cos:Mn,sin:Nn,atan2:Pn}=Math,Fn=(e,t=`lrgb`,n=null)=>{let r=e.length;n||=Array.from(Array(r)).map(()=>1);let i=r/n.reduce(function(e,t){return e+t});if(n.forEach((e,t)=>{n[t]*=i}),e=e.map(e=>new W(e)),t===`lrgb`)return In(e,n);let a=e.shift(),o=a.get(t),s=[],c=0,l=0;for(let e=0;e<o.length;e++)if(o[e]=(o[e]||0)*n[0],s.push(isNaN(o[e])?0:n[0]),t.charAt(e)===`h`&&!isNaN(o[e])){let t=o[e]/180*jn;c+=Mn(t)*n[0],l+=Nn(t)*n[0]}let u=a.alpha()*n[0];e.forEach((e,r)=>{let i=e.get(t);u+=e.alpha()*n[r+1];for(let e=0;e<o.length;e++)if(!isNaN(i[e])){if(s[e]+=n[r+1],t.charAt(e)===`h`){let t=i[e]/180*jn;c+=Mn(t)*n[r+1],l+=Nn(t)*n[r+1]}else o[e]+=i[e]*n[r+1]}});for(let e=0;e<o.length;e++)if(t.charAt(e)===`h`){let t=Pn(l/s[e],c/s[e])/jn*180;for(;t<0;)t+=360;for(;t>=360;)t-=360;o[e]=t}else o[e]=o[e]/s[e];return u/=r,new W(o,t).alpha(u>.99999?1:u,!0)},In=(e,t)=>{let n=e.length,r=[0,0,0,0];for(let i=0;i<e.length;i++){let a=e[i],o=t[i]/n,s=a._rgb;r[0]+=kn(s[0],2)*o,r[1]+=kn(s[1],2)*o,r[2]+=kn(s[2],2)*o,r[3]+=s[3]*o}return r[0]=An(r[0]),r[1]=An(r[1]),r[2]=An(r[2]),r[3]>.9999999&&(r[3]=1),new W(ct(r))},{pow:Ln}=Math;function Rn(e){let t=`rgb`,n=G(`#ccc`),r=0,i=[0,1],a=[0,1],o=[],s=[0,0],c=!1,l=[],u=!1,d=0,f=1,p=!1,m={},h=!0,g=1,_=function(e){if(e||=[`#fff`,`#000`],e&&B(e)===`string`&&G.brewer&&G.brewer[e.toLowerCase()]&&(e=G.brewer[e.toLowerCase()]),B(e)===`array`){e.length===1&&(e=[e[0],e[0]]),e=e.slice(0);for(let t=0;t<e.length;t++)e[t]=G(e[t]);o.length=0;for(let t=0;t<e.length;t++)o.push(t/(e.length-1))}return S(),l=e},v=function(e){if(c!=null){let t=c.length-1,n=0;for(;n<t&&e>=c[n];)n++;return n-1}return 0},y=e=>e,b=e=>e,x=function(e,r){let i,a;if(r??=!1,isNaN(e)||e===null)return n;a=r?e:c&&c.length>2?v(e)/(c.length-2):f===d?1:(e-d)/(f-d),a=b(a),r||(a=y(a)),g!==1&&(a=Ln(a,g)),a=s[0]+a*(1-s[0]-s[1]),a=st(a,0,1);let u=Math.floor(a*1e4);if(h&&m[u])i=m[u];else{if(B(l)===`array`)for(let e=0;e<o.length;e++){let n=o[e];if(a<=n||a>=n&&e===o.length-1){i=l[e];break}if(a>n&&a<o[e+1]){a=(a-n)/(o[e+1]-n),i=G.interpolate(l[e],l[e+1],a,t);break}}else B(l)===`function`&&(i=l(a));h&&(m[u]=i)}return i};var S=()=>m={};_(e);let C=function(e){let t=G(x(e));return u&&t[u]?t[u]():t};return C.classes=function(e){if(e!=null){if(B(e)===`array`)c=e,i=[e[0],e[e.length-1]];else{let t=G.analyze(i);c=e===0?[t.min,t.max]:G.limits(t,`e`,e)}return C}return c},C.domain=function(e){if(!arguments.length)return a;a=e.slice(0),d=e[0],f=e[e.length-1],o=[];let t=l.length;if(e.length===t&&d!==f)for(let t of Array.from(e))o.push((t-d)/(f-d));else{for(let e=0;e<t;e++)o.push(e/(t-1));if(e.length>2){let t=e.map((t,n)=>n/(e.length-1)),n=e.map(e=>(e-d)/(f-d));n.every((e,n)=>t[n]===e)||(b=e=>{if(e<=0||e>=1)return e;let r=0;for(;e>=n[r+1];)r++;let i=(e-n[r])/(n[r+1]-n[r]);return t[r]+i*(t[r+1]-t[r])})}}return i=[d,f],C},C.mode=function(e){return arguments.length?(t=e,S(),C):t},C.range=function(e,t){return _(e,t),C},C.out=function(e){return u=e,C},C.spread=function(e){return arguments.length?(r=e,C):r},C.correctLightness=function(e){return e??=!0,p=e,S(),y=p?function(e){let t=x(0,!0).lab()[0],n=x(1,!0).lab()[0],r=t>n,i=x(e,!0).lab()[0],a=t+(n-t)*e,o=i-a,s=0,c=1,l=20;for(;Math.abs(o)>.01&&l-->0;)(function(){return r&&(o*=-1),o<0?(s=e,e+=(c-e)*.5):(c=e,e+=(s-e)*.5),i=x(e,!0).lab()[0],o=i-a})();return e}:e=>e,C},C.padding=function(e){return e==null?s:(B(e)===`number`&&(e=[e,e]),s=e,C)},C.colors=function(t,n){arguments.length<2&&(n=`hex`);let r=[];if(arguments.length===0)r=l.slice(0);else if(t===1)r=[C(.5)];else if(t>1){let e=i[0],n=i[1]-e;r=zn(0,t,!1).map(r=>C(e+r/(t-1)*n))}else{e=[];let t=[];if(c&&c.length>2)for(let e=1,n=c.length,r=1<=n;r?e<n:e>n;r?e++:e--)t.push((c[e-1]+c[e])*.5);else t=i;r=t.map(e=>C(e))}return G[n]&&(r=r.map(e=>e[n]())),r},C.cache=function(e){return e==null?h:(h=e,C)},C.gamma=function(e){return e==null?g:(g=e,C)},C.nodata=function(e){return e==null?n:(n=G(e),C)},C}function zn(e,t,n){let r=[],i=e<t,a=n?i?t+1:t-1:t;for(let t=e;i?t<a:t>a;i?t++:t--)r.push(t);return r}var Bn=function(e){let t=[1,1];for(let n=1;n<e;n++){let e=[1];for(let n=1;n<=t.length;n++)e[n]=(t[n]||0)+t[n-1];t=e}return t},Vn=function(e){let t,n,r,i;if(e=e.map(e=>new W(e)),e.length===2)[n,r]=e.map(e=>e.lab()),t=function(e){return new W([0,1,2].map(t=>n[t]+e*(r[t]-n[t])),`lab`)};else if(e.length===3)[n,r,i]=e.map(e=>e.lab()),t=function(e){return new W([0,1,2].map(t=>(1-e)*(1-e)*n[t]+2*(1-e)*e*r[t]+e*e*i[t]),`lab`)};else if(e.length===4){let a;[n,r,i,a]=e.map(e=>e.lab()),t=function(e){return new W([0,1,2].map(t=>(1-e)*(1-e)*(1-e)*n[t]+3*(1-e)*(1-e)*e*r[t]+3*(1-e)*e*e*i[t]+e*e*e*a[t]),`lab`)}}else if(e.length>=5){let n,r,i;n=e.map(e=>e.lab()),i=e.length-1,r=Bn(i),t=function(e){let t=1-e;return new W([0,1,2].map(a=>n.reduce((n,o,s)=>n+r[s]*t**(i-s)*e**s*o[a],0)),`lab`)}}else throw RangeError(`No point in running bezier with only one color.`);return t},Hn=e=>{let t=Vn(e);return t.scale=()=>Rn(t),t},{round:Un}=Math;W.prototype.rgb=function(e=!0){return e===!1?this._rgb.slice(0,3):this._rgb.slice(0,3).map(Un)},W.prototype.rgba=function(e=!0){return this._rgb.slice(0,4).map((t,n)=>n<3?e===!1?t:Un(t):t)},Object.assign(G,{rgb:(...e)=>new W(...e,`rgb`)}),U.format.rgb=(...e)=>{let t=V(e,`rgba`);return t[3]===void 0&&(t[3]=1),t},U.autodetect.push({p:3,test:(...e)=>{if(e=V(e,`rgba`),B(e)===`array`&&(e.length===3||e.length===4&&B(e[3])==`number`&&e[3]>=0&&e[3]<=1))return`rgb`}});var Wn=(e,t,n)=>{if(!Wn[n])throw Error(`unknown blend mode `+n);return Wn[n](e,t)},Gn=e=>(t,n)=>{let r=G(n).rgb(),i=G(t).rgb();return G.rgb(e(r,i))},Kn=e=>(t,n)=>{let r=[];return r[0]=e(t[0],n[0]),r[1]=e(t[1],n[1]),r[2]=e(t[2],n[2]),r};Wn.normal=Gn(Kn(e=>e)),Wn.multiply=Gn(Kn((e,t)=>e*t/255)),Wn.screen=Gn(Kn((e,t)=>255*(1-(1-e/255)*(1-t/255)))),Wn.overlay=Gn(Kn((e,t)=>t<128?2*e*t/255:255*(1-2*(1-e/255)*(1-t/255)))),Wn.darken=Gn(Kn((e,t)=>e>t?t:e)),Wn.lighten=Gn(Kn((e,t)=>e>t?e:t)),Wn.dodge=Gn(Kn((e,t)=>e===255?255:(e=t/255*255/(1-e/255),e>255?255:e))),Wn.burn=Gn(Kn((e,t)=>255*(1-(1-t/255)/(e/255))));var{pow:qn,sin:Jn,cos:Yn}=Math;function Xn(e=300,t=-1.5,n=1,r=1,i=[0,1]){let a=0,o;B(i)===`array`?o=i[1]-i[0]:(o=0,i=[i,i]);let s=function(s){let c=ht*((e+120)/360+t*s),l=qn(i[0]+o*s,r),u=(a===0?n:n[0]+s*a)*l*(1-l)/2,d=Yn(c),f=Jn(c),p=l+u*(-.14861*d+1.78277*f),m=l+u*(-.29227*d-.90649*f),h=l+1.97294*d*u;return G(ct([p*255,m*255,h*255,1]))};return s.start=function(t){return t==null?e:(e=t,s)},s.rotations=function(e){return e==null?t:(t=e,s)},s.gamma=function(e){return e==null?r:(r=e,s)},s.hue=function(e){return e==null?n:(n=e,B(n)===`array`?(a=n[1]-n[0],a===0&&(n=n[1])):a=0,s)},s.lightness=function(e){return e==null?i:(B(e)===`array`?(i=e,o=e[1]-e[0]):(i=[e,e],o=0),s)},s.scale=()=>G.scale(s),s.hue(n),s}var Zn=`0123456789abcdef`,{floor:Qn,random:$n}=Math,er=(e=$n)=>{let t=`#`;for(let n=0;n<6;n++)t+=Zn.charAt(Qn(e()*16));return new W(t,`hex`)},{log:tr,pow:nr,floor:rr,abs:ir}=Math;function ar(e,t=null){let n={min:Number.MAX_VALUE,max:Number.MAX_VALUE*-1,sum:0,values:[],count:0};return B(e)===`object`&&(e=Object.values(e)),e.forEach(e=>{t&&B(e)===`object`&&(e=e[t]),e!=null&&!isNaN(e)&&(n.values.push(e),n.sum+=e,e<n.min&&(n.min=e),e>n.max&&(n.max=e),n.count+=1)}),n.domain=[n.min,n.max],n.limits=(e,t)=>or(n,e,t),n}function or(e,t=`equal`,n=7){B(e)==`array`&&(e=ar(e));let{min:r,max:i}=e,a=e.values.sort((e,t)=>e-t);if(n===1)return[r,i];let o=[];if(t.substr(0,1)===`c`&&(o.push(r),o.push(i)),t.substr(0,1)===`e`){o.push(r);for(let e=1;e<n;e++)o.push(r+e/n*(i-r));o.push(i)}else if(t.substr(0,1)===`l`){if(r<=0)throw Error(`Logarithmic scales are only possible for values > 0`);let e=Math.LOG10E*tr(r),t=Math.LOG10E*tr(i);o.push(r);for(let r=1;r<n;r++)o.push(nr(10,e+r/n*(t-e)));o.push(i)}else if(t.substr(0,1)===`q`){o.push(r);for(let e=1;e<n;e++){let t=(a.length-1)*e/n,r=rr(t);if(r===t)o.push(a[r]);else{let e=t-r;o.push(a[r]*(1-e)+a[r+1]*e)}}o.push(i)}else if(t.substr(0,1)===`k`){let e,t=a.length,s=Array(t),c=Array(n),l=!0,u=0,d=null;d=[],d.push(r);for(let e=1;e<n;e++)d.push(r+e/n*(i-r));for(d.push(i);l;){for(let e=0;e<n;e++)c[e]=0;for(let e=0;e<t;e++){let t=a[e],r=Number.MAX_VALUE,i;for(let a=0;a<n;a++){let n=ir(d[a]-t);n<r&&(r=n,i=a),c[i]++,s[e]=i}}let r=Array(n);for(let e=0;e<n;e++)r[e]=null;for(let n=0;n<t;n++)e=s[n],r[e]===null?r[e]=a[n]:r[e]+=a[n];for(let e=0;e<n;e++)r[e]*=1/c[e];l=!1;for(let e=0;e<n;e++)if(r[e]!==d[e]){l=!0;break}d=r,u++,u>200&&(l=!1)}let f={};for(let e=0;e<n;e++)f[e]=[];for(let n=0;n<t;n++)e=s[n],f[e].push(a[n]);let p=[];for(let e=0;e<n;e++)p.push(f[e][0]),p.push(f[e][f[e].length-1]);p=p.sort((e,t)=>e-t),o.push(p[0]);for(let e=1;e<p.length;e+=2){let t=p[e];!isNaN(t)&&o.indexOf(t)===-1&&o.push(t)}}return o}var sr=(e,t)=>{e=new W(e),t=new W(t);let n=e.luminance(),r=t.luminance();return n>r?(n+.05)/(r+.05):(r+.05)/(n+.05)},cr=.027,lr=5e-4,ur=.1,dr=1.14,fr=.022,pr=1.414,mr=(e,t)=>{e=new W(e),t=new W(t),e.alpha()<1&&(e=Wt(t,e,e.alpha(),`rgb`));let n=hr(...e.rgb()),r=hr(...t.rgb()),i=n>=fr?n:n+(fr-n)**+pr,a=r>=fr?r:r+(fr-r)**+pr,o=a**.56-i**.57,s=a**.65-i**.62,c=Math.abs(a-i)<lr?0:i<a?o*dr:s*dr;return(Math.abs(c)<ur?0:c>0?c-cr:c+cr)*100};function hr(e,t,n){return .2126729*(e/255)**2.4+.7151522*(t/255)**2.4+.072175*(n/255)**2.4}var{sqrt:gr,pow:q,min:_r,max:vr,atan2:yr,abs:br,cos:xr,sin:Sr,exp:Cr,PI:wr}=Math;function Tr(e,t,n=1,r=1,i=1){var a=function(e){return 360*e/(2*wr)},o=function(e){return 2*wr*e/360};e=new W(e),t=new W(t);let[s,c,l]=Array.from(e.lab()),[u,d,f]=Array.from(t.lab()),p=(s+u)/2,m=(gr(q(c,2)+q(l,2))+gr(q(d,2)+q(f,2)))/2,h=.5*(1-gr(q(m,7)/(q(m,7)+q(25,7)))),g=c*(1+h),_=d*(1+h),v=gr(q(g,2)+q(l,2)),y=gr(q(_,2)+q(f,2)),b=(v+y)/2,x=a(yr(l,g)),S=a(yr(f,_)),C=x>=0?x:x+360,w=S>=0?S:S+360,T=br(C-w)>180?(C+w+360)/2:(C+w)/2,ee=1-.17*xr(o(T-30))+.24*xr(o(2*T))+.32*xr(o(3*T+6))-.2*xr(o(4*T-63)),E=w-C;E=br(E)<=180?E:w<=C?E+360:E-360,E=2*gr(v*y)*Sr(o(E)/2);let te=u-s,D=y-v,ne=1+.015*q(p-50,2)/gr(20+q(p-50,2)),re=1+.045*b,O=1+.015*b*ee,k=30*Cr(-q((T-275)/25,2)),A=-(2*gr(q(b,7)/(q(b,7)+q(25,7))))*Sr(2*o(k));return vr(0,_r(100,gr(q(te/(n*ne),2)+q(D/(r*re),2)+q(E/(i*O),2)+A*(D/(r*re))*(E/(i*O)))))}function Er(e,t,n=`lab`){e=new W(e),t=new W(t);let r=e.get(n),i=t.get(n),a=0;for(let e in r){let t=(r[e]||0)-(i[e]||0);a+=t*t}return Math.sqrt(a)}var Dr=(...e)=>{try{return new W(...e),!0}catch{return!1}},Or={cool(){return Rn([G.hsl(180,1,.9),G.hsl(250,.7,.4)])},hot(){return Rn([`#000`,`#f00`,`#ff0`,`#fff`],[0,.25,.75,1]).mode(`rgb`)}},kr={OrRd:[`#fff7ec`,`#fee8c8`,`#fdd49e`,`#fdbb84`,`#fc8d59`,`#ef6548`,`#d7301f`,`#b30000`,`#7f0000`],PuBu:[`#fff7fb`,`#ece7f2`,`#d0d1e6`,`#a6bddb`,`#74a9cf`,`#3690c0`,`#0570b0`,`#045a8d`,`#023858`],BuPu:[`#f7fcfd`,`#e0ecf4`,`#bfd3e6`,`#9ebcda`,`#8c96c6`,`#8c6bb1`,`#88419d`,`#810f7c`,`#4d004b`],Oranges:[`#fff5eb`,`#fee6ce`,`#fdd0a2`,`#fdae6b`,`#fd8d3c`,`#f16913`,`#d94801`,`#a63603`,`#7f2704`],BuGn:[`#f7fcfd`,`#e5f5f9`,`#ccece6`,`#99d8c9`,`#66c2a4`,`#41ae76`,`#238b45`,`#006d2c`,`#00441b`],YlOrBr:[`#ffffe5`,`#fff7bc`,`#fee391`,`#fec44f`,`#fe9929`,`#ec7014`,`#cc4c02`,`#993404`,`#662506`],YlGn:[`#ffffe5`,`#f7fcb9`,`#d9f0a3`,`#addd8e`,`#78c679`,`#41ab5d`,`#238443`,`#006837`,`#004529`],Reds:[`#fff5f0`,`#fee0d2`,`#fcbba1`,`#fc9272`,`#fb6a4a`,`#ef3b2c`,`#cb181d`,`#a50f15`,`#67000d`],RdPu:[`#fff7f3`,`#fde0dd`,`#fcc5c0`,`#fa9fb5`,`#f768a1`,`#dd3497`,`#ae017e`,`#7a0177`,`#49006a`],Greens:[`#f7fcf5`,`#e5f5e0`,`#c7e9c0`,`#a1d99b`,`#74c476`,`#41ab5d`,`#238b45`,`#006d2c`,`#00441b`],YlGnBu:[`#ffffd9`,`#edf8b1`,`#c7e9b4`,`#7fcdbb`,`#41b6c4`,`#1d91c0`,`#225ea8`,`#253494`,`#081d58`],Purples:[`#fcfbfd`,`#efedf5`,`#dadaeb`,`#bcbddc`,`#9e9ac8`,`#807dba`,`#6a51a3`,`#54278f`,`#3f007d`],GnBu:[`#f7fcf0`,`#e0f3db`,`#ccebc5`,`#a8ddb5`,`#7bccc4`,`#4eb3d3`,`#2b8cbe`,`#0868ac`,`#084081`],Greys:[`#ffffff`,`#f0f0f0`,`#d9d9d9`,`#bdbdbd`,`#969696`,`#737373`,`#525252`,`#252525`,`#000000`],YlOrRd:[`#ffffcc`,`#ffeda0`,`#fed976`,`#feb24c`,`#fd8d3c`,`#fc4e2a`,`#e31a1c`,`#bd0026`,`#800026`],PuRd:[`#f7f4f9`,`#e7e1ef`,`#d4b9da`,`#c994c7`,`#df65b0`,`#e7298a`,`#ce1256`,`#980043`,`#67001f`],Blues:[`#f7fbff`,`#deebf7`,`#c6dbef`,`#9ecae1`,`#6baed6`,`#4292c6`,`#2171b5`,`#08519c`,`#08306b`],PuBuGn:[`#fff7fb`,`#ece2f0`,`#d0d1e6`,`#a6bddb`,`#67a9cf`,`#3690c0`,`#02818a`,`#016c59`,`#014636`],Viridis:[`#440154`,`#482777`,`#3f4a8a`,`#31678e`,`#26838f`,`#1f9d8a`,`#6cce5a`,`#b6de2b`,`#fee825`],Spectral:[`#9e0142`,`#d53e4f`,`#f46d43`,`#fdae61`,`#fee08b`,`#ffffbf`,`#e6f598`,`#abdda4`,`#66c2a5`,`#3288bd`,`#5e4fa2`],RdYlGn:[`#a50026`,`#d73027`,`#f46d43`,`#fdae61`,`#fee08b`,`#ffffbf`,`#d9ef8b`,`#a6d96a`,`#66bd63`,`#1a9850`,`#006837`],RdBu:[`#67001f`,`#b2182b`,`#d6604d`,`#f4a582`,`#fddbc7`,`#f7f7f7`,`#d1e5f0`,`#92c5de`,`#4393c3`,`#2166ac`,`#053061`],PiYG:[`#8e0152`,`#c51b7d`,`#de77ae`,`#f1b6da`,`#fde0ef`,`#f7f7f7`,`#e6f5d0`,`#b8e186`,`#7fbc41`,`#4d9221`,`#276419`],PRGn:[`#40004b`,`#762a83`,`#9970ab`,`#c2a5cf`,`#e7d4e8`,`#f7f7f7`,`#d9f0d3`,`#a6dba0`,`#5aae61`,`#1b7837`,`#00441b`],RdYlBu:[`#a50026`,`#d73027`,`#f46d43`,`#fdae61`,`#fee090`,`#ffffbf`,`#e0f3f8`,`#abd9e9`,`#74add1`,`#4575b4`,`#313695`],BrBG:[`#543005`,`#8c510a`,`#bf812d`,`#dfc27d`,`#f6e8c3`,`#f5f5f5`,`#c7eae5`,`#80cdc1`,`#35978f`,`#01665e`,`#003c30`],RdGy:[`#67001f`,`#b2182b`,`#d6604d`,`#f4a582`,`#fddbc7`,`#ffffff`,`#e0e0e0`,`#bababa`,`#878787`,`#4d4d4d`,`#1a1a1a`],PuOr:[`#7f3b08`,`#b35806`,`#e08214`,`#fdb863`,`#fee0b6`,`#f7f7f7`,`#d8daeb`,`#b2abd2`,`#8073ac`,`#542788`,`#2d004b`],Set2:[`#66c2a5`,`#fc8d62`,`#8da0cb`,`#e78ac3`,`#a6d854`,`#ffd92f`,`#e5c494`,`#b3b3b3`],Accent:[`#7fc97f`,`#beaed4`,`#fdc086`,`#ffff99`,`#386cb0`,`#f0027f`,`#bf5b17`,`#666666`],Set1:[`#e41a1c`,`#377eb8`,`#4daf4a`,`#984ea3`,`#ff7f00`,`#ffff33`,`#a65628`,`#f781bf`,`#999999`],Set3:[`#8dd3c7`,`#ffffb3`,`#bebada`,`#fb8072`,`#80b1d3`,`#fdb462`,`#b3de69`,`#fccde5`,`#d9d9d9`,`#bc80bd`,`#ccebc5`,`#ffed6f`],Dark2:[`#1b9e77`,`#d95f02`,`#7570b3`,`#e7298a`,`#66a61e`,`#e6ab02`,`#a6761d`,`#666666`],Paired:[`#a6cee3`,`#1f78b4`,`#b2df8a`,`#33a02c`,`#fb9a99`,`#e31a1c`,`#fdbf6f`,`#ff7f00`,`#cab2d6`,`#6a3d9a`,`#ffff99`,`#b15928`],Pastel2:[`#b3e2cd`,`#fdcdac`,`#cbd5e8`,`#f4cae4`,`#e6f5c9`,`#fff2ae`,`#f1e2cc`,`#cccccc`],Pastel1:[`#fbb4ae`,`#b3cde3`,`#ccebc5`,`#decbe4`,`#fed9a6`,`#ffffcc`,`#e5d8bd`,`#fddaec`,`#f2f2f2`]},Ar=Object.keys(kr),jr=new Map(Ar.map(e=>[e.toLowerCase(),e])),Mr=typeof Proxy==`function`?new Proxy(kr,{get(e,t){let n=t.toLowerCase();if(jr.has(n))return e[jr.get(n)]},getOwnPropertyNames(){return Object.getOwnPropertyNames(Ar)}}):kr,Nr=(...e)=>{e=V(e,`cmyk`);let[t,n,r,i]=e,a=e.length>4?e[4]:1;return i===1?[0,0,0,a]:[t>=1?0:255*(1-t)*(1-i),n>=1?0:255*(1-n)*(1-i),r>=1?0:255*(1-r)*(1-i),a]},{max:Pr}=Math,Fr=(...e)=>{let[t,n,r]=V(e,`rgb`);t/=255,n/=255,r/=255;let i=1-Pr(t,Pr(n,r)),a=i<1?1/(1-i):0;return[(1-t-i)*a,(1-n-i)*a,(1-r-i)*a,i]};W.prototype.cmyk=function(){return Fr(this._rgb)},Object.assign(G,{cmyk:(...e)=>new W(...e,`cmyk`)}),U.format.cmyk=Nr,U.autodetect.push({p:2,test:(...e)=>{if(e=V(e,`cmyk`),B(e)===`array`&&e.length===4)return`cmyk`}});var Ir=(...e)=>{let t=V(e,`hsla`),n=ut(e)||`lsa`;return t[0]=H(t[0]||0)+`deg`,t[1]=H(t[1]*100)+`%`,t[2]=H(t[2]*100)+`%`,n===`hsla`||t.length>3&&t[3]<1?(t[3]=`/ `+(t.length>3?t[3]:1),n=`hsla`):t.length=3,`${n.substr(0,3)}(${t.join(` `)})`},Lr=(...e)=>{let t=V(e,`lab`),n=ut(e)||`lab`;return t[0]=H(t[0])+`%`,t[1]=H(t[1]),t[2]=H(t[2]),n===`laba`||t.length>3&&t[3]<1?t[3]=`/ `+(t.length>3?t[3]:1):t.length=3,`lab(${t.join(` `)})`},Rr=(...e)=>{let t=V(e,`lch`),n=ut(e)||`lab`;return t[0]=H(t[0])+`%`,t[1]=H(t[1]),t[2]=isNaN(t[2])?`none`:H(t[2])+`deg`,n===`lcha`||t.length>3&&t[3]<1?t[3]=`/ `+(t.length>3?t[3]:1):t.length=3,`lch(${t.join(` `)})`},zr=(...e)=>{let t=V(e,`lab`);return t[0]=H(t[0]*100)+`%`,t[1]=mt(t[1]),t[2]=mt(t[2]),t.length>3&&t[3]<1?t[3]=`/ `+(t.length>3?t[3]:1):t.length=3,`oklab(${t.join(` `)})`},Br=(...e)=>{let[t,n,r,...i]=V(e,`rgb`),[a,o,s]=Dn(t,n,r),[c,l,u]=$t(a,o,s);return[c,l,u,...i.length>0&&i[0]<1?[i[0]]:[]]},Vr=(...e)=>{let t=V(e,`lch`);return t[0]=H(t[0]*100)+`%`,t[1]=mt(t[1]),t[2]=isNaN(t[2])?`none`:H(t[2])+`deg`,t.length>3&&t[3]<1?t[3]=`/ `+(t.length>3?t[3]:1):t.length=3,`oklch(${t.join(` `)})`},{round:Hr}=Math,Ur=(...e)=>{let t=V(e,`rgba`),n=ut(e)||`rgb`;if(n.substr(0,3)===`hsl`)return Ir(vn(t),n);if(n.substr(0,3)===`lab`){let e=At();kt(`d50`);let r=Lr(Ft(t),n);return kt(e),r}if(n.substr(0,3)===`lch`){let e=At();kt(`d50`);let r=Rr(en(t),n);return kt(e),r}return n.substr(0,5)===`oklab`?zr(Dn(t)):n.substr(0,5)===`oklch`?Vr(Br(t)):(t[0]=Hr(t[0]),t[1]=Hr(t[1]),t[2]=Hr(t[2]),(n===`rgba`||t.length>3&&t[3]<1)&&(t[3]=`/ `+(t.length>3?t[3]:1),n=`rgba`),`${n.substr(0,3)}(${t.slice(0,n===`rgb`?3:4).join(` `)})`)},Wr=(...e)=>{e=V(e,`lch`);let[t,n,r,...i]=e,[a,o,s]=qt(t,n,r),[c,l,u]=Tn(a,o,s);return[c,l,u,...i.length>0&&i[0]<1?[i[0]]:[]]},Gr=`((?:-?\\d+)|(?:-?\\d+(?:\\.\\d+)?)%|none)`,Kr=`((?:-?(?:\\d+(?:\\.\\d*)?|\\.\\d+)%?)|none)`,qr=`((?:-?(?:\\d+(?:\\.\\d*)?|\\.\\d+)%)|none)`,J=`\\s*`,Jr=`\\s+`,Yr=`\\s*,\\s*`,Xr=`((?:-?(?:\\d+(?:\\.\\d*)?|\\.\\d+)(?:deg)?)|none)`,Zr=`\\s*(?:\\/\\s*((?:[01]|[01]?\\.\\d+)|\\d+(?:\\.\\d+)?%))?`,Qr=RegExp(`^rgba?\\(`+J+[Gr,Gr,Gr].join(Jr)+Zr+`\\)$`),$r=RegExp(`^rgb\\(`+J+[Gr,Gr,Gr].join(Yr)+J+`\\)$`),ei=RegExp(`^rgba\\(`+J+[Gr,Gr,Gr,Kr].join(Yr)+J+`\\)$`),ti=RegExp(`^hsla?\\(`+J+[Xr,qr,qr].join(Jr)+Zr+`\\)$`),ni=RegExp(`^hsl?\\(`+J+[Xr,qr,qr].join(Yr)+J+`\\)$`),ri=/^hsla\(\s*(-?\d+(?:\.\d+)?),\s*(-?\d+(?:\.\d+)?)%\s*,\s*(-?\d+(?:\.\d+)?)%\s*,\s*([01]|[01]?\.\d+)\)$/,ii=RegExp(`^lab\\(`+J+[Kr,Kr,Kr].join(Jr)+Zr+`\\)$`),ai=RegExp(`^lch\\(`+J+[Kr,Kr,Xr].join(Jr)+Zr+`\\)$`),oi=RegExp(`^oklab\\(`+J+[Kr,Kr,Kr].join(Jr)+Zr+`\\)$`),si=RegExp(`^oklch\\(`+J+[Kr,Kr,Xr].join(Jr)+Zr+`\\)$`),{round:ci}=Math,li=e=>e.map((e,t)=>t<=2?st(ci(e),0,255):e),Y=(e,t=0,n=100,r=!1)=>(typeof e==`string`&&e.endsWith(`%`)&&(e=parseFloat(e.substring(0,e.length-1))/100,e=r?t+(e+1)*.5*(n-t):t+e*(n-t)),+e),X=(e,t)=>e===`none`?t:e,ui=e=>{if(e=e.toLowerCase().trim(),e===`transparent`)return[0,0,0,0];let t;if(U.format.named)try{return U.format.named(e)}catch{}if((t=e.match(Qr))||(t=e.match($r))){let e=t.slice(1,4);for(let t=0;t<3;t++)e[t]=+Y(X(e[t],0),0,255);e=li(e);let n=t[4]===void 0?1:+Y(t[4],0,1);return e[3]=n,e}if(t=e.match(ei)){let e=t.slice(1,5);for(let t=0;t<4;t++)e[t]=+Y(e[t],0,255);return e}if((t=e.match(ti))||(t=e.match(ni))){let e=t.slice(1,4);e[0]=+X(e[0].replace(`deg`,``),0),e[1]=Y(X(e[1],0),0,100)*.01,e[2]=Y(X(e[2],0),0,100)*.01;let n=li(_n(e));return n[3]=t[4]===void 0?1:+Y(t[4],0,1),n}if(t=e.match(ri)){let e=t.slice(1,4);e[1]*=.01,e[2]*=.01;let n=_n(e);for(let e=0;e<3;e++)n[e]=ci(n[e]);return n[3]=+t[4],n}if(t=e.match(ii)){let e=t.slice(1,4);e[0]=Y(X(e[0],0),0,100),e[1]=Y(X(e[1],0),-125,125,!0),e[2]=Y(X(e[2],0),-125,125,!0);let n=At();kt(`d50`);let r=li(jt(e));return kt(n),r[3]=t[4]===void 0?1:+Y(t[4],0,1),r}if(t=e.match(ai)){let e=t.slice(1,4);e[0]=Y(e[0],0,100),e[1]=Y(X(e[1],0),0,150,!1),e[2]=+X(e[2].replace(`deg`,``),0);let n=At();kt(`d50`);let r=li(Jt(e));return kt(n),r[3]=t[4]===void 0?1:+Y(t[4],0,1),r}if(t=e.match(oi)){let e=t.slice(1,4);e[0]=Y(X(e[0],0),0,1),e[1]=Y(X(e[1],0),-.4,.4,!0),e[2]=Y(X(e[2],0),-.4,.4,!0);let n=li(Tn(e));return n[3]=t[4]===void 0?1:+Y(t[4],0,1),n}if(t=e.match(si)){let e=t.slice(1,4);e[0]=Y(X(e[0],0),0,1),e[1]=Y(X(e[1],0),0,.4,!1),e[2]=+X(e[2].replace(`deg`,``),0);let n=li(Wr(e));return n[3]=t[4]===void 0?1:+Y(t[4],0,1),n}};ui.test=e=>Qr.test(e)||ti.test(e)||ii.test(e)||ai.test(e)||oi.test(e)||si.test(e)||$r.test(e)||ei.test(e)||ni.test(e)||ri.test(e)||e===`transparent`,W.prototype.css=function(e){return Ur(this._rgb,e)},G.css=(...e)=>new W(...e,`css`),U.format.css=ui,U.autodetect.push({p:5,test:(e,...t)=>{if(!t.length&&B(e)===`string`&&ui.test(e))return`css`}}),U.format.gl=(...e)=>{let t=V(e,`rgba`);return t[0]*=255,t[1]*=255,t[2]*=255,t},G.gl=(...e)=>new W(...e,`gl`),W.prototype.gl=function(){let e=this._rgb;return[e[0]/255,e[1]/255,e[2]/255,e[3]]},W.prototype.hex=function(e){return Et(this._rgb,e)},G.hex=(...e)=>new W(...e,`hex`),U.format.hex=wt,U.autodetect.push({p:4,test:(e,...t)=>{if(!t.length&&B(e)===`string`&&[3,4,5,6,7,8,9].indexOf(e.length)>=0)return`hex`}});var{log:di}=Math,fi=e=>{let t=e/100,n,r,i;return t<66?(n=255,r=t<6?0:-155.25485562709179-.44596950469579133*(r=t-2)+104.49216199393888*di(r),i=t<20?0:-254.76935184120902+.8274096064007395*(i=t-10)+115.67994401066147*di(i)):(n=351.97690566805693+.114206453784165*(n=t-55)-40.25366309332127*di(n),r=325.4494125711974+.07943456536662342*(r=t-50)-28.0852963507957*di(r),i=255),[n,r,i,1]},{round:pi}=Math,mi=(...e)=>{let t=V(e,`rgb`),n=t[0],r=t[2],i=1e3,a=4e4,o;for(;a-i>.4;){o=(a+i)*.5;let e=fi(o);e[2]/e[0]>=r/n?a=o:i=o}return pi(o)};W.prototype.temp=W.prototype.kelvin=W.prototype.temperature=function(){return mi(this._rgb)};var hi=(...e)=>new W(...e,`temp`);Object.assign(G,{temp:hi,kelvin:hi,temperature:hi}),U.format.temp=U.format.kelvin=U.format.temperature=fi,W.prototype.oklch=function(){return Br(this._rgb)},Object.assign(G,{oklch:(...e)=>new W(...e,`oklch`)}),U.format.oklch=Wr,U.autodetect.push({p:2,test:(...e)=>{if(e=V(e,`oklch`),B(e)===`array`&&e.length===3)return`oklch`}}),Object.assign(G,{analyze:ar,average:Fn,bezier:Hn,blend:Wn,brewer:Mr,Color:W,colors:xt,contrast:sr,contrastAPCA:mr,cubehelix:Xn,deltaE:Tr,distance:Er,input:U,interpolate:Wt,limits:or,mix:Wt,random:er,scale:Rn,scales:Or,valid:Dr});var gi=G;function _i(e){return gi.valid(e.trim())&&e.trim().startsWith(`#`)}function vi(e){return gi(e.trim()).hex()}function yi(e){let t=vi(e);return{500:t,400:gi.mix(t,`#ffffff`,.22,`rgb`).hex(),600:gi.mix(t,`#000000`,.14,`rgb`).hex()}}function bi(e,t=nt.blue){return nt[e]?nt[e]:_i(e)?yi(e):t}function xi(e,t=!1,n=nt.blue){return t&&rt[e]?rt[e]:bi(e,n)}function Si(e,t,n){return gi.mix(e,t,n,`rgb`).hex()}function Ci(e,t=!1){let n=it[e]||it.slate,r=n[500];return t?{muted:n[400],mutedLight:Si(r,`#ffffff`,.7),mutedDark:n[500],bg:Si(r,`#000000`,.82),surface:Si(r,`#000000`,.68),surfaceElevated:Si(r,`#000000`,.52),text:Si(r,`#ffffff`,.9),textMuted:n[400],textDimmed:n[500],border:Si(r,`#000000`,.52),borderMuted:Si(r,`#000000`,.68)}:{muted:n[500],mutedLight:n[400],mutedDark:n[600],bg:`#ffffff`,surface:Si(r,`#ffffff`,.94),surfaceElevated:Si(r,`#ffffff`,.88),text:Si(r,`#000000`,.78),textMuted:n[500],textDimmed:n[400],border:Si(r,`#ffffff`,.78),borderMuted:Si(r,`#ffffff`,.9)}}function wi(e={},t=!1){let n={...e};if(e.primary||e.primarySource){let r=e.primarySource||e.primary,i=xi(r,t);n.primarySource=r,n.primary=i[500],n[`primary-light`]=i[400],n[`primary-dark`]=i[600]}if(e.neutral){let r=Ci(e.neutral,t);n.muted??=r.muted,n[`muted-light`]??=r.mutedLight,n[`muted-dark`]??=r.mutedDark,n.bg??=r.bg,n.surface??=r.surface,n[`surface-elevated`]??=r.surfaceElevated,n.text??=r.text,n[`text-muted`]??=r.textMuted,n[`text-dimmed`]??=r.textDimmed,n.border??=r.border,n[`border-muted`]??=r.borderMuted}return n}function Ti(e={}){let{name:t=`theme`,fonts:n={},radius:r,spacing:i={},light:a,dark:o,colors:s}=e,c=a||s||{},l=o||s||c;return{name:t,fonts:n,radius:r,spacing:i,light:wi(c),dark:wi(l,!0)}}var Ei=Ti({name:`default`,fonts:{sans:`'Inter', system-ui, -apple-system, sans-serif`},radius:`0.25rem`,light:{primary:`blue`,neutral:`slate`},dark:{primary:`blue`,neutral:`slate`}}),Di=`system`,Oi={colors:`color`,fonts:`font`,radius:`radius`,spacing:`space`};function ki(e){let t={};for(let[n,r]of Object.entries(Oi)){let i=e[n];if(i!=null){if(typeof i==`object`)for(let[e,n]of Object.entries(i))t[`--${r}-${e}`]=String(n);else t[`--${r}`]=String(i)}}return t}function Ai(e,t=`light`){let{neutral:n,primarySource:r,...i}=e[t];return ki({colors:i,fonts:e.fonts,radius:e.radius,spacing:e.spacing})}function ji(e,t=`light`,n=`:root`){return`${n} {\n${Object.entries(Ai(e,t)).map(([e,t])=>`  ${e}: ${t};`).join(`
`)}\n}`}function Mi(e,t=Di,n=`:root`){return t===`light`||t===`dark`?`${ji(e,t,n)}\n${n} { color-scheme: ${t}; }`:[ji(e,`light`,n),`${n} { color-scheme: light dark; }`,`@media (prefers-color-scheme: dark) {\n${ji(e,`dark`,n)}\n}`].join(`
`)}function Ni(e=[]){return e.flatMap(e=>Array.isArray(e)?e:[e])}function Pi(e=Ei.name,t=[]){let n=[Ei,...Ni(t)].map(e=>Ti(e));return n.find(t=>t.name===e)||n[0]}function Fi(e){let{primarySource:t,neutral:n,...r}=e;return r}function Ii(e){return{...e,light:Fi(e.light),dark:Fi(e.dark)}}function Li(e,t=Di,n=`:root`){return Mi(Ti(e),t,n)}function Ri(e){return JSON.stringify(Ii(Ti(e)),null,2)}function zi(e,t){return x()?(s(e,t),!0):!1}var Bi=typeof window<`u`&&typeof document<`u`;typeof WorkerGlobalScope<`u`&&globalThis instanceof WorkerGlobalScope;var Vi=Object.prototype.toString,Hi=e=>Vi.call(e)===`[object Object]`,Ui=()=>{};function Wi(...e){if(e.length!==1)return ee(...e);let t=e[0];return typeof t==`function`?d(S(()=>({get:t,set:Ui}))):I(t)}function Gi(e,t){function n(...n){return new Promise((r,i)=>{Promise.resolve(e(()=>t.apply(this,n),{fn:t,thisArg:this,args:n})).then(r).catch(i)})}return n}var Ki=e=>e();function qi(e=Ki,t={}){let{initialState:n=`active`}=t,r=Wi(n===`active`);function i(){r.value=!1}function a(){r.value=!0}return{isActive:u(r),pause:i,resume:a,eventFilter:(...t)=>{r.value&&e(...t)}}}function Ji(e){return Array.isArray(e)?e:[e]}function Yi(e){return e||y()}function Xi(e){if(!Bi)return e;let t=0,n,r,i=()=>{--t,r&&t<=0&&(r.stop(),n=void 0,r=void 0)};return((...a)=>(t+=1,r||(r=c(!0),n=r.run(()=>e(...a))),zi(i),n))}function Zi(e,t,n={}){let{eventFilter:r=Ki,...i}=n;return v(e,Gi(r,t),i)}function Qi(e,t,n={}){let{eventFilter:r,initialState:i=`active`,...a}=n,{eventFilter:o,pause:s,resume:c,isActive:l}=qi(r,{initialState:i});return{stop:Zi(e,t,{...a,eventFilter:o}),pause:s,resume:c,isActive:l}}function $i(e,t=!0,n){Yi(n)?oe(e,n):t?e():b(e)}function ea(e,t,n){return v(e,t,{...n,immediate:!0})}var ta=Bi?window:void 0;Bi&&window.document,Bi&&window.navigator,Bi&&window.location;function na(e){let t=_(e);return t?.$el??t}function ra(...e){let n=(e,t,n,r)=>(e.addEventListener(t,n,r),()=>e.removeEventListener(t,n,r)),r=k(()=>{let t=Ji(_(e[0])).filter(e=>e!=null);return t.every(e=>typeof e!=`string`)?t:void 0});return ea(()=>[r.value?.map(e=>na(e))??[ta].filter(e=>e!=null),Ji(_(r.value?e[1]:e[0])),Ji(t(r.value?e[2]:e[1])),_(r.value?e[3]:e[2])],([e,t,r,i],a,o)=>{if(!e?.length||!t?.length||!r?.length)return;let s=Hi(i)?{...i}:i,c=e.flatMap(e=>t.flatMap(t=>r.map(r=>n(e,t,r,s))));o(()=>{c.forEach(e=>e())})},{flush:`post`})}var ia=typeof globalThis<`u`?globalThis:typeof window<`u`?window:typeof global<`u`?global:typeof self<`u`?self:{},aa=`__vueuse_ssr_handlers__`,oa=sa();function sa(){return aa in ia||(ia[aa]=ia[aa]||{}),ia[aa]}function ca(e,t){return oa[e]||t}function la(e){return e==null?`any`:e instanceof Set?`set`:e instanceof Map?`map`:e instanceof Date?`date`:typeof e==`boolean`?`boolean`:typeof e==`string`?`string`:typeof e==`object`?`object`:Number.isNaN(e)?`any`:`number`}var ua={boolean:{read:e=>e===`true`,write:e=>String(e)},object:{read:e=>JSON.parse(e),write:e=>JSON.stringify(e)},number:{read:e=>Number.parseFloat(e),write:e=>String(e)},any:{read:e=>e,write:e=>String(e)},string:{read:e=>e,write:e=>String(e)},map:{read:e=>new Map(JSON.parse(e)),write:e=>JSON.stringify(Array.from(e.entries()))},set:{read:e=>new Set(JSON.parse(e)),write:e=>JSON.stringify(Array.from(e))},date:{read:e=>new Date(e),write:e=>e.toISOString()}},da=`vueuse-storage`;function fa(e,t,n,r={}){let{flush:i=`pre`,deep:a=!0,listenToStorageChanges:o=!0,writeDefaults:s=!0,mergeDefaults:c=!1,shallow:l,window:u=ta,eventFilter:d,onError:f=e=>{console.error(e)},initOnMounted:p}=r,m=(l?T:I)(typeof t==`function`?t():t),h=k(()=>_(e));if(!n)try{n=ca(`getDefaultStorage`,()=>ta?.localStorage)()}catch(e){f(e)}if(!n)return m;let g=_(t),y=la(g),x=r.serializer??ua[y],{pause:S,resume:C}=Qi(m,e=>E(e),{flush:i,deep:a,eventFilter:d});v(h,()=>D(),{flush:i});let w=!1;u&&o&&(n instanceof Storage?ra(u,`storage`,e=>{(!p||w)&&D(e)},{passive:!0}):ra(u,da,e=>{(!p||w)&&ne(e)})),p?$i(()=>{w=!0,D()}):D();function ee(e,t){if(u){let r={key:h.value,oldValue:e,newValue:t,storageArea:n};u.dispatchEvent(n instanceof Storage?new StorageEvent(`storage`,r):new CustomEvent(da,{detail:r}))}}function E(e){try{let t=n.getItem(h.value);if(e==null)ee(t,null),n.removeItem(h.value);else{let r=x.write(e);t!==r&&(n.setItem(h.value,r),ee(t,r))}}catch(e){f(e)}}function te(e){let t=e?e.newValue:n.getItem(h.value);if(t==null)return s&&g!=null&&n.setItem(h.value,x.write(g)),g;if(!e&&c){let e=x.read(t);return typeof c==`function`?c(e,g):y===`object`&&!Array.isArray(e)?{...g,...e}:e}return typeof t==`string`?x.read(t):t}function D(e){if(!(e&&e.storageArea!==n)){if(e&&e.key==null)m.value=g;else if(!(e&&e.key!==h.value)){S();try{let t=x.write(m.value);(e===void 0||e?.newValue!==t)&&(m.value=te(e))}catch(e){f(e)}finally{e?b(C):C()}}}}function ne(e){D(e.detail)}return m}function pa(e,t,n={}){let{window:r=ta}=n;return fa(e,t,r?.localStorage,n)}function ma(){return{theme:Ti(Ei),appearance:Di}}function ha(e){return e?{theme:Pi(e.theme,e.themes),appearance:e.appearance||`system`}:ma()}function ga(e){if(e)return ha(e);try{return ha(te()?.config||{})}catch{return ma()}}function _a(e){return e?.theme?{theme:Ti(e.theme),appearance:e.appearance||`system`}:ga()}function va(e){return e===`system-ui`?`system-ui, sans-serif`:`'${e}', sans-serif`}function ya(e){return(e.split(`,`)[0]?.trim()||`Inter`).replace(/^['"]|['"]$/g,``)}function ba(e){return _a(e)}function xa(e){return e.light.primarySource||e.light.primary||`blue`}function Sa(e){return e.light.neutral||`slate`}function Ca(e,t){let{primary:n,primarySource:r,"primary-light":i,"primary-dark":a,...o}=e;return{...o,primary:t}}function wa(e,t){let{neutral:n,muted:r,"muted-light":i,"muted-dark":a,bg:o,surface:s,"surface-elevated":c,text:l,"text-muted":u,"text-dimmed":d,border:f,"border-muted":p,...m}=e;return{...m,neutral:t}}function Ta(){let e;try{e=te()}catch{e=void 0}let t=k(()=>ha(e?.config)),n=pa(`vvc-theme`,ba(t.value)),r=I(!1);n.value=_a(n.value);let i=k({get:()=>n.value.theme,set:e=>{n.value.theme=Ti(e)}}),a=k({get:()=>n.value.theme.light.primarySource||n.value.theme.light.primary||`blue`,set:e=>{n.value.theme=Ti({...n.value.theme,light:Ca(n.value.theme.light,e),dark:Ca(n.value.theme.dark,e)})}}),o=k({get:()=>n.value.theme.light.neutral||`slate`,set:e=>{n.value.theme=Ti({...n.value.theme,light:wa(n.value.theme.light,e),dark:wa(n.value.theme.dark,e)})}}),s=k({get:()=>Number.parseFloat(n.value.theme.radius||`0.25rem`),set:e=>{n.value.theme=Ti({...n.value.theme,radius:`${e}rem`})}}),c=k({get:()=>ya(n.value.theme.fonts.sans||`Inter`),set:e=>{n.value.theme=Ti({...n.value.theme,fonts:{...n.value.theme.fonts,sans:va(e)}})}}),l=k({get:()=>n.value.appearance,set:e=>{x(e)}}),u=tt,d=k(()=>{let e=t.value.theme;return n.value.theme.radius!==e.radius||n.value.theme.fonts.sans!==e.fonts.sans}),f=k(()=>{let e=t.value.theme;return a.value!==xa(e)||o.value!==Sa(e)}),p=k(()=>n.value.appearance!==t.value.appearance);function m(){let e=n.value.appearance;e===`system`?r.value=window.matchMedia(`(prefers-color-scheme: dark)`).matches:r.value=e===`dark`,document.documentElement.classList.toggle(`dark`,r.value)}function h(){let e=Ai(n.value.theme,r.value?`dark`:`light`),t=document.documentElement;for(let[n,r]of Object.entries(e))t.style.setProperty(n,r)}function g(){window.matchMedia(`(prefers-color-scheme: dark)`).addEventListener(`change`,()=>{n.value.appearance===`system`&&(m(),h())})}function _(){m(),h(),g()}function y(){m(),h()}v(n,()=>{y()},{deep:!0}),oe(()=>{_()});function b(){x(tt[(tt.findIndex(e=>e.label===n.value.appearance)+1)%tt.length].label)}function x(e){n.value.appearance=e}function S(){n.value=ba(t.value)}function C(){return Li(n.value.theme,n.value.appearance)}function w(){return JSON.stringify(n.value,null,2)}function T(){return Ri(n.value.theme)}return{state:n,theme:i,isDark:r,primary:a,neutral:o,radius:s,font:c,mode:l,modes:u,hasCSSChanges:d,hasConfigChanges:f,hasAppearanceChanges:p,toggleDarkMode:b,resetTheme:S,exportCSS:C,exportConfig:w,exportVikeThemeConfig:T}}var Ea=Xi(Ta),Da=[`title`,`aria-label`],Oa={key:0,class:`vvc-color-mode-icon`},ka={key:1,class:`vvc-color-mode-icon`},Aa=L({__name:`index`,setup(e){let{isDark:r,mode:i}=Ea(),a=I();function o(){if(!(`startViewTransition`in document&&!window.matchMedia(`(prefers-reduced-motion: reduce)`).matches)){s();return}let e=a.value.getBoundingClientRect(),t=e.left+e.width/2,n=e.top+e.height/2,i=Math.hypot(Math.max(t,window.innerWidth-t),Math.max(n,window.innerHeight-n)),o=100*t/window.innerWidth,c=100*n/window.innerHeight,l=Math.hypot(window.innerWidth,window.innerHeight)/Math.SQRT2,u=100*i/l;document.startViewTransition(async()=>{s(),await b()}).ready.then(()=>{let e=[`circle(0% at ${o}% ${c}%)`,`circle(${u}% at ${o}% ${c}%)`];document.documentElement.animate({clipPath:r.value?[...e].reverse():e},{duration:400,easing:`ease-in`,fill:`both`,pseudoElement:r.value?`::view-transition-old(root)`:`::view-transition-new(root)`})})}function s(){i.value=r.value?`light`:`dark`}return(e,i)=>(n(),A(`button`,{ref_key:`buttonRef`,ref:a,class:`vvc-color-mode-button`,onClick:o,title:t(r)?`浅色模式`:`深色模式`,"aria-label":t(r)?`浅色模式`:`深色模式`},[t(r)?(n(),A(`span`,Oa,`🌙`)):(n(),A(`span`,ka,`☀️`))],8,Da))}}),ja={class:`layout-docs`},Ma={class:`layout-docs-header`},Na={class:`layout-docs-header-inner`},Pa={class:`layout-docs-brand-group`},Fa={class:`layout-docs-actions`},Ia={class:`layout-docs-main`},La=L({__name:`index`,setup(e){return(e,r)=>(n(),N(t(ke),{locale:t(Oe)},{default:z(()=>[F(`div`,ja,[F(`header`,Ma,[F(`div`,Na,[F(`div`,Pa,[r[0]||=F(`a`,{href:`/vunk-plus/`,class:`layout-docs-brand`},`@vunk/plus`,-1),R(t(et))]),F(`div`,Fa,[R(t(Aa)),r[1]||=F(`a`,{href:`https://github.com/Geosophon/vunk-plus`,target:`_blank`,rel:`noopener noreferrer`,class:`layout-docs-github`,title:`GitHub`,"aria-label":`GitHub`},[F(`svg`,{viewBox:`0 0 16 16`,width:`20`,height:`20`,fill:`currentColor`},[F(`path`,{d:`M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z`})])],-1)])])]),F(`main`,Ia,[m(e.$slots,`default`)])])]),_:3},8,[`locale`]))}}),Ra={},za={demos:{"avatar/basic.vue":`<script lang="ts" setup>
import { Aim } from '@element-plus/icons-vue'
import { VkAvatar } from '@vunk-plus/components/avatar'
<\/script>

<template>
  <div sk-flex="row_center">
    <VkAvatar
      :icon="Aim"
      size="small"
    ></VkAvatar>
    <span>Icon</span>
  </div>
</template>
`,"bubble-list/basic.vue":`<script lang="ts" setup>
import type { __VkBubbleList } from '@vunk-plus/components/bubble-list'
import { Role, VkBubbleList } from '@vunk-plus/components/bubble-list'
import { VkRendererTemplates } from '@vunk/markdown/components/strategy-renderer'
import { VkTemplateEcharts } from '@vunk/markdown/components/template-echarts'
import { VkTemplatesDefault } from '@vunk/markdown/components/templates-default'
import demotxt from './demo.txt?raw'

const bubbleItems: __VkBubbleList.Item[] = [
  {
    role: Role.User,
    content: '123',
    key: 'msg_0',
    placement: 'end',
    templateType: 'VkMarkdown',
    avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
    avatarSize: '32px',
  },
  {
    role: Role.Assistant,
    content: [
      '=================================================',
      ':::echarts',
      '\`\`\`json',
      demotxt,
      '\`\`\`',
      ':::',
    ].join('\\n'),
    key: 'msg_1',
    templateType: 'VkMarkdown',
    avatar: 'https://avatars.githubusercontent.com/u/76239030?v=4',
    avatarSize: '32px',
  },
]
<\/script>

<template>
  <div class="h-500px">
    <VkRendererTemplates>
      <VkTemplatesDefault />
      <VkTemplateEcharts />

      <VkBubbleList
        :items="bubbleItems"
      >
        <template #footer="{ item }">
          {{ item }}
        </template>
      </VkBubbleList>
    </VkRendererTemplates>
  </div>
</template>
`,"bubble-list/demo.txt":`{
  "title": {
    "text": "基础柱状图示例",
    "left": "center"
  },
  "tooltip": {
    "trigger": "axis",
    "axisPointer": {
      "type": "shadow"
    }
  },
  "xAxis": {
    "type": "category",
    "data": ["周一", "周二", "周三", "周四", "周五", "周六", "周日"]
  },
  "yAxis": {
    "type": "value"
  },
  "series": [
    {
      "name": "销量",
      "type": "bar",
      "data": [10, 52, 200, 334, 390, 330, 220]
    }
  ]
}
`,"bubble-list/outline.vue":`<script lang="ts" setup>
import type { __VkBubbleList } from '@vunk-plus/components/bubble-list'
import { Role, VkBubbleList } from '@vunk-plus/components/bubble-list'
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import testData from './test.json'

/**
 * 大纲导航 Demo
 *
 * 点击大纲项 → await scrollToBubble 跳转到对应消息。
 * 组件内置二段式精确定位，返回 Promise，调用方可 await。
 *
 * 回收的虚拟 item 标记为 data-visible="false"，DOM 查询时用
 * \`[data-visible="true"]\` 避免污染。
 */

const items = ref<__VkBubbleList.Item[]>(testData as any)
const bubbleListRef = ref<InstanceType<typeof VkBubbleList>>()
const activeIndex = ref(-1)

// 提取用户消息作为大纲
interface OutlineEntry {
  index: number
  title: string
}

const userMessages = computed<OutlineEntry[]>(() => {
  const result: OutlineEntry[] = []
  items.value.forEach((item, i) => {
    if (item.role === Role.User) {
      const raw = typeof item.content === 'string' ? item.content : ''
      const firstLine = raw.split('\\n').find(Boolean) ?? ''
      result.push({
        index: i,
        title: firstLine.slice(0, 30) || \`问题 #\${result.length + 1}\`,
      })
    }
  })
  return result
})

async function scrollToEntry(entry: OutlineEntry) {
  activeIndex.value = entry.index
  await bubbleListRef.value?.scrollToBubble(entry.index)
}
<\/script>

<template>
  <div class="flex gap-4 h-600px">
    <!-- 大纲导航 -->
    <div class="w-200px flex-shrink-0 border rounded p-3 overflow-y-auto bg-gray-50">
      <div class="text-sm font-semibold mb-2 text-gray-600">
        大纲（{{ userMessages.length }} 条问题）
      </div>
      <button
        v-for="entry in userMessages"
        :key="entry.index"
        class="w-full text-left px-2 py-1.5 rounded text-xs mb-1 transition-colors"
        :class="activeIndex === entry.index
          ? 'bg-blue-100 text-blue-700'
          : 'text-gray-600 hover:bg-gray-100'"
        @click="scrollToEntry(entry)"
      >
        {{ entry.title }}
      </button>
    </div>

    <!-- 气泡列表 -->
    <div class="flex-1 min-w-0 border rounded overflow-hidden">
      <VkBubbleList
        ref="bubbleListRef"
        :items="items"
        :virtual="true"
      />
    </div>
  </div>
</template>`,"bubble-list/test.json":`[
  {
    "key": "prologue",
    "label": "AI",
    "value": "assistant",
    "isMarkdown": true,
    "placement": "start",
    "typing": true,
    "templateType": "Prologue",
    "role": "assistant",
    "createTime": "2026-09-22 17:42",
    "loading": false,
    "content": "您好，我是您的智能助理，欢迎提问。\\n\\n- 大模型是什么？\\n\\n- 智能体如何搭建？\\n\\n- 知识库如何与大模型结合？",
    "vote": "-1",
    "noStyle": true,
    "variant": "borderless"
  },
  {
    "key": "msg_0",
    "label": "用户",
    "value": "user",
    "isMarkdown": false,
    "placement": "end",
    "templateType": "VkMarkdown",
    "role": "user",
    "createTime": "2026-09-22 17:42",
    "loading": false,
    "content": "大模型是什么？\\n",
    "vote": "-1",
    "typing": false,
    "avatarSize": "36px",
    "avatar": "/api/file/e334b411-40e8-486f-a4c3-3d7acf0fb99b"
  },
  {
    "key": "38e967c9-f58c-469e-b1b0-22328592a2ed_assistant",
    "label": "AI",
    "value": "assistant",
    "isMarkdown": true,
    "placement": "start",
    "typing": true,
    "templateType": "VkMarkdown",
    "role": "assistant",
    "id": "38e967c9-f58c-469e-b1b0-22328592a2ed",
    "createTime": "2026-09-22 17:41",
    "loading": false,
    "content": "\\n**大模型**（Large Model），通常特指**大语言模型**（Large Language Model, LLM），是指参数量巨大（通常达到数十亿甚至数千亿级别）、基于深度学习技术（特别是 Transformer 架构）构建的人工智能模型。\\n\\n简单来说，它就像一个拥有海量知识和强大推理能力的“超级大脑”，能够理解、生成和处理自然语言，甚至图像、代码等多模态信息。\\n\\n---\\n\\n### 🔍 核心特点\\n\\n1. **参数量巨大**  \\n   “大”首先体现在模型参数（即神经网络中需要学习的权重）的数量上。例如，GPT-4 的参数量估计在 1.8 万亿以上，而 Llama 3 70B 版本有 700 亿个参数。参数量越大，模型能存储和处理的模式越复杂。\\n\\n2. **基于 Transformer 架构**  \\n   当前主流大模型几乎都基于 2017 年提出的 Transformer 架构，其核心是“自注意力机制”（Self-Attention），使模型能高效捕捉长距离依赖关系，理解上下文语义。\\n\\n3. **预训练 + 微调范式**  \\n   - **预训练**：在海量无标注数据（如网页、书籍、代码）上训练，学习通用语言知识和世界常识。\\n   - **微调/对齐**：在特定任务数据或通过人类反馈强化学习（RLHF）等方式，让模型更符合人类意图、更安全、更有用。\\n\\n4. **涌现能力（Emergent Abilities）**  \\n   当模型规模超过某个阈值后，会突然展现出小模型不具备的能力，如：\\n   - 上下文学习（In-context Learning）：无需额外训练，仅凭提示词就能完成新任务。\\n   - 多步推理：能拆解复杂问题并逐步求解。\\n   - 代码生成、翻译、摘要、问答等泛化能力。\\n\\n---\\n\\n### 🧠 大模型能做什么？\\n\\n- **自然语言处理**：聊天、写作、翻译、摘要、情感分析、问答。\\n- **代码生成与调试**：编写 Python、Java 等代码，解释错误，优化逻辑。\\n- **多模态理解**：部分大模型（如 GPT-4V、Claude 3、Qwen-VL）可处理图像、音频、视频，实现图文对话、视频理解等。\\n- **智能代理（Agent）**：结合工具调用（如搜索、计算器、API），自主规划并执行复杂任务。\\n- **科学研究辅助**：帮助科学家假设生成、文献综述、数据分析等。\\n\\n---\\n\\n### ⚖️ 优势与局限\\n\\n| 优势 | 局限 |\\n|------|------|\\n| 强大的泛化能力，无需为每个任务单独训练 | 可能产生“幻觉”（Hallucination），即编造看似合理但错误的事实 |\\n| 能处理复杂、模糊的自然语言指令 | 计算资源消耗巨大，推理成本高 |\\n| 支持零样本/少样本学习，部署灵活 | 对长上下文的处理仍有瓶颈（虽已大幅改善） |\\n| 加速 AI 在各行各业落地 | 存在偏见、隐私、安全等伦理与社会风险 |\\n\\n---\\n\\n### 🌍 常见大模型举例\\n\\n- **OpenAI**：GPT-3.5、GPT-4、GPT-4o\\n- **Anthropic**：Claude 2、Claude 3\\n- **Google**：PaLM、Gemini\\n- **Meta**：Llama 2、Llama 3\\n- **阿里巴巴**：通义千问（Qwen）\\n- **百度**：文心一言（ERNIE Bot）\\n- **智谱 AI**：ChatGLM\\n- **Mistral AI**：Mistral 7B、Mistral Large\\n\\n---\\n\\n### 💡 总结\\n\\n大模型是当前人工智能发展的核心驱动力之一，它不仅是聊天机器人，更是新一代智能系统的“基础模型”（Foundation Model）。随着技术迭代，大模型正从“对话工具”向“通用智能助手”演进，深刻改变着软件开发、教育、医疗、科研等多个领域。\\n\\n如果你对某个具体方面（如技术原理、应用场景、如何本地部署等）感兴趣，我可以进一步展开说明！\\n",
    "seviceEnd": true,
    "abortController": {},
    "vote": "-1",
    "messageViews": [
      {
        "content": "**大模型**（Large Model），通常特指**大语言模型**（Large Language Model, LLM），是指参数量巨大（通常达到数十亿甚至数千亿级别）、基于深度学习技术（特别是 Transformer 架构）构建的人工智能模型。\\n\\n简单来说，它就像一个拥有海量知识和强大推理能力的“超级大脑”，能够理解、生成和处理自然语言，甚至图像、代码等多模态信息。\\n\\n---\\n\\n### 🔍 核心特点\\n\\n1. **参数量巨大**  \\n   “大”首先体现在模型参数（即神经网络中需要学习的权重）的数量上。例如，GPT-4 的参数量估计在 1.8 万亿以上，而 Llama 3 70B 版本有 700 亿个参数。参数量越大，模型能存储和处理的模式越复杂。\\n\\n2. **基于 Transformer 架构**  \\n   当前主流大模型几乎都基于 2017 年提出的 Transformer 架构，其核心是“自注意力机制”（Self-Attention），使模型能高效捕捉长距离依赖关系，理解上下文语义。\\n\\n3. **预训练 + 微调范式**  \\n   - **预训练**：在海量无标注数据（如网页、书籍、代码）上训练，学习通用语言知识和世界常识。\\n   - **微调/对齐**：在特定任务数据或通过人类反馈强化学习（RLHF）等方式，让模型更符合人类意图、更安全、更有用。\\n\\n4. **涌现能力（Emergent Abilities）**  \\n   当模型规模超过某个阈值后，会突然展现出小模型不具备的能力，如：\\n   - 上下文学习（In-context Learning）：无需额外训练，仅凭提示词就能完成新任务。\\n   - 多步推理：能拆解复杂问题并逐步求解。\\n   - 代码生成、翻译、摘要、问答等泛化能力。\\n\\n---\\n\\n### 🧠 大模型能做什么？\\n\\n- **自然语言处理**：聊天、写作、翻译、摘要、情感分析、问答。\\n- **代码生成与调试**：编写 Python、Java 等代码，解释错误，优化逻辑。\\n- **多模态理解**：部分大模型（如 GPT-4V、Claude 3、Qwen-VL）可处理图像、音频、视频，实现图文对话、视频理解等。\\n- **智能代理（Agent）**：结合工具调用（如搜索、计算器、API），自主规划并执行复杂任务。\\n- **科学研究辅助**：帮助科学家假设生成、文献综述、数据分析等。\\n\\n---\\n\\n### ⚖️ 优势与局限\\n\\n| 优势 | 局限 |\\n|------|------|\\n| 强大的泛化能力，无需为每个任务单独训练 | 可能产生“幻觉”（Hallucination），即编造看似合理但错误的事实 |\\n| 能处理复杂、模糊的自然语言指令 | 计算资源消耗巨大，推理成本高 |\\n| 支持零样本/少样本学习，部署灵活 | 对长上下文的处理仍有瓶颈（虽已大幅改善） |\\n| 加速 AI 在各行各业落地 | 存在偏见、隐私、安全等伦理与社会风险 |\\n\\n---\\n\\n### 🌍 常见大模型举例\\n\\n- **OpenAI**：GPT-3.5、GPT-4、GPT-4o\\n- **Anthropic**：Claude 2、Claude 3\\n- **Google**：PaLM、Gemini\\n- **Meta**：Llama 2、Llama 3\\n- **阿里巴巴**：通义千问（Qwen）\\n- **百度**：文心一言（ERNIE Bot）\\n- **智谱 AI**：ChatGLM\\n- **Mistral AI**：Mistral 7B、Mistral Large\\n\\n---\\n\\n### 💡 总结\\n\\n大模型是当前人工智能发展的核心驱动力之一，它不仅是聊天机器人，更是新一代智能系统的“基础模型”（Foundation Model）。随着技术迭代，大模型正从“对话工具”向“通用智能助手”演进，深刻改变着软件开发、教育、医疗、科研等多个领域。\\n\\n如果你对某个具体方面（如技术原理、应用场景、如何本地部署等）感兴趣，我可以进一步展开说明！\\n",
        "type": "text",
        "updating": false
      }
    ],
    "executionDetails": [],
    "noStyle": true,
    "variant": "borderless"
  },
  {
    "key": "msg_2",
    "label": "用户",
    "value": "user",
    "isMarkdown": false,
    "placement": "end",
    "templateType": "VkMarkdown",
    "role": "user",
    "createTime": "2026-09-22 17:42",
    "loading": false,
    "content": "大模型是什么？\\n",
    "vote": "-1",
    "typing": false,
    "avatarSize": "36px",
    "avatar": "/api/file/e334b411-40e8-486f-a4c3-3d7acf0fb99b"
  },
  {
    "key": "539b6099-cf6f-4f72-8830-769b07fec2fb_assistant",
    "label": "AI",
    "value": "assistant",
    "isMarkdown": true,
    "placement": "start",
    "typing": true,
    "templateType": "VkMarkdown",
    "role": "assistant",
    "id": "539b6099-cf6f-4f72-8830-769b07fec2fb",
    "createTime": "2026-09-22 17:41",
    "loading": false,
    "content": "\\n**大模型**（Large Model），在人工智能领域通常特指**大语言模型**（Large Language Model, LLM），是指参数量巨大（通常达到数十亿甚至数千亿级别）、基于深度学习技术（特别是 Transformer 架构）构建的人工智能模型。\\n\\n简单来说，它就像一个拥有海量知识和强大推理能力的“超级大脑”，能够理解、生成和处理自然语言，甚至图像、代码等多模态信息。\\n\\n---\\n\\n### 🔍 核心特点\\n\\n1. **参数量巨大**  \\n   “大”首先体现在模型参数（即神经网络中需要学习的权重）的数量上。例如，GPT-4 的参数量估计在 1.8 万亿以上，而 Llama 3 70B 版本有 700 亿个参数。参数量越大，模型能存储和处理的模式越复杂。\\n\\n2. **基于 Transformer 架构**  \\n   当前主流大模型几乎都基于 2017 年提出的 Transformer 架构，其核心是“自注意力机制”（Self-Attention），使模型能高效捕捉长距离依赖关系，理解上下文语义。\\n\\n3. **预训练 + 微调范式**  \\n   - **预训练**：在海量无标注数据（如网页、书籍、代码）上训练，学习通用语言知识和世界常识。\\n   - **微调/对齐**：在特定任务数据或通过人类反馈强化学习（RLHF）等方式，让模型更符合人类意图、更安全、更有用。\\n\\n4. **涌现能力（Emergent Abilities）**  \\n   当模型规模超过某个阈值后，会突然展现出小模型不具备的能力，如：\\n   - 上下文学习（In-context Learning）：无需额外训练，仅凭提示词就能完成新任务。\\n   - 多步推理：能拆解复杂问题并逐步求解。\\n   - 代码生成、翻译、摘要、问答等泛化能力。\\n\\n---\\n\\n### 🧠 大模型能做什么？\\n\\n- **自然语言处理**：聊天、写作、翻译、摘要、情感分析、问答。\\n- **代码生成与调试**：编写 Python、Java 等代码，解释错误，优化逻辑。\\n- **多模态理解**：部分大模型（如 GPT-4V、Claude 3、Qwen-VL）可处理图像、音频、视频，实现图文对话、视频理解等。\\n- **智能代理（Agent）**：结合工具调用（如搜索、计算器、API），自主规划并执行复杂任务。\\n- **科学研究辅助**：帮助科学家假设生成、文献综述、数据分析等。\\n\\n---\\n\\n### ⚖️ 优势与局限\\n\\n| 优势 | 局限 |\\n|------|------|\\n| 强大的泛化能力，无需为每个任务单独训练 | 可能产生“幻觉”（Hallucination），即编造看似合理但错误的事实 |\\n| 能处理复杂、模糊的自然语言指令 | 计算资源消耗巨大，推理成本高 |\\n| 支持零样本/少样本学习，部署灵活 | 对长上下文的处理仍有瓶颈（虽已大幅改善） |\\n| 加速 AI 在各行各业落地 | 存在偏见、隐私、安全等伦理与社会风险 |\\n\\n---\\n\\n### 🌍 常见大模型举例\\n\\n- **OpenAI**：GPT-3.5、GPT-4、GPT-4o\\n- **Anthropic**：Claude 2、Claude 3\\n- **Google**：PaLM、Gemini\\n- **Meta**：Llama 2、Llama 3\\n- **阿里巴巴**：通义千问（Qwen）\\n- **百度**：文心一言（ERNIE Bot）\\n- **智谱 AI**：ChatGLM\\n- **Mistral AI**：Mistral 7B、Mistral Large\\n\\n---\\n\\n### 💡 总结\\n\\n大模型是当前人工智能发展的核心驱动力之一，它不仅是聊天机器人，更是新一代智能系统的“基础模型”（Foundation Model）。随着技术迭代，大模型正从“对话工具”向“通用智能助手”演进，深刻改变着软件开发、教育、医疗、科研等多个领域。\\n\\n如果你对某个具体方面（如技术原理、应用场景、如何本地部署等）感兴趣，我可以进一步展开说明！\\n",
    "seviceEnd": true,
    "abortController": {},
    "vote": "-1",
    "messageViews": [
      {
        "content": "**大模型**（Large Model），在人工智能领域通常特指**大语言模型**（Large Language Model, LLM），是指参数量巨大（通常达到数十亿甚至数千亿级别）、基于深度学习技术（特别是 Transformer 架构）构建的人工智能模型。\\n\\n简单来说，它就像一个拥有海量知识和强大推理能力的“超级大脑”，能够理解、生成和处理自然语言，甚至图像、代码等多模态信息。\\n\\n---\\n\\n### 🔍 核心特点\\n\\n1. **参数量巨大**  \\n   “大”首先体现在模型参数（即神经网络中需要学习的权重）的数量上。例如，GPT-4 的参数量估计在 1.8 万亿以上，而 Llama 3 70B 版本有 700 亿个参数。参数量越大，模型能存储和处理的模式越复杂。\\n\\n2. **基于 Transformer 架构**  \\n   当前主流大模型几乎都基于 2017 年提出的 Transformer 架构，其核心是“自注意力机制”（Self-Attention），使模型能高效捕捉长距离依赖关系，理解上下文语义。\\n\\n3. **预训练 + 微调范式**  \\n   - **预训练**：在海量无标注数据（如网页、书籍、代码）上训练，学习通用语言知识和世界常识。\\n   - **微调/对齐**：在特定任务数据或通过人类反馈强化学习（RLHF）等方式，让模型更符合人类意图、更安全、更有用。\\n\\n4. **涌现能力（Emergent Abilities）**  \\n   当模型规模超过某个阈值后，会突然展现出小模型不具备的能力，如：\\n   - 上下文学习（In-context Learning）：无需额外训练，仅凭提示词就能完成新任务。\\n   - 多步推理：能拆解复杂问题并逐步求解。\\n   - 代码生成、翻译、摘要、问答等泛化能力。\\n\\n---\\n\\n### 🧠 大模型能做什么？\\n\\n- **自然语言处理**：聊天、写作、翻译、摘要、情感分析、问答。\\n- **代码生成与调试**：编写 Python、Java 等代码，解释错误，优化逻辑。\\n- **多模态理解**：部分大模型（如 GPT-4V、Claude 3、Qwen-VL）可处理图像、音频、视频，实现图文对话、视频理解等。\\n- **智能代理（Agent）**：结合工具调用（如搜索、计算器、API），自主规划并执行复杂任务。\\n- **科学研究辅助**：帮助科学家假设生成、文献综述、数据分析等。\\n\\n---\\n\\n### ⚖️ 优势与局限\\n\\n| 优势 | 局限 |\\n|------|------|\\n| 强大的泛化能力，无需为每个任务单独训练 | 可能产生“幻觉”（Hallucination），即编造看似合理但错误的事实 |\\n| 能处理复杂、模糊的自然语言指令 | 计算资源消耗巨大，推理成本高 |\\n| 支持零样本/少样本学习，部署灵活 | 对长上下文的处理仍有瓶颈（虽已大幅改善） |\\n| 加速 AI 在各行各业落地 | 存在偏见、隐私、安全等伦理与社会风险 |\\n\\n---\\n\\n### 🌍 常见大模型举例\\n\\n- **OpenAI**：GPT-3.5、GPT-4、GPT-4o\\n- **Anthropic**：Claude 2、Claude 3\\n- **Google**：PaLM、Gemini\\n- **Meta**：Llama 2、Llama 3\\n- **阿里巴巴**：通义千问（Qwen）\\n- **百度**：文心一言（ERNIE Bot）\\n- **智谱 AI**：ChatGLM\\n- **Mistral AI**：Mistral 7B、Mistral Large\\n\\n---\\n\\n### 💡 总结\\n\\n大模型是当前人工智能发展的核心驱动力之一，它不仅是聊天机器人，更是新一代智能系统的“基础模型”（Foundation Model）。随着技术迭代，大模型正从“对话工具”向“通用智能助手”演进，深刻改变着软件开发、教育、医疗、科研等多个领域。\\n\\n如果你对某个具体方面（如技术原理、应用场景、如何本地部署等）感兴趣，我可以进一步展开说明！\\n",
        "type": "text",
        "updating": false
      }
    ],
    "executionDetails": [],
    "noStyle": true,
    "variant": "borderless"
  },
  {
    "key": "msg_4",
    "label": "用户",
    "value": "user",
    "isMarkdown": false,
    "placement": "end",
    "templateType": "VkMarkdown",
    "role": "user",
    "createTime": "2026-09-22 17:42",
    "loading": false,
    "content": "大模型是什么？\\n",
    "vote": "-1",
    "typing": false,
    "avatarSize": "36px",
    "avatar": "/api/file/e334b411-40e8-486f-a4c3-3d7acf0fb99b"
  },
  {
    "key": "8504d230-c9ce-4d18-b4c4-0d6135f4ce99_assistant",
    "label": "AI",
    "value": "assistant",
    "isMarkdown": true,
    "placement": "start",
    "typing": true,
    "templateType": "VkMarkdown",
    "role": "assistant",
    "id": "8504d230-c9ce-4d18-b4c4-0d6135f4ce99",
    "createTime": "2026-09-22 17:42",
    "loading": false,
    "content": "\\n**大模型**（Large Model），在人工智能领域通常特指**大语言模型**（Large Language Model, LLM），是指参数量巨大（通常达到数十亿甚至数千亿级别）、基于深度学习技术（特别是 Transformer 架构）构建的人工智能模型。\\n\\n简单来说，它就像一个拥有海量知识和强大推理能力的“超级大脑”，能够理解、生成和处理自然语言，甚至图像、代码等多模态信息。\\n\\n---\\n\\n### 🔍 核心特点\\n\\n1. **参数量巨大**  \\n   “大”首先体现在模型参数（即神经网络中需要学习的权重）的数量上。例如，GPT-4 的参数量估计在 1.8 万亿以上，而 Llama 3 70B 版本有 700 亿个参数。参数量越大，模型能存储和处理的模式越复杂。\\n\\n2. **基于 Transformer 架构**  \\n   当前主流大模型几乎都基于 2017 年提出的 Transformer 架构，其核心是“自注意力机制”（Self-Attention），使模型能高效捕捉长距离依赖关系，理解上下文语义。\\n\\n3. **预训练 + 微调范式**  \\n   - **预训练**：在海量无标注数据（如网页、书籍、代码）上训练，学习通用语言知识和世界常识。\\n   - **微调/对齐**：在特定任务数据或通过人类反馈强化学习（RLHF）等方式，让模型更符合人类意图、更安全、更有用。\\n\\n4. **涌现能力（Emergent Abilities）**  \\n   当模型规模超过某个阈值后，会突然展现出小模型不具备的能力，如：\\n   - 上下文学习（In-context Learning）：无需额外训练，仅凭提示词就能完成新任务。\\n   - 多步推理：能拆解复杂问题并逐步求解。\\n   - 代码生成、翻译、摘要、问答等泛化能力。\\n\\n---\\n\\n### 🧠 大模型能做什么？\\n\\n- **自然语言处理**：聊天、写作、翻译、摘要、情感分析、问答。\\n- **代码生成与调试**：编写 Python、Java 等代码，解释错误，优化逻辑。\\n- **多模态理解**：部分大模型（如 GPT-4V、Claude 3、Qwen-VL）可处理图像、音频、视频，实现图文对话、视频理解等。\\n- **智能代理（Agent）**：结合工具调用（如搜索、计算器、API），自主规划并执行复杂任务。\\n- **科学研究辅助**：帮助科学家假设生成、文献综述、数据分析等。\\n\\n---\\n\\n### ⚖️ 优势与局限\\n\\n| 优势 | 局限 |\\n|------|------|\\n| 强大的泛化能力，无需为每个任务单独训练 | 可能产生“幻觉”（Hallucination），即编造看似合理但错误的事实 |\\n| 能处理复杂、模糊的自然语言指令 | 计算资源消耗巨大，推理成本高 |\\n| 支持零样本/少样本学习，部署灵活 | 对长上下文的处理仍有瓶颈（虽已大幅改善） |\\n| 加速 AI 在各行各业落地 | 存在偏见、隐私、安全等伦理与社会风险 |\\n\\n---\\n\\n### 🌍 常见大模型举例\\n\\n- **OpenAI**：GPT-3.5、GPT-4、GPT-4o\\n- **Anthropic**：Claude 2、Claude 3\\n- **Google**：PaLM、Gemini\\n- **Meta**：Llama 2、Llama 3\\n- **阿里巴巴**：通义千问（Qwen）\\n- **百度**：文心一言（ERNIE Bot）\\n- **智谱 AI**：ChatGLM\\n- **Mistral AI**：Mistral 7B、Mistral Large\\n\\n---\\n\\n### 💡 总结\\n\\n大模型是当前人工智能发展的核心驱动力之一，它不仅是聊天机器人，更是新一代智能系统的“基础模型”（Foundation Model）。随着技术迭代，大模型正从“对话工具”向“通用智能助手”演进，深刻改变着软件开发、教育、医疗、科研等多个领域。\\n\\n如果你对某个具体方面（如技术原理、应用场景、如何本地部署等）感兴趣，我可以进一步展开说明！\\n",
    "seviceEnd": true,
    "abortController": {},
    "vote": "-1",
    "messageViews": [
      {
        "content": "**大模型**（Large Model），在人工智能领域通常特指**大语言模型**（Large Language Model, LLM），是指参数量巨大（通常达到数十亿甚至数千亿级别）、基于深度学习技术（特别是 Transformer 架构）构建的人工智能模型。\\n\\n简单来说，它就像一个拥有海量知识和强大推理能力的“超级大脑”，能够理解、生成和处理自然语言，甚至图像、代码等多模态信息。\\n\\n---\\n\\n### 🔍 核心特点\\n\\n1. **参数量巨大**  \\n   “大”首先体现在模型参数（即神经网络中需要学习的权重）的数量上。例如，GPT-4 的参数量估计在 1.8 万亿以上，而 Llama 3 70B 版本有 700 亿个参数。参数量越大，模型能存储和处理的模式越复杂。\\n\\n2. **基于 Transformer 架构**  \\n   当前主流大模型几乎都基于 2017 年提出的 Transformer 架构，其核心是“自注意力机制”（Self-Attention），使模型能高效捕捉长距离依赖关系，理解上下文语义。\\n\\n3. **预训练 + 微调范式**  \\n   - **预训练**：在海量无标注数据（如网页、书籍、代码）上训练，学习通用语言知识和世界常识。\\n   - **微调/对齐**：在特定任务数据或通过人类反馈强化学习（RLHF）等方式，让模型更符合人类意图、更安全、更有用。\\n\\n4. **涌现能力（Emergent Abilities）**  \\n   当模型规模超过某个阈值后，会突然展现出小模型不具备的能力，如：\\n   - 上下文学习（In-context Learning）：无需额外训练，仅凭提示词就能完成新任务。\\n   - 多步推理：能拆解复杂问题并逐步求解。\\n   - 代码生成、翻译、摘要、问答等泛化能力。\\n\\n---\\n\\n### 🧠 大模型能做什么？\\n\\n- **自然语言处理**：聊天、写作、翻译、摘要、情感分析、问答。\\n- **代码生成与调试**：编写 Python、Java 等代码，解释错误，优化逻辑。\\n- **多模态理解**：部分大模型（如 GPT-4V、Claude 3、Qwen-VL）可处理图像、音频、视频，实现图文对话、视频理解等。\\n- **智能代理（Agent）**：结合工具调用（如搜索、计算器、API），自主规划并执行复杂任务。\\n- **科学研究辅助**：帮助科学家假设生成、文献综述、数据分析等。\\n\\n---\\n\\n### ⚖️ 优势与局限\\n\\n| 优势 | 局限 |\\n|------|------|\\n| 强大的泛化能力，无需为每个任务单独训练 | 可能产生“幻觉”（Hallucination），即编造看似合理但错误的事实 |\\n| 能处理复杂、模糊的自然语言指令 | 计算资源消耗巨大，推理成本高 |\\n| 支持零样本/少样本学习，部署灵活 | 对长上下文的处理仍有瓶颈（虽已大幅改善） |\\n| 加速 AI 在各行各业落地 | 存在偏见、隐私、安全等伦理与社会风险 |\\n\\n---\\n\\n### 🌍 常见大模型举例\\n\\n- **OpenAI**：GPT-3.5、GPT-4、GPT-4o\\n- **Anthropic**：Claude 2、Claude 3\\n- **Google**：PaLM、Gemini\\n- **Meta**：Llama 2、Llama 3\\n- **阿里巴巴**：通义千问（Qwen）\\n- **百度**：文心一言（ERNIE Bot）\\n- **智谱 AI**：ChatGLM\\n- **Mistral AI**：Mistral 7B、Mistral Large\\n\\n---\\n\\n### 💡 总结\\n\\n大模型是当前人工智能发展的核心驱动力之一，它不仅是聊天机器人，更是新一代智能系统的“基础模型”（Foundation Model）。随着技术迭代，大模型正从“对话工具”向“通用智能助手”演进，深刻改变着软件开发、教育、医疗、科研等多个领域。\\n\\n如果你对某个具体方面（如技术原理、应用场景、如何本地部署等）感兴趣，我可以进一步展开说明！\\n",
        "type": "text",
        "updating": false
      }
    ],
    "executionDetails": [],
    "noStyle": true,
    "variant": "borderless"
  }
]
`,"bubble-list/virtual.vue":`<script lang="ts" setup>
import type { __VkBubbleList } from '@vunk-plus/components/bubble-list'
import { Role, VkBubbleList } from '@vunk-plus/components/bubble-list'
import { ref } from 'vue'

/**
 * 生成大量测试数据，展示虚拟列表性能优势
 */
function generateItems(count: number): __VkBubbleList.Item[] {
  const roles = [Role.User, Role.Assistant]
  const contents = [
    '你好！这是一条简短的消息。',
    '这是一段比较长的文本内容，用来展示虚拟列表中不同高度的气泡是如何被正确测量的。\`虚拟列表\`只渲染可视区域内的元素，大幅提升渲染性能。',
    '## Markdown 标题\\n\\n- 列表项 1\\n- 列表项 2\\n- 列表项 3\\n\\n> 引用块：虚拟列表让你的聊天界面更流畅！',
    [
      '\`\`\`javascript',
      '// 代码块示例',
      'const list = Array.from({ length: 10000 }, (_, i) => ({',
      '  id: i,',
      '  role: i % 2 === 0 ? "user" : "assistant",',
      '  content: \`消息 #\${i}\`',
      '}))',
      '\`\`\`',
    ].join('\\n'),
    '只是一个表情 😄',
    [
      '| 特性 | 说明 |',
      '|------|------|',
      '| 虚拟列表 | 只渲染可视项 |',
      '| 动态高度 | ResizeObserver 测量 |',
      '| 二分查找 | O(log n) 定位 |',
    ].join('\\n'),
    '虚拟列表通过只渲染可视区域内的 DOM 节点，\\n\\n有效降低了内存占用和重排开销。\\n\\n对于成千上万条消息的聊天场景，\\n\\n性能提升非常明显。',
  ]

  return Array.from({ length: count }, (_, i) => {
    const role = roles[i % 2]
    return {
      role,
      content: contents[i % contents.length],
      key: \`virt_msg_\${i}\`,
      templateType: 'VkMarkdown' as const,
      placement: role === Role.User ? 'end' : 'start',
      avatar: role === Role.User
        ? 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'
        : 'https://avatars.githubusercontent.com/u/76239030?v=4',
      avatarSize: '32px',
    }
  })
}

const count = ref(1000)
const items = ref(generateItems(count.value))
const targetIndex = ref(500)
const bubbleListRef = ref<InstanceType<typeof VkBubbleList>>()

function regenerate() {
  items.value = generateItems(count.value)
}

function jumpTo() {
  bubbleListRef.value?.scrollToBubble(targetIndex.value)
}
<\/script>

<template>
  <div class="flex flex-col gap-4 h-600px">
    <div class="flex items-center gap-3 p-2 bg-gray-50 rounded">
      <span class="text-sm text-gray-600">消息数量：</span>
      <select
        v-model="count"
        class="px-2 py-1 border rounded text-sm"
        @change="regenerate"
      >
        <option :value="100">100 条</option>
        <option :value="500">500 条</option>
        <option :value="1000">1000 条</option>
        <option :value="5000">5000 条</option>
        <option :value="10000">10000 条</option>
      </select>
      <span class="text-xs text-gray-400">
        开启虚拟列表后，DOM 中仅渲染可视区域 + 缓冲区约 20~30 个节点
      </span>
      <span class="flex-1" />
      <span class="text-sm text-gray-600">跳转到第</span>
      <input
        v-model.number="targetIndex"
        type="number"
        :max="count - 1"
        min="0"
        class="w-20 px-2 py-1 border rounded text-sm"
      />
      <span class="text-sm text-gray-600">条</span>
      <button
        class="px-3 py-1 bg-blue-500 text-white rounded text-sm hover:bg-blue-600"
        @click="jumpTo"
      >
        跳转
      </button>
    </div>

    <div class="flex-1 min-h-0 border rounded overflow-hidden">
      <VkBubbleList
        ref="bubbleListRef"
        :items="items"
        :virtual="true"
      />
    </div>
  </div>
</template>`,"chat-independent/basic.vue":`<script lang="ts" setup>
import { VkAgentChatProvider } from '@vunk-plus/components/agent-chat-provider'
import { VkChatIndependent } from '@vunk-plus/components/chat-independent'
<\/script>

<template>
  <div h-500px w-350px>
    <VkAgentChatProvider>
      <VkChatIndependent></VkChatIndependent>
    </VkAgentChatProvider>
  </div>
</template>
`,"drawer/basic.vue":`<script lang="ts" setup>
import { VkDrawer } from '@vunk-plus/components/drawer'
import { ref } from 'vue'

const visible1 = ref(false)
const visible2 = ref(false)
const visible3 = ref(false)
const visible4 = ref(false)
<\/script>

<template>
  <div h-600px pos-relative>
    <ElSpace wrap>
      <ElButton @click="visible1 = true">
        基础用法（右侧）
      </ElButton>
      <ElButton @click="visible2 = true">
        左侧抽屉
      </ElButton>
      <ElButton @click="visible3 = true">
        自定义页签内容
      </ElButton>
      <ElButton @click="visible4 = true">
        页签始终可见
      </ElButton>
    </ElSpace>

    <!-- 基础用法 - 右侧抽屉 -->
    <VkDrawer
      v-model="visible1" title="右侧抽屉"
      :absolute="true"
      :modal="true"
      :modules="['toggle']"
    >
      <div p-4>
        <p>这是一个从右侧弹出的抽屉</p>
        <p>关闭抽屉后，右侧会显示一个切换页签</p>
        <p>点击页签可以重新打开抽屉</p>
        <p>页签会跟随抽屉的展开和收起动画移动</p>

        <p>这是一个从右侧弹出的抽屉</p>
        <p>关闭抽屉后，右侧会显示一个切换页签</p>
        <p>点击页签可以重新打开抽屉</p>
        <p>页签会跟随抽屉的展开和收起动画移动</p>
        <p>这是一个从右侧弹出的抽屉</p>
        <p>关闭抽屉后，右侧会显示一个切换页签</p>
        <p>点击页签可以重新打开抽屉</p>
        <p>页签会跟随抽屉的展开和收起动画移动</p>
        <p>这是一个从右侧弹出的抽屉</p>
        <p>关闭抽屉后，右侧会显示一个切换页签</p>
        <p>点击页签可以重新打开抽屉</p>
        <p>页签会跟随抽屉的展开和收起动画移动</p>
        <p>这是一个从右侧弹出的抽屉</p>
        <p>关闭抽屉后，右侧会显示一个切换页签</p>
        <p>点击页签可以重新打开抽屉</p>
        <p>页签会跟随抽屉的展开和收起动画移动</p>
      </div>
    </VkDrawer>

    <!-- 左侧抽屉 -->
    <VkDrawer
      v-model="visible2" title="左侧抽屉" direction="ltr"
      :modules="['toggle']"
    >
      <div p-4>
        <p>这是一个从左侧弹出的抽屉</p>
        <p>页签会自动显示在左侧边缘</p>
        <p>页签位置会根据抽屉的方向自动调整</p>
      </div>
    </VkDrawer>

    <!-- 自定义页签内容 -->
    <VkDrawer
      v-model="visible3"
      title="自定义页签"
      toggle-tab-content="菜单"
      :toggle-tab-size="50"
    >
      <template #toggle-tab>
        <div style="writing-mode: vertical-rl; font-size: 14px; color: #409eff;">
          📋 菜单
        </div>
      </template>
      <div p-4>
        <p>这个抽屉使用了自定义的页签内容</p>
        <p>你可以通过 toggle-tab 插槽自定义页签的显示</p>
        <p>也可以通过 toggleTabContent 属性设置文本内容</p>
        <p>通过 toggleTabSize 可以调整页签的大小</p>
      </div>
    </VkDrawer>

    <!-- 页签始终可见 -->
    <VkDrawer
      v-model="visible4"
      title="页签始终可见"
      :toggle-tab-always-visible="true"
    >
      <div p-4>
        <p>这个抽屉的页签始终可见</p>
        <p>即使抽屉打开时，页签也会显示在抽屉边缘</p>
        <p>适合需要快速切换的场景</p>
        <p>页签会紧贴抽屉边缘，不会固定在屏幕边缘</p>
      </div>
    </VkDrawer>
  </div>
</template>
`,"lottie-animation/basic.vue":`<script lang="ts" setup>
import { VkLottieAnimation } from '@vunk-plus/components/lottie-animation'
import menu_or_close from './menu_or_close.json?url'


<\/script>
<template>
  <div h-200px w-200px>
    <VkLottieAnimation
      :path="menu_or_close"
    ></VkLottieAnimation>
  </div>
</template>`,"lottie-animation/menu_or_close.json":`{"nm":"Main Scene","ddd":0,"h":500,"w":500,"meta":{"g":"@lottiefiles/creator 1.30.0"},"layers":[{"ty":4,"nm":"Top Line","sr":1,"st":0,"op":60,"ip":0,"hd":false,"ddd":0,"bm":0,"hasMask":false,"ao":0,"ks":{"a":{"a":0,"k":[249,163]},"s":{"a":0,"k":[100,100]},"sk":{"a":0,"k":0},"p":{"a":1,"k":[{"o":{"x":0.65,"y":0},"i":{"x":0.36,"y":1},"s":[250,157],"t":6},{"o":{"x":0.65,"y":0},"i":{"x":0.36,"y":1},"s":[250,117],"t":9},{"o":{"x":0.65,"y":0},"i":{"x":0.36,"y":1},"s":[250,238],"t":18},{"o":{"x":0.65,"y":0},"i":{"x":0.36,"y":1},"s":[250,250],"t":21},{"o":{"x":0.65,"y":0},"i":{"x":0.36,"y":1},"s":[250,250],"t":24},{"o":{"x":0.65,"y":0},"i":{"x":0.36,"y":1},"s":[250,250],"t":36},{"o":{"x":0.65,"y":0},"i":{"x":0.36,"y":1},"s":[250,250],"t":39},{"o":{"x":0.65,"y":0},"i":{"x":0.36,"y":1},"s":[250,238],"t":42},{"o":{"x":0.65,"y":0},"i":{"x":0.36,"y":1},"s":[250,117],"t":51},{"s":[250,157],"t":54}]},"r":{"a":1,"k":[{"o":{"x":0.65,"y":0},"i":{"x":0.36,"y":1},"s":[0],"t":6},{"o":{"x":0.65,"y":0},"i":{"x":0.36,"y":1},"s":[0],"t":18},{"o":{"x":0.65,"y":0},"i":{"x":0.36,"y":1},"s":[-60],"t":21},{"o":{"x":0.65,"y":0},"i":{"x":0.36,"y":1},"s":[-45],"t":24},{"o":{"x":0.65,"y":0},"i":{"x":0.36,"y":1},"s":[-45],"t":36},{"o":{"x":0.65,"y":0},"i":{"x":0.36,"y":1},"s":[-60],"t":39},{"o":{"x":0.65,"y":0},"i":{"x":0.36,"y":1},"s":[0],"t":42},{"s":[0],"t":54}]},"sa":{"a":0,"k":0},"o":{"a":0,"k":100}},"shapes":[{"ty":"sh","bm":0,"hd":false,"nm":"Top Line","d":1,"ks":{"a":0,"k":{"c":false,"i":[[0,0],[0,0]],"o":[[0,-0.2691040039062784],[0,0]],"v":[[107.65631103515625,163.58508300781253],[391.2326660156249,162.521728515625]]}}},{"ty":"st","bm":0,"hd":false,"nm":"Stroke","lc":2,"lj":2,"ml":1,"o":{"a":0,"k":100},"w":{"a":0,"k":27},"c":{"a":0,"k":[0,0.8667,0.702]}}],"ind":1},{"ty":4,"nm":"Middle Line","sr":1,"st":0,"op":60,"ip":0,"hd":false,"ddd":0,"bm":0,"hasMask":false,"ao":0,"ks":{"a":{"a":0,"k":[249,163]},"s":{"a":0,"k":[100,100]},"sk":{"a":0,"k":0},"p":{"a":1,"k":[{"o":{"x":0.65,"y":0},"i":{"x":0.36,"y":1},"s":[250,250],"t":6},{"o":{"x":0.65,"y":0},"i":{"x":0.36,"y":1},"s":[250,250],"t":9},{"o":{"x":0.65,"y":0},"i":{"x":0.36,"y":1},"s":[250,250],"t":21},{"o":{"x":0.65,"y":0},"i":{"x":0.36,"y":1},"s":[250,250],"t":24},{"o":{"x":0.65,"y":0},"i":{"x":0.36,"y":1},"s":[250,250],"t":36},{"o":{"x":0.65,"y":0},"i":{"x":0.36,"y":1},"s":[250,250],"t":39},{"o":{"x":0.65,"y":0},"i":{"x":0.36,"y":1},"s":[250,250],"t":51},{"s":[250,250],"t":54}]},"r":{"a":1,"k":[{"o":{"x":0.65,"y":0},"i":{"x":0.36,"y":1},"s":[0],"t":6},{"o":{"x":0.65,"y":0},"i":{"x":0.36,"y":1},"s":[0],"t":18},{"o":{"x":0.65,"y":0},"i":{"x":0.36,"y":1},"s":[60],"t":21},{"o":{"x":0.65,"y":0},"i":{"x":0.36,"y":1},"s":[45],"t":24},{"o":{"x":0.65,"y":0},"i":{"x":0.36,"y":1},"s":[45],"t":36},{"o":{"x":0.65,"y":0},"i":{"x":0.36,"y":1},"s":[60],"t":39},{"o":{"x":0.65,"y":0},"i":{"x":0.36,"y":1},"s":[0],"t":42},{"s":[0],"t":54}]},"sa":{"a":0,"k":0},"o":{"a":0,"k":100}},"shapes":[{"ty":"sh","bm":0,"hd":false,"nm":"Middle Line","d":1,"ks":{"a":0,"k":{"c":false,"i":[[0,0],[0,0]],"o":[[0,-0.2691040039062784],[0,0]],"v":[[107.65631103515625,163.58508300781253],[391.2326660156249,162.521728515625]]}}},{"ty":"st","bm":0,"hd":false,"nm":"Stroke","lc":2,"lj":2,"ml":1,"o":{"a":0,"k":100},"w":{"a":0,"k":27},"c":{"a":0,"k":[0,0.8667,0.702]}}],"ind":2},{"ty":4,"nm":"Bottom Line","sr":1,"st":0,"op":60,"ip":0,"hd":false,"ddd":0,"bm":0,"hasMask":false,"ao":0,"ks":{"a":{"a":0,"k":[249,163]},"s":{"a":0,"k":[100,100]},"sk":{"a":0,"k":0},"p":{"a":1,"k":[{"o":{"x":0.65,"y":0},"i":{"x":0.36,"y":1},"s":[250,343],"t":6},{"o":{"x":0.65,"y":0},"i":{"x":0.36,"y":1},"s":[250,368.25],"t":9},{"o":{"x":0.65,"y":0},"i":{"x":0.36,"y":1},"s":[250,244],"t":18},{"o":{"x":0.65,"y":0},"i":{"x":0.36,"y":1},"s":[250,250],"t":21},{"o":{"x":0.65,"y":0},"i":{"x":0.36,"y":1},"s":[250,250],"t":24},{"o":{"x":0.65,"y":0},"i":{"x":0.36,"y":1},"s":[250,250],"t":36},{"o":{"x":0.65,"y":0},"i":{"x":0.36,"y":1},"s":[250,250],"t":39},{"o":{"x":0.65,"y":0},"i":{"x":0.36,"y":1},"s":[250,244],"t":42},{"o":{"x":0.65,"y":0},"i":{"x":0.36,"y":1},"s":[250,368.25],"t":51},{"s":[250,343],"t":54}]},"r":{"a":1,"k":[{"o":{"x":0.65,"y":0},"i":{"x":0.36,"y":1},"s":[0],"t":6},{"o":{"x":0.65,"y":0},"i":{"x":0.36,"y":1},"s":[0],"t":18},{"o":{"x":0.65,"y":0},"i":{"x":0.36,"y":1},"s":[60],"t":21},{"o":{"x":0.65,"y":0},"i":{"x":0.36,"y":1},"s":[45],"t":24},{"o":{"x":0.65,"y":0},"i":{"x":0.36,"y":1},"s":[45],"t":36},{"o":{"x":0.65,"y":0},"i":{"x":0.36,"y":1},"s":[60],"t":39},{"o":{"x":0.65,"y":0},"i":{"x":0.36,"y":1},"s":[0],"t":42},{"s":[0],"t":54}]},"sa":{"a":0,"k":0},"o":{"a":0,"k":100}},"shapes":[{"ty":"sh","bm":0,"hd":false,"nm":"Bottom Line","d":1,"ks":{"a":0,"k":{"c":false,"i":[[0,0],[0,0]],"o":[[0,-0.2691040039062784],[0,0]],"v":[[107.65631103515625,163.58508300781253],[391.2326660156249,162.521728515625]]}}},{"ty":"st","bm":0,"hd":false,"nm":"Stroke","lc":2,"lj":2,"ml":1,"o":{"a":0,"k":100},"w":{"a":0,"k":27},"c":{"a":0,"k":[0,0.8667,0.702]}}],"ind":3}],"v":"5.7.0","fr":30,"op":60,"ip":0,"assets":[]}`,"metahuman-broadcasting/api.ts":`import type { __VkBroadcastingMarkdown } from '@vunk-plus/components/broadcasting-markdown'
import {
  textToSpeech as _textToSpeech,
  authentication,
} from '#/api/application'

let authenticationPromise: null | Promise<any> = null

export async function textToSpeech (text: string) {
  if (!authenticationPromise) {
    authenticationPromise = authentication({
      access_token: '21c0f2a5067fb1cb',
    }).then((res) => {
      localStorage.setItem('accessToken', res)
      sessionStorage.setItem('accessToken', res)
    })
  }

  await authenticationPromise

  return _textToSpeech({
    application_id: '2c0946f4-02f0-11f0-b881-0242ac170002',
    text,
  }).then((res) => {
    // blob 转 data url
    return res
  })
}
`,"metahuman-broadcasting/basic.vue":`<script lang="ts" setup>
import { VkMetahumanBroadcasting } from '@vunk-plus/components/metahuman-broadcasting'
import { VkPixiFrameProvider, VkPixiFrameView } from '@vunk-plus/components/pixi-frame'
import { TickerStatus } from '@vunk/shared/enum'
import { ref } from 'vue'
import { textToSpeech } from './api'

const modelUrl = \`\${import.meta.env.BASE_URL}sophontalk/model.onnx\`
const sourceUrl = \`\${import.meta.env.BASE_URL}sophontalk/processed_images.zip\`
const datasetUrl = \`\${import.meta.env.BASE_URL}sophontalk/complete_dataset.json\`

const frameStatus = ref(TickerStatus.pending)

const text = \`大自然里，草长莺飞，莺歌燕舞，她生活在一个美好的世界里。

:::chart
321312
:::
然而，当她经过茧里的痛苦与挣扎，终于破茧而出时，却不是一只在空中轻盈飞舞的花蝴蝶，而是蜕变成为了一只灰色的小飞蛾。

在同伴的叹息中，她笑着流下了激动的泪水。\`
<\/script>

<template>
  <p>当前状态: {{ frameStatus }}</p>
  <!-- 提供播放器 -->
  <VkPixiFrameProvider>
    <!-- 传入文本 -->
    <VkMetahumanBroadcasting
      v-model:status="frameStatus"
      :model-url="modelUrl"
      :source-url="sourceUrl"
      :dataset-url="datasetUrl"
      :source="text"
      :text-to-speech="textToSpeech"
    ></VkMetahumanBroadcasting>

    <!-- 显示视频帧 -->
    <div h-450px>
      <VkPixiFrameView
        :default-options="{
          background: '#FFF',
        }"
      ></VkPixiFrameView>
    </div>
  </VkPixiFrameProvider>
</template>
`,"pixi-frame/apng.vue":`<script lang="ts" setup>
import type { SetDataEvent } from '@vunk/core'
import type { __VkfForm } from '@vunk/form'
import { VkPixiFrame } from '@vunk-plus/components/pixi-frame'
import { setData } from '@vunk/core'
import { VkfForm } from '@vunk/form'
import { TickerStatus } from '@vunk/shared/enum'
import { ElButton, ElSpace, ElTag } from 'element-plus'
import { computed, reactive, ref } from 'vue'

// 动画状态控制
const status = ref<TickerStatus>(TickerStatus.pending)

// 表单数据
const formData = reactive({
  loop: true,
  frameRate: 24,
})

// 测试用的APNG URL
const base = import.meta.env.BASE_URL || '/'
const apngUrl = \`\${base}metahuman/M_SILENT.png\`

// 表单项配置
const formItems: __VkfForm.FormItem[] = [
  {
    label: '帧率控制',
    prop: 'frameRate',
    templateType: 'VkfSlider',
    min: 1,
    max: 60,
    showStops: true,
    marks: {
      12: '12',
      24: '24',
      30: '30',
      60: '60',
    },
  },
  {
    label: '循环播放',
    prop: 'loop',
    templateType: 'VkfSwitch',
  },
]

// 播放控制函数
function play () {
  status.value = TickerStatus.play
}

function pause () {
  status.value = TickerStatus.pause
}

function stop () {
  status.value = TickerStatus.stop
}

// 处理表单数据变化
function handleFormDataChange (event: SetDataEvent) {
  setData(formData, event)
}

// 状态显示
const statusText = computed(() => {
  switch (status.value) {
    case TickerStatus.pending:
      return '准备中'
    case TickerStatus.playing:
      return '播放中'
    case TickerStatus.paused:
      return '已暂停'
    case TickerStatus.stopped:
      return '已停止'
    default:
      return '未知状态'
  }
})
<\/script>

<template>
  <div class="apng-example">
    <h2>APNG 动画播放示例</h2>

    <div class="demo-container">
      <div class="pixi-container">
        <VkPixiFrame
          v-model:status="status"
          :url="apngUrl"
          :loop="formData.loop"
          :frame-rate="formData.frameRate"
        />
      </div>

      <div class="controls">
        <!-- 状态信息 -->
        <div class="status-info">
          <h4>状态信息</h4>
          <ElSpace direction="vertical">
            <ElTag>当前状态: {{ statusText }}</ElTag>
            <ElTag :type="formData.loop ? 'success' : 'info'">
              循环播放: {{ formData.loop ? '开启' : '关闭' }}
            </ElTag>
            <ElTag type="warning">
              帧率: {{ formData.frameRate }} FPS
            </ElTag>
            <ElTag type="info">
              APNG URL: {{ apngUrl }}
            </ElTag>
          </ElSpace>
        </div>

        <!-- 播放控制按钮 -->
        <div class="control-section">
          <h4>播放控制</h4>
          <ElSpace>
            <ElButton
              type="success"
              :disabled="status === TickerStatus.playing"
              @click="play"
            >
              播放
            </ElButton>
            <ElButton
              type="warning"
              :disabled="status !== TickerStatus.playing"
              @click="pause"
            >
              暂停
            </ElButton>
            <ElButton
              type="danger"
              :disabled="status === TickerStatus.pending"
              @click="stop"
            >
              停止
            </ElButton>
          </ElSpace>
        </div>

        <!-- 配置表单 -->
        <div class="form-section">
          <h4>配置参数</h4>
          <VkfForm
            :data="formData"
            :form-items="formItems"
            label-width="120px"
            @set-data="handleFormDataChange"
          />
        </div>
      </div>
    </div>
  </div>
</template>
`,"pixi-frame/basic.vue":`<script lang="ts" setup>
import type { SetDataEvent } from '@vunk/core'
import type { __VkfForm } from '@vunk/form'
import { VkPixiFrame } from '@vunk-plus/components/pixi-frame'
import { setData } from '@vunk/core'
import { useUpdating } from '@vunk/core/composables'
import { VkfForm } from '@vunk/form'
import { TickerStatus } from '@vunk/shared/enum'
import {
  ElButton,
  ElSpace,
  ElTag,
  ElText,
} from 'element-plus'
import { computed, nextTick, onMounted, reactive, ref } from 'vue'

// 纯色 DataURL 生成函数
function createColorDataUrl (color: string, width = 200, height = 200) {
  // 仅在浏览器环境中执行
  if (typeof document === 'undefined')
    return ''

  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')

  if (ctx) {
    ctx.fillStyle = color
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // 添加颜色文本标识
    ctx.fillStyle = getContrastColor(color)
    ctx.font = 'bold 24px Arial'
    ctx.textAlign = 'center'
    ctx.fillText(color, width / 2, height / 2)
  }

  return canvas.toDataURL('image/png')
}

// 计算对比色，确保文字在背景上可见
function getContrastColor (hexColor: string) {
  // 移除#前缀
  const color = hexColor.replace('#', '')

  // 转换为RGB
  const r = Number.parseInt(color.substring(0, 2), 16)
  const g = Number.parseInt(color.substring(2, 4), 16)
  const b = Number.parseInt(color.substring(4, 6), 16)

  // 计算亮度
  const brightness = (r * 299 + g * 587 + b * 114) / 1000

  // 亮度大于128返回黑色，否则返回白色
  return brightness > 128 ? '#000000' : '#FFFFFF'
}

// 颜色序列定义
const colorSequences: Record<string, string[]> = {
  rainbow: [
    '#FF0000', // 红
    '#FF7F00', // 橙
    '#FFFF00', // 黄
    '#00FF00', // 绿
    '#0000FF', // 蓝
    '#4B0082', // 靛
    '#9400D3', // 紫
  ],
  redToBlue: [
    '#FF0000',
    '#FF3333',
    '#FF6666',
    '#FF9999',
    '#FFCCCC',
    '#CCCCFF',
    '#9999FF',
    '#6666FF',
    '#3333FF',
    '#0000FF',
  ],
  grayScale: [
    '#000000',
    '#222222',
    '#444444',
    '#666666',
    '#888888',
    '#AAAAAA',
    '#CCCCCC',
    '#EEEEEE',
    '#FFFFFF',
    '#EEEEEE',
    '#CCCCCC',
    '#AAAAAA',
    '#888888',
    '#666666',
    '#444444',
    '#222222',
  ],
}

// 表单数据
const formData = reactive({
  frameRate: 24,
  loop: false,
  selectedSequence: 'rainbow',
  frameWidth: 300,
  frameHeight: 200,
})

// 状态
const status = ref(TickerStatus.pending)
const frames = reactive<string[]>([])

const updating = useUpdating(nextTick)

// 表单项配置
const formItems: __VkfForm.FormItem[] = [
  {
    label: '帧率控制',
    prop: 'frameRate',
    templateType: 'VkfSlider',
    min: 1,
    max: 60,
    showStops: true,
  },
  {
    label: '循环播放',
    prop: 'loop',
    templateType: 'VkfSwitch',
  },
  {
    label: '颜色序列',
    prop: 'selectedSequence',
    templateType: 'VkfSelect',
    options: [
      { label: '彩虹色', value: 'rainbow' },
      { label: '红蓝渐变', value: 'redToBlue' },
      { label: '灰度渐变', value: 'grayScale' },
    ],
  },
  {
    label: '帧宽度',
    prop: 'frameWidth',
    templateType: 'VkfInputNumber',
    min: 50,
    max: 800,
  },
  {
    label: '帧高度',
    prop: 'frameHeight',
    templateType: 'VkfInputNumber',
    min: 50,
    max: 600,
  },
]

// 根据选择的序列生成帧数据
function generateFrames () {
  frames.splice(0, frames.length) // 清空数组

  const colors = colorSequences[formData.selectedSequence]
  if (!colors)
    return

  setTimeout(() => {
    // 延迟生成DataURL，确保在浏览器环境中执行
    colors.forEach((color: string) => {
      const dataUrl = createColorDataUrl(color, formData.frameWidth, formData.frameHeight)
      frames.push(dataUrl)
    })
  }, 10)
}

// 控制方法
function play () {
  status.value = TickerStatus.play
}

function pause () {
  status.value = TickerStatus.pause
}

function stop () {
  status.value = TickerStatus.stop
}

// 当表单数据变化时，重新生成帧
function handleFormDataChange (event: SetDataEvent) {
  const key = event.k
  setData(formData, event)
  // 当影响帧生成的属性变化时，重新生成帧
  if ([
    'selectedSequence',
    'frameWidth',
    'frameHeight',
  ].includes(key)) {
    generateFrames()
  }
}

// 显示当前状态的文字描述
const statusText = computed(() => {
  switch (status.value) {
    case TickerStatus.playing:
      return '播放中'
    case TickerStatus.paused:
      return '已暂停'
    case TickerStatus.stopped:
      return '已停止'
    default:
      return '待机中'
  }
})

// 组件挂载后生成初始帧
onMounted(() => {
  generateFrames()
})
<\/script>

<template>
  <div class="pixi-frame-demo">
    <h3>
      帧动画播放器演示
    </h3>

    <p>
      <span>
        该组件播放时会随时释放资源, 如果配置变化, 请重新加载组件
      </span>

      <ElButton ml-m @click="updating = true">
        reload
      </ElButton>
    </p>

    <div class="frame-container">
      <VkPixiFrame
        v-if="!updating"
        v-model:status="status"
        :data="frames"
        :frame-rate="formData.frameRate"
        :loop="formData.loop"
      />
    </div>

    <!-- 播放控制区域 -->
    <div class="control-section">
      <h4>播放控制</h4>
      <ElSpace>
        <ElButton type="success" @click="play">
          播放
        </ElButton>
        <ElButton type="warning" @click="pause">
          暂停
        </ElButton>
        <ElButton type="danger" @click="stop">
          停止
        </ElButton>
      </ElSpace>
      <div style="margin-top: 8px;">
        <ElText>当前状态: {{ statusText }}</ElText>
      </div>
    </div>

    <!-- 配置表单 -->
    <div class="form-section">
      <h4>配置参数</h4>
      <VkfForm
        :data="formData"
        :form-items="formItems"
        label-width="120px"
        @set-data="handleFormDataChange"
      />
    </div>

    <!-- 信息显示 -->
    <div class="info-section">
      <h4>帧数据信息</h4>
      <ElSpace direction="vertical">
        <ElTag>当前序列: {{ formData.selectedSequence }}</ElTag>
        <ElTag type="info">
          帧数量: {{ frames.length }}
        </ElTag>
        <ElTag type="success">
          帧率: {{ formData.frameRate }} FPS
        </ElTag>
        <ElTag :type="formData.loop ? 'warning' : 'info'">
          循环播放: {{ formData.loop ? '开启' : '关闭' }}
        </ElTag>
      </ElSpace>
    </div>
  </div>
</template>
`,"pixi-frame/video.vue":`<script lang="ts" setup>
import type { SetDataEvent } from '@vunk/core'
import type { __VkfForm } from '@vunk/form'
import { VkPixiFrame } from '@vunk-plus/components/pixi-frame'
import { setData } from '@vunk/core'
import { VkfForm } from '@vunk/form'
import { TickerStatus } from '@vunk/shared/enum'
import { ElButton } from 'element-plus'
import { computed, reactive, ref } from 'vue'

// 状态管理
const status = ref(TickerStatus.pending)
const base = import.meta.env.BASE_URL || '/'

// 表单数据
const formData = reactive({
  loop: false,
  videoUrl: \`\${base}metahuman/F_SLT.mp4\`,
})

// 可选的视频 URL 列表
const videoOptions = [
  {
    label: '视频 1 (F_SLT.mp4)',
    value: \`\${base}metahuman/F_SLT.mp4\`,
  },
  {
    label: '视频 2 (F_SPK.mp4)',
    value: \`\${base}metahuman/F_SPK.mp4\`,
  },
]

// 表单项配置
const formItems: __VkfForm.FormItem[] = [
  {
    label: '循环播放',
    prop: 'loop',
    templateType: 'VkfSwitch',
    activeText: '开启',
    inactiveText: '关闭',
  },
  {
    label: '视频源',
    prop: 'videoUrl',
    templateType: 'VkfSelect',
    options: videoOptions.map(option => ({
      label: option.label,
      value: option.value,
    })),
  },
]

// 显示当前状态的文字描述
const statusText = computed(() => {
  switch (status.value) {
    case TickerStatus.playing:
      return '播放中'
    case TickerStatus.paused:
      return '已暂停'
    case TickerStatus.stopped:
      return '已停止'
    default:
      return '待机中'
  }
})

// 控制方法
function play () {
  status.value = TickerStatus.play
}

function pause () {
  status.value = TickerStatus.pause
}

function stop () {
  status.value = TickerStatus.stop
}

// 表单数据更新处理
function handleFormDataChange (event: SetDataEvent) {
  setData(formData, event)
}

// 状态指示器颜色
const statusColor = computed(() => {
  switch (status.value) {
    case TickerStatus.playing:
      return '#4CAF50'
    case TickerStatus.paused:
      return '#FFC107'
    case TickerStatus.stopped:
      return '#F44336'
    default:
      return '#9E9E9E'
  }
})
<\/script>

<template>
  <div class="pixi-video-demo">
    <h3>PIXI 视频播放器演示</h3>

    <div class="demo-container">
      <!-- 视频播放器 -->
      <div class="video-container">
        <VkPixiFrame
          v-model:status="status"
          :url="formData.videoUrl"
          :loop="formData.loop"
        />
      </div>

      <!-- 控制面板 -->
      <div class="control-panel">
        <div class="control-group">
          <h3>播放控制</h3>
          <div class="button-group">
            <ElButton
              type="success"
              @click="play"
            >
              播放
            </ElButton>
            <ElButton
              type="warning"
              @click="pause"
            >
              暂停
            </ElButton>
            <ElButton
              type="danger"
              @click="stop"
            >
              停止
            </ElButton>
          </div>

          <div class="status-display">
            <div class="status-indicator">
              <span class="status-dot" :style="{ backgroundColor: statusColor }"></span>
              <span class="status-text">{{ statusText }}</span>
            </div>
          </div>
        </div>

        <div class="control-group">
          <h3>播放设置</h3>
          <VkfForm
            :data="formData"
            :form-items="formItems"
            label-width="120px"
            @set-data="handleFormDataChange"
          />
        </div>

        <div class="control-group">
          <h3>视频信息</h3>
          <div class="info-grid">
            <div class="info-item">
              <span class="label">当前状态:</span>
              <span class="value">{{ statusText }}</span>
            </div>
            <div class="info-item">
              <span class="label">循环播放:</span>
              <span class="value">{{ formData.loop ? '是' : '否' }}</span>
            </div>
            <div class="info-item">
              <span class="label">视频源:</span>
              <span class="value">{{ formData.videoUrl }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
`,"recorder-button/basic.vue":`<script lang="ts" setup>
import { VkRecorderButton } from '@vunk-plus/components/recorder-button'
import { ref } from 'vue'

const text = ref('')
function onSubmitText (v: string) {
  text.value = v
}
<\/script>

<template>
  <div h-400px>
    {{ text }}
  </div>
  <VkRecorderButton
    @submit-text="onSubmitText"
  ></VkRecorderButton>
</template>
`,"row/basic.vue":`<script lang="ts" setup>
import { VkRow } from '@vunk-plus/element/row'
<\/script>

<template>
  <div>
    <h4>和 el-row 用法完全一致</h4>
    <VkRow :gutter="16" justify="start">
      <ElCol :span="6">
        <div class="cell">
          span 6
        </div>
      </ElCol>
      <ElCol :span="6">
        <div class="cell">
          span 6
        </div>
      </ElCol>
      <ElCol :span="6">
        <div class="cell">
          span 6
        </div>
      </ElCol>
      <ElCol :span="6">
        <div class="cell">
          span 6
        </div>
      </ElCol>
    </VkRow>

    <h4 class="mt-24px">
      响应式、offset、换行同样可用
    </h4>
    <VkRow :gutter="16">
      <ElCol :xs="24" :md="8">
        <div class="cell">
          xs 24 / md 8
        </div>
      </ElCol>
      <ElCol :xs="24" :md="8" :offset="0">
        <div class="cell">
          xs 24 / md 8
        </div>
      </ElCol>
      <ElCol :xs="24" :md="8">
        <div class="cell">
          xs 24 / md 8
        </div>
      </ElCol>
    </VkRow>

    <h4 class="mt-24px">
      在无内边距的容器里：左边原生会撑出横向滚动条，右边不会
    </h4>
    <div class="panes">
      <div class="pane">
        <div class="pane__label">
          el-row
        </div>
        <div class="pane__scroller">
          <ElRow :gutter="16">
            <ElCol :span="12">
              <div class="cell">
                1
              </div>
            </ElCol>
            <ElCol :span="12">
              <div class="cell">
                2
              </div>
            </ElCol>
          </ElRow>
        </div>
      </div>
      <div class="pane">
        <div class="pane__label">
          vk-row
        </div>
        <div class="pane__scroller">
          <VkRow :gutter="16">
            <ElCol :span="12">
              <div class="cell">
                1
              </div>
            </ElCol>
            <ElCol :span="12">
              <div class="cell">
                2
              </div>
            </ElCol>
          </VkRow>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.cell {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 40px;
  border-radius: 4px;
  background: var(--el-fill-color-light);
  color: var(--el-text-color-regular);
  font-size: 14px;
}

.panes {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}

.pane {
  width: 300px;
}

.pane__label {
  margin-bottom: 6px;
  font-size: 12px;
  color: var(--el-text-color-secondary);
}

.pane__scroller {
  overflow-x: auto;
  border: 1px solid var(--el-border-color);
  border-radius: 4px;
  padding: 8px 0;
}
</style>
`,"scrollbar/basic.vue":`<script lang="ts" setup>
import { VkScrollbar } from '@vunk-plus/components/scrollbar'
import { VkDuplexCalc } from '@vunk/core/components/duplex-calc'
<\/script>

<template>
  <VkDuplexCalc class="demo-scrollbar-basic" overflow="visible">
    <template #one>
      123121
    </template>

    <VkScrollbar
      append-to=".demo-scrollbar-basic > .vk-duplex-calc-two"
      :hide-after="400"
    >
      <ul>
        <li v-for="i in 50" :key="i">
          Item {{ i }}
        </li>
      </ul>
    </VkScrollbar>
  </VkDuplexCalc>
</template>

<style>
.demo-scrollbar-basic{
  padding: 12px;
  height: 400px;
}
.demo-scrollbar-basic > .vk-duplex-calc-two {
  position: relative;
  background: #f5f5f5;
}
.demo-scrollbar-basic > .vk-duplex-calc-two > .el-scrollbar__bar.is-vertical {
  right: -12px
}
</style>
`,"scrollbar/reached.vue":`<script lang="ts" setup>
import type { __VkScrollbar } from '@vunk-plus/components/scrollbar'
import { VkScrollbar } from '@vunk-plus/components/scrollbar'
import { VkDuplexCalc } from '@vunk/core/components/duplex-calc'
import { ref } from 'vue'

const count = ref(15)
function handleEndReached (direction: __VkScrollbar.ScrollbarDirection) {
  if (direction === 'bottom') {
    console.log('Reached bottom')
    count.value += 1
  }
}

function handleContentInsufficient ({ vertical }: __VkScrollbar.ContentInsufficientEvent) {
  if (vertical) {
    console.log('Content is insufficient vertically')
    count.value += 1
  }
}

function changeSource () {
  count.value = 2
}
<\/script>

<template>
  <VkDuplexCalc class="demo-scrollbar-reached" overflow="visible">
    <template #one>
      <ElButton
        @click="changeSource"
      >
        Change
      </ElButton>
    </template>

    <VkScrollbar
      append-to=".demo-scrollbar-reached > .vk-duplex-calc-two"
      :hide-after="400"
      :distance="50"
      @end-reached="handleEndReached"
      @content-insufficient="handleContentInsufficient"
    >
      <ul>
        <li v-for="i in count" :key="i">
          Item {{ i }}
        </li>
      </ul>
    </VkScrollbar>
  </VkDuplexCalc>
</template>

<style>
.demo-scrollbar-reached{
  padding: 12px;
  height: 400px;
}
.demo-scrollbar-reached > .vk-duplex-calc-two {
  position: relative;
  background: #f5f5f5;
}
.demo-scrollbar-reached > .vk-duplex-calc-two > .el-scrollbar__bar.is-vertical {
  right: -12px
}
</style>
`,"sender/basic.vue":`<script lang="ts" setup>
import type { UploadFile } from 'ant-design-vue'
import type { Ref } from 'vue'
import { VkSender, VkSenderHeader } from '@vunk-plus/components/sender'
import { sleep } from '@vunk/shared/promise'
import { computed, ref } from 'vue'
import { speechToText } from './speechToText'

const text = ref('')
const loading = ref(false)
async function submit (_: string) {
  loading.value = true
  await sleep(1000)
  loading.value = false
  text.value = ''
}

/* 附件 */
const fileList = ref([]) as Ref<UploadFile[]>
// const uploadedFiles = computed(() => {
//   return fileList.value
//     .filter(file => file.status === 'done')
//     .map(item => item.response?.data[0].id)
// })
/* 附件 END */

function cancel () {
  loading.value = false
}
<\/script>

<template>
  <div sk-flex="col-between">
    <pre>
      {{ fileList }}
    </pre>
    <VkSender
      v-model:file-list="fileList"
      v-model="text"
      action="http://localhost:4545/upload"
      :loading="loading"
      :modules="['Attachments']"
      :auto-size="{
        minRows: 1,
        maxRows: 3,
      }"
      :attachments-props="{
        data: {
          type: 'debug',
        },
        headers: {
          'x-debug': 'true',
        },
      }"
      @submit="submit"
      @cancel="cancel"
    >
    </VkSender>
  </div>
</template>
`,"sender/createClient.ts":`import OpenAI from 'openai'

export function createClient () {
  const client = new OpenAI({
    apiKey: 'sk-txvqlzzezwS2jDDU2d2a6eBf14Ef47789f2a4974A519D503',
    baseURL: '"https://aihubmix.com/v1',
    dangerouslyAllowBrowser: true,
  })

  return client
}
`,"sender/custom.vue":`<script lang="tsx" setup>
import type { UploadFile } from 'ant-design-vue'
import type { Ref } from 'vue'
import { VkSender, VkSenderHeader } from '@vunk-plus/components/sender'
import { VkSpeechButton } from '@vunk-plus/components/speech-button'
import { sleep } from '@vunk/shared/promise'
import { ElButton } from 'element-plus'
import { computed, ref } from 'vue'
import { speechToText } from './speechToText'

const text = ref('')
const loading = ref(false)
async function submit (_: string) {
  loading.value = true
  await sleep(1000)
  loading.value = false
  text.value = ''
}

/* 附件 */
const fileList = ref([]) as Ref<UploadFile[]>
const uploadedFiles = computed(() => {
  return fileList.value
    .filter(file => file.status === 'done')
    .map(item => item.response?.data[0].id)
})
/* 附件 END */

function cancel () {
  loading.value = false
}
function speechStop (blob: Blob) {
  speechToText('http://192.168.111.246:20096/speech-to-text', blob)
    .then((v) => {
      text.value += v
    })
}

/* Header */
const customHeaderVisible = ref(false)

/* Header END */

/* UI */
function createSendButton () {
  // 自定义自己的发送按钮
  return loading.value
    ? (
      <ElButton
        onClick={() => cancel()}
      >
        发送中...
      </ElButton>
    )
    : (
      <ElButton
        onClick={() => submit(text.value)}
      >
        发送
      </ElButton>
    )
}

const attachmentsVisible = ref(false)
function createAttachmentsButton () {
  // 自定义自己的附件按钮
  return (
    <ElButton
      onClick={() => {
        attachmentsVisible.value = !attachmentsVisible.value
      }}
    >
      附件
    </ElButton>
  )
}
/* UI END */
<\/script>

<template>
  <div sk-flex="col-between">
    <pre>
      {{ uploadedFiles }}
    </pre>
    <VkSender
      v-model:file-list="fileList"
      v-model="text"
      v-model:attachments-visible="attachmentsVisible"
      action="http://localhost:4545/upload"
      :loading="loading"
      :modules="['Attachments']"
      :auto-size="{
        minRows: 3,
        maxRows: 10,
      }"
      :create-send-button="createSendButton"
      :create-attachments-button="createAttachmentsButton"
    >
      <!-- 定义 footer -->
      <template #footer="{ sendButton, attachmentsButton }">
        <div sk-flex="row-between">
          <span>
            <component
              :is="attachmentsButton"
            />

            <ElButton
              @click="customHeaderVisible = !customHeaderVisible"
            >custom</ElButton>
          </span>

          <div sk-flex="row-center" sub:ml-m>
            <VkSpeechButton
              @stop="speechStop"
            />
            <component
              :is="sendButton"
            />
          </div>
        </div>
      </template>

      <!-- 重置 prefix -->
      <template #prefix></template>

      <!-- 重置 actions_after -->
      <template #actions_after></template>

      <template #header>
        <VkSenderHeader
          v-model="customHeaderVisible"
        >
          test
        </VkSenderHeader>
      </template>
    </VkSender>
  </div>
</template>
`,"sender/speechToText.ts":`export async function speechToText (
  url: string,
  blob: Blob,
): Promise<string> {
  // 创建 FormData
  const formData = new FormData()
  formData.append('file', blob, 'audio.wav')

  // 调用本地语音识别 API
  const response = await fetch(url, {
    method: 'POST',
    body: formData,
  })

  if (!response.ok) {
    throw new Error('Speech to text failed')
  }

  const result = await response.json()
  return result.text
}
`,"speech-button/basic.vue":`<script lang="ts" setup>
import { VkSpeechButton } from '@vunk-plus/components/speech-button'
<\/script>

<template>
  <VkSpeechButton></VkSpeechButton>
</template>
`,"table-columns/basic.vue":`<script lang="tsx" setup>
import { ElTable } from 'element-plus'
import { VkTableColumns, __VkTableColumns } from '@vunk-plus/components/table-columns'
import { computed, ref } from 'vue'
import { sleep } from '@vunk/shared/promise'
const children = ref<__VkTableColumns.Source[]>([])
const colsSource = computed< __VkTableColumns.Source[]>(() => [
  {
    prop: 'date',
    label: '日期',
  },
  {
    label: '个人信息',
    children: children.value,

  },
  {
    label: 'xxx',
    prop: 'xxx',
    fixed: '',
  },
  
]) 

const data = ref([
  {
    date: '2016-05-03',
    name: 'Tom',
    state: 'California',
    city: 'Los Angeles',
    address: 'No. 189, Grove St, Los Angeles',
    zip: 'CA 90036',
  },
  {
    date: '2016-05-02',
    name: 'Tom',
    state: 'California',
    city: 'Los Angeles',
    address: 'No. 189, Grove St, Los Angeles',
    zip: 'CA 90036',
  },
  {
    date: '2016-05-04',
    name: 'Tom',
    state: 'California',
    city: 'Los Angeles',
    address: 'No. 189, Grove St, Los Angeles',
    zip: 'CA 90036',
  },
  {
    date: '2016-05-01',
    name: 'Tom',
    state: 'California',
    city: 'Los Angeles',
    address: 'No. 189, Grove St, Los Angeles',
    zip: 'CA 90036',
  },
  {
    date: '2016-05-08',
    name: 'Tom',
    state: 'California',
    city: 'Los Angeles',
    address: 'No. 189, Grove St, Los Angeles',
    zip: 'CA 90036',
  },
  {
    date: '2016-05-06',
    name: 'Tom',
    state: 'California',
    city: 'Los Angeles',
    address: 'No. 189, Grove St, Los Angeles',
    zip: 'CA 90036',
  },
  {
    date: '2016-05-07',
    name: 'Tom',
    state: 'California',
    city: 'Los Angeles',
    address: 'No. 189, Grove St, Los Angeles',
    zip: 'CA 90036',
  },
])

const setColChildren = async () => {
  await sleep(1000)
  children.value = children.value.length ? [] : [
    {
      prop: 'name',
      label: '名称',
      width: '200px',
    },
    {
      label: '其他',
      children: [],
    },
  ]
}
setColChildren()
<\/script>
<template>
  <p>
    <ElButton @click="setColChildren">
      setColChildren
    </ElButton>
  </p>


  <ElTable :data="data">
    <VkTableColumns
      :align="'center'"
      :source="colsSource"
    ></VkTableColumns>
  </ElTable>
</template>`,"table-columns/hidden.vue":`<script lang="tsx" setup>
import { ElTable } from 'element-plus'
import { VkTableColumns, __VkTableColumns } from '@vunk-plus/components/table-columns'
import { computed, ref } from 'vue'


const colsSource = computed< __VkTableColumns.Source[]>(() => [
  {
    prop: 'date',
    label: '日期',
  },
  {
    label: 'xxx',
    prop: 'xxx',
    fixed: 'right',
    hidden: true,
  },
]) 

const data = ref([
  {
    date: '2016-05-03',
    name: 'Tom',
    state: 'California',
    city: 'Los Angeles',
    address: 'No. 189, Grove St, Los Angeles',
    zip: 'CA 90036',
  },
  {
    date: '2016-05-02',
    name: 'Tom',
    state: 'California',
    city: 'Los Angeles',
    address: 'No. 189, Grove St, Los Angeles',
    zip: 'CA 90036',
  },
  {
    date: '2016-05-04',
    name: 'Tom',
    state: 'California',
    city: 'Los Angeles',
    address: 'No. 189, Grove St, Los Angeles',
    zip: 'CA 90036',
  },
  {
    date: '2016-05-01',
    name: 'Tom',
    state: 'California',
    city: 'Los Angeles',
    address: 'No. 189, Grove St, Los Angeles',
    zip: 'CA 90036',
  },
  {
    date: '2016-05-08',
    name: 'Tom',
    state: 'California',
    city: 'Los Angeles',
    address: 'No. 189, Grove St, Los Angeles',
    zip: 'CA 90036',
  },
  {
    date: '2016-05-06',
    name: 'Tom',
    state: 'California',
    city: 'Los Angeles',
    address: 'No. 189, Grove St, Los Angeles',
    zip: 'CA 90036',
  },
  {
    date: '2016-05-07',
    name: 'Tom',
    state: 'California',
    city: 'Los Angeles',
    address: 'No. 189, Grove St, Los Angeles',
    zip: 'CA 90036',
  },
])

<\/script>
<template>
  <ElTable :data="data">
    <VkTableColumns
      :align="'center'"
      :source="colsSource"
    ></VkTableColumns>
  </ElTable>
</template>`,"tables-v1/basic.vue":`<script lang="ts" setup>
import type { __VkTablesV1 } from '@vunk-plus/components/tables-v1'
import { VkTablesV1 } from '@vunk-plus/components/tables-v1'
import { computed, ref } from 'vue'

const data = Array.from({ length: 12 }).map((_, i) => {
  return {
    name: \`name-\${i + 1}\`,
  }
})

const currentPage = ref(1)
const pageSize = ref(10)

const theData = computed(() => {
  return data.slice((currentPage.value - 1) * pageSize.value, currentPage.value * pageSize.value)
})
const columns: __VkTablesV1.Column[] = [
  {
    prop: 'name',
    label: '姓名',
  },
]
<\/script>

<template>
  <div h-300px>
    <VkTablesV1
      v-model:current-page="currentPage"
      v-model:page-size="pageSize"
      :duplex-full="false"
      :total="12"
      :columns="columns"
      :data="theData"
      :background="true"
    ></VkTablesV1>
  </div>
</template>
`,"tables-v1/start.vue":`<script lang="ts" setup>
import type { __VkTablesV1 } from '@vunk-plus/components/tables-v1'
import { VkTablesV1 } from '@vunk-plus/components/tables-v1'
import { computed, ref } from 'vue'

const data = Array.from({ length: 100 }).map((_, i) => {
  return {
    name: \`name-\${i + 1}\`,
  }
})

const start = ref(0)
const pageSize = ref(10)

const theData = computed(() => {
  return data.slice(start.value, start.value + pageSize.value)
})
const columns: __VkTablesV1.Column[] = [
  {
    prop: 'name',
    label: '姓名',
  },
]
<\/script>

<template>
  <VkTablesV1
    v-model:start="start"
    v-model:page-size="pageSize"
    :total="100"
    :columns="columns"
    :data="theData"
    :background="true"
  ></VkTablesV1>
</template>
`,"tables-v1-checkbox/basic.vue":`<script lang="ts" setup>
import type { __VkTablesV1 } from '@vunk-plus/components/tables-v1'
import { VkTablesV1Checkbox } from '@vunk-plus/components/tables-v1-checkbox'
import { computed, nextTick, ref } from 'vue'
/* tables */
const data = Array.from({ length: 100 }).map((_, i) => {
  return {
    name: \`name-\${i + 1}\`,
  }
})
const currentPage = ref(1)
const pageSize = ref(10)
const theData = computed(() => {
  return data.slice((currentPage.value - 1) * pageSize.value, currentPage.value * pageSize.value)
})
const columns: __VkTablesV1.Column[] = [
  {
    prop: 'name',
    label: '姓名',
  },
]
/* end of tales */

const multiple = ref(true)
const value = ref([])
const readonly = ref(false)

const selectionHidden = ref(false)
const disabled = ref(false)

function toggleMultiple () {
  multiple.value = !multiple.value

  value.value = []
}
<\/script>

<template>
  <p>
    value | {{ value }}
  </p>

  <p>
    <ElButton @click="toggleMultiple">
      multiple : {{ multiple }}
    </ElButton>

    <ElButton @click="selectionHidden = !selectionHidden">
      selectionHidden : {{ selectionHidden }}
    </ElButton>

    <ElButton @click="disabled = !disabled">
      disabled : {{ disabled }}
    </ElButton>

    <!-- readonly -->
    <ElButton @click="readonly = !readonly">
      readonly : {{ readonly }}
    </ElButton>
  </p>

  <VkTablesV1Checkbox
    v-model="value"
    v-model:current-page="currentPage"
    v-model:page-size="pageSize"
    oid-field="name"
    :selection-hidden="selectionHidden"
    :columns="columns"
    :data="theData"
    :multiple="multiple"
    :total="100"
    :disabled="disabled"
    background
    check-trigger="rowClick"
    :readonly="readonly"
  ></VkTablesV1Checkbox>
</template>
`,"text/basic.vue":`<script lang="ts" setup>
import { VkText } from '@vunk-plus/components/text'
<\/script>

<template>
  <VkText
    v-show="false" class="w-150px mb-2" truncated
    placement="top"
  >
    Self element set width 100px

    <template #content="{ content }">
      <span class="text-text-tertiary">
        {{ content }}
      </span>
    </template>
  </VkText>
</template>
`,"thinking/basic.vue":`<script lang="ts" setup>
import { VkThinking } from '@vunk-plus/components/thinking'
import { ref } from 'vue'

const content = ref(\`
- **目标**：设计一个个人参加 HiCool 比赛的主题。
- **背景**：HiCool 是一场全球创业者峰会暨创业大赛（通常与北京/海淀相关）。它聚焦于科技创新、创业、全球化和未来趋势。
- **用户画像**：参赛的个人（可能是创始人、核心团队成员或创业者）。
- **所需输出**：一个主题（口号、概念或叙事框架）。
\`)

const status = ref<'start' | 'thinking' | 'end' | 'error' | 'cancel'>('thinking')
const showSkip = ref(true)
const maxHeight = ref('200px')

function toggleStatus () {
  const statuses: ('start' | 'thinking' | 'end' | 'error' | 'cancel')[] = ['start', 'thinking', 'end', 'error', 'cancel']
  const index = statuses.indexOf(status.value)
  status.value = statuses[(index + 1) % statuses.length]
}

function appendContent () {
  content.value += '\\n- **新增内容**：这是为了测试自动滚动功能而动态添加的一行文本。'
}
<\/script>

<template>
  <div style="padding: 20px;">
    <div style="margin-bottom: 20px; display: flex; gap: 10px; flex-wrap: wrap;">
      <el-button @click="toggleStatus">
        切换状态 (当前: {{ status }})
      </el-button>
      <el-button @click="appendContent">
        追加内容 (测试滚动)
      </el-button>
      <el-switch v-model="showSkip" active-text="显示跳过按钮" />
    </div>

    <VkThinking
      :status="status"
      :content="content"
      title="分析用户需求"
      :max-height="maxHeight"
      :show-skip="showSkip"
    />
  </div>
</template>
`,"typing-markdown/basic.vue":`<script lang="ts" setup>
import type MarkdownIt from 'markdown-it'
import { VkTypingMarkdown } from '@vunk-plus/components/typing-markdown'
import { linkPlugin } from '@vunk/shared/markdown/plugins/linkPlugin'
import { ref } from 'vue'

const markdownText = ref(\`
# Hello, World!
点击我 [跳转到百度](https://www.baidu.com)
\`)

function markdownItSetup (md: MarkdownIt) {
  md.use(linkPlugin, {
    target: '_blank',
  })
}
<\/script>

<template>
  <VkTypingMarkdown
    :source="markdownText"
    :delay="60"
    :markdown-it-setup="markdownItSetup"
  ></VkTypingMarkdown>
</template>
`,"vditor/basic.vue":`<script lang="ts" setup>
import { VkVditor } from '@vunk-plus/components/vditor'
import 'vditor/dist/index.css'
import { ref } from 'vue'
const value = ref('')
<\/script>
<template>
  value:  {{ value }}
  
  <hr>
  
  <VkVditor
    v-model="value"
  ></VkVditor>
</template>`,"xgplayer/basic.vue":`<script lang="ts" setup>
import type { IPlayerOptions } from 'xgplayer'
import type { Flv } from 'xgplayer-flv'
import { VkXgplayer } from '@vunk-plus/components/xgplayer'
import { IPluginOptions } from 'xgplayer'
import FlvPlugin from 'xgplayer-flv'

const options: IPlayerOptions = {
  plugins: [FlvPlugin],
  isLive: false,
  /**
   * @link https://h5player.bytedance.com/en/plugins/extension/xgplayer-flv.html#config
   */
  flv: {
    loadTimeout: 10000,
    preloadTime: 4,
    retryCount: 2,
    retryDelay: 1000,
  },
}
<\/script>

<template>
  <div h-500px>
    <VkXgplayer
      url="http://127.0.0.1:8080/live/test.flv"
      :default-options="options"
      :autoplay="true"
    ></VkXgplayer>
  </div>
</template>
`,"agent-chat-provider/basic/api.ts":`import type { RestFetchReaderOnmessage } from '@vunk/shared/fetch'
import { restFetch } from '@vunk/shared/fetch'

/**
 * SSE 请求示例
 */
export async function agentRequest (
  onmessage: RestFetchReaderOnmessage,
  data: {
    message: string
  },
) {
  return restFetch.reader({
    url: '/application/chat_message/d72c0954-819e-11f0-8636-062fece26b16',
    onmessage,
  }, {
    headers: {
      authorization: 'application-9888ea942ed566bce1f7dc8cba294b46',
    },
    data,
  })
}
`,"agent-chat-provider/basic/index.vue":`<script lang="ts" setup>
import type { __VkAgentChatProvider } from '@vunk-plus/components/agent-chat-provider'
import type { NormalObject } from '@vunk/shared'
import { MessageViewManager, VkAgentChatProvider } from '@vunk-plus/components/agent-chat-provider'
import { VkThinking as Thinking } from '@vunk-plus/components/thinking'
import { VkRendererTemplate, VkRendererTemplates, VkTemplatesDefault } from '@vunk/markdown'
import { agentRequest } from './api'
import View from './view.vue'

const request: __VkAgentChatProvider.Request = ({ message }, {
  onSuccess,
  onError,
  onUpdate,
}) => {
  if (!message?.content) {
    return
  }

  // 存储分块数据
  const chunks: __VkAgentChatProvider.RequestOutput[] = []
  // 角色
  const role = 'assistant'

  // 服务端已有响应但无数据
  let seviceLoading = true
  // 服务端发送结束
  let seviceEnd = false

  const viewManager = new MessageViewManager()

  update() // 初始化数据

  agentRequest((e: { data: string }) => { // 请求回调
    let json: NormalObject = {
      content: '',
      reasoning_content: '',
    }

    if (typeof e.data === 'string') {
      try {
        json = JSON.parse(e.data)
      }
      catch (error) {
        onError(error as Error)
      }
    }

    if (json.reasoning_content) {
      seviceLoading = false
      // 思考内容
      viewManager.upsertView({
        content: json.reasoning_content,
        type: 'thinking',
        updating: true, // 多通道下由服务端传输是否结束
      }, {
        onCreate (view) { // 在单通道条件下， 新的视图被创建, 上个视图结束更新
          const prev = viewManager.getPrevView(view)
          prev && (prev.updating = false)
        },
      })
      update()
    }

    if (json.content) {
      seviceLoading = false

      // 回复内容
      viewManager.upsertView({
        content: json.content,
        type: 'text',
        updating: true, // 多通道下由服务端传输是否结束
      }, {
        onCreate (view) { // 在单通道条件下， 新的视图被创建, 上个视图结束更新
          const prev = viewManager.getPrevView(view)
          prev && (prev.updating = false)
        },
      })

      update()
    }

    if (json.is_end) {
      seviceEnd = true
      viewManager.allViewUpdated() // 所有视图结束更新
      update()
      success()
    }
  }, {
    // 客户端发送的消息
    message: message.content,
  })

  function update () { // 更新数据
    const data = {
      role,
      seviceLoading,
      seviceEnd,
      views: viewManager.getViews(),
    }
    onUpdate(data)
    chunks.push(data)
  }

  function success () { // 成功
    onSuccess(chunks)
  }
}

const parser: __VkAgentChatProvider.Parser = (message) => {
  const views = message.views

  let content = message.content ?? ''

  if (views) {
    content = views.reduce((acc, view) => {
      if (view.type === 'thinking') {
        acc += [
          \`:::thinking \${view.updating ? 'thinking' : 'end'}\`,
          '\`\`\`md',
          view.content,
          '\`\`\`',
          ':::',
        ].join('\\n')
      }
      else {
        acc += \`\\n\${view.content}\`
      }
      return acc
    }, '')
  }

  return {
    role: message.role ?? 'assistant',
    loading: message.seviceLoading === true,
    content,
  }
}
<\/script>

<template>
  <VkAgentChatProvider
    :request="request"
    :parser="parser"
  >
    <VkRendererTemplates>
      <VkTemplatesDefault></VkTemplatesDefault>
      <VkRendererTemplate type="container:thinking">
        <template #default="{ raw }">
          <Thinking
            :content="raw.children[0].content"
            :status="raw.open.info.split(' ')[1] || 'thinking'"
          >
          </Thinking>
        </template>
      </VkRendererTemplate>

      <View></View>
    </VkRendererTemplates>
  </VkAgentChatProvider>
</template>
`,"agent-chat-provider/basic/view.vue":`<script lang="ts" setup>
import { useAgentChat } from '@vunk-plus/components/agent-chat-provider'
import { VkBubbleList } from '@vunk-plus/components/bubble-list'
import { computed, ref } from 'vue'

const { chat, simplicity } = useAgentChat()
const bubbleList = computed(() => simplicity.items.value)

chat.setMessages([
  {
    id: 'msg_0',
    message: {
      role: 'assistant',
      content: '你好，我是一个AI助手，请问有什么可以帮助你？',
      seviceLoading: false,
      seviceEnd: true,
    },
    status: 'success',
  },
])

function handleClick () {
  chat.onRequest({
    message: {
      role: 'user',
      content: '直接讲一个300字童话故事',
      seviceEnd: true,
      seviceLoading: false,
    },
  })
}
<\/script>

<template>
  <ElButton
    @click="handleClick"
  >
    发送
  </ElButton>
  <div h-400px>
    <VkBubbleList
      :items="bubbleList"
    ></VkBubbleList>
  </div>
</template>
`,"broadcasting-markdown/basic/api.ts":`import type { __VkBroadcastingMarkdown } from '@vunk-plus/components/broadcasting-markdown'
import {
  textToSpeech as _textToSpeech,
  authentication,
} from '#/api/application'

let authenticationPromise: null | Promise<any> = null

export async function textToSpeech (text: string) {
  if (!authenticationPromise) {
    authenticationPromise = authentication({
      access_token: '21c0f2a5067fb1cb',
    }).then((res) => {
      localStorage.setItem('accessToken', res)
      sessionStorage.setItem('accessToken', res)
    })
  }

  await authenticationPromise

  return _textToSpeech({
    application_id: '2c0946f4-02f0-11f0-b881-0242ac170002',
    text,
  }).then((res) => {
    // blob 转 data url
    return res
  })
}
`,"broadcasting-markdown/basic/index.vue":`<script lang="ts" setup>
import {
  VkBroadcastingMarkdown,
} from '@vunk-plus/components/broadcasting-markdown'
import { TickerStatus } from '@vunk/shared/enum'
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { textToSpeech } from './api'

const fullMarkdown = \`**回答错误！**  
正确答案是：**C) 硬盘**

**解析：**  
微型计算机的**主机**部分主要包括CPU、内存和主板（含芯片组等核心电路），而硬盘属于外部存储设备，通常归类为外设或辅助存储，不属于主机内部核心组成部分。

---  
（等待用户继续输入“开始答题”或“结束答题”）\`

const status = ref(TickerStatus.play)
const keepRead = ref(true)
const source = ref('')

let timer: ReturnType<typeof setInterval> | undefined

onMounted(() => {
  let cursor = 0
  timer = setInterval(() => {
    if (cursor >= fullMarkdown.length) {
      keepRead.value = false
      if (timer) {
        clearInterval(timer)
      }
      return
    }

    const step = 4
    source.value += fullMarkdown.slice(cursor, cursor + step)
    cursor += step
  }, 100)
})

onBeforeUnmount(() => {
  if (timer) {
    clearInterval(timer)
  }
})
<\/script>

<template>
  {{ status }}
  <span>keepRead: {{ keepRead }}</span>

  <ElButton @click="status = TickerStatus.stop">
    停止
  </ElButton>

  <!-- 暂停 -->
  <ElButton @click="status = TickerStatus.pause">
    暂停
  </ElButton>

  <!-- 播放 -->
  <ElButton @click="status = TickerStatus.play">
    播放
  </ElButton>

  <VkBroadcastingMarkdown
    v-model:status="status"
    :source="source"
    :keep-read="keepRead"
    :text-to-speech="textToSpeech"
  >
    <template #default="{ paragraphs }">
      <ElButton
        @click="console.log('点击了段落：', paragraphs)"
      >
        paragraph
      </ElButton>
    </template>
  </VkBroadcastingMarkdown>
</template>
`,"broadcasting-markdown/metahuman-background/const.ts":`export enum MetahumanStatus {
  SILENT = 0, // 静默状态
  SPEAKING = 1, // 说话状态
  // THINKING = 2, // 思考状态
}
`,"broadcasting-markdown/metahuman-background/index.vue":`<script setup lang="ts">
import { useModelComputed } from '@vunk/core/composables'
import { computed, type PropType, ref } from 'vue'
import { MetahumanStatus } from './const'

defineOptions({ name: 'MetahumanBackground' })

const props = defineProps({
  status: {
    type: Number as PropType<MetahumanStatus>,
    default: MetahumanStatus.SILENT,
  },
  type: {
    type: String,
    default: undefined,
  },
})

const emit = defineEmits(['update:type'])

const typeModel = useModelComputed({
  default: 'F',
  key: 'type',
}, props, emit)

const base = import.meta.env.BASE_URL
const videoRefs = ref<HTMLVideoElement[]>([])

const videoSources = computed(() => [
  {
    type: 'silent',
    status: MetahumanStatus.SILENT,
    src: \`\${base}metahuman/\${typeModel.value}_SLT.mp4\`,
  },
  {
    type: 'speaking',
    status: MetahumanStatus.SPEAKING,
    src: \`\${base}metahuman/\${typeModel.value}_SPK.mp4\`,
  },
])
<\/script>

<template>
  <div class="metahuman-background">
    <slot></slot>
    <video
      v-for="videoSrc in videoSources"
      :key="videoSrc.type"
      ref="videoRefs"
      class="video"
      :class="[
        \`\${videoSrc.type}-video\`,
        { active: status === videoSrc.status },
      ]"
      :src="videoSrc.src"
      loop
      muted
      autoplay
      preload="auto"
    />
  </div>
</template>

<style lang="scss" scoped>
.metahuman-background {
  position: relative;
  height: 100%;
  .video {
    position: absolute;
    top: 0;
    left: 0;
    height: 100%;
    transform: translate(-48%, -50%);
    left: 50%;
    top: 50%;
    z-index: 0;
    opacity: 0;
    &.active {
      opacity: 1;
    }
  }
}
</style>
`,"bubble-list/template-type/MyCustomRendererTemplate.vue":`<!-- MyCustomRendererTemplate.vue -->
<script lang="ts" setup>
import type { __VkBubbleList } from '@vunk-plus/components/bubble-list'
import type { SetDataEvent } from '@vunk/core'
import { VkBubbleRenderTemplate } from '@vunk-plus/components/bubble-templates'
import { markRaw } from 'vue'
import MyCustomTemplate from './MyCustomTemplate.vue'

// 处理组件实例引用
function setRef (
  emitSetData: (e: SetDataEvent) => void,
  props: __VkBubbleList.Item,
  el: any,
) {
  emitSetData?.({
    k: [props.key, 'elRef'],
    v: markRaw(el),
  })
}

// 初始化渲染数据
function initRenderData (
  emitSetData: (e: SetDataEvent) => void,
  props: __VkBubbleList.Item,
) {
  emitSetData?.({
    k: [props.key, 'meta'],
    v: props.meta ?? {},
  })
  emitSetData?.({
    k: [props.key, 'templateType'],
    v: props.templateType,
  })
}
<\/script>

<template>
  <!-- 注册自定义模板类型 -->
  <VkBubbleRenderTemplate type="MyCustomTemplate">
    <template #default="{ props, emitSetData }">
      <MyCustomTemplate
        :ref="(el) => setRef(emitSetData, props, el)"
        :content="props.content"
        @vue:mounted="initRenderData(emitSetData, props)"
      ></MyCustomTemplate>
    </template>
  </VkBubbleRenderTemplate>
</template>
`,"bubble-list/template-type/MyCustomTemplate.vue":`<script setup lang="ts">
defineProps({
  content: {
    type: String,
    default: '自定义渲染内容',
  },
})
<\/script>

<template>
  <div class="my-custom-template">
    <div v-html="content"></div>
  </div>
</template>
`,"bubble-list/template-type/index.vue":`<script setup lang="ts">
import type { __VkBubbleList } from '@vunk-plus/components/bubble-list'
import type { MyCustomTemplateSource } from './types'
import { Role, VkBubbleList } from '@vunk-plus/components/bubble-list'
import MyCustomRendererTemplate from './MyCustomRendererTemplate.vue'

type Item = __VkBubbleList.Item<MyCustomTemplateSource>

const bubbleItems: Item[] = [
  {
    role: Role.User,
    content: '<div class="text-red">自定义渲染内容</div>',
    key: 'msg_0',
    placement: 'end',
    templateType: 'MyCustomTemplate',
  },
  {
    role: Role.Assistant,
    content: '123',
    key: 'msg_1',
    templateType: 'VkMarkdown',

  },
]
<\/script>

<template>
  <div h-500px>
    <VkBubbleList
      :items="bubbleItems"
    >
      <template #renderer>
        <MyCustomRendererTemplate></MyCustomRendererTemplate>
      </template>
    </VkBubbleList>
  </div>
</template>
`,"bubble-list/template-type/types.ts":`import type { __VkRenderer } from '@vunk/core/components/renderer'
import type { VueComponentPropsType } from '@vunk/shared'
import type MyCustomTemplate from './MyCustomTemplate.vue'

// 定义自定义模板的类型
export interface MyCustomTemplateSource extends __VkRenderer.SourceItem, VueComponentPropsType<typeof MyCustomTemplate> {
  templateType: 'MyCustomTemplate' // 必须与 VkRendererTemplate 中的 type 属性匹配
}
`,"monaco-editor/auto-height/index.vue":`<script lang="ts" setup>
import type { editor } from 'monaco-editor'
import { VkMonacoEditor } from '@vunk-plus/components/monaco-editor'
import { ref } from 'vue'
import MonacoEnvironment from '../basic/MonacoEnvironment.vue'

const defaultCode = \`function createMessage(name: string) {
  return \\\`Hello, \\\${name}!\\\`
}

console.log(createMessage('Vunk Plus'))\`

const code = ref(defaultCode)

const defaultOptions: editor.IStandaloneEditorConstructionOptions = {
  language: 'typescript',
  minimap: {
    enabled: false,
  },
  padding: {
    top: 12,
    bottom: 12,
  },
  scrollBeyondLastLine: false,
  overviewRulerLanes: 0,
  lineNumbersMinChars: 3,
  scrollbar: {
    vertical: 'hidden',
    alwaysConsumeMouseWheel: false,
  },
  wordWrap: 'off',
}

function appendLine () {
  const nextLineNumber = code.value.split('\\n').length + 1
  code.value += \`\\nconsole.log('line \${nextLineNumber}')\`
}

function resetCode () {
  code.value = defaultCode
}
<\/script>

<template>
  <MonacoEnvironment>
    <div flex="~ gap-2" mb-3>
      <ElButton @click="appendLine">
        新增一行
      </ElButton>
      <ElButton @click="resetCode">
        重置
      </ElButton>
    </div>

    <div class="auto-height-monaco-editor">
      <VkMonacoEditor
        v-model="code"
        auto-height
        :default-options="defaultOptions"
        :style="{
          'max-height': '200px'
        }"
      ></VkMonacoEditor>
    </div>
  </MonacoEnvironment>
</template>
`,"monaco-editor/basic/MonacoEnvironment.vue":`<script lang="ts">
import { defineComponent } from 'vue'
import jsonWorker from 'monaco-editor/esm/vs/language/json/json.worker?worker'
import cssWorker from 'monaco-editor/esm/vs/language/css/css.worker?worker'
import htmlWorker from 'monaco-editor/esm/vs/language/html/html.worker?worker'
import tsWorker from 'monaco-editor/esm/vs/language/typescript/ts.worker?worker'
import EditorWorker from 'monaco-editor/esm/vs/editor/editor.worker?worker'
export default defineComponent({
  setup (_, { slots }) {
    /**
     * @description for warning:  
     * You must define a function MonacoEnvironment.getWorkerUrl or MonacoEnvironment.getWorker？
     */
    self.MonacoEnvironment = {
      getWorker (_: string, label: string) {
        if (label === 'json') {
          return new jsonWorker()
        }
        if (label === 'css' || label === 'scss' || label === 'less') {
          return new cssWorker()
        }
        if (label === 'html' || label === 'handlebars' || label === 'razor') {
          return new htmlWorker()
        }
        if (['typescript', 'javascript'].includes(label)) {
          return new tsWorker()
        }
        return new EditorWorker()
      },
    }
    return () => slots.default?.()
  },
})
<\/script>
`,"monaco-editor/basic/index.vue":`<script lang="ts" setup>
import { VkMonacoEditor } from '@vunk-plus/components/monaco-editor'
import { ref } from 'vue'
import MonacoEnvironment from './MonacoEnvironment.vue'

const code = ref(\`{
  key: 'value',
  key2: 'value2'
}\`)
const dialogVisible = ref(false)
<\/script>

<template>
  <MonacoEnvironment>
    <ElButton @click="dialogVisible = true">
      打开
    </ElButton>

    <div h-300px>
      <VkMonacoEditor
        v-model="code"
        :default-options="{
          language: 'json',
        }"
        :read-only="true"
      >
      </VkMonacoEditor>
    </div>

    <ElDialog v-model="dialogVisible">
      <div h-300px>
        <VkMonacoEditor
          v-model="code"
          :default-options="{
            language: 'json',
          }"
        >
        </VkMonacoEditor>
      </div>
    </ElDialog>
  </MonacoEnvironment>
</template>
`,"routes-menu-content/basic/index.vue":`<script lang="ts" setup>
import { ElMenu, ElIcon } from 'element-plus'
import { Document } from '@element-plus/icons-vue'
import type { RouteRecordRaw } from 'vue-router'
import { VkRoutesMenuContent } from '@vunk-plus/components/routes-menu-content'

const constRoutes = [
  {
    path: '/ui',
    name: 'ui',

    children: [
      {
        path: 'menu',
        name: 'menu',
        children: [{
          path: 'subItem1',
          name: 'subItem1',
   
          children: [
            {
              path: 'subItem1-1',
              name: 'subItem1-1',
      
            },
            {
              path: 'subItem1-2',
              name: 'subItem1-1',
    
            },
          ],
        }],
      },
    ],
  },
] as unknown as RouteRecordRaw[]
<\/script>
<template>
  <ElMenu :collapse="false">
    <VkRoutesMenuContent 
      :data="constRoutes" :popper-class="'vk-routes-menu-content-popper'"
    >
      <template #item>
        <ElIcon><Document></Document></ElIcon>
      </template>
      
      <template #itemTitle="{data, href}">
        {{ data.meta?.name || data.name }}
        href: {{ href }}
      </template>

      <template #menuTitle="{ data }">
        <ElIcon><Document></Document></ElIcon>
        {{ data.meta?.name || data.name }}
      </template>
    </VkRoutesMenuContent>
  </ElMenu>
</template>
`,"routes-menu-content/link/index.vue":`<script lang="ts" setup>
import { ElMenu, ElIcon } from 'element-plus'
import { VkRoutesMenuContent } from '@vunk-plus/components/routes-menu-content'
import { Document } from '@element-plus/icons-vue'
import { RouteRecordRaw } from 'vue-router'

const constRoutes = [
  {
    path: '/ui',
    name: 'ui',
    meta: {
      title: 'UI',
    },
    children: [
      {
        path: 'menu',
        name: 'menu',
        children: [{
          path: 'subItem1',
          name: 'subItem1',
   
 
          children: [
            {
              path: 'subItem1-1',
              name: 'subItem1-1',
              meta: {
                title: 'subItem1-1',
              },
            },
            {
              path: 'subItem1-2',
              name: 'subItem1-1',
              meta: {
                title: 'subItem1-2',
              },
            },
          ],
        }],
      },
    ],
  },
] as unknown as RouteRecordRaw[]


<\/script>
<template>
  <ElMenu>
    <VkRoutesMenuContent 
      :data="constRoutes"
    >
      <template #item="{ data, href }">
        <a 
          :href="href" 
          class="demo-routes-menu-content-a"
          :title="data.meta?.title"
        >
          <ElIcon>
            <Document></Document>
          </ElIcon>
        </a>
      </template>

      <template #itemTitle="{ data }">
        <span>{{ data.meta?.title || data.meta?.name }}</span> 
      </template>

      <template #menuTitle="{ data }">
        <span>{{ data.meta?.title || data.meta?.name }}</span>
      </template>
    </VkRoutesMenuContent>
  </ElMenu>
</template>

<style>
.demo-routes-menu-content-a{
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  color: var(--el-color-primary);
}
</style>`,"routes-menu-content/link/link.vue":`<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  props: {
    to: {
      type: String,
      default: '',
    },
  },
})
<\/script>
<template>
  <a 
    class="menu-link"
    :href="to"
  >
    {{ to }}
  </a>
</template>

`}},Ba={position:{type:String,default:`left`},ariaLabel:{type:String,default:void 0}},Va={},Ha=[`aria-label`],Ua={key:0,class:`vvc-docs-aside-top`},Wa={class:`vvc-docs-aside-body`},Ga={key:1,class:`vvc-docs-aside-bottom`},Ka=L({__name:`index`,props:Ba,emits:Va,setup(e){let t=e,r=k(()=>t.ariaLabel?t.ariaLabel:t.position===`right`?`Table of contents`:`Site navigation`);return(e,t)=>(n(),A(`aside`,{class:O([`vvc-docs-aside`,`vvc-docs-aside--`+e.position]),"aria-label":r.value},[e.$slots.top?(n(),A(`div`,Ua,[m(e.$slots,`top`)])):j(``,!0),F(`div`,Wa,[m(e.$slots,`default`)]),e.$slots.bottom?(n(),A(`div`,Ga,[m(e.$slots,`bottom`)])):j(``,!0)],10,Ha))}}),qa=` `,Ja=`background-color: currentColor; display: inline-block; margin-left: 0.25rem; margin-right: 0.25rem; animation: pulse 0.75s cubic-bezier(0.4,0,0.6,1) infinite;`;function Ya(e){if(e===!0)return[`span`,{key:`stream-caret`,style:Ja},qa];if(typeof e==`object`){let t=e?.class||``;return[`span`,{key:`stream-caret`,style:Ja,...t?{class:t}:{}},qa]}return null}function Xa(e,t){for(let n=e.length-1;n>=2;n--){let r=e[n];if(typeof r==`string`&&e[1]?.key!==`stream-caret`)return e.push(t),!0;if(Array.isArray(r)&&Xa(r,t))return!0}return!1}var Za=new Map;function Qa(e){return!!e&&typeof e.then==`function`}function $a(e){return e&&typeof e==`object`&&`default`in e?e.default:e}function eo(e){return Array.isArray(e)&&e.length>=1?e[0]:null}function to(e){return Array.isArray(e)&&e.length>=2&&e[1]||{}}function no(e){return Array.isArray(e)&&e.length>2?e.slice(2):[]}function ro(e,t,n){let r=y()?.appContext?.components,i=_e(e),a=`Prose${i}`,o=t[a]||t[e]||t[i]||r?.[a]||r?.[i];if(!o&&n){let t=e;if(!Za.has(t)){let r=n(e);Qa(r)?Za.set(t,D(()=>r)):r&&Za.set(t,$a(r))}o=Za.get(t)}return o}function io(e,t={},n,r,a,o={frontmatter:{},meta:{},data:{},props:{}}){if(typeof e==`string`)return e;if(Array.isArray(e)){let s=eo(e);if(!s)return null;let c=to(e),l=no(e),u;a?.[0]!==`pre`&&(c.as&&(u=ro(c.as,t,r)),u||=ro(s,t,r));let d=u||s,f=ye(c,o,{parseJson:!0}),p={};for(let e in f)e===`className`?p.class=f[e]:p[e]=f[e];if((d?.props?.__node||d?.__asyncResolved?.props?.__node)&&(p.__node=e),n!==void 0&&(p.key=n),e.length===2)return i(d,p);let m=Object.keys(f).length>0?{...o,props:p}:o,h={},g=[];for(let n=0;n<l.length;n++){let i=l[n];if(i==null)continue;let a=eo(i),o=to(i);if(a===`template`&&o){let n;if(o.name)n=o.name;else for(let e in o)if(e.startsWith(`v-slot:`)){n=e.substring(7);break}if(n){let a=no(i);h[n]=()=>a.map((n,i)=>io(n,t,i,r,e,m)).filter(e=>e!==null);continue}}let s=io(i,t,n,r,e,m);s!==null&&g.push(s)}return u?(g.length>0&&(h.default=()=>g),i(d,p,h)):i(d,p,g)}return null}var ao=L({name:`ComarkRenderer`,props:{tree:{type:Object,required:!0},components:{type:Object,default:()=>({})},componentsManifest:{type:Function,default:void 0},streaming:{type:Boolean,default:!1},caret:{type:[Boolean,Object],default:!1},data:{type:Object,default:()=>({})}},async setup(e){let t=I(new Set);h((e,n,r)=>{let i=n?.$?.type?.name||n?.type?.name||`unknown`;return t.value.add(i),!1});let n=he(`comark`,{components:{},componentManifest:()=>null}),r=k(()=>({...n?.components,...e.components})),a=t=>{let r=e.componentsManifest?.(t);return r||=n?.componentManifest(t),r||null},o=k(()=>Ya(e.caret||!1));return()=>{let t=w(e.tree.nodes||[])||[];e.streaming&&o.value&&t.length>0&&(Xa(t[t.length-1],o.value)||t.push(o.value));let n={frontmatter:e.tree.frontmatter,meta:e.tree.meta,data:e.data||{},props:{}},s=t.map((e,t)=>io(e,r.value,t,a,void 0,n)).filter(e=>e!==null);return i(`div`,{class:`comark-content`},s)}}}),oo=Ie;function so(e,t){return x()?(s(e,t),!0):!1}var co=typeof window<`u`&&typeof document<`u`;typeof WorkerGlobalScope<`u`&&globalThis instanceof WorkerGlobalScope;var lo=Object.prototype.toString,uo=e=>lo.call(e)===`[object Object]`;function fo(e){let t;function n(){return t||=e(),t}return n.reset=async()=>{let e=t;t=void 0,e&&await e},n}function po(e){return Array.isArray(e)?e:[e]}function mo(e,t,n={}){let{immediate:r=!0,immediateCallback:i=!1}=n,a=T(!1),o;function s(){o&&=(clearTimeout(o),void 0)}function c(){a.value=!1,s()}function l(...n){i&&e(),s(),a.value=!0,o=setTimeout(()=>{a.value=!1,o=void 0,e(...n)},_(t))}return r&&(a.value=!0,co&&l()),so(c),{isPending:u(a),start:l,stop:c}}function ho(e,t,n){return v(e,t,{...n,immediate:!0})}var go=co?window:void 0;co&&window.document;var _o=co?window.navigator:void 0;co&&window.location;function vo(e){let t=_(e);return t?.$el??t}function yo(...e){let n=(e,t,n,r)=>(e.addEventListener(t,n,r),()=>e.removeEventListener(t,n,r)),r=k(()=>{let t=po(_(e[0])).filter(e=>e!=null);return t.every(e=>typeof e!=`string`)?t:void 0});return ho(()=>[r.value?.map(e=>vo(e))??[go].filter(e=>e!=null),po(_(r.value?e[1]:e[0])),po(t(r.value?e[2]:e[1])),_(r.value?e[3]:e[2])],([e,t,r,i],a,o)=>{if(!e?.length||!t?.length||!r?.length)return;let s=uo(i)?{...i}:i,c=e.flatMap(e=>t.flatMap(t=>r.map(r=>n(e,t,r,s))));o(()=>{c.forEach(e=>e())})},{flush:`post`})}function bo(){let e=T(!1),t=y();return t&&oe(()=>{e.value=!0},t),e}function xo(e){let t=bo();return k(()=>(t.value,!!e()))}function So(e,t={}){let{controls:n=!1,navigator:r=_o}=t,i=xo(()=>r&&`permissions`in r),a=T(),o=typeof e==`string`?{name:e}:e,s=T(),c=()=>{s.value=a.value?.state??`prompt`};yo(a,`change`,c,{passive:!0});let l=fo(async()=>{if(i.value){if(!a.value)try{a.value=await r.permissions.query(o)}catch{a.value=void 0}finally{c()}if(n)return w(a.value)}});return l(),n?{state:s,isSupported:i,query:l}:s}function Co(e={}){let{navigator:t=_o,read:n=!1,source:r,copiedDuring:i=1500,legacy:a=!1}=e,o=xo(()=>t&&`clipboard`in t),s=So(`clipboard-read`),c=So(`clipboard-write`),l=k(()=>o.value||a),d=T(``),f=T(!1),p=T(!1),m=mo(()=>f.value=!1,i,{immediate:!1}),h=0;async function g(){let e=!(o.value&&S(s.value));if(!e)try{d.value=await t.clipboard.readText()}catch{e=!0}e&&(d.value=x())}l.value&&n&&yo([`copy`,`cut`],g,{passive:!0});async function v(e){let n=e??_(r);if(l.value&&n!=null){p.value=!0;let e=!(o.value&&S(c.value));if(!e)try{let e=y(n);await t.clipboard.write([e])}catch{e=!0}if(e){if(typeof n==`string`)d.value=n,b(n);else{let e=++h,t=await n();t!=null&&e===h&&(d.value=t,b(t))}}f.value=!0,m.start(),p.value=!1}}function y(e){return typeof e==`string`?(d.value=e,new ClipboardItem({"text/plain":e})):new ClipboardItem({"text/plain":e().then((e=``)=>(d.value=e,new Blob([e],{type:`text/plain`})))})}function b(e){let t=document.createElement(`textarea`);t.value=e,t.style.position=`absolute`,t.style.opacity=`0`,t.setAttribute(`readonly`,``),document.body.appendChild(t),t.select(),document.execCommand(`copy`),t.remove()}function x(){var e,t;return((e=document)==null||(t=e.getSelection)==null||(t=t.call(e))==null?void 0:t.toString())??``}function S(e){return e===`granted`||e===`prompt`}return{copyPending:u(p),isSupported:l,text:u(d),copied:u(f),copy:v}}var wo={code:{type:String,default:void 0},language:{type:String,default:void 0},filename:{type:String,default:void 0},highlights:{type:Array,default:()=>[]},meta:{type:String,default:void 0},class:{type:[String,Object,Array],default:void 0},hideHeader:{type:Boolean,default:!1}},To={copy:e=>!0},Eo={class:`vvc-prose-code-wrapper group`},Do={key:0,class:`vvc-prose-code-header`},Oo={class:`vvc-prose-code-filename`},ko={key:0,class:`vvc-prose-code-copy-icon`},Ao={key:1,class:`vvc-prose-code-copy-icon`},jo=L({__name:`index`,props:wo,emits:To,setup(e,{emit:r}){let i=e,a=r,{copy:o,copied:s}=Co({legacy:!0}),c=f(`preRef`);function l(){let e=i.code??c.value?.textContent??``;o(e),a(`copy`,e)}return(e,r)=>(n(),A(`div`,Eo,[i.filename&&!i.hideHeader?(n(),A(`div`,Do,[F(`span`,Oo,P(i.filename),1)])):j(``,!0),F(`button`,{class:O([`vvc-prose-code-copy`,{"is-copied":t(s)}]),onClick:l},[t(s)?(n(),A(`span`,ko,`✅`)):(n(),A(`span`,Ao,`📋`))],2),F(`pre`,{ref_key:`preRef`,ref:c,class:O([`vvc-prose-code-pre`,[i.class,i.language?`language-${i.language}`:``]])},[m(e.$slots,`default`)],2)]))}}),Mo={defaultValue:{type:[String,Number],default:void 0},modelValue:{type:[String,Number],default:void 0},unmountOnHide:{type:Boolean,default:!0}},No={"update:modelValue":e=>!0},Po={"data-orientation":`horizontal`},Fo=Symbol(`TabsRoot`);function Io(e){ae(Fo,e)}function Lo(){let e=he(Fo);if(!e)throw Error(`injectTabsRootContext must be used within TabsRoot`);return e}var Ro=L({__name:`index`,props:Mo,emits:No,setup(e,{emit:t}){let r=e,i=t,a=I(r.defaultValue),o=k({get(){return r.modelValue===void 0?a.value:r.modelValue},set(e){r.modelValue===void 0&&(a.value=e),i(`update:modelValue`,e)}});return Io({modelValue:o,changeModelValue:e=>{o.value=e},unmountOnHide:k(()=>r.unmountOnHide)}),(e,t)=>(n(),A(`div`,Po,[m(e.$slots,`default`)]))}}),zo={loop:{type:Boolean,default:!0}},Bo={},Vo={role:`tablist`,"aria-orientation":`horizontal`},Ho=L({__name:`index`,props:zo,emits:Bo,setup(e,{emit:t}){return Lo(),(e,t)=>(n(),A(`div`,Vo,[m(e.$slots,`default`)]))}}),Uo={value:{type:[String,Number],required:!0,default:`0`},disabled:{type:Boolean,default:!1}},Wo={},Go=[`aria-selected`,`data-state`,`data-disabled`,`disabled`],Ko=L({__name:`index`,props:Uo,emits:Wo,setup(e,{emit:t}){let r=e,i=Lo(),a=k(()=>r.value===i.modelValue.value);function o(){r.disabled||i.changeModelValue(r.value)}return(e,t)=>(n(),A(`button`,{role:`tab`,type:`button`,"aria-selected":a.value?`true`:`false`,"data-state":a.value?`active`:`inactive`,"data-disabled":r.disabled?``:void 0,disabled:r.disabled,onClick:o},[m(e.$slots,`default`)],8,Go))}}),qo={value:{type:[String,Number],required:!0,default:`0`}},Jo={},Yo=[`data-state`,`hidden`],Xo=L({__name:`index`,props:qo,emits:Jo,setup(e,{emit:t}){let r=e,i=Lo(),a=k(()=>r.value===i.modelValue.value),o=k(()=>!i.unmountOnHide.value||a.value),s=k(()=>i.unmountOnHide.value?!0:a.value);return(e,t)=>(n(),A(`div`,{role:`tabpanel`,"data-state":a.value?`active`:`inactive`,hidden:!s.value,style:fe(o.value?void 0:{display:`none`})},[o.value?m(e.$slots,`default`,{},void 0,void 0,0):j(``,!0)],12,Yo))}}),Zo={defaultValue:{type:String,default:`0`}},Qo={class:`vvc-code-group`},$o={class:`vvc-code-group-content`},es=L({__name:`index`,props:Zo,setup(e){let r=e,i=l(),a=k(()=>(i.default?.()?.flatMap(s)??[]).filter(e=>e!==null));function s(e,t){return typeof e.type==`symbol`?(e.children||[]).map(e=>s(e,t)).filter(e=>e!==null):!e||!e.type?null:{label:e.props?.filename||e.props?.label||`Tab ${t+1}`,vnode:e}}return(e,i)=>(n(),A(`div`,Qo,[R(t(Ro),{"default-value":r.defaultValue,"unmount-on-hide":!1},{default:z(()=>[R(t(Ho),{class:`vvc-code-group-tabs`},{default:z(()=>[(n(!0),A(M,null,p(a.value,(e,r)=>(n(),N(t(Ko),{key:e.label,value:String(r),class:`vvc-code-group-tab`},{default:z(()=>[me(P(e.label),1)]),_:2},1032,[`value`]))),128))]),_:1}),F(`div`,$o,[(n(!0),A(M,null,p(a.value,(e,r)=>(n(),N(t(Xo),{key:e.label,value:String(r)},{default:z(()=>[(n(),N(o(e.vnode)))]),_:2},1032,[`value`]))),128))])]),_:1},8,[`default-value`])]))}});function ts(e,t,n){let r=t.split(`.`),i=e;for(let e of r){if(typeof i!=`object`||!i)return n;i=i[e]}return typeof i==`string`?i:n}function ns(e){return(t,n)=>{let r=ts(e.value.vvc,t,t);return n?r.replace(/\{(\w+)\}/g,(e,t)=>`${n[t]??`{${t}}`}`):r}}function rs(e){let n=e??he(`vvc-locale`,I()),r=C(n)?n:I(n);return{lang:k(()=>t(r)?.name??`en-US`),locale:r,t:ns(k(()=>t(r)??De))}}var is={class:`vvc-code-preview`},as={class:`vvc-code-preview-render`},os={key:0,class:`vvc-code-preview-toolbar`},ss=[`title`,`aria-label`],cs={class:`vvc-code-preview-source-wrapper`},ls={class:`vvc-code-preview-source`},us=L({__name:`index`,setup(e){let r=l(),{t:i}=rs(),a=I(!1),o=k(()=>!!r.source),s=k(()=>a.value?i(`codePreview.hideSource`):i(`codePreview.showSource`));function c(){o.value&&(a.value=!a.value)}return(e,r)=>(n(),A(`div`,is,[F(`div`,as,[m(e.$slots,`default`)]),o.value?(n(),A(`div`,os,[F(`button`,{type:`button`,class:`vvc-code-preview-toggle`,title:s.value,"aria-label":s.value,onClick:c},[...r[0]||=[F(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:`16`,height:`16`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":`2`,"stroke-linecap":`round`,"stroke-linejoin":`round`},[F(`polyline`,{points:`16 18 22 12 16 6`}),F(`polyline`,{points:`8 6 2 12 8 18`})],-1)]],8,ss)])):j(``,!0),o.value?(n(),A(`div`,{key:1,class:O([`vvc-code-preview-source-grid`,{"is-open":a.value}])},[F(`div`,cs,[F(`div`,ls,[m(e.$slots,`source`)])])],2)):j(``,!0),o.value&&a.value?(n(),A(`div`,{key:2,class:`vvc-code-preview-float-control`,onClick:c},[r[1]||=F(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:`12`,height:`12`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":`2`,"stroke-linecap":`round`,"stroke-linejoin":`round`},[F(`polyline`,{points:`18 15 12 9 6 15`})],-1),F(`span`,null,P(t(i)(`codePreview.hideSource`)),1)])):j(``,!0)]))}});function ds(){let e=I({});return{parsedSources:he(Te,e),demos:he(Ce,e),sources:he(we,null),components:he(Ee,e)}}var fs=L({__name:`index`,props:{preview:{type:String,required:!0},source:{type:[String,Array],default:void 0},ssr:{type:[Boolean,String],default:!0}},setup(e){let r=e,{demos:i,parsedSources:a,components:s}=ds(),c=k(()=>r.preview.trim()),l=k(()=>r.ssr!==!1&&r.ssr!==`false`),u=I(!1);oe(()=>{u.value=!0});let d=new Map,f=k(()=>{let e=i.value[c.value];if(e){if(typeof e==`function`&&!(`render`in e)&&!(`setup`in e)){let t=d.get(c.value);return t||(t=D(e),d.set(c.value,t)),t}return e}}),m=k(()=>l.value||u.value),h=k(()=>r.source?_(r.source):c.value&&a.value[c.value]?[c.value]:[]),g=e=>{let t=e.split(`/`);return t[t.length-1]};function _(e){return Array.isArray(e)?e:e.trim()?[e.trim()]:[]}return(e,r)=>(n(),N(t(us),null,E({default:z(()=>[f.value&&m.value?(n(),N(o(f.value),{key:0})):j(``,!0)]),_:2},[t(a)?{name:`source`,fn:z(()=>[R(t(es),null,{default:z(()=>[(n(!0),A(M,null,p(h.value,e=>(n(),N(t(ao),{key:e,tree:t(a)[e],components:t(s),filename:g(e)},null,8,[`tree`,`components`,`filename`]))),128))]),_:1})]),key:`0`}:void 0]),1024))}}),ps=L({__name:`index`,props:{tree:{type:Object,required:!0},components:{type:Object,default:()=>({})},demos:{type:Object,default:()=>({})},sources:{type:Object,default:()=>({})},parsedSources:{type:Object,default:()=>({})},data:{type:Object,default:()=>({})}},emits:{resolve:()=>!0},setup(e,{emit:r}){let i=e,a=r;ae(Ce,k(()=>i.demos)),ae(we,k(()=>i.sources)),ae(Te,k(()=>i.parsedSources));let o=k(()=>({a:oo,pre:jo,CodeGroup:es,CodePreview:us,Demo:fs,...i.components}));return ae(Ee,o),(e,r)=>(n(),N(pe,{onResolve:r[0]||=e=>a(`resolve`)},{default:z(()=>[i.tree?(n(),N(t(ao),{key:0,tree:i.tree,components:o.value,data:i.data},null,8,[`tree`,`components`,`data`])):j(``,!0)]),_:1}))}}),ms=I(!1),hs=I(``);function gs(){function e(){ms.value=!ms.value}function t(){ms.value=!1,hs.value=``}return{open:ms,searchTerm:hs,toggle:e,close:t}}function _s(e){return Array.isArray?Array.isArray(e):Ts(e)===`[object Array]`}function vs(e){if(typeof e==`string`)return e;if(typeof e==`bigint`)return e.toString();let t=e+``;return t==`0`&&1/e==-1/0?`-0`:t}function ys(e){return e==null?``:vs(e)}function Z(e){return typeof e==`string`}function bs(e){return typeof e==`number`}function xs(e){return e===!0||e===!1||Cs(e)&&Ts(e)==`[object Boolean]`}function Ss(e){return typeof e==`object`}function Cs(e){return Ss(e)&&e!==null}function Q(e){return e!=null}function ws(e){return!e.trim().length}function Ts(e){return e==null?e===void 0?`[object Undefined]`:`[object Null]`:Object.prototype.toString.call(e)}var Es=`Incorrect 'index' type`,Ds=`Invalid doc index: must be a non-negative integer within the bounds of the docs array`,Os=e=>`Invalid value for key ${e}`,ks=e=>`Pattern length exceeds max of ${e}.`,As=e=>`Missing ${e} property in key`,js=e=>`Property 'weight' in key '${e}' must be a positive integer`,Ms=`Fuse.match does not support useTokenSearch: token search requires corpus-level statistics (df, fieldCount) that a one-off string comparison does not have. Use new Fuse(...).search(...) instead.`,Ns=Object.prototype.hasOwnProperty,Ps=class{constructor(e){this._keys=[],this._keyMap={};let t=0;e.forEach(e=>{let n=Fs(e);this._keys.push(n),this._keyMap[n.id]=n,t+=n.weight}),this._keys.forEach(e=>{e.weight/=t})}get(e){return this._keyMap[e]}keys(){return this._keys}toJSON(){return JSON.stringify(this._keys)}};function Fs(e){let t=null,n=null,r=null,i=1,a=null;if(Z(e)||_s(e))r=e,t=Is(e),n=Ls(e);else{if(!Ns.call(e,`name`))throw Error(As(`name`));let o=e.name;if(r=o,Ns.call(e,`weight`)&&e.weight!==void 0&&(i=e.weight,i<=0))throw Error(js(Ls(o)));t=Is(o),n=Ls(o),a=e.getFn??null}return{path:t,id:n,weight:i,src:r,getFn:a}}function Is(e){return _s(e)?e:e.split(`.`)}function Ls(e){return _s(e)?e.join(`.`):e}function Rs(e,t){let n=[],r=!1,i=(e,t,a,o)=>{if(Q(e)){if(!t[a])n.push(o===void 0?e:{v:e,i:o});else{let s=e[t[a]];if(!Q(s))return;if(a===t.length-1&&(Z(s)||bs(s)||xs(s)||typeof s==`bigint`))n.push(o===void 0?ys(s):{v:ys(s),i:o});else if(_s(s)){r=!0;for(let e=0,n=s.length;e<n;e+=1)i(s[e],t,a+1,e)}else t.length&&i(s,t,a+1,o)}}};return i(e,Z(t)?t.split(`.`):t,0),r?n:n[0]}var zs={includeMatches:!1,findAllMatches:!1,minMatchCharLength:1},Bs={isCaseSensitive:!1,ignoreDiacritics:!1,includeScore:!1,keys:[],shouldSort:!0,sortFn:(e,t)=>e.score===t.score?e.idx<t.idx?-1:1:e.score<t.score?-1:1},Vs={location:0,threshold:.6,distance:100},Hs={useExtendedSearch:!1,useTokenSearch:!1,tokenize:void 0,tokenMatch:`any`,getFn:Rs,ignoreLocation:!1,ignoreFieldNorm:!1,fieldNormWeight:1},$=Object.freeze({...Bs,...zs,...Vs,...Hs});function Us(e=1,t=3){let n=new Map,r=10**t;return{get(t){let i=1,a=!1;for(let e=0;e<t.length;e++)t.charCodeAt(e)===32?a||=(i++,!0):a=!1;if(n.has(i))return n.get(i);let o=Math.round(r/i**(.5*e))/r;return n.set(i,o),o},clear(){n.clear()}}}var Ws=class{constructor({getFn:e=$.getFn,fieldNormWeight:t=$.fieldNormWeight}={}){this.norm=Us(t,3),this.getFn=e,this.isCreated=!1,this.docs=[],this.keys=[],this._keysMap={},this.setIndexRecords()}setSources(e=[]){this.docs=e}setIndexRecords(e=[]){this.records=e}setKeys(e=[]){this.keys=e,this._keysMap={},e.forEach((e,t)=>{this._keysMap[e.id]=t})}create(){if(this.isCreated||!this.docs.length)return;this.isCreated=!0;let e=this.docs.length;this.records=Array(e);let t=0;if(Z(this.docs[0]))for(let n=0;n<e;n++){let e=this._createStringRecord(this.docs[n],n);e&&(this.records[t++]=e)}else for(let n=0;n<e;n++)this.records[t++]=this._createObjectRecord(this.docs[n],n);this.records.length=t,this.norm.clear()}add(e,t){if(!Number.isInteger(t)||t<0)throw Error(Ds);if(Z(e)){let n=this._createStringRecord(e,t);return n&&this.records.push(n),n}let n=this._createObjectRecord(e,t);return this.records.push(n),n}removeAt(e){if(!Number.isInteger(e)||e<0)throw Error(Ds);for(let t=0,n=this.records.length;t<n;t+=1)if(this.records[t].i===e){this.records.splice(t,1);break}for(let t=0,n=this.records.length;t<n;t+=1)this.records[t].i>e&&--this.records[t].i}removeAll(e){let t=new Set;for(let n of e)Number.isInteger(n)&&n>=0&&t.add(n);if(t.size===0)return;this.records=this.records.filter(e=>!t.has(e.i));let n=Array.from(t).sort((e,t)=>e-t);for(let e of this.records){let t=0,r=n.length;for(;t<r;){let i=t+r>>>1;n[i]<e.i?t=i+1:r=i}e.i-=t}}getValueForItemAtKeyId(e,t){return e[this._keysMap[t]]}size(){return this.records.length}_createStringRecord(e,t){return!Q(e)||ws(e)?null:{v:e,i:t,n:this.norm.get(e)}}_createObjectRecord(e,t){let n={i:t,$:{}};for(let t=0,r=this.keys.length;t<r;t++){let r=this.keys[t],i=r.getFn?r.getFn(e):this.getFn(e,r.path);if(Q(i)){if(_s(i)){let e=[];for(let t=0,n=i.length;t<n;t+=1){let n=i[t];if(Q(n)){if(Z(n)){if(!ws(n)){let r={v:n,i:t,n:this.norm.get(n)};e.push(r)}}else if(Q(n.v)){let t=Z(n.v)?n.v:ys(n.v);if(!ws(t)){let r={v:t,i:n.i,n:this.norm.get(t)};e.push(r)}}}}n.$[t]=e}else if(Z(i)&&!ws(i)){let e={v:i,n:this.norm.get(i)};n.$[t]=e}}}return n}toJSON(){return{keys:this.keys.map(({getFn:e,...t})=>t),records:this.records}}};function Gs(e,t,{getFn:n=$.getFn,fieldNormWeight:r=$.fieldNormWeight}={}){let i=new Ws({getFn:n,fieldNormWeight:r});return i.setKeys(e.map(Fs)),i.setSources(t),i.create(),i}function Ks(e=[],t=$.minMatchCharLength){let n=[],r=-1,i=-1,a=0;for(let o=e.length;a<o;a+=1){let o=e[a];o&&r===-1?r=a:!o&&r!==-1&&(i=a-1,i-r+1>=t&&n.push([r,i]),r=-1)}return e[a-1]&&a-r>=t&&n.push([r,a-1]),n}function qs(e,t,n,{location:r=$.location,distance:i=$.distance,threshold:a=$.threshold,findAllMatches:o=$.findAllMatches,minMatchCharLength:s=$.minMatchCharLength,includeMatches:c=$.includeMatches,ignoreLocation:l=$.ignoreLocation}={}){if(t.length>32)throw Error(ks(32));let u=t.length,d=e.length,f=Math.max(0,Math.min(r,d)),p=a,m=f,h=(e,t)=>{let n=e/u;if(l)return n;let r=Math.abs(f-t);return i?n+r/i:r?1:n},g=s>1||c,_=g?Array(d):[],v;for(;(v=e.indexOf(t,m))>-1;){let e=h(0,v);if(p=Math.min(e,p),m=v+u,g){let e=0;for(;e<u;)_[v+e]=1,e+=1}}m=-1;let y=[],b=1,x=0,S=u+d,C=1<<u-1;for(let t=0;t<u;t+=1){let r=0,i=S;for(;r<i;)h(t,f+i)<=p?r=i:S=i,i=Math.floor((S-r)/2+r);S=i;let a=Math.max(1,f-i+1),s=o?d:Math.min(f+i,d)+u,c=Array(s+2);c[s+1]=(1<<t)-1;for(let r=s;r>=a;--r){let i=r-1,o=n[e[i]];if(c[r]=(c[r+1]<<1|1)&o,t&&(c[r]|=(y[r+1]|y[r])<<1|1|y[r+1]),c[r]&C&&(b=h(t,i),b<=p)){if(p=b,m=i,x=t,m<=f)break;a=Math.max(1,2*f-m)}}if(h(t+1,f)>p)break;y=c}if(g&&m>=0){let t=Math.min(d-1,m+u-1+x);for(let r=m;r<=t;r+=1)n[e[r]]&&(_[r]=1)}let w={isMatch:m>=0,score:Math.max(.001,b)};if(g){let e=Ks(_,s);e.length?c&&(w.indices=e):w.isMatch=!1}return w}function Js(e){let t={};for(let n=0,r=e.length;n<r;n+=1){let i=e.charAt(n);t[i]=(t[i]||0)|1<<r-n-1}return t}function Ys(e){if(e.length<=1)return e;e.sort((e,t)=>e[0]-t[0]||e[1]-t[1]);let t=[e[0]];for(let n=1,r=e.length;n<r;n+=1){let r=t[t.length-1],i=e[n];i[0]<=r[1]+1?r[1]=Math.max(r[1],i[1]):t.push(i)}return t}var Xs={ł:`l`,Ł:`L`,đ:`d`,Đ:`D`,ø:`o`,Ø:`O`,ħ:`h`,Ħ:`H`,ŧ:`t`,Ŧ:`T`,ı:`i`,ß:`ss`},Zs=RegExp(`[`+Object.keys(Xs).join(``)+`]`,`g`),Qs=typeof String.prototype.normalize==`function`?e=>e.normalize(`NFD`).replace(/[\u0300-\u036F\u0483-\u0489\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E4\u06E7\u06E8\u06EA-\u06ED\u0711\u0730-\u074A\u07A6-\u07B0\u07EB-\u07F3\u07FD\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u082D\u0859-\u085B\u08D3-\u08E1\u08E3-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962\u0963\u0981-\u0983\u09BC\u09BE-\u09C4\u09C7\u09C8\u09CB-\u09CD\u09D7\u09E2\u09E3\u09FE\u0A01-\u0A03\u0A3C\u0A3E-\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A70\u0A71\u0A75\u0A81-\u0A83\u0ABC\u0ABE-\u0AC5\u0AC7-\u0AC9\u0ACB-\u0ACD\u0AE2\u0AE3\u0AFA-\u0AFF\u0B01-\u0B03\u0B3C\u0B3E-\u0B44\u0B47\u0B48\u0B4B-\u0B4D\u0B56\u0B57\u0B62\u0B63\u0B82\u0BBE-\u0BC2\u0BC6-\u0BC8\u0BCA-\u0BCD\u0BD7\u0C00-\u0C04\u0C3E-\u0C44\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C62\u0C63\u0C81-\u0C83\u0CBC\u0CBE-\u0CC4\u0CC6-\u0CC8\u0CCA-\u0CCD\u0CD5\u0CD6\u0CE2\u0CE3\u0D00-\u0D03\u0D3B\u0D3C\u0D3E-\u0D44\u0D46-\u0D48\u0D4A-\u0D4D\u0D57\u0D62\u0D63\u0D82\u0D83\u0DCA\u0DCF-\u0DD4\u0DD6\u0DD8-\u0DDF\u0DF2\u0DF3\u0E31\u0E34-\u0E3A\u0E47-\u0E4E\u0EB1\u0EB4-\u0EB9\u0EBB\u0EBC\u0EC8-\u0ECD\u0F18\u0F19\u0F35\u0F37\u0F39\u0F3E\u0F3F\u0F71-\u0F84\u0F86\u0F87\u0F8D-\u0F97\u0F99-\u0FBC\u0FC6\u102B-\u103E\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F\u109A-\u109D\u135D-\u135F\u1712-\u1714\u1732-\u1734\u1752\u1753\u1772\u1773\u17B4-\u17D3\u17DD\u180B-\u180D\u1885\u1886\u18A9\u1920-\u192B\u1930-\u193B\u1A17-\u1A1B\u1A55-\u1A5E\u1A60-\u1A7C\u1A7F\u1AB0-\u1ABE\u1B00-\u1B04\u1B34-\u1B44\u1B6B-\u1B73\u1B80-\u1B82\u1BA1-\u1BAD\u1BE6-\u1BF3\u1C24-\u1C37\u1CD0-\u1CD2\u1CD4-\u1CE8\u1CED\u1CF2-\u1CF4\u1CF7-\u1CF9\u1DC0-\u1DF9\u1DFB-\u1DFF\u20D0-\u20F0\u2CEF-\u2CF1\u2D7F\u2DE0-\u2DFF\u302A-\u302F\u3099\u309A\uA66F-\uA672\uA674-\uA67D\uA69E\uA69F\uA6F0\uA6F1\uA802\uA806\uA80B\uA823-\uA827\uA880\uA881\uA8B4-\uA8C5\uA8E0-\uA8F1\uA8FF\uA926-\uA92D\uA947-\uA953\uA980-\uA983\uA9B3-\uA9C0\uA9E5\uAA29-\uAA36\uAA43\uAA4C\uAA4D\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAEB-\uAAEF\uAAF5\uAAF6\uABE3-\uABEA\uABEC\uABED\uFB1E\uFE00-\uFE0F\uFE20-\uFE2F]/g,``).replace(Zs,e=>Xs[e]):e=>e,$s=class{constructor(e,{location:t=$.location,threshold:n=$.threshold,distance:r=$.distance,includeMatches:i=$.includeMatches,findAllMatches:a=$.findAllMatches,minMatchCharLength:o=$.minMatchCharLength,isCaseSensitive:s=$.isCaseSensitive,ignoreDiacritics:c=$.ignoreDiacritics,ignoreLocation:l=$.ignoreLocation}={}){if(this.options={location:t,threshold:n,distance:r,includeMatches:i,findAllMatches:a,minMatchCharLength:o,isCaseSensitive:s,ignoreDiacritics:c,ignoreLocation:l},e=s?e:e.toLowerCase(),e=c?Qs(e):e,this.pattern=e,this.chunks=[],!this.pattern.length)return;let u=(e,t)=>{this.chunks.push({pattern:e,alphabet:Js(e),startIndex:t})},d=this.pattern.length;if(d>32){let e=0,t=d%32,n=d-t;for(;e<n;)u(this.pattern.substr(e,32),e),e+=32;if(t){let e=d-32;u(this.pattern.substr(e),e)}}else u(this.pattern,0)}searchIn(e){let{isCaseSensitive:t,ignoreDiacritics:n,includeMatches:r}=this.options;if(e=t?e:e.toLowerCase(),e=n?Qs(e):e,this.pattern===e){let t={isMatch:!0,score:0};return r&&(t.indices=[[0,e.length-1]]),t}let{location:i,distance:a,threshold:o,findAllMatches:s,minMatchCharLength:c,ignoreLocation:l}=this.options,u=[],d=0,f=!1;this.chunks.forEach(({pattern:t,alphabet:n,startIndex:p})=>{let{isMatch:m,score:h,indices:g}=qs(e,t,n,{location:i+p,distance:a,threshold:o,findAllMatches:s,minMatchCharLength:c,includeMatches:r,ignoreLocation:l});m&&(f=!0),d+=h,m&&g&&u.push(...g)});let p={isMatch:f,score:f?d/this.chunks.length:1};return f&&r&&(p.indices=Ys(u)),p}},ec=new Set([`fuzzy`,`include`]);function tc(e){return e.startsWith(`inverse`)}var nc=[{type:`exact`,multiRegex:/^="(.*)"$/,singleRegex:/^=(.*)$/,create:e=>({type:`exact`,search(t){let n=t===e;return{isMatch:n,score:+!n,indices:[0,e.length-1]}}})},{type:`include`,multiRegex:/^'"(.*)"$/,singleRegex:/^'(.*)$/,create:e=>({type:`include`,search(t){let n=0,r,i=[],a=e.length;for(;(r=t.indexOf(e,n))>-1;)n=r+a,i.push([r,n-1]);let o=!!i.length;return{isMatch:o,score:+!o,indices:i}}})},{type:`prefix-exact`,multiRegex:/^\^"(.*)"$/,singleRegex:/^\^(.*)$/,create:e=>({type:`prefix-exact`,search(t){let n=t.startsWith(e);return{isMatch:n,score:+!n,indices:[0,e.length-1]}}})},{type:`inverse-prefix-exact`,multiRegex:/^!\^"(.*)"$/,singleRegex:/^!\^(.*)$/,create:e=>({type:`inverse-prefix-exact`,search(t){let n=!t.startsWith(e);return{isMatch:n,score:+!n,indices:[0,t.length-1]}}})},{type:`inverse-suffix-exact`,multiRegex:/^!"(.*)"\$$/,singleRegex:/^!(.*)\$$/,create:e=>({type:`inverse-suffix-exact`,search(t){let n=!t.endsWith(e);return{isMatch:n,score:+!n,indices:[0,t.length-1]}}})},{type:`suffix-exact`,multiRegex:/^"(.*)"\$$/,singleRegex:/^(.*)\$$/,create:e=>({type:`suffix-exact`,search(t){let n=t.endsWith(e);return{isMatch:n,score:+!n,indices:[t.length-e.length,t.length-1]}}})},{type:`inverse-exact`,multiRegex:/^!"(.*)"$/,singleRegex:/^!(.*)$/,create:e=>({type:`inverse-exact`,search(t){let n=t.indexOf(e)===-1;return{isMatch:n,score:+!n,indices:[0,t.length-1]}}})},{type:`fuzzy`,multiRegex:/^"(.*)"$/,singleRegex:/^(.*)$/,create:(e,t={})=>{let n=new $s(e,{location:t.location??$.location,threshold:t.threshold??$.threshold,distance:t.distance??$.distance,includeMatches:t.includeMatches??$.includeMatches,findAllMatches:t.findAllMatches??$.findAllMatches,minMatchCharLength:t.minMatchCharLength??$.minMatchCharLength,isCaseSensitive:t.isCaseSensitive??$.isCaseSensitive,ignoreDiacritics:t.ignoreDiacritics??$.ignoreDiacritics,ignoreLocation:t.ignoreLocation??$.ignoreLocation});return{type:`fuzzy`,search(e){return n.searchIn(e)}}}}],rc=nc.length,ic=`\0`,ac=`|`;function oc(e){let t=[],n=e.length,r=0;for(;r<n;){for(;r<n&&e[r]===` `;)r++;if(r>=n)break;let i=r;for(;i<n&&e[i]!==` `&&e[i]!==`"`;)i++;if(i<n&&e[i]===`"`){for(i++;i<n;){if(e[i]===`"`){let t=i+1;if(t>=n||e[t]===` `){i++;break}if(e[t]===`$`&&(t+1>=n||e[t+1]===` `)){i+=2;break}}i++}t.push(e.substring(r,i)),r=i}else{for(;i<n&&e[i]!==` `;)i++;t.push(e.substring(r,i)),r=i}}return t}function sc(e,t){let n=e.match(t);return n?n[1]:null}function cc(e,t={}){return e.replace(/\\\|/g,ic).split(ac).map(e=>{let n=oc(e.replace(/\u0000/g,`|`).trim()).filter(e=>e&&!!e.trim()),r=[];for(let e=0,i=n.length;e<i;e+=1){let i=n[e],a=!1,o=-1;for(;!a&&++o<rc;){let e=nc[o],n=sc(i,e.multiRegex);n&&(r.push(e.create(n,t)),a=!0)}if(!a)for(o=-1;++o<rc;){let e=nc[o],n=sc(i,e.singleRegex);if(n){r.push(e.create(n,t));break}}}return r})}var lc=class{constructor(e,{isCaseSensitive:t=$.isCaseSensitive,ignoreDiacritics:n=$.ignoreDiacritics,includeMatches:r=$.includeMatches,minMatchCharLength:i=$.minMatchCharLength,ignoreLocation:a=$.ignoreLocation,findAllMatches:o=$.findAllMatches,location:s=$.location,threshold:c=$.threshold,distance:l=$.distance}={}){this.query=null,this.options={isCaseSensitive:t,ignoreDiacritics:n,includeMatches:r,minMatchCharLength:i,findAllMatches:o,ignoreLocation:a,location:s,threshold:c,distance:l},e=t?e:e.toLowerCase(),e=n?Qs(e):e,this.pattern=e,this.query=cc(this.pattern,this.options)}static condition(e,t){return t.useExtendedSearch}searchIn(e){let t=this.query;if(!t)return{isMatch:!1,score:1};let{includeMatches:n,isCaseSensitive:r,ignoreDiacritics:i}=this.options;e=r?e:e.toLowerCase(),e=i?Qs(e):e;let a=0,o=[],s=0,c=!1;for(let r=0,i=t.length;r<i;r+=1){let i=t[r];o.length=0,a=0,c=!1;for(let t=0,r=i.length;t<r;t+=1){let r=i[t],{isMatch:l,indices:u,score:d}=r.search(e);if(l)a+=1,s+=d,tc(r.type)&&(c=!0),n&&(ec.has(r.type)?o.push(...u):o.push(u));else{s=0,a=0,o.length=0,c=!1;break}}if(a){let e={isMatch:!0,score:s/a};return c&&(e.hasInverse=!0),n&&(e.indices=Ys(o)),e}}return{isMatch:!1,score:1}}},uc=[];function dc(...e){uc.push(...e)}function fc(e,t){for(let n=0,r=uc.length;n<r;n+=1){let r=uc[n];if(r.condition(e,t))return new r(e,t)}return new $s(e,t)}var pc={AND:`$and`,OR:`$or`},mc={PATH:`$path`,PATTERN:`$val`},hc=e=>!!(e[pc.AND]||e[pc.OR]),gc=e=>!!e[mc.PATH],_c=e=>!_s(e)&&Ss(e)&&!hc(e),vc=e=>({[pc.AND]:Object.keys(e).map(t=>({[t]:e[t]}))});function yc(e,t,{auto:n=!0}={}){let r=e=>{if(Z(e)){let r={keyId:null,pattern:e};return n&&(r.searcher=fc(e,t)),r}let i=Object.keys(e),a=gc(e);if(!a&&i.length>1&&!hc(e))return r(vc(e));if(_c(e)){let r=a?e[mc.PATH]:i[0],o=a?e[mc.PATTERN]:e[r];if(!Z(o))throw Error(Os(r));let s={keyId:Ls(r),pattern:o};return n&&(s.searcher=fc(o,t)),s}let o={children:[],operator:i[0]};return i.forEach(t=>{let n=e[t];_s(n)&&n.forEach(e=>{o.children.push(r(e))})}),o};return hc(e)||(e=vc(e)),r(e)}function bc(e,{ignoreFieldNorm:t=$.ignoreFieldNorm}){let n=1;return e.forEach(({key:e,norm:r,score:i})=>{let a=e?e.weight:null;n*=(i===0&&a?2**-52:i)**+((a||1)*(t?1:r))}),n}function xc(e,{ignoreFieldNorm:t=$.ignoreFieldNorm}){e.forEach(e=>{e.score=bc(e.matches,{ignoreFieldNorm:t})})}var Sc=class{constructor(e){this.limit=e,this.heap=[]}get size(){return this.heap.length}shouldInsert(e){return this.size<this.limit||e<this.heap[0].score}insert(e){this.size<this.limit?(this.heap.push(e),this._bubbleUp(this.size-1)):e.score<this.heap[0].score&&(this.heap[0]=e,this._sinkDown(0))}extractSorted(e){return this.heap.sort(e)}_bubbleUp(e){let t=this.heap;for(;e>0;){let n=e-1>>1;if(t[e].score<=t[n].score)break;let r=t[e];t[e]=t[n],t[n]=r,e=n}}_sinkDown(e){let t=this.heap,n=t.length,r=e;do{e=r;let i=2*e+1,a=2*e+2;if(i<n&&t[i].score>t[r].score&&(r=i),a<n&&t[a].score>t[r].score&&(r=a),r!==e){let n=t[e];t[e]=t[r],t[r]=n}}while(r!==e)}};function Cc(e){let t=[];return e.matches.forEach(e=>{if(!Q(e.indices)||!e.indices.length)return;let n={indices:e.indices,value:e.value};e.key&&(n.key=e.key.id),e.idx>-1&&(n.refIndex=e.idx),t.push(n)}),t}function wc(e,t,{includeMatches:n=$.includeMatches,includeScore:r=$.includeScore}={}){return e.map(e=>{let{idx:i}=e,a={item:t[i],refIndex:i};return n&&(a.matches=Cc(e)),r&&(a.score=e.score),a})}var Tc=/[\p{L}\p{M}\p{N}_]+/gu,Ec=new WeakSet;function Dc(e){Ec.has(e)||(Ec.add(e),console.warn(`[Fuse] tokenize regex ${e} lacks the global flag; only the first match per text will be returned. Add the 'g' flag.`))}function Oc(e){if(typeof e==`function`){let t=!1;return n=>{let r=e(n);if(!t&&(t=!0,!Array.isArray(r)||r.some(e=>typeof e!=`string`)))throw Error(`[Fuse] tokenize function must return string[]; received ${Array.isArray(r)?`array containing non-strings`:typeof r}.`);return r}}return e instanceof RegExp?(e.global||Dc(e),t=>t.match(e)||[]):e=>e.match(Tc)||[]}function kc({isCaseSensitive:e=!1,ignoreDiacritics:t=!1,tokenize:n}={}){let r=Oc(n);return{tokenize(n){return e||(n=n.toLowerCase()),t&&(n=Qs(n)),r(n)}}}var Ac=class{static condition(e,t){return t.useTokenSearch}constructor(e,t){this.options=t,this.analyzer=kc({isCaseSensitive:t.isCaseSensitive,ignoreDiacritics:t.ignoreDiacritics,tokenize:t.tokenize});let n=this.analyzer.tokenize(e),{df:r,fieldCount:i}=t._invertedIndex;this.termSearchers=[],this.idfWeights=[];for(let e of n){this.termSearchers.push(new $s(e,{location:t.location,threshold:t.threshold,distance:t.distance,includeMatches:t.includeMatches,findAllMatches:t.findAllMatches,minMatchCharLength:t.minMatchCharLength,isCaseSensitive:t.isCaseSensitive,ignoreDiacritics:t.ignoreDiacritics,ignoreLocation:!0}));let n=r.get(e)||0,a=Math.log(1+(i-n+.5)/(n+.5));this.idfWeights.push(a)}this.combineAll=t.tokenMatch===`all`,this.numTerms=this.termSearchers.length,this.useMask=this.numTerms<=31}searchIn(e){if(!this.termSearchers.length)return{isMatch:!1,score:1};let t=[],n=0,r=0,i=0,a=0,o=this.combineAll&&!this.useMask?new Set:null;for(let s=0;s<this.termSearchers.length;s++){let c=this.termSearchers[s].searchIn(e),l=this.idfWeights[s];r+=l,c.isMatch&&(i++,n+=l*(1-c.score),c.indices&&t.push(...c.indices),this.combineAll&&(this.useMask?a|=1<<s:o.add(s)))}if(i===0)return{isMatch:!1,score:1};let s=r>0?1-n/r:0,c={isMatch:!0,score:Math.max(.001,s)};return this.options.includeMatches&&t.length&&(c.indices=Ys(t)),this.combineAll&&(this.useMask?c.matchedMask=a:c.matchedTerms=o,c.termCount=this.numTerms),c}};function jc(e,t,n,r){let i=r.tokenize(t);if(!i.length)return;e.fieldCount++,e.docFieldCount.set(n,(e.docFieldCount.get(n)||0)+1);let a=new Set(i),o=e.docTermFieldHits.get(n);o||(o=new Map,e.docTermFieldHits.set(n,o));for(let t of a)o.set(t,(o.get(t)||0)+1),e.df.set(t,(e.df.get(t)||0)+1)}function Mc(e,t,n,r){let{i,v:a,$:o}=t;if(a!==void 0)jc(e,a,i,r);else if(o)for(let t=0;t<n;t++){let n=o[t];if(n){if(Array.isArray(n))for(let t of n)jc(e,t.v,i,r);else jc(e,n.v,i,r)}}}function Nc(e,t,n){let r={fieldCount:0,df:new Map,docFieldCount:new Map,docTermFieldHits:new Map};for(let i of e)Mc(r,i,t,n);return r}function Pc(e,t,n,r){Mc(e,t,n,r)}function Fc(e,t){let n=e.docFieldCount.get(t);if(n===void 0)return;e.fieldCount-=n,e.docFieldCount.delete(t);let r=e.docTermFieldHits.get(t);if(r){for(let[t,n]of r){let r=(e.df.get(t)||0)-n;r<=0?e.df.delete(t):e.df.set(t,r)}e.docTermFieldHits.delete(t)}}function Ic(e,t){if(t.length===0)return;let n=Array.from(new Set(t)).sort((e,t)=>e-t);for(let t of n)Fc(e,t);let r=e=>{let t=0,r=n.length;for(;t<r;){let i=t+r>>>1;n[i]<e?t=i+1:r=i}return e-t},i=n[0],a=new Map;for(let[t,n]of e.docFieldCount)a.set(t>i?r(t):t,n);e.docFieldCount=a;let o=new Map;for(let[t,n]of e.docTermFieldHits)o.set(t>i?r(t):t,n);e.docTermFieldHits=o}var Lc=class{constructor(e,t,n){this.options={...$,...t},this.options.useExtendedSearch,this.options.useTokenSearch,this._keyStore=new Ps(this.options.keys),this._docs=e,this._myIndex=null,this._invertedIndex=null,this.setCollection(e,n),this._lastQuery=null,this._lastSearcher=null}_getSearcher(e){if(this._lastQuery===e)return this._lastSearcher;let t=fc(e,this._invertedIndex?{...this.options,_invertedIndex:this._invertedIndex}:this.options);return this._lastQuery=e,this._lastSearcher=t,t}setCollection(e,t){if(this._docs=e,t&&!(t instanceof Ws))throw Error(Es);if(this._myIndex=t||Gs(this.options.keys,this._docs,{getFn:this.options.getFn,fieldNormWeight:this.options.fieldNormWeight}),this.options.useTokenSearch){let e=kc({isCaseSensitive:this.options.isCaseSensitive,ignoreDiacritics:this.options.ignoreDiacritics,tokenize:this.options.tokenize});this._invertedIndex=Nc(this._myIndex.records,this._myIndex.keys.length,e)}this._invalidateSearcherCache()}add(e){if(!Q(e))return;this._docs.push(e);let t=this._myIndex.add(e,this._docs.length-1);if(this._invertedIndex&&t){let e=kc({isCaseSensitive:this.options.isCaseSensitive,ignoreDiacritics:this.options.ignoreDiacritics,tokenize:this.options.tokenize});Pc(this._invertedIndex,t,this._myIndex.keys.length,e)}this._invalidateSearcherCache()}remove(e=()=>!1){let t=[],n=[];for(let r=0,i=this._docs.length;r<i;r+=1)e(this._docs[r],r)&&(t.push(this._docs[r]),n.push(r));if(n.length){this._invertedIndex&&Ic(this._invertedIndex,n);let e=new Set(n);this._docs=this._docs.filter((t,n)=>!e.has(n)),this._myIndex.removeAll(n),this._invalidateSearcherCache()}return t}removeAt(e){if(!Number.isInteger(e)||e<0||e>=this._docs.length)throw Error(Ds);this._invertedIndex&&Ic(this._invertedIndex,[e]);let t=this._docs.splice(e,1)[0];return this._myIndex.removeAt(e),this._invalidateSearcherCache(),t}_invalidateSearcherCache(){this._lastQuery=null,this._lastSearcher=null}getIndex(){return this._myIndex}search(e,t){let{limit:n=-1}=t||{},{includeMatches:r,includeScore:i,shouldSort:a,sortFn:o,ignoreFieldNorm:s}=this.options;if(Z(e)&&!e.trim()){let e=this._docs.map((e,t)=>({item:e,refIndex:t}));return bs(n)&&n>-1&&(e=e.slice(0,n)),e}let c=bs(n)&&n>0&&Z(e),l;if(c){let t=new Sc(n);Z(this._docs[0])?this._searchStringList(e,{heap:t,ignoreFieldNorm:s}):this._searchObjectList(e,{heap:t,ignoreFieldNorm:s}),l=t.extractSorted(o)}else l=Z(e)?Z(this._docs[0])?this._searchStringList(e):this._searchObjectList(e):this._searchLogical(e),xc(l,{ignoreFieldNorm:s}),a&&l.sort(o),bs(n)&&n>-1&&(l=l.slice(0,n));return wc(l,this._docs,{includeMatches:r,includeScore:i})}_searchStringList(e,{heap:t,ignoreFieldNorm:n}={}){let r=this._getSearcher(e),i=this.options.useTokenSearch&&this.options.tokenMatch===`all`,{records:a}=this._myIndex,o=t?null:[];return a.forEach(({v:e,i:a,n:s})=>{if(!Q(e))return;let c=r.searchIn(e);if(c.isMatch){let r={score:c.score,value:e,norm:s,indices:c.indices};i&&(r.matchedMask=c.matchedMask,r.matchedTerms=c.matchedTerms,r.termCount=c.termCount);let l=[r];if(!i||this._coversAllTokens(l)){let r={item:e,idx:a,matches:l};t?(r.score=bc(r.matches,{ignoreFieldNorm:n}),t.shouldInsert(r.score)&&t.insert(r)):o.push(r)}}}),o}_searchLogical(e){let t=yc(e,this.options),n=(e,t,r)=>{if(!(`children`in e)){let{keyId:n,searcher:i}=e,a;return n===null?(a=[],this._myIndex.keys.forEach((e,n)=>{a.push(...this._findMatches({key:e,value:t[n],searcher:i}))})):a=this._findMatches({key:this._keyStore.get(n),value:this._myIndex.getValueForItemAtKeyId(t,n),searcher:i}),a&&a.length?[{idx:r,item:t,matches:a}]:[]}let{children:i,operator:a}=e,o=[];for(let e=0,s=i.length;e<s;e+=1){let s=i[e],c=n(s,t,r);if(c.length)o.push(...c);else if(a===pc.AND)return[]}return o},r=this._myIndex.records,i=new Map,a=[];return r.forEach(({$:e,i:r})=>{if(Q(e)){let o=n(t,e,r);o.length&&(i.has(r)||(i.set(r,{idx:r,item:e,matches:[]}),a.push(i.get(r))),o.forEach(({matches:e})=>{i.get(r).matches.push(...e)}))}}),a}_searchObjectList(e,{heap:t,ignoreFieldNorm:n}={}){let r=this._getSearcher(e),i=this.options.useTokenSearch&&this.options.tokenMatch===`all`,{keys:a,records:o}=this._myIndex,s=t?null:[];return o.forEach(({$:e,i:o})=>{if(!Q(e))return;let c=[],l=!1,u=!1;if(a.forEach((t,n)=>{let i=this._findMatches({key:t,value:e[n],searcher:r});i.length?(c.push(...i),i[0].hasInverse&&(u=!0)):l=!0}),!(u&&l)&&c.length&&(!i||this._coversAllTokens(c))){let r={idx:o,item:e,matches:c};t?(r.score=bc(r.matches,{ignoreFieldNorm:n}),t.shouldInsert(r.score)&&t.insert(r)):s.push(r)}}),s}_findMatches({key:e,value:t,searcher:n}){if(!Q(t))return[];let r=[];if(_s(t))t.forEach(({v:t,i,n:a})=>{if(!Q(t))return;let o=n.searchIn(t);if(o.isMatch){let n={score:o.score,key:e,value:t,idx:i,norm:a,indices:o.indices,hasInverse:o.hasInverse};o.termCount!==void 0&&(n.matchedMask=o.matchedMask,n.matchedTerms=o.matchedTerms,n.termCount=o.termCount),r.push(n)}});else{let{v:i,n:a}=t,o=n.searchIn(i);if(o.isMatch){let t={score:o.score,key:e,value:i,norm:a,indices:o.indices,hasInverse:o.hasInverse};o.termCount!==void 0&&(t.matchedMask=o.matchedMask,t.matchedTerms=o.matchedTerms,t.termCount=o.termCount),r.push(t)}}return r}_coversAllTokens(e){let t=e.length?e[0].termCount:void 0;if(t===void 0)return!0;if(t<=31){let n=0;for(let t=0;t<e.length;t++)n|=e[t].matchedMask||0;return n===2**t-1}let n=new Set;for(let t=0;t<e.length;t++){let r=e[t].matchedTerms;if(r)for(let e of r)n.add(e)}return n.size===t}};Lc.version=`7.4.2`,Lc.createIndex=Gs,Lc.parseIndex=function(e,{getFn:t=$.getFn,fieldNormWeight:n=$.fieldNormWeight}={}){let{keys:r,records:i}=e,a=new Ws({getFn:t,fieldNormWeight:n});return a.setKeys(r),a.setIndexRecords(i),a},Lc.config=$,Lc.match=function(e,t,n){if(n&&n.useTokenSearch)throw Error(Ms);return fc(e,{...$,...n}).searchIn(t)},Lc.parseQuery=yc,dc(lc),dc(Ac),Lc.use=function(...e){e.forEach(e=>dc(e))};var Rc=Lc,zc={items:{type:Array,default:()=>[]},placeholder:{type:String,default:`搜索文档...`},noResultsText:{type:String,default:`没有匹配结果`},limit:{type:Number,default:20}},Bc={},Vc=[`aria-label`],Hc={class:`vvc-cmd-input-wrapper`},Uc=[`placeholder`],Wc={class:`vvc-cmd-group-label`},Gc={class:`vvc-cmd-item-icon`,width:`16`,height:`16`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":`2`,"stroke-linecap":`round`,"stroke-linejoin":`round`},Kc={key:0,d:`M4 9h16M4 15h16M10 3L8 21M16 3l-2 18`},qc={key:1,d:`M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z`},Jc={key:2,points:`14 2 14 8 20 8`},Yc={class:`vvc-cmd-item-body`},Xc={class:`vvc-cmd-item-content`},Zc={key:0,class:`vvc-cmd-item-prefix`},Qc=[`innerHTML`],$c=[`innerHTML`],el={key:1,class:`vvc-cmd-empty`},tl={key:2,class:`vvc-cmd-empty`},nl={class:`vvc-cmd-empty-hint`},rl={class:`vvc-cmd-footer`},il={class:`vvc-cmd-footer-hints`},al={class:`vvc-cmd-footer-hint`},ol={class:`vvc-cmd-footer-hint`},sl={class:`vvc-cmd-footer-hint`},cl=L({__name:`index`,props:zc,emits:Bc,setup(e){let i=e,{open:o,searchTerm:s,close:c}=gs(),{t:l}=rs(),u=I(!1),d=I(null),f=I(null),m=I(0),h=k(()=>new Rc(i.items,{keys:[`title`,`description`,`prefix`],threshold:.1,includeMatches:!0,ignoreLocation:!0,useExtendedSearch:!1})),g=k(()=>s.value?h.value.search(s.value,{limit:i.limit}):[]),_=k(()=>s.value?g.value.map(e=>e.item):i.items.filter(e=>(e.level??1)===1).slice(0,15)),y=k(()=>{let e=new Map;for(let t of _.value){let n=t.group||`Pages`,r=e.get(n);r||(r=[],e.set(n,r)),r.push(t)}return Array.from(e.entries()).map(([e,t])=>({label:e,items:t}))});function x(e,t){let n=0;for(let r of y.value){if(r===e)return n+t;n+=r.items.length}return 0}function S(e,t,n=`title`){if(!e)return``;let r=w(e);if(!s.value)return r;let i=g.value.find(e=>e.item===t);if(!i?.matches)return r;let a=i.matches.find(e=>e.key===n);if(!a?.indices?.length)return r;let o=[...a.indices].sort((e,t)=>e[0]-t[0]),c=``,l=0;for(let[t,n]of o){if(t>=e.length)break;let r=Math.min(n+1,e.length);t>l&&(c+=w(e.slice(l,t))),c+=`<mark>${w(e.slice(t,r))}</mark>`,l=r}return l<e.length&&(c+=w(e.slice(l))),c}function w(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function T(){b(()=>{(f.value?.querySelector(`.is-highlighted`))?.scrollIntoView({block:`nearest`})})}function ee(e){if(e.key===`ArrowDown`)e.preventDefault(),m.value=Math.min(m.value+1,_.value.length-1),T();else if(e.key===`ArrowUp`)e.preventDefault(),m.value=Math.max(m.value-1,0),T();else if(e.key===`Enter`){e.preventDefault();let t=f.value?.querySelector(`.is-highlighted`);t&&(t.click(),c())}}function E(e){e.key===`Escape`&&(e.preventDefault(),c())}function te(e){(e.metaKey||e.ctrlKey)&&e.key===`k`&&(e.preventDefault(),o.value=!o.value)}return v(o,e=>{e&&(m.value=0,b(()=>d.value?.focus()))}),v(s,()=>{m.value=0}),oe(()=>{u.value=!0,typeof window<`u`&&window.addEventListener(`keydown`,te)}),a(()=>{typeof window<`u`&&window.removeEventListener(`keydown`,te)}),(e,i)=>u.value?(n(),N(re,{key:0,to:`body`},[t(o)?(n(),A(`div`,{key:0,class:`vvc-cmd-overlay`,onClick:i[1]||=ne((...e)=>t(c)&&t(c)(...e),[`self`]),onKeydown:E},[F(`div`,{class:`vvc-cmd-modal`,role:`dialog`,"aria-modal":`true`,"aria-label":t(l)(`cmd.ariaLabel`)},[F(`div`,Hc,[i[2]||=F(`svg`,{class:`vvc-cmd-search-icon`,width:`18`,height:`18`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":`2`,"stroke-linecap":`round`,"stroke-linejoin":`round`},[F(`circle`,{cx:`11`,cy:`11`,r:`8`}),F(`line`,{x1:`21`,y1:`21`,x2:`16.65`,y2:`16.65`})],-1),r(F(`input`,{ref_key:`inputRef`,ref:d,"onUpdate:modelValue":i[0]||=e=>C(s)?s.value=e:null,class:`vvc-cmd-input`,placeholder:e.placeholder,onKeydown:ee},null,40,Uc),[[ue,t(s)]]),i[3]||=F(`kbd`,{class:`vvc-cmd-esc-kbd`},`Esc`,-1)]),F(`div`,{class:`vvc-cmd-results`,ref_key:`resultsRef`,ref:f},[_.value.length?(n(!0),A(M,{key:0},p(y.value,e=>(n(),A(M,{key:e.label},[F(`div`,Wc,P(e.label),1),(n(!0),A(M,null,p(e.items,(r,i)=>(n(),N(t(Ie),{key:r.path+r.title,href:r.path,class:O([`vvc-cmd-item`,{"is-highlighted":m.value===x(e,i)}]),onMouseenter:t=>m.value=x(e,i),onClick:t(c)},{default:z(()=>[(n(),A(`svg`,Gc,[r.prefix?(n(),A(`path`,Kc)):(n(),A(`path`,qc)),r.prefix?j(``,!0):(n(),A(`polyline`,Jc))])),F(`div`,Yc,[F(`div`,Xc,[r.prefix?(n(),A(`span`,Zc,P(r.prefix),1)):j(``,!0),F(`span`,{class:`vvc-cmd-item-title`,innerHTML:S(r.title,r)},null,8,Qc)]),r.description?(n(),A(`span`,{key:0,class:`vvc-cmd-item-desc`,innerHTML:S(r.description,r,`description`)},null,8,$c)):j(``,!0)])]),_:2},1032,[`href`,`class`,`onMouseenter`,`onClick`]))),128))],64))),128)):t(s)?(n(),A(`div`,el,[i[4]||=F(`svg`,{class:`vvc-cmd-empty-icon`,width:`32`,height:`32`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"stroke-linecap":`round`,"stroke-linejoin":`round`},[F(`circle`,{cx:`11`,cy:`11`,r:`8`}),F(`line`,{x1:`21`,y1:`21`,x2:`16.65`,y2:`16.65`})],-1),F(`p`,null,P(e.noResultsText),1)])):(n(),A(`div`,tl,[F(`p`,nl,P(t(l)(`cmd.emptyHint`)),1)]))],512),F(`div`,rl,[F(`div`,il,[F(`span`,al,[i[5]||=F(`kbd`,null,`↑↓`,-1),me(` `+P(t(l)(`cmd.navHint`)),1)]),F(`span`,ol,[i[6]||=F(`kbd`,null,`↵`,-1),me(` `+P(t(l)(`cmd.selectHint`)),1)]),F(`span`,sl,[i[7]||=F(`kbd`,null,`Esc`,-1),me(` `+P(t(l)(`cmd.closeHint`)),1)])])])],8,Vc)],32)):j(``,!0)])):j(``,!0)}}),ll={items:{type:Array,default:()=>[]},currentPath:{type:String,default:``}},ul={},dl={class:`vvc-docs-nav-list`},fl={key:1,class:`vvc-docs-nav-group`},pl=L({__name:`index`,props:ll,emits:ul,setup(e,{emit:r}){return(e,r)=>(n(),A(`ul`,dl,[(n(!0),A(M,null,p(e.items,r=>(n(),A(`li`,{key:r.path,class:`vvc-docs-nav-item`},[r.page===!1?(n(),A(`span`,fl,P(r.title),1)):(n(),N(t(Ie),{key:0,href:r.path,"aria-current":r.path===e.currentPath?`page`:void 0,class:O([`vvc-docs-nav-link`,{"is-active":r.path===e.currentPath}])},{default:z(()=>[me(P(r.title),1)]),_:2},1032,[`href`,`aria-current`,`class`])),r.children&&r.children.length?(n(),N(pl,{key:2,items:r.children,"current-path":e.currentPath},null,8,[`items`,`current-path`])):j(``,!0)]))),128))]))}}),ml=pl,hl={links:{type:Array,default:()=>[]},active:{type:Array,default:()=>[]}},gl={select:e=>!0},_l=[`href`,`aria-current`,`onClick`],vl={class:`vvc-docs-page-toc-link-text`},yl=L({name:`DocsTocTree`,__name:`DocsTocTree`,props:{links:{},active:{},level:{default:0}},emits:[`select`],setup(e,{emit:t}){let r=t;return(t,i)=>{let a=g(`DocsTocTree`,!0);return n(),A(`ul`,{class:O(e.level>0?`vvc-docs-page-toc-list vvc-docs-page-toc-list--nested`:`vvc-docs-page-toc-list vvc-docs-page-toc-list--root`)},[(n(!0),A(M,null,p(e.links,(t,o)=>(n(),A(`li`,{key:t.id||o,class:O([`vvc-docs-page-toc-item`,{"vvc-docs-page-toc-item--with-children":t.children?.length}])},[F(`a`,{class:O([`vvc-docs-page-toc-link`,{"is-active":e.active.includes(t.id)}]),href:`#${t.id}`,"aria-current":e.active.includes(t.id)?`location`:void 0,onClick:ne(e=>r(`select`,t.id),[`prevent`])},[F(`span`,vl,P(t.text),1)],10,_l),t.children?.length?(n(),N(a,{key:0,links:t.children,active:e.active,level:e.level+1,onSelect:i[0]||=e=>r(`select`,e)},null,8,[`links`,`active`,`level`])):j(``,!0)],2))),128))],2)}}}),bl=[`aria-label`],xl={class:`vvc-docs-page-toc-heading`},Sl={class:`vvc-docs-page-toc-content`},Cl={key:0,class:`vvc-docs-page-toc-indicator-active`},wl=1.75,Tl=L({__name:`index`,props:hl,emits:gl,setup(e,{emit:r}){let i=e,a=r,{t:o}=rs(),s=I(null);function c(e){return e.flatMap(e=>[e,...e.children?c(e.children):[]])}function l(e,t=0){return e.flatMap(e=>[{link:e,level:t},...e.children?l(e.children,t+1):[]])}let u=k(()=>c(i.links)),d=k(()=>l(i.links)),f=k(()=>{if(!i.active?.length)return;let e=u.value.findIndex(e=>i.active.includes(e.id));return{"--vvc-toc-indicator-size":`${wl*i.active.length}rem`,"--vvc-toc-indicator-position":e>=0?`${e*wl}rem`:`0rem`}}),p=k(()=>{let e=d.value;if(!e.length)return;let t=wl*16,n=e.length*t,r=.5,i=``,a=r,o=0;return e.forEach((n,s)=>{let c=n.level>0?10.5:r,l=o+t;s===0&&(i+=`M${c} ${o}`,a=c),c!==a&&(i+=` L${c} ${o+6}`,a=c),i+=` L${a} ${l-(s<e.length-1&&e[s+1]?.level!==n.level?6:0)}`,o=l}),{"--vvc-toc-mask":`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 ${n}'><path d='${i}' stroke='black' stroke-width='1' fill='none'/></svg>`)}")`,height:`${e.length*wl}rem`}});return(e,r)=>(n(),A(`nav`,{class:`vvc-docs-page-toc`,"aria-label":t(o)(`toc.heading`),ref_key:`tocRef`,ref:s},[F(`p`,xl,P(t(o)(`toc.heading`)),1),F(`div`,Sl,[F(`div`,{class:`vvc-docs-page-toc-indicator`,style:fe({...f.value??{},...p.value??{}})},[r[1]||=F(`div`,{class:`vvc-docs-page-toc-indicator-line`},null,-1),f.value?(n(),A(`div`,Cl)):j(``,!0)],4),R(yl,{links:e.links,active:e.active,level:0,onSelect:r[0]||=e=>a(`select`,e)},null,8,[`links`,`active`])])],8,bl))}}),El={prev:{type:Object,default:null},next:{type:Object,default:null}},Dl={},Ol={class:`vvc-docs-page-surround`},kl={class:`vvc-docs-page-surround-label`},Al={class:`vvc-docs-page-surround-title`},jl={key:1},Ml={class:`vvc-docs-page-surround-label`},Nl={class:`vvc-docs-page-surround-title`},Pl=L({__name:`index`,props:El,emits:Dl,setup(e,{emit:r}){let{t:i}=rs();return(e,r)=>(n(),A(`nav`,Ol,[e.prev?(n(),N(t(Ie),{key:0,class:`vvc-docs-page-surround-link vvc-docs-page-surround-link-prev`,href:e.prev.path},{default:z(()=>[F(`span`,kl,P(t(i)(`surround.prev`)),1),F(`span`,Al,P(e.prev.title),1)]),_:1},8,[`href`])):(n(),A(`span`,jl)),e.next?(n(),N(t(Ie),{key:2,class:`vvc-docs-page-surround-link vvc-docs-page-surround-link-next`,href:e.next.path},{default:z(()=>[F(`span`,Ml,P(t(i)(`surround.next`)),1),F(`span`,Nl,P(e.next.title),1)]),_:1},8,[`href`])):j(``,!0)]))}}),Fl=[`aria-label`],Il={class:`vvc-search-button-label`},Ll={key:0,class:`vvc-search-button-kbd`},Rl=L({__name:`index`,setup(e){let{toggle:r}=gs(),{t:i}=rs(),a=I(!1),o=I(`Ctrl+K`);return oe(()=>{if(a.value=!0,typeof navigator<`u`){let e=/Mac|iPod|iPhone|iPad/.test(navigator.platform);o.value=e?`⌘K`:`Ctrl+K`}}),(e,s)=>(n(),A(`button`,{class:`vvc-search-button`,onClick:s[0]||=(...e)=>t(r)&&t(r)(...e),"aria-label":t(i)(`search.buttonLabel`)},[s[1]||=F(`svg`,{class:`vvc-search-button-icon`,width:`16`,height:`16`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":`2`,"stroke-linecap":`round`,"stroke-linejoin":`round`},[F(`circle`,{cx:`11`,cy:`11`,r:`8`}),F(`line`,{x1:`21`,y1:`21`,x2:`16.65`,y2:`16.65`})],-1),F(`span`,Il,P(t(i)(`search.buttonLabel`)),1),a.value?(n(),A(`kbd`,Ll,P(o.value),1)):j(``,!0)],8,Fl))}});function zl(){let e=I(),t=I([]),n=I([]);function r(e){e.forEach(e=>{let n=e.target.id;n&&(e.isIntersecting?t.value=[...t.value,n]:t.value=t.value.filter(e=>e!==n))})}function i(n){e.value&&(e.value.disconnect(),t.value=[],n.forEach(t=>e.value?.observe(t)))}return v(t,(e,t)=>{n.value=e.length===0?t:e}),oe(()=>{e.value=new IntersectionObserver(r)}),a(()=>e.value?.disconnect()),{visibleHeadings:t,activeHeadings:n,updateHeadings:i}}var Bl={class:`mobile-docs-bar`},Vl={class:`vvc-docs-page-content`},Hl={key:0,class:`vvc-docs-page-meta`},Ul={class:`vvc-docs-page-description`},Wl={key:1,class:`vvc-docs-page-not-found`},Gl={class:`mobile-drawer-header`},Kl={class:`mobile-drawer-body`},ql={class:`mobile-drawer-header`},Jl={class:`mobile-drawer-body`},Yl=L({__name:`index`,setup(e){let r=ie(),i=te(),o=k(()=>r.page),s=k(()=>r.navigation);function c(e,t,n){return e.flatMap(e=>e.children?.length?c(e.children,t||e.title,n?`${n} > ${e.title}`:e.title):[{title:e.title,description:e.description,path:e.path,group:t||e.title,prefix:n?`${n} >`:void 0,level:1}])}let l=i._searchIndexMap,{searchTerm:u}=gs(),{t:d}=rs(),f=k(()=>{if(u.value){let e=r.docsBase,t=l?.[e];if(t?.length)return t}return c(s.value)}),p=k(()=>r.prev),m=k(()=>r.next),h=k(()=>r.requestedPath),g=k(()=>o.value?.body),_=k(()=>o.value?.toc??[]),y=k(()=>i.config?.content?.components),x=k(()=>r.demosDir||``),S=k(()=>Ra[x.value]),C=k(()=>za[x.value]),w=k(()=>r.parsedSources??{}),{activeHeadings:T,updateHeadings:ee}=zl(),E=I(!1),D=I(!1);function ne(e){le(e),D.value=!1}function re(e){return e.flatMap(e=>[e.id,...re(e.children??[])])}function ae(){return typeof document>`u`?[]:re(_.value).map(e=>document.getElementById(e)).filter(e=>!!e)}function se(){ee(ae())}function ce(){se(),ue()}function le(e,t=`smooth`,n=!0){if(typeof window<`u`){if(n){let t=`${window.location.pathname}${window.location.search}#${e}`;window.history.replaceState(window.history.state,``,t)}document.getElementById(e)?.scrollIntoView({behavior:t,block:`start`})}}function ue(){if(typeof window>`u`)return;let e=window.location.hash.replace(/^#/,``);e&&le(e,`auto`,!1)}return oe(async()=>{typeof window<`u`&&window.addEventListener(`hashchange`,ue),await b(),se(),ue()}),a(()=>{typeof window<`u`&&window.removeEventListener(`hashchange`,ue)}),v([h,_],async()=>{await b(),se()},{flush:`post`}),(e,r)=>(n(),A(`div`,null,[F(`div`,Bl,[F(`button`,{class:O([`mobile-docs-bar__btn`,{active:E.value}]),onClick:r[0]||=e=>E.value=!0,"aria-label":`Toggle menu`},[...r[6]||=[F(`svg`,{viewBox:`0 0 16 16`,width:`18`,height:`18`,fill:`currentColor`},[F(`path`,{d:`M2 3h12a1 1 0 010 2H2a1 1 0 110-2zm0 4h12a1 1 0 010 2H2a1 1 0 010-2zm0 4h12a1 1 0 010 2H2a1 1 0 010-2z`})],-1),F(`span`,null,`Menu`,-1)]],2),_.value.length?(n(),A(`button`,{key:0,class:O([`mobile-docs-bar__btn mobile-docs-bar__btn--right`,{active:D.value}]),onClick:r[1]||=e=>D.value=!0,"aria-label":`Table of contents`},[...r[7]||=[F(`span`,null,`On this page`,-1),F(`svg`,{viewBox:`0 0 16 16`,width:`14`,height:`14`,fill:`currentColor`},[F(`path`,{d:`M6.5 3l4.25 4.25L6.5 11.5z`})],-1)]],2)):j(``,!0)]),F(`div`,{class:O([`vvc-docs-page`,{"has-page-outline":_.value.length}])},[R(t(Ka),{position:`left`,class:`vvc-docs-page-sidebar`},{top:z(()=>[R(t(Rl))]),default:z(()=>[R(t(ml),{items:s.value,"current-path":h.value},null,8,[`items`,`current-path`])]),_:1}),o.value&&_.value.length?(n(),N(t(Ka),{key:0,position:`right`,class:`vvc-docs-page-outline`},{default:z(()=>[R(t(Tl),{links:_.value,active:t(T),onSelect:le},null,8,[`links`,`active`])]),_:1})):j(``,!0),F(`article`,Vl,[o.value?(n(),A(M,{key:0},[o.value.description?(n(),A(`header`,Hl,[F(`p`,Ul,P(o.value.description),1)])):j(``,!0),(n(),N(t(ps),{key:`${h.value}:${x.value}`,tree:g.value,components:y.value,demos:S.value,sources:C.value,parsedSources:w.value,onResolve:ce},null,8,[`tree`,`components`,`demos`,`sources`,`parsedSources`])),R(t(Pl),{prev:p.value,next:m.value},null,8,[`prev`,`next`])],64)):(n(),A(`section`,Wl,[r[8]||=F(`h1`,null,`404`,-1),F(`p`,null,P(t(d)(`page.notFound`,{path:h.value})),1)]))]),R(t(cl),{items:f.value},null,8,[`items`])],2),R(t(Me),{open:E.value,"onUpdate:open":r[3]||=e=>E.value=e,direction:`left`},{default:z(()=>[F(`div`,Gl,[F(`button`,{class:`mobile-drawer-close`,onClick:r[2]||=e=>E.value=!1,"aria-label":`Close`},[...r[9]||=[F(`svg`,{viewBox:`0 0 16 16`,width:`20`,height:`20`,fill:`currentColor`},[F(`path`,{d:`M4.646 4.646a.5.5 0 01.708 0L8 7.293l2.646-2.647a.5.5 0 01.708.708L8.707 8l2.647 2.646a.5.5 0 01-.708.708L8 8.707l-2.646 2.647a.5.5 0 01-.708-.708L7.293 8 4.646 5.354a.5.5 0 010-.708z`})],-1)]])]),F(`div`,Kl,[R(t(Rl)),R(t(ml),{items:s.value,"current-path":h.value},null,8,[`items`,`current-path`])])]),_:1},8,[`open`]),_.value.length?(n(),N(t(Me),{key:0,open:D.value,"onUpdate:open":r[5]||=e=>D.value=e,direction:`right`},{default:z(()=>[F(`div`,ql,[r[11]||=F(`span`,{class:`mobile-drawer-title`},`On this page`,-1),F(`button`,{class:`mobile-drawer-close`,onClick:r[4]||=e=>D.value=!1,"aria-label":`Close`},[...r[10]||=[F(`svg`,{viewBox:`0 0 16 16`,width:`20`,height:`20`,fill:`currentColor`},[F(`path`,{d:`M4.646 4.646a.5.5 0 01.708 0L8 7.293l2.646-2.647a.5.5 0 01.708.708L8.707 8l2.647 2.646a.5.5 0 01-.708.708L8 8.707l-2.646 2.647a.5.5 0 01-.708-.708L7.293 8 4.646 5.354a.5.5 0 010-.708z`})],-1)]])]),F(`div`,Jl,[R(t(Tl),{links:_.value,active:t(T),onSelect:ne},null,8,[`links`,`active`])])]),_:1},8,[`open`])):j(``,!0)]))}});function Xl(e){return e.data?.title}var Zl={hasServerOnlyHook:{type:`computed`,definedAtData:null,valueSerialized:{type:`js-serialized`,value:!0}},isClientRuntimeLoaded:{type:`computed`,definedAtData:null,valueSerialized:{type:`js-serialized`,value:!0}},onBeforeRenderEnv:{type:`computed`,definedAtData:null,valueSerialized:{type:`js-serialized`,value:null}},dataEnv:{type:`computed`,definedAtData:null,valueSerialized:{type:`js-serialized`,value:{server:!0}}},guardEnv:{type:`computed`,definedAtData:null,valueSerialized:{type:`js-serialized`,value:null}},onRenderClient:{type:`standard`,definedAtData:{filePathToShowToUser:`vike-vue/__internal/integration/onRenderClient`,fileExportPathToShowToUser:[]},valueSerialized:{type:`pointer-import`,value:le}},onHydrationEnd:{type:`standard`,definedAtData:{filePathToShowToUser:`/pages/zh-CN/+onHydrationEnd.ts`,fileExportPathToShowToUser:[]},valueSerialized:{type:`plus-file`,exportValues:be}},onCreatePageContext:{type:`cumulative`,definedAtData:[{filePathToShowToUser:`vike-vue-content/docs/header-nav`,fileExportPathToShowToUser:[]}],valueSerialized:[{type:`pointer-import`,value:se}]},hydrationCanBeAborted:{type:`standard`,definedAtData:{filePathToShowToUser:`vike-vue/config`,fileExportPathToShowToUser:[`default`,`hydrationCanBeAborted`]},valueSerialized:{type:`js-serialized`,value:!0}},Layout:{type:`cumulative`,definedAtData:[{filePathToShowToUser:`/src/layouts/docs/index.vue`,fileExportPathToShowToUser:[]}],valueSerialized:[{type:`pointer-import`,value:La}]},lang:{type:`standard`,definedAtData:{filePathToShowToUser:`/pages/zh-CN/+config.ts`,fileExportPathToShowToUser:[`default`,`lang`]},valueSerialized:{type:`js-serialized`,value:`zh-CN`}},onCreateApp:{type:`cumulative`,definedAtData:[{filePathToShowToUser:`/pages/+onCreateApp.ts`,fileExportPathToShowToUser:[]}],valueSerialized:[{type:`plus-file`,exportValues:de}]},theme:{type:`standard`,definedAtData:{filePathToShowToUser:`/pages/+config.ts`,fileExportPathToShowToUser:[`default`,`theme`]},valueSerialized:{type:`js-serialized`,value:`vunk`}},themes:{type:`cumulative`,definedAtData:[{filePathToShowToUser:`/pages/+config.ts`,fileExportPathToShowToUser:[`default`,`themes`]},{filePathToShowToUser:`vike-vue-content/config`,fileExportPathToShowToUser:[`default`,`themes`]}],valueSerialized:[{type:`js-serialized`,value:[{name:`vunk`,fonts:{sans:`'Inter', system-ui, -apple-system, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif`},radius:`0.5rem`,spacing:{},light:{primary:`#409eff`,neutral:`slate`,primarySource:`#409eff`,"primary-light":`#6ab3ff`,"primary-dark":`#3788db`,muted:`#64748b`,"muted-light":`#94a3b8`,"muted-dark":`#475569`,bg:`#ffffff`,surface:`#f6f7f8`,"surface-elevated":`#eceef1`,text:`#161a1f`,"text-muted":`#64748b`,"text-dimmed":`#94a3b8`,border:`#dde0e5`,"border-muted":`#f0f1f3`},dark:{primary:`#409eff`,neutral:`slate`,primarySource:`#409eff`,"primary-light":`#6ab3ff`,"primary-dark":`#3788db`,muted:`#94a3b8`,"muted-light":`#d1d5dc`,"muted-dark":`#64748b`,bg:`#121519`,surface:`#20252c`,"surface-elevated":`#303843`,text:`#f0f1f3`,"text-muted":`#94a3b8`,"text-dimmed":`#64748b`,border:`#303843`,"border-muted":`#20252c`}}]},{type:`js-serialized`,value:{name:`default`,fonts:{sans:`'Inter', system-ui, -apple-system, sans-serif`},radius:`0.25rem`,spacing:{},light:{primary:`#3b82f6`,neutral:`slate`,primarySource:`blue`,"primary-light":`#60a5fa`,"primary-dark":`#2563eb`,muted:`#64748b`,"muted-light":`#94a3b8`,"muted-dark":`#475569`,bg:`#ffffff`,surface:`#f6f7f8`,"surface-elevated":`#eceef1`,text:`#161a1f`,"text-muted":`#64748b`,"text-dimmed":`#94a3b8`,border:`#dde0e5`,"border-muted":`#f0f1f3`},dark:{primary:`#3b82f6`,neutral:`slate`,primarySource:`blue`,"primary-light":`#60a5fa`,"primary-dark":`#2563eb`,muted:`#94a3b8`,"muted-light":`#d1d5dc`,"muted-dark":`#64748b`,bg:`#121519`,surface:`#20252c`,"surface-elevated":`#303843`,text:`#f0f1f3`,"text-muted":`#94a3b8`,"text-dimmed":`#64748b`,border:`#303843`,"border-muted":`#20252c`}}}]},appearance:{type:`standard`,definedAtData:{filePathToShowToUser:`vike-vue-content/config`,fileExportPathToShowToUser:[`default`,`appearance`]},valueSerialized:{type:`js-serialized`,value:`system`}},docs:{type:`standard`,definedAtData:{filePathToShowToUser:`/pages/zh-CN/+config.ts`,fileExportPathToShowToUser:[`default`,`docs`]},valueSerialized:{type:`js-serialized`,value:{collection:`zh-CN`,contentDir:`content`,demosDir:`demos`,searchIndex:!0}}},Page:{type:`standard`,definedAtData:{filePathToShowToUser:`vike-vue-content/config`,fileExportPathToShowToUser:[`default`,`meta`,`docs`,`effect`]},valueSerialized:{type:`js-serialized`,value:Yl}},title:{type:`standard`,definedAtData:{filePathToShowToUser:`vike-vue-content/config`,fileExportPathToShowToUser:[`default`,`meta`,`docs`,`effect`]},valueSerialized:{type:`js-serialized`,value:Xl}}};export{Zl as configValuesSerialized};