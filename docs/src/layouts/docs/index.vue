<script lang="ts" setup>
import 'vike-vue-content/index.css'
import { ConfigProvider } from 'vike-vue-content/components/config-provider'
import { LayoutNav } from 'vike-vue-content/components/layout-nav'
import { ThemeToggle } from 'vike-vue-content/components/theme-toggle'
// 不传 locale 的话整个 docs 界面文案走英文兜底（搜索框会显示 "Search docs..."）
import { zhCN } from 'vike-vue-content/locale'
</script>

<template>
  <!--
    照官方 vike/pages/+Layout.vue 的结构：只有顶栏 + main slot。
    左侧导航 / 内容 / TOC 三栏由 DocsPage 自己渲染，这里绝不能再放 aside，
    否则整组导航会重复。
  -->
  <ConfigProvider :locale="zhCN">
    <div class="layout-docs">
      <header class="layout-docs-header">
        <div class="layout-docs-header-inner">
          <div class="layout-docs-brand-group">
            <a href="/vunk-plus/" class="layout-docs-brand">@vunk/plus</a>
            <LayoutNav />
          </div>
          <div class="layout-docs-actions">
            <ThemeToggle />
            <a
              href="https://github.com/Geosophon/vunk-plus"
              target="_blank"
              rel="noopener noreferrer"
              class="layout-docs-github"
              title="GitHub"
              aria-label="GitHub"
            >
              <svg viewBox="0 0 16 16" width="20" height="20" fill="currentColor">
                <path
                  d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"
                />
              </svg>
            </a>
          </div>
        </div>
      </header>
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
  min-height: 100vh;
}

.layout-docs-header {
  flex: none;
  position: sticky;
  top: 0;
  z-index: 40;
  background-color: color-mix(in srgb, var(--color-bg, #fff) 75%, transparent);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--color-border, #e5e7eb);
}

.layout-docs-header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  /* 顶栏高度用 padding 撑出来（0.75 * 2 + 内容），和官方一致，
     不写死 height，避免和 DocsPage 里 sticky top 的假设计算对不上 */
  padding: 0.75rem 1.5rem;
  max-width: 1400px;
  margin: 0 auto;
  width: 100%;
  position: relative;
  overflow-x: clip;
}

.layout-docs-brand-group {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  min-width: 0;
  flex: 1;
}

.layout-docs-brand {
  flex: none;
  font-weight: 600;
  color: var(--color-primary, #3b82f6);
  text-decoration: none;
}

.layout-docs-actions {
  display: flex;
  align-items: center;
  gap: 4px;
  flex: none;
}

.layout-docs-github {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px;
  border-radius: var(--radius, 0.5rem);
  color: var(--color-text-muted, #6b7280);
  transition: color 0.2s ease, background-color 0.2s ease;
}

.layout-docs-github:hover {
  color: var(--color-text, #111);
  background-color: var(--color-surface-elevated, #f3f4f6);
}

.layout-docs-main {
  flex: 1;
  /* 官方 vike/pages/+Layout.vue 的 .layout-main 就是这么写的：
     padding 给三栏留边距，max-width 让内容不铺满超宽屏。
     之前既没 padding 也没上限，侧栏和正文直接贴边，左边距是 0。 */
  padding: 2rem;
  max-width: 1400px;
  margin: 0 auto;
  width: 100%;
}

/* DocsPage 的 sidebar / outline 用 var(--vvc-toc-sticky-top, 80px) 做 sticky 定位，
   这里把顶栏实际高度同步进去，避免侧栏顶部和顶栏错开 */
:root {
  --vvc-header-height: 57px;
}

@media (max-width: 768px) {
  .layout-docs-main {
    padding: 1rem;
    padding-top: 0;
  }
}
</style>
