import type { Config } from 'vike/types'
import { defineDocsPageConfig } from 'vike-vue-content/docs'
import Layout from '#s/layouts/docs/index.vue'

// extends / headerNav 都在根 pages/+config.ts，这里只管 docs 页自己的东西
export default {
  Layout,
  ...defineDocsPageConfig({
    collection: 'zh-CN',
    contentDir: 'content',
    demosDir: 'demos',
    searchIndex: true,
    lang: 'zh-CN',
  }),
} satisfies Config
