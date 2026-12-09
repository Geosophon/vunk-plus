import{f as e,u as t}from"./chunk-CoEif8sZ.js";import{t as n}from"./chunk-B-22CtBs.js";import{n as r}from"./chunk-vrXTh7wd.js";import{Et as i,k as a,w as o}from"./chunk-B1ThM6Rg.js";var s={prefix:Math.floor(Math.random()*1e4),current:0},c=Symbol(`elIdInjection`),l=()=>o()?a(c,s):s,u=a=>{let o=l();!e&&o===s&&n(`IdInjection`,`Looks like you are using server rendering, you must provide a id provider to ensure the hydration process to be succeed
usage: app.provide(ID_INJECTION_KEY, {
  prefix: number,
  current: number,
})`);let c=r();return t(()=>i(a)||`${c.value}-id-${o.prefix}-${o.current++}`)};export{u as n,l as r,c as t};