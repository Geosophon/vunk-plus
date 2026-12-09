const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/chunks/chunk-B0keIqmD.js","assets/chunks/chunk-9C0vUP4u.js","assets/chunks/chunk-BUmDlLRe.js","assets/chunks/chunk-DYV4aB4G.js"])))=>i.map(i=>d[i]);
import{i as e,n as t}from"./chunk-9C0vUP4u.js";import{t as n}from"./chunk-BUmDlLRe.js";import{$ as r,Dt as i,Ft as a,Jt as o,Q as s,Qt as c,Rt as l,Wt as u,X as d,Z as f,d as p,kt as m,nn as h,ot as g,pt as _,qt as v,vt as y}from"./chunk-DYV4aB4G.js";import{a as b,c as x,i as S,o as C,r as ee,s as w}from"./chunk-Dt0T7guJ.js";var te=t({default:()=>le}),T=e(n(),1),ne=`
.odf-viewer{min-height:100%;padding:28px;overflow:auto;background:var(--file-viewer-render-surface-background,#dfe5eb);box-sizing:border-box}
.odf-shell{width:min(100%,980px);margin:0 auto}
.odf-page{min-height:360px;margin:0 auto 18px;padding:42px 48px;border-radius:4px;background:#fff;box-shadow:0 16px 38px rgba(15,23,42,.12);color:#1f2937;box-sizing:border-box}
.odf-page p{margin:0 0 12px;font-size:15px;line-height:1.85;white-space:pre-wrap}
.flyfish-rtf-viewer{min-height:100%;padding:28px;overflow:auto;background:var(--file-viewer-render-surface-background,#dfe5eb);color:#1f2937;box-sizing:border-box}
.flyfish-rtf-paper{width:min(100%,900px);min-height:980px;margin:0 auto;padding:54px 62px;background:#fff;box-shadow:0 16px 38px rgba(15,23,42,.12);line-height:1.75;box-sizing:border-box}.flyfish-rtf-paper p{margin:0 0 12px}
[data-viewer-theme='dark'] .odf-viewer,[data-viewer-theme='dark'] .flyfish-rtf-viewer{color-scheme:dark;background:var(--file-viewer-render-surface-background,#0d1117);color:#e6edf3}
[data-viewer-theme='dark'] .odf-page,[data-viewer-theme='dark'] .flyfish-rtf-paper{border:1px solid rgba(139,148,158,.24);background:#161b22;color:#e6edf3;box-shadow:0 18px 44px rgba(0,0,0,.34)}
@media (prefers-color-scheme:dark){[data-viewer-theme='system'] .odf-viewer,[data-viewer-theme='system'] .flyfish-rtf-viewer{color-scheme:dark;background:var(--file-viewer-render-surface-background,#0d1117);color:#e6edf3}[data-viewer-theme='system'] .odf-page,[data-viewer-theme='system'] .flyfish-rtf-paper{border:1px solid rgba(139,148,158,.24);background:#161b22;color:#e6edf3;box-shadow:0 18px 44px rgba(0,0,0,.34)}}
@media (max-width:720px){.odf-viewer,.flyfish-rtf-viewer{padding:14px}.odf-page{padding:28px 24px}.flyfish-rtf-paper{padding:36px 28px}}
`,re=(e=document)=>{let t=e.createElement(`style`);return t.textContent=ne,t},ie=(e,t,n,r)=>{let i=document.createElement(t);return r&&(i.className=r),i.textContent=n,e.appendChild(i),i},E=e=>(e.textContent||``).replace(/\s+/g,` `).trim(),ae=async(e,t,n)=>{let r=await(await T.default.loadAsync(e)).file(`content.xml`)?.async(`text`);if(!r)throw Error(n(`word.error.missingOdfContent`));let i=new DOMParser().parseFromString(r,`application/xml`);if(i.querySelector(`parsererror`))throw Error(n(`word.error.odfXmlParseFailed`));return t===`odp`?Array.from(i.getElementsByTagName(`draw:page`)).map(e=>({blocks:Array.from(e.getElementsByTagName(`text:p`)).map(E).filter(Boolean)})):[{blocks:[...Array.from(i.getElementsByTagName(`text:h`)).map(E),...Array.from(i.getElementsByTagName(`text:p`)).map(E)].filter(Boolean)}]},oe=e=>{let t=document.createElement(`div`);t.className=`odf-viewer`;let n=document.createElement(`section`);return n.className=`odf-shell`,e.forEach(e=>{let t=document.createElement(`article`);t.className=`odf-page`,e.blocks.forEach(e=>ie(t,`p`,e)),n.appendChild(t)}),t.appendChild(n),t},se=async()=>{let e=x();if(!e)throw Error("RTF support is opt-in. Run `npx file-viewer-cli add rtf --write`, then `npx file-viewer-cli install --yes`.");let t=await e();return t.RTFJS||t.default||t},ce=async(e,t,n)=>{var r,i;let a=await se(),o=t.ownerDocument||document,s=n?.options?.docx?.externalLinkPolicy??`block`,c=n?.options?.docx?.externalResourcePolicy??`block`;(r=a.loggingEnabled)==null||r.call(a,!1);let l=await new a.Document(e,{onHyperlink:(e,t)=>ee(o,e,t,s)}).render(),u=o.createElement(`div`);u.className=`flyfish-rtf-viewer`;let d=o.createElement(`article`);return d.className=`flyfish-rtf-paper`,l.forEach(e=>d.append(S(o,e,{externalLinkPolicy:s,externalResourcePolicy:c}))),u.appendChild(d),t.replaceChildren(re(o),u),(i=n?.registerThumbnailAdapter)==null||i.call(n,{getTarget:()=>d}),{$el:t,unmount(){var e;(e=n?.registerThumbnailAdapter)==null||e.call(n,null),t.replaceChildren()}}};async function le(e,t,n,r){var i;let a=g(r?.options),o=(n||`odt`).toLowerCase();if(o===`rtf`)return ce(e,t,r);let s=await ae(e,o,a);return t.replaceChildren(re(),oe(s)),(i=r?.registerThumbnailAdapter)==null||i.call(r,{getTarget:()=>t.querySelector(`.odf-page`)||t}),{$el:t,unmount(){var e;(e=r?.registerThumbnailAdapter)==null||e.call(r,null),t.replaceChildren()}}}var ue=t({default:()=>Se}),de=`<span class="msdoc-page-break"></span>`,fe=`<p class="msdoc-paragraph"><br></p>`,D={width:794,height:1123},O=.24,k=3,pe=.15,me=`
.msdoc-stage{
  box-sizing:border-box;
  min-height:100%;
  padding:32px 24px 48px;
  background:var(--file-viewer-render-surface-background,#ececec);
  display:flex;
  flex-direction:column;
  align-items:center;
  gap:24px;
}
.msdoc-page{
  width:min(100%,794px);
  box-sizing:border-box;
}
.msdoc-page > .msdoc-root{
  box-sizing:border-box;
  width:100%;
  max-width:none;
  min-height:1123px;
  padding:clamp(24px,7%,96px) clamp(20px,6%,88px);
  background:#fff;
  border:1px solid #d9d9d9;
  box-shadow:0 1px 3px rgba(0,0,0,0.08), 0 12px 32px rgba(0,0,0,0.12);
  overflow-wrap:anywhere;
}
/* 表格不能沿用正文的 anywhere 断词，否则旧 DOC 的列宽和单元格内容会被过度压缩。 */
.msdoc-page .msdoc-table{
  display:table;
  width:auto;
  max-width:100%;
  table-layout:auto!important;
  border-collapse:collapse;
  border-spacing:0;
}
.msdoc-page .msdoc-table tbody,
.msdoc-page .msdoc-table tr{
  width:auto;
}
.msdoc-page .msdoc-cell{
  min-width:1.5em;
  padding:4px 6px;
  vertical-align:top;
  word-break:normal;
  overflow-wrap:normal;
  white-space:normal;
}
.msdoc-page .msdoc-cell .msdoc-paragraph{
  margin:0 0 4px;
  word-break:normal;
  overflow-wrap:break-word;
}
.msdoc-page .msdoc-cell .msdoc-paragraph:last-child{
  margin-bottom:0;
}
.msdoc-page .msdoc-cell span{
  white-space:normal!important;
}
.msdoc-page .msdoc-page-break{
  display:none;
}
[data-viewer-theme='dark'] .msdoc-stage{
  background:var(--file-viewer-render-surface-background,#111827);
}
[data-viewer-theme='dark'] .msdoc-page > .msdoc-root{
  color-scheme:dark;
  background:#161b22;
  border-color:rgba(139,148,158,.24);
  color:#e6edf3;
  box-shadow:0 18px 44px rgba(0,0,0,.36);
}
[data-viewer-theme='dark'] .msdoc-page > .msdoc-root span[style*='color:#000000']{
  color:#e6edf3!important;
}
[data-viewer-theme='dark'] .msdoc-page .msdoc-link{
  color:#58a6ff;
}
[data-viewer-theme='dark'] .msdoc-page .msdoc-attachment{
  border-color:rgba(139,148,158,.3);
  background:#21262d;
  color:#58a6ff;
}
@media (prefers-color-scheme:dark){
  [data-viewer-theme='system'] .msdoc-stage{
    background:var(--file-viewer-render-surface-background,#111827);
  }
  [data-viewer-theme='system'] .msdoc-page > .msdoc-root{
    color-scheme:dark;
    background:#161b22;
    border-color:rgba(139,148,158,.24);
    color:#e6edf3;
    box-shadow:0 18px 44px rgba(0,0,0,.36);
  }
  [data-viewer-theme='system'] .msdoc-page > .msdoc-root span[style*='color:#000000']{
    color:#e6edf3!important;
  }
  [data-viewer-theme='system'] .msdoc-page .msdoc-link{
    color:#58a6ff;
  }
  [data-viewer-theme='system'] .msdoc-page .msdoc-attachment{
    border-color:rgba(139,148,158,.3);
    background:#21262d;
    color:#58a6ff;
  }
}
@media (max-width: 860px){
  .msdoc-stage{
    padding:16px 12px 24px;
    gap:16px;
  }
  .msdoc-page{
    width:100%;
  }
  .msdoc-page > .msdoc-root{
    min-height:auto;
    padding:24px 20px;
    box-shadow:none;
  }
}
`,he=`
.msdoc-zoom-viewer{
  box-sizing:border-box;
  height:100%;
  overflow:auto;
  background:var(--file-viewer-render-surface-background,#ececec);
}
[data-viewer-theme='dark'] .msdoc-zoom-viewer{
  background:var(--file-viewer-render-surface-background,#111827);
}
@media (prefers-color-scheme:dark){
  [data-viewer-theme='system'] .msdoc-zoom-viewer{
    background:var(--file-viewer-render-surface-background,#111827);
  }
}
.msdoc-zoom-viewer .msdoc-stage{
  min-width:max-content;
}
.msdoc-zoom-viewer .msdoc-page{
  position:relative;
  max-width:none;
  overflow:visible;
}
.msdoc-zoom-viewer .msdoc-page > .msdoc-root{
  position:absolute;
  top:0;
  left:50%;
  width:${D.width}px;
  max-width:none;
  margin:0;
  transform-origin:top center;
}
`,ge=e=>e.ownerDocument.defaultView;function _e(e){return e.replace(/<(p|table|section)([^>]*?)style="([^"]*?\bbreak-before\s*:\s*page;?[^"]*?)"([^>]*)>/gi,e=>`${de}${e}`)}function ve(e){return`<div class="msdoc-stage">${_e(e).split(de).map(e=>`<section class="msdoc-page"><div class="msdoc-root">${e||fe}</div></section>`).join(``)}</div>`}function ye(e){let t=e.cloneNode(!0);return t.classList.remove(`msdoc-zoom-viewer`),t.querySelectorAll(`style[data-msdoc-zoom]`).forEach(e=>e.remove()),t.querySelectorAll(`.msdoc-stage, .msdoc-page, .msdoc-root`).forEach(e=>{e.style.height=`auto`,e.style.maxHeight=`none`,e.style.overflow=`visible`,e.style.transform=`none`}),t.querySelectorAll(`.msdoc-page`).forEach((e,t)=>{e.dataset.viewerPrintPageIndex=String(t),d(e,D,{heightMode:`min`}),e.style.position=`relative`,e.style.width=s(D.width),e.style.maxWidth=`none`,e.style.margin=`0 auto 18px`;let n=e.querySelector(`.msdoc-root`);n&&(n.style.position=`relative`,n.style.top=`auto`,n.style.left=`auto`,n.style.width=s(D.width),n.style.maxWidth=`none`,n.style.minHeight=s(D.height),n.style.height=`auto`,n.style.transform=`none`,n.style.transformOrigin=`top left`,n.style.boxShadow=`none`,n.style.border=`0`,n.style.overflow=`visible`)}),t.innerHTML}function be(){return f({selector:`.viewer-export-content .msdoc-page`,width:D.width,height:D.height,heightMode:`min`})}function xe(e){let t=Array.from(e.querySelectorAll(`.msdoc-page`));if(!t.length)return()=>{};e.classList.add(`msdoc-zoom-viewer`);let n=ge(e),r=n?.ResizeObserver,o=e.ownerDocument.createElement(`style`);o.dataset.msdocZoom=`true`,o.textContent=he,e.prepend(o);let s=m(),c=0,u=1,d=1,f=1,p=e=>Math.min(k,Math.max(O,Number(e.toFixed(2)))),h=()=>{let n=d,r=f,i=!1;t.forEach(t=>{let a=t.querySelector(`.msdoc-root`);if(!a)return;let o=a.offsetWidth||D.width,s=Math.max(a.scrollHeight,a.offsetHeight,D.height),c=Math.max(e.clientWidth-48,120),l=Math.min(1,Math.max(O,c/o)),d=p(l*u);i||=(n=d,r=l,!0),a.style.transform=`translateX(-50%) scale(${d})`,t.style.width=`${Math.ceil(Math.max(o*d,120))}px`,t.style.height=`${Math.ceil(s*d)}px`}),i&&(d=n,f=r,s.emit())},g=()=>{n?(n.cancelAnimationFrame(c),c=n.requestAnimationFrame(()=>{h()})):h()},_=()=>({scale:d,label:`${Math.round(d*100)}%`,canZoomIn:d<k,canZoomOut:d>O,canReset:u!==1,minScale:O,maxScale:k}),v=e=>(u=Math.min(6,Math.max(.2,Number(e.toFixed(2)))),n?.cancelAnimationFrame(c),h(),_()),y=e=>v(e/Math.max(f,.01)),b=()=>({width:t[0]?.querySelector(`.msdoc-root`)?.offsetWidth||D.width,height:D.height}),x=t=>{let n=b(),r=t.mode===`auto`?`width`:t.mode,a=i({mode:r,viewportWidth:Math.max(1,t.viewportWidth||e.clientWidth||0),viewportHeight:Math.max(1,t.viewportHeight||e.clientHeight||0),contentWidth:n.width,contentHeight:n.height,currentScale:d,minScale:t.minScale??O,maxScale:t.maxScale??k});if(!a)return{applied:!1,mode:t.mode,resize:t.resize,source:t.source,reason:`unmeasurable`,provider:`zoom`};let o=y(a);return{applied:!0,mode:t.mode,resize:t.resize,scale:o.scale,source:t.source,provider:`zoom`}};e.dataset.viewerZoomProvider=`doc`,a(e,{zoomIn:()=>v((d+pe)/Math.max(f,.01)),zoomOut:()=>v((d-pe)/Math.max(f,.01)),resetZoom:()=>v(1),setZoom:y,fit:x,getState:_,subscribe:s.subscribe});let S=r?new r(g):null;return S?.observe(e),t.forEach(e=>{let t=e.querySelector(`.msdoc-root`);t&&S?.observe(t)}),h(),()=>{n?.cancelAnimationFrame(c),S?.disconnect(),l(e),o.remove(),e.classList.remove(`msdoc-zoom-viewer`)}}async function Se(e,t,n){var r,i;let a=await b(e,{renderOptions:{reviewMode:n?.options?.docx?.reviewMode??`all`,css:`${w()}\n${me}`,externalLinkPolicy:n?.options?.docx?.externalLinkPolicy??`block`,externalResourcePolicy:n?.options?.docx?.externalResourcePolicy??`block`}}),o=t.ownerDocument.defaultView;if(!o)throw Error(`The DOC target must belong to a browser document`);let s=t.ownerDocument.createElement(`style`);s.dataset.msdoc=``,s.textContent=a.css;let c=t.ownerDocument.createElement(`div`);c.append(C(ve(a.html),o)),t.replaceChildren(s,...Array.from(c.childNodes));let l=xe(t);return(r=n?.registerExportAdapter)==null||r.call(n,{includeDocumentStyles:!1,getPrintMaskPages:()=>Array.from(t.querySelectorAll(`.msdoc-page`)),printStyle:be,toHtml:()=>ye(t)}),(i=n?.registerThumbnailAdapter)==null||i.call(n,{getTarget:()=>t.querySelector(`.msdoc-page`)||t}),{$el:t,unmount(){var e,r;(e=n?.registerExportAdapter)==null||e.call(n,null),(r=n?.registerThumbnailAdapter)==null||r.call(n,null),l(),t.replaceChildren()}}}var A=new WeakMap,j=e=>Number.parseFloat(e)||0;function Ce(e){let t=e.ownerDocument.defaultView;if(!t)return;let n=e.getBoundingClientRect(),r=t.getComputedStyle(e),i=j(r.width)+(r.boxSizing===`border-box`?0:j(r.paddingLeft)+j(r.paddingRight)+j(r.borderLeftWidth)+j(r.borderRightWidth)),a=i?n.width/i:0;if(!(!Number.isFinite(a)||a<=0))for(let n of e.querySelectorAll(`[data-docx-anchor-horizontal="column"], [data-docx-anchor-horizontal="margin"]`)){let r=n.closest(`[data-docx-anchor-context="paragraph"]`);if(!r||n.offsetParent!==r||t.getComputedStyle(n).position!==`absolute`||!n.style.left||r.closest(`td, th`))continue;let i=n.dataset.docxAnchorHorizontal===`margin`?e:r.closest(`article, header, footer`);if(!i||!e.contains(i)&&i!==e)continue;let o=t.getComputedStyle(i),s=i.getBoundingClientRect().left+(j(o.borderLeftWidth)+j(o.paddingLeft))*a,c=t.getComputedStyle(r),l=r.getBoundingClientRect();if(i!==e){let e=j(o.columnCount),t=j(o.columnWidth);if(e>1||t>0){let n=o.columnGap===`normal`?j(o.fontSize):j(o.columnGap),r=i.clientWidth-j(o.paddingLeft)-j(o.paddingRight),u=e>0?e:Math.max(1,Math.floor((r+n)/(t+n))),d=(r+n)/u;if(d>0){let e=(l.left-s)/a-j(c.marginLeft);s+=Math.round(e/d)*d*a}}}let u=l.left+j(c.borderLeftWidth)*a,d=(s-u)/a;if(!Number.isFinite(d))continue;let f=A.get(n)??n.style.left;A.set(n,f),n.style.left=Math.abs(d)<.01?f:`calc(${f} + ${d.toFixed(4)}px)`}}var we=t({applyDocxExternalLinkPolicy:()=>W,applyDocxPageBackgroundImage:()=>Be,createDocxOptions:()=>Ge,default:()=>tt,isMissingDocxHeaderFooterRootError:()=>R,renderDocxWithHeaderFooterFallback:()=>z,resolveDocxPageBackgroundImage:()=>U}),M={width:794,height:1123},Te=new Set([`file:`,`about:`,`data:`]),N=.24,P=3,F=.15,Ee=20555,De=`http://schemas.openxmlformats.org/wordprocessingml/2006/main`,Oe=`http://schemas.openxmlformats.org/officeDocument/2006/relationships`,ke=`http://schemas.openxmlformats.org/package/2006/relationships`,Ae=`urn:schemas-microsoft-com:vml`,I=`word/document.xml`,je=`word/_rels/document.xml.rels`,L=`docx-page-background`,Me={bmp:`image/bmp`,gif:`image/gif`,jpeg:`image/jpeg`,jpg:`image/jpeg`,png:`image/png`,svg:`image/svg+xml`,tif:`image/tiff`,tiff:`image/tiff`,webp:`image/webp`},Ne=e=>{let t=typeof e.renderAsync==`function`?e:e.default;if(!t||typeof t.renderAsync!=`function`)throw TypeError(`@file-viewer/docx did not expose a compatible renderAsync function.`);return t},Pe=(()=>{let e={module:null,async load(){return this.module||=h(()=>import(`./chunk-B0keIqmD.js`),__vite__mapDeps([0,1,2,3])),this.module}};return async()=>Ne(await e.load())})(),R=e=>e instanceof Error&&/(?:undefined|null).*children|children.*(?:undefined|null)/i.test(e.message)&&/renderHeaderFooter/i.test(e.stack||``),z=async(e,t,n,r)=>{try{return await e(t,n,void 0,r),!1}catch(i){if(!R(i))throw i;return n.replaceChildren(),await e(t,n,void 0,{...r,renderHeaders:!1,renderFooters:!1}),!0}},Fe=(e,t)=>{if((e.byteLength>=4?new DataView(e).getUint16(0,!1):0)!==Ee)throw Error(g(t?.options)(`word.error.invalidDocx`))},B=e=>e.ownerDocument.defaultView,Ie=e=>new((B(e)?.DOMParser)??globalThis.DOMParser),Le=e=>{let t=[e.ownerDocument.URL,B(e)?.location?.href,globalThis.location?.href].filter(Boolean);for(let e of t)try{return new URL(e).protocol}catch{}return``},V=(e,t,n)=>{let r=Array.from(e.getElementsByTagNameNS(t,n));return r.length?r:Array.from(e.getElementsByTagName(`*`)).filter(e=>e.localName===n)},H=(e,t)=>{let n=t.parseFromString(e,`application/xml`);return V(n,`http://www.mozilla.org/newlayout/xml/parsererror.xml`,`parsererror`).length?null:n},Re=(e,t)=>{let n=t.startsWith(`/`)?[]:e.split(`/`).slice(0,-1);return t.replace(/^\/+/,``).split(`/`).forEach(e=>{e&&e!==`.`&&(e===`..`?n.pop():n.push(e))}),n.join(`/`)},ze=e=>Me[e.split(`.`).pop()?.toLowerCase()||``],U=async(e,t=()=>new DOMParser)=>{try{let n=await T.default.loadAsync(e),r=n.file(I),i=n.file(je);if(!r||!i)return;let a=t(),o=H(await r.async(`string`),a),s=H(await i.async(`string`),a);if(!o||!s)return;let c=V(o,De,`background`)[0],l=c&&V(c,Ae,`fill`)[0],u=l?.getAttributeNS(Oe,`id`)||l?.getAttribute(`r:id`);if(!u)return;let d=V(s,ke,`Relationship`).find(e=>e.getAttribute(`Id`)===u),f=d?.getAttribute(`Target`);if(!f||d?.getAttribute(`TargetMode`)===`External`)return;let p=Re(I,f),m=ze(p),h=n.file(p)||n.file(decodeURIComponent(p));return!m||!h?void 0:`data:${m};base64,${await h.async(`base64`)}`}catch{return}},Be=(e,t)=>{if(!t)return 0;let n=0;return e.querySelectorAll(`section.docx`).forEach(r=>{let i=Array.from(r.children).find(e=>e.classList.contains(L)),a=i||e.ownerDocument.createElement(`div`);a.className=L,a.setAttribute(`aria-hidden`,`true`),a.style.backgroundImage=`url("${t}")`,i||r.prepend(a),n+=1}),n},Ve=(e,t)=>t?.worker===!1?!1:t?.worker===!0||!!((B(e)?.Worker??globalThis.Worker)&&t?.workerUrl&&!Te.has(Le(e))),He=e=>{let t=B(e)?.matchMedia??globalThis.matchMedia;return typeof t==`function`&&t(`(prefers-color-scheme: dark)`).matches},Ue=(e,t,n)=>{if(n?.darkMode!==void 0)return n.darkMode;let r=p(t?.options?.theme);return r===`dark`||r!==`light`&&He(e)},We=(e,t)=>!e||t?e:/[?&]file-viewer-docx=[^&#]*/.test(e)?e.replace(/([?&])file-viewer-docx=[^&#]*/,`$1file-viewer-docx=${u}`):`${e}${e.includes(`?`)?`&`:`?`}file-viewer-docx=${u}`,W=(e,t)=>{if(t===`allow`)return 0;let n=0;return e.querySelectorAll(`a[href]`).forEach(e=>{let t=e.getAttribute(`href`);t&&!t.startsWith(`#`)&&(e.hasAttribute(`data-docx-external-href`)||e.setAttribute(`data-docx-external-href`,t),e.removeAttribute(`href`),e.setAttribute(`aria-disabled`,`true`),n+=1)}),n},Ge=(e,t,n)=>{let r=t?.options?.docx,i=c(e.ownerDocument),a=Ve(e,r),s=r?.visualPagination===!0,l=Ue(e,t,r),u=e=>{(e.phase===`render`||e.phase===`layout`||e.phase===`done`)&&n()},d=r?.externalLinkPolicy??`block`,f=r?.externalResourcePolicy??`block`,p={useWorker:a,reviewMode:r?.reviewMode??`all`,breakPages:!0,fixedPageHeight:s,ignoreLastRenderedPageBreak:r?.ignoreLastRenderedPageBreak??!s,externalLinkPolicy:d,externalResourcePolicy:f,darkMode:l,progress:t=>{(t.phase===`render`||t.phase===`layout`||t.phase===`done`)&&W(e,d),u(t)}};return a&&(p.workerUrl=We(o(r,i),!!r?.workerUrl),p.workerJsZipUrl=We(v(r,i),!!r?.workerJsZipUrl)),r?.workerTimeout!==void 0&&(p.workerTimeout=r.workerTimeout),r?.renderPageBatchSize===void 0?r?.progressive===!1&&(p.renderPageBatchSize=2**53-1):p.renderPageBatchSize=r.renderPageBatchSize,r?.renderYieldEveryMs!==void 0&&(p.renderYieldEveryMs=r.renderYieldEveryMs),r?.strictWordCompatibility!==void 0&&(p.strictWordCompatibility=r.strictWordCompatibility),r?.paginationTolerance!==void 0&&(p.paginationTolerance=r.paginationTolerance),r?.maxDynamicPaginationPasses!==void 0&&(p.maxDynamicPaginationPasses=r.maxDynamicPaginationPasses),r?.awaitLayout!==void 0&&(p.awaitLayout=r.awaitLayout),r?.preserveComplexFieldResults!==void 0&&(p.preserveComplexFieldResults=r.preserveComplexFieldResults),r?.updatePageReferences!==void 0&&(p.updatePageReferences=r.updatePageReferences),r?.hideWebHiddenContent!==void 0&&(p.hideWebHiddenContent=r.hideWebHiddenContent),p},Ke=(e,t)=>{let n=B(t)?.HTMLElement;return n?e instanceof n:e instanceof HTMLElement},qe=`
/* This component has no review balloon rail, so keep all-markup deletions readable inline. */
.docx-fit-viewer [data-docx-review-enabled="true"][data-docx-review-mode="all"] del[data-docx-change-kind]{display:inline!important;width:auto!important;max-width:none!important;height:auto!important;overflow:visible!important;line-height:inherit!important;color:var(--docx-review-color,#c2410c);text-decoration:line-through;text-decoration-color:var(--docx-review-color,#c2410c)}
.docx-fit-viewer {
  box-sizing: border-box;
  height: 100%;
  overflow: auto;
  background: var(--file-viewer-render-surface-background, #ececec);
  color-scheme: light;
}
.docx-fit-viewer[data-docx-dark-mode='true'] {
  background: var(--file-viewer-render-surface-background, #242424);
  color-scheme: dark;
}
.docx-fit-viewer .docx-wrapper {
  box-sizing: border-box;
  min-width: 0 !important;
  width: 100% !important;
  padding: 24px 14px 40px !important;
  background: var(--file-viewer-render-surface-background, #e7e9ec) !important;
}
.docx-fit-viewer[data-docx-dark-mode='true'] .docx-wrapper {
  background: var(--file-viewer-render-surface-background, #242424) !important;
}
.docx-fit-viewer .docx-page-frame {
  position: relative;
  width: 100%;
  min-width: 0;
  margin: 0 auto 24px;
  overflow: visible;
}
.docx-fit-viewer .docx-flow-frame {
  position: relative;
  width: 100%;
  min-width: 0;
  margin: 0 auto 28px;
  overflow: visible;
}
.docx-fit-viewer .docx-page-frame > section.docx,
.docx-fit-viewer .docx-flow-frame > section.docx {
  position: absolute;
  top: 0;
  left: 50%;
  margin: 0 !important;
  background: #ffffff !important;
  box-shadow: 0 2px 14px rgba(25, 35, 48, 0.18);
  box-sizing: border-box;
  overflow: hidden;
  transform-origin: top center;
}
.docx-fit-viewer .docx-page-background {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background-position: center;
  background-repeat: no-repeat;
  background-size: 100% 100%;
}
.docx-fit-viewer[data-docx-dark-mode='true'] .docx-page-frame > section.docx,
.docx-fit-viewer[data-docx-dark-mode='true'] .docx-flow-frame > section.docx {
  background: rgb(51, 51, 51) !important;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.8);
  outline: 1px solid rgba(255, 255, 255, 0.15);
  outline-offset: -1px;
}
.docx-fit-viewer .docx-flow-frame > section.docx {
  height: auto !important;
  min-height: var(--docx-page-height, auto) !important;
  overflow: visible !important;
}
.docx-fit-viewer .docx-page-frame > section.docx > article,
.docx-fit-viewer .docx-flow-frame > section.docx > article {
  position: relative;
  z-index: 1;
}
`;function Je(e){let t=e.ownerDocument.createElement(`style`);return t.textContent=qe,e.prepend(t),t}function Ye(e,t){let n=e.querySelector(`.docx-wrapper`);return n?Array.from(n.children).flatMap(n=>{if(!Ke(n,e)||!n.matches(`section.docx`))return[];let r=e.ownerDocument.createElement(`div`);return r.className=t?`docx-page-frame`:`docx-flow-frame`,n.before(r),r.appendChild(n),[r]}):[]}function Xe(e,t){e.classList.add(`docx-fit-viewer`);let n=Je(e),o=t?.options?.docx?.visualPagination===!0,s=Ye(e,o),c=B(e),u=c?.ResizeObserver,d=0,f=1,p=1,h=1,g=m(),_=e=>Math.min(P,Math.max(N,Number(e.toFixed(2)))),v=()=>{let t=p,n=h,r=!1;s.forEach(i=>{let a=i.firstElementChild;if(!Ke(a,e))return;a.style.transform=`translateX(-50%)`,Ce(a);let s=a.offsetWidth,c=o?a.offsetHeight:Math.max(a.scrollHeight,a.offsetHeight);if(!s||!c)return;let l=Math.max(e.clientWidth-28,120),u=Math.min(1,Math.max(N,l/s)),d=_(u*f);r||=(t=d,n=u,!0),a.style.transform=`translateX(-50%) scale(${d})`,i.style.width=`${Math.ceil(Math.max(s*d,e.clientWidth-28,120))}px`,i.style.maxWidth=`none`,i.style.height=`${Math.ceil(c*d)}px`}),r&&(p=t,h=n,g.emit())},y=()=>{c?(c.cancelAnimationFrame(d),d=c.requestAnimationFrame(()=>{v()})):v()},b=()=>({scale:p,label:`${Math.round(p*100)}%`,canZoomIn:p<P,canZoomOut:p>N,canReset:f!==1,minScale:N,maxScale:P}),x=e=>(f=Math.min(6,Math.max(.2,Number(e.toFixed(2)))),c?.cancelAnimationFrame(d),v(),b()),S=e=>x(e/Math.max(h,.01)),C=()=>{for(let e of s){let t=G(e);if(!t)continue;let n=r(t,M);return{width:t.offsetWidth||n.width||M.width,height:K(e)?M.height:t.offsetHeight||n.height||M.height}}return null},ee=t=>{let n=C();if(!n)return{applied:!1,mode:t.mode,resize:t.resize,source:t.source,reason:`unmeasurable`,provider:`zoom`};let r=t.mode===`auto`?`width`:t.mode,a=i({mode:r,viewportWidth:Math.max(1,t.viewportWidth||e.clientWidth||0),viewportHeight:Math.max(1,t.viewportHeight||e.clientHeight||0),contentWidth:n.width,contentHeight:n.height,currentScale:p,minScale:t.minScale??N,maxScale:t.maxScale??P});if(!a)return{applied:!1,mode:t.mode,resize:t.resize,source:t.source,reason:`unmeasurable`,provider:`zoom`};let o=S(a);return{applied:!0,mode:t.mode,resize:t.resize,scale:o.scale,source:t.source,provider:`zoom`}};e.dataset.viewerZoomProvider=`docx`,a(e,{zoomIn:()=>x((p+F)/Math.max(h,.01)),zoomOut:()=>x((p-F)/Math.max(h,.01)),resetZoom:()=>x(1),setZoom:S,fit:ee,getState:b,subscribe:g.subscribe});let w=u?new u(y):null;return w?.observe(e),s.forEach(e=>{let t=G(e);t&&w?.observe(t)}),v(),()=>{c?.cancelAnimationFrame(d),w?.disconnect(),l(e),n.remove(),e.classList.remove(`docx-fit-viewer`)}}function G(e){let t=e.firstElementChild,n=e.ownerDocument.defaultView?.HTMLElement;return n&&t instanceof n?t:null}function K(e){return!!e?.classList.contains(`docx-flow-frame`)}function q(e){return!!e?.classList.contains(`docx-canvas-sheet`)}function Ze(e){let t=e?G(e):null;if(!t)return M;let n=r(t,M);return K(e)?{width:n.width,height:Math.max(t.scrollHeight||0,t.offsetHeight||0,M.height)}:n}function Qe(e,t){var n;if(q(e)){d(e,t),(n=e.dataset).viewerPrintPageIndex||(n.viewerPrintPageIndex=`0`),e.classList.remove(`docx-canvas-sheet-pending`,`docx-canvas-sheet-virtualized`),e.style.position=`relative`,e.style.contain=`none`,e.style.margin=`0 auto 18px`,e.style.boxShadow=`none`;return}let r=K(e),i=s(t.width),a=s(t.height);d(e,t,{heightMode:r?`min`:`fixed`}),e.style.margin=`0 auto 18px`;let o=G(e);o&&(o.style.position=`relative`,o.style.top=`auto`,o.style.left=`auto`,o.style.width=i,o.style.maxWidth=`none`,o.style.minHeight=r?`0`:a,o.style.height=r?`auto`:a,o.style.margin=`0 auto`,o.style.transform=`none`,o.style.transformOrigin=`top left`,o.style.overflow=r?`visible`:`hidden`,o.style.boxShadow=`none`)}function $e(e){let t=e.querySelector(`.docx-page-frame, .docx-flow-frame, .docx-canvas-sheet`),n=Ze(t||void 0),r=q(t||void 0)?`.viewer-export-content .docx-canvas-sheet`:t?.classList.contains(`docx-flow-frame`)?`.viewer-export-content .docx-flow-frame`:`.viewer-export-content .docx-page-frame`;return f({selector:r,width:n.width,height:t?.classList.contains(`docx-flow-frame`)?M.height:n.height,heightMode:t?.classList.contains(`docx-flow-frame`)?`min`:`fixed`})}async function et(e){let t=B(e),n=!!e.querySelector(`.docx-canvas-sheet`),r=t?.__docxCanvasMaterializeAllPages,i=!1;n&&typeof r==`function`&&(await r.call(t,`file-viewer-print-snapshot`),await y(t),i=!0);try{let t=`.docx-page-frame, .docx-flow-frame, .docx-canvas-sheet`,n=Array.from(e.querySelectorAll(t)),r=e.cloneNode(!0);_(e,r);let i=e.ownerDocument.createElement(`div`);i.className=`docx-print-document`;let a=Array.from(r.querySelectorAll(`style`)).filter(e=>!e.textContent?.includes(`.docx-fit-viewer`)).map(e=>e.outerHTML).join(``);return r.querySelectorAll(t).forEach((e,t)=>{e.dataset.viewerPrintPageIndex=String(t),Qe(e,Ze(n[t])),i.appendChild(e.cloneNode(!0))}),i.childElementCount?`${a}${i.outerHTML}`:r.innerHTML}finally{if(i&&t){let n=e.ownerDocument.createEvent(`Event`);n.initEvent(`afterprint`,!1,!1),t.dispatchEvent(n)}}}async function tt(e,t,n){var r,i;Fe(e,n),t.replaceChildren();let a=!1,o=()=>{var e;a||(a=!0,(e=n?.onProgressiveRender)==null||e.call(n))},s=Ge(t,n,o),[{defaultOptions:c,renderAsync:l},u]=await Promise.all([Pe(),U(e,()=>Ie(t))]);t.dataset.docxWorker=s.useWorker?`self`:`false`,t.dataset.docxDarkMode=s.darkMode?`true`:`false`;let d=await z(l,e,t,{...c,...s});W(t,s.externalLinkPolicy),t.dataset.docxHeaderFooterFallback=d?`true`:`false`,t.dataset.docxPageBackground=Be(t,u)>0?`true`:`false`,o();let f=Xe(t,n);return(r=n?.registerExportAdapter)==null||r.call(n,{includeDocumentStyles:!1,getPrintMaskPages:()=>Array.from(t.querySelectorAll(`.docx-page-frame, .docx-flow-frame, .docx-canvas-sheet`)),beforeSnapshot:()=>{let e=B(t);e&&e.dispatchEvent(new e.Event(`resize`))},printStyle:()=>$e(t),toHtml:()=>et(t)}),(i=n?.registerThumbnailAdapter)==null||i.call(n,{getTarget:()=>t.querySelector(`.docx-page-frame, .docx-flow-frame, .docx-canvas-sheet`)||t}),{$el:t,unmount(){var e,r;(e=n?.registerExportAdapter)==null||e.call(n,null),(r=n?.registerThumbnailAdapter)==null||r.call(n,null),f(),delete t.dataset.docxWorker,delete t.dataset.docxDarkMode,delete t.dataset.docxHeaderFooterFallback,delete t.dataset.docxPageBackground,t.replaceChildren()}}}var nt=t({convertWordMlToDocx:()=>st,decodeWordMlBytes:()=>$}),J=`http://schemas.microsoft.com/office/word/2003/wordml`,Y=`http://schemas.openxmlformats.org/wordprocessingml/2006/main`,X=`http://schemas.openxmlformats.org/officeDocument/2006/relationships`,Z=`http://schemas.openxmlformats.org/package/2006/relationships`,Q=`http://schemas.openxmlformats.org/package/2006/content-types`,rt=`http://schemas.microsoft.com/office/word/2003/auxHint`,it=`urn:schemas-microsoft-com:vml`,at=`http://www.w3.org/2000/xmlns/`,ot={"h-ansi":`hAnsi`,fareast:`eastAsia`,"b-cs":`bCs`,"i-cs":`iCs`,"sz-cs":`szCs`,"lang-cs":`lang`,"panose-1":`panose1`,"line-rule":`lineRule`,"line-pitch":`linePitch`,"char-space":`charSpace`,"hanging-chars":`hangingChars`,"first-line":`firstLine`,"first-line-chars":`firstLineChars`,"left-chars":`leftChars`,"right-chars":`rightChars`};function $(e){let t=new Uint8Array(e),n=t[0]===255&&t[1]===254||t[0]===60&&t[1]===0,r=t[0]===254&&t[1]===255||t[0]===0&&t[1]===60;return new TextDecoder(n?`utf-16le`:r?`utf-16be`:`utf-8`).decode(t)}async function st(e,t){let n=$(e);if(/<!DOCTYPE\b|<!ENTITY\b/i.test(n))throw Error(`Word 2003 XML must not contain a DTD or entity declarations.`);let r=t.ownerDocument.defaultView,i=r?.DOMParser??globalThis.DOMParser,a=r?.XMLSerializer??globalThis.XMLSerializer,o=new i().parseFromString(n,`application/xml`);if(o.getElementsByTagName(`parsererror`).length||o.documentElement.localName!==`wordDocument`||o.documentElement.namespaceURI!==J)throw Error(`Invalid Word 2003 XML document.`);let s=Array.from(o.documentElement.children).find(e=>e.namespaceURI===J&&e.localName===`body`);if(!s)throw Error(`Word 2003 XML document has no body.`);let c=new T.default,l=new a,u=[],d=new Map;for(let e of Array.from(o.getElementsByTagNameNS(J,`binData`))){let t=e.getAttributeNS(J,`name`)||``;if(d.has(t))continue;let n=/\.(png|jpe?g|gif|bmp|tiff?|emf|wmf)$/i.exec(t)?.[1].toLowerCase(),r=e.textContent?.replace(/\s/g,``)||``;if(t&&n&&/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(r)&&r){let e=`media/image${d.size+1}.${n}`;d.set(t,{path:e,bytes:r}),c.file(`word/${e}`,r,{base64:!0})}}let f=e=>{let t=o.implementation.createDocument(Y,`w:${e}`,null);return t.documentElement.setAttributeNS(at,`xmlns:r`,X),t},p=e=>`<?xml version="1.0" encoding="UTF-8"?>${l.serializeToString(e)}`,m=new Map;function h(e,t,n){let r=m.get(e);r||(r=o.implementation.createDocument(Z,`Relationships`,null),m.set(e,r));let i=`rId${r.documentElement.children.length+1}`,a=r.createElementNS(Z,`Relationship`);return a.setAttribute(`Id`,i),a.setAttribute(`Type`,`${X}/${t}`),a.setAttribute(`Target`,n),r.documentElement.appendChild(a),i}let g=0,_=0;function v(e,t,n,r=0){if(r>256)throw Error(`Word 2003 XML nesting is too deep.`);let i=t.ownerDocument;if(e.nodeType===3||e.nodeType===4){t.appendChild(i.createTextNode(e.textContent||``));return}if(e.nodeType!==1)return;let a=e,o=a.namespaceURI===J;if(o&&a.localName===`binData`)return;if(a.namespaceURI===rt){for(let e of Array.from(a.childNodes))v(e,t,n,r+1);return}if(o&&(a.localName===`hdr`||a.localName===`ftr`)&&t.localName===`sectPr`){let e=a.localName===`hdr`,o=`${e?`header`:`footer`}${e?++g:++_}.xml`,s=f(e?`hdr`:`ftr`);for(let e of Array.from(a.childNodes))v(e,s.documentElement,o,r+1);c.file(`word/${o}`,p(s)),u.push([`/word/${o}`,`application/vnd.openxmlformats-officedocument.wordprocessingml.${e?`header`:`footer`}+xml`]);let l=i.createElementNS(Y,`w:${e?`header`:`footer`}Reference`),d=a.getAttributeNS(J,`type`);l.setAttributeNS(Y,`w:type`,d===`first`||d===`even`?d:`default`),l.setAttributeNS(X,`r:id`,h(n,e?`header`:`footer`,o)),t.appendChild(l);return}let s=o?Y:a.namespaceURI,l=o&&ot[a.localName]||a.localName,m=o?`w:${l}`:a.nodeName,y=i.createElementNS(s,m);for(let e of Array.from(a.attributes)){if(e.namespaceURI===at||s===it&&(l===`imagedata`||l===`fill`)&&(e.localName===`src`||e.localName===`href`))continue;let t=e.namespaceURI===J,n=t&&ot[e.localName]||e.localName,r=e.value;t&&n===`hint`&&r===`fareast`&&(r=`eastAsia`),o&&l===`fldChar`&&t&&n===`fldCharType`&&r===`start`&&(r=`begin`),y.setAttributeNS(t?Y:e.namespaceURI,t?`w:${n}`:e.name,r)}if(s===it&&(l===`imagedata`||l===`fill`)){let e=d.get(a.getAttribute(`src`)||``);e&&y.setAttributeNS(X,`r:id`,h(n,`image`,e.path))}t.appendChild(y);for(let e of Array.from(a.childNodes))v(e,y,n,r+1)}let y=f(`document`),b=y.createElementNS(Y,`w:body`);y.documentElement.appendChild(b);for(let e of Array.from(s.childNodes))v(e,b,`document.xml`);for(let e of Array.from(b.children)){if(e.localName!==`sectPr`||e===b.lastElementChild)continue;let t=e.previousElementSibling;t&&t.localName===`p`||(t=y.createElementNS(Y,`w:p`),b.insertBefore(t,e));let n=Array.from(t.children).find(e=>e.localName===`pPr`);n||(n=y.createElementNS(Y,`w:pPr`),t.insertBefore(n,t.firstChild)),n.appendChild(e)}c.file(`word/document.xml`,p(y)),u.push([`/word/document.xml`,`application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml`]);for(let[e,t,n,r]of[[`styles`,`styles`,`styles.xml`,`styles`],[`fonts`,`fonts`,`fontTable.xml`,`fontTable`],[`docPr`,`settings`,`settings.xml`,`settings`]]){let i=Array.from(o.documentElement.children).find(t=>t.namespaceURI===J&&t.localName===e);if(!i)continue;let a=f(t);for(let e of Array.from(i.childNodes))v(e,a.documentElement,n);c.file(`word/${n}`,p(a)),h(`document.xml`,r,n),u.push([`/word/${n}`,`application/vnd.openxmlformats-officedocument.wordprocessingml.${r}+xml`])}for(let[e,t]of m)c.file(`word/_rels/${e}.rels`,p(t));let x=o.implementation.createDocument(Z,`Relationships`,null),S=x.createElementNS(Z,`Relationship`);for(let[e,t]of[[`Id`,`rId1`],[`Type`,`${X}/officeDocument`],[`Target`,`word/document.xml`]])S.setAttribute(e,t);x.documentElement.appendChild(S),c.file(`_rels/.rels`,p(x));let C=o.implementation.createDocument(Q,`Types`,null);for(let[e,t]of[[`rels`,`application/vnd.openxmlformats-package.relationships+xml`],[`xml`,`application/xml`],...Object.entries({png:`image/png`,jpg:`image/jpeg`,jpeg:`image/jpeg`,gif:`image/gif`,bmp:`image/bmp`,tif:`image/tiff`,tiff:`image/tiff`,emf:`image/x-emf`,wmf:`image/x-wmf`})]){let n=C.createElementNS(Q,`Default`);n.setAttribute(`Extension`,e),n.setAttribute(`ContentType`,t),C.documentElement.appendChild(n)}for(let[e,t]of u){let n=C.createElementNS(Q,`Override`);n.setAttribute(`PartName`,e),n.setAttribute(`ContentType`,t),C.documentElement.appendChild(n)}return c.file(`[Content_Types].xml`,p(C)),c.generateAsync({type:`arraybuffer`})}export{te as i,we as n,ue as r,nt as t};