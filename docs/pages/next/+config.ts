import type { Config } from 'vike/types'
import vikeVue from 'vike-vue/config'
import vikeVueContent from 'vike-vue-content/config'
import { defineDocsPageConfig } from 'vike-vue-content/docs'
import Layout from '#s/layouts/docs/index.vue'

export default {
  Layout,
  extends: [vikeVue, vikeVueContent],
  ...defineDocsPageConfig({
    collection: 'zh-CN',
    contentDir: 'content',
    demosDir: 'demos',
    searchIndex: true,
    lang: 'zh-CN',
  }),
} satisfies Config
