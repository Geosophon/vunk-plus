// 把 vitepress 的 vp-doc.css 映射到 vike-vue-content 的正文容器上。
//
// 背景：老站的 markdown 排版并不是靠某个 css 文件"被引入"，而是靠
// @vunk/shared/vite/markdown 的 createMarkdownPlugin 给每篇 md 包了
// wrapperClasses: ['vp-doc', 'VPDoc', 'doc-content']。
// 迁移到 vike-vue-content 之后，正文容器变成 <article class="vvc-docs-page-content">，
// .vp-doc 这个宿主元素不存在了，于是整套 vp-doc 排版（108 处选择器）集体失效 ——
// 文件没丢，是挂载点丢了。
//
// 这个脚本以 vitepress 包里的 vp-doc.css 为源，把 `.vp-doc` 换成
// `article.vvc-docs-page-content`（多一个元素选择器，特异性高于
// vike-vue-content 自带的 .vvc-docs-page-content h1 等规则），产出静态 css 直接提交。
//
// 用法：node scripts/docs/build-prose-css.mjs
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..')
const source = resolve(
  root,
  'docs/node_modules/vitepress/dist/client/theme-default/styles/components/vp-doc.css',
)
const target = resolve(root, 'docs/src/styles/markdown/vp-doc.scoped.css')

if (!existsSync(source)) {
  console.error(`[build-prose-css] 找不到 vitepress 的 vp-doc.css：${source}`)
  console.error('[build-prose-css] 先确认 docs 里装了 vitepress，或调整 source 路径')
  process.exit(1)
}

const raw = readFileSync(source, 'utf8')
const scoped = raw.replace(/\.vp-doc\b/g, 'article.vvc-docs-page-content')
const hitCount = (raw.match(/\.vp-doc\b/g) || []).length

const header = `/**
 * 由 scripts/docs/build-prose-css.mjs 生成，请勿手改。
 * 源：vitepress/dist/client/theme-default/styles/components/vp-doc.css
 * 替换：.vp-doc -> article.vvc-docs-page-content（共 ${hitCount} 处）
 * 重新生成：node scripts/docs/build-prose-css.mjs
 */

`
writeFileSync(target, header + scoped, 'utf8')
console.log(`[build-prose-css] 已生成 ${target}（替换 ${hitCount} 处 .vp-doc）`)
