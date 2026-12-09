<script lang="ts" setup>
import { VkRow } from '@vunk-plus/element/row'
</script>

<template>
  <div>
    <h4>和 el-row 用法完全一致</h4>
    <VkRow :gutter="16" justify="start">
      <ElCol :span="6">
        <div class="cell">
          span 6
        </div>
      </ElCol>
      <ElCol :span="6">
        <div class="cell">
          span 6
        </div>
      </ElCol>
      <ElCol :span="6">
        <div class="cell">
          span 6
        </div>
      </ElCol>
      <ElCol :span="6">
        <div class="cell">
          span 6
        </div>
      </ElCol>
    </VkRow>

    <h4 class="mt-24px">
      响应式、offset、换行同样可用
    </h4>
    <VkRow :gutter="16">
      <ElCol :xs="24" :md="8">
        <div class="cell">
          xs 24 / md 8
        </div>
      </ElCol>
      <ElCol :xs="24" :md="8" :offset="0">
        <div class="cell">
          xs 24 / md 8
        </div>
      </ElCol>
      <ElCol :xs="24" :md="8">
        <div class="cell">
          xs 24 / md 8
        </div>
      </ElCol>
    </VkRow>

    <h4 class="mt-24px">
      在无内边距的容器里：左边原生会撑出横向滚动条，右边不会
    </h4>
    <div class="panes">
      <div class="pane">
        <div class="pane__label">
          el-row
        </div>
        <div class="pane__scroller">
          <ElRow :gutter="16">
            <ElCol :span="12">
              <div class="cell">
                1
              </div>
            </ElCol>
            <ElCol :span="12">
              <div class="cell">
                2
              </div>
            </ElCol>
          </ElRow>
        </div>
      </div>
      <div class="pane">
        <div class="pane__label">
          vk-row
        </div>
        <div class="pane__scroller">
          <VkRow :gutter="16">
            <ElCol :span="12">
              <div class="cell">
                1
              </div>
            </ElCol>
            <ElCol :span="12">
              <div class="cell">
                2
              </div>
            </ElCol>
          </VkRow>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.cell {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 40px;
  border-radius: 4px;
  background: var(--el-fill-color-light);
  color: var(--el-text-color-regular);
  font-size: 14px;
}

.panes {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}

.pane {
  width: 300px;
}

.pane__label {
  margin-bottom: 6px;
  font-size: 12px;
  color: var(--el-text-color-secondary);
}

.pane__scroller {
  overflow-x: auto;
  border: 1px solid var(--el-border-color);
  border-radius: 4px;
  padding: 8px 0;
}
</style>
