import type { Config } from 'vike/types'
import vikeVue from 'vike-vue/config'
import vikeVueContent from 'vike-vue-content/config'
import { defineTheme } from 'vike-vue-content/theme'

// 之前完全没配 theme，走的是内置 default：primary blue、radius 0.25rem、
// 字体只有 Inter。圆角小、颜色和 demo 里的 Element Plus 组件不是一个色系，
// 所以整体观感比官方站点"差点意思"。这里显式定义一套。
const vunkTheme = defineTheme({
  name: 'vunk',
  fonts: {
    // 中文回退交给系统字体，避免 Inter 没有中文字形时回落到衬线
    sans: "'Inter', system-ui, -apple-system, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif",
  },
  radius: '0.5rem',
  light: {
    // 和 demo 里 Element Plus 组件的默认主色保持一致
    primary: '#409eff',
    neutral: 'slate',
  },
  dark: {
    primary: '#409eff',
    neutral: 'slate',
  },
})

// 这里刻意不设 Layout：根 Layout 会和页面目录的 Layout 叠加渲染，
// 之前 docs 页因此同时套了 layouts/default（品牌 + Aside + Toc）和
// layouts/docs（DocsPage 三栏），左侧导航整组重复两遍。
// 整站只保留 layouts/docs 一套外壳。
export default {
  extends: [vikeVue, vikeVueContent],

  theme: 'vunk',
  themes: [vunkTheme],

  // 顶栏导航（LayoutNav）的数据来源，放在根级官方就是这么做的
  headerNav: {
    collection: 'zh-CN',
    contentDir: 'content',
    base: '/zh-CN',
  },
} satisfies Config
