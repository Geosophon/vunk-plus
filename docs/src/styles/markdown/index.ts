import 'vitepress/dist/client/theme-default/styles/vars.css'
import 'vitepress/dist/client/theme-default/styles/icons.css'
// import 'vitepress/dist/client/theme-default/styles/base.css'
// import 'vitepress/dist/client/theme-default/styles/utils.css'
import 'vitepress/dist/client/theme-default/styles/components/custom-block.css'
import 'vitepress/dist/client/theme-default/styles/components/vp-code.css'
import 'vitepress/dist/client/theme-default/styles/components/vp-code-group.css'

// 老站的 markdown 排版不是靠"引入哪个 css"，而是靠 @vunk/shared/vite/markdown 的
// createMarkdownPlugin 给每篇 md 包了 wrapperClasses: ['vp-doc','VPDoc','doc-content']。
// 迁到 vike-vue-content 后正文容器变成 <article class="vvc-docs-page-content">，
// .vp-doc 这个宿主不存在了，直接引 vp-doc.css（108 处 .vp-doc）会整份失效。
// 这里改成引脚本生成的映射版，选择器已指向新容器：
//   node scripts/docs/build-prose-css.mjs
import './vp-doc.scoped.css'

// import 'vitepress/dist/client/theme-default/styles/components/vp-doc.css'
// import 'vitepress/dist/client/theme-default/styles/components/vp-sponsor.css'

import './reset.css'
// DocsPage 把 page-meta / 正文 / Surround 平铺在同一个 article 里，
// vp-doc 的后代选择器会误伤前后两块，这里做复位
import './prose-compat.css'
import './shiki.css'
