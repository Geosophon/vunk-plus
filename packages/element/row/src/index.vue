<script setup lang="ts">
import type { VkRowProps } from './types'
import { ElRow } from 'element-plus'
import { computed } from 'vue'

defineOptions({
  name: 'VkRow',
})

const props = withDefaults(defineProps<VkRowProps>(), {
  gutter: 0,
  justify: 'start',
  align: undefined,
  tag: 'div',
  native: false,
})

// native 时不挂 vk-row，样式完全交回 el-row
const rowClass = computed(() => (props.native ? 'vk-row--native' : 'vk-row'))

// 把 gutter 透成 CSS 变量，样式里用它算左侧补偿量
const rowStyle = computed(() => {
  if (props.native) {
    return undefined
  }
  return { '--vk-row-gutter': `${props.gutter}px` }
})
</script>

<template>
  <ElRow
    :gutter="gutter"
    :justify="justify"
    :align="align"
    :tag="tag"
    :class="rowClass"
    :style="rowStyle"
  >
    <slot />
  </ElRow>
</template>

<style scoped lang="scss" src="./style.scss"></style>
