import type { Config } from 'vike/types'
import vikeVue from 'vike-vue/config'
import vikeVueContent from 'vike-vue-content/config'

// 这里刻意不设 Layout：根 Layout 会和页面目录的 Layout 叠加渲染，
// 之前 docs 页因此同时套了 layouts/default（品牌 + Aside + Toc）和
// layouts/docs（DocsPage 三栏），左侧导航整组重复两遍。
// 整站只保留 layouts/docs 一套外壳。
export default {
  extends: [vikeVue, vikeVueContent],

  // 顶栏导航（LayoutNav）的数据来源，放在根级官方就是这么做的
  headerNav: {
    collection: 'zh-CN',
    contentDir: 'content',
    base: '/zh-CN',
  },
} satisfies Config
