<script lang="ts" setup>
import 'vike-vue-content/index.css'
import { ConfigProvider } from 'vike-vue-content/components/config-provider'
import Navbar from '#s/layouts/default/navbar.vue'
</script>

<template>
  <!-- ConfigProvider 提供 docs 主题的 CSS 变量与 i18n，DocsPage 依赖它 -->
  <ConfigProvider>
    <div class="layout-docs">
      <header class="layout-docs-header">
        <Navbar />
      </header>
      <!-- 三栏（Aside / Content / Toc）由 DocsPage 自带，这里不再加内边距，
           否则会和它的 grid 叠加出双份留白 -->
      <main class="layout-docs-main">
        <slot />
      </main>
    </div>
  </ConfigProvider>
</template>

<style>
html,
body,
#app,
#page-view {
  height: 100%;
  margin: 0;
}

.layout-docs {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.layout-docs-header {
  flex: none;
  height: 60px;
  border-bottom: 1px solid var(--el-border-color, #dcdfe6);
}

.layout-docs-main {
  flex: 1;
  min-height: 0;
  /* DocsPage 内部自己滚，外层不接管滚动，避免双滚动条 */
  overflow: hidden;
}
</style>
