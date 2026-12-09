<script lang="ts" setup>
import Navbar from '#s/layouts/default/navbar.vue'
</script>

<template>
  <div class="layout-docs">
    <header class="layout-docs-header">
      <Navbar />
    </header>
    <main class="layout-docs-main">
      <slot />
    </main>
  </div>
</template>

<style>
html,
body,
#app,
#page-view {
  height: 100%;
}

.layout-docs {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.layout-docs-header {
  flex: none;
  height: 60px;
  border-bottom: 1px solid var(--el-border-color);
}

.layout-docs-main {
  flex: 1;
  min-height: 0;
  overflow: auto;
  padding: var(--gap-page, 24px);
}
</style>
