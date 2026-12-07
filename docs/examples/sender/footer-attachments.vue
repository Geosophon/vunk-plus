<script lang="ts" setup>
import type { UploadFile } from 'ant-design-vue'
import type { Ref } from 'vue'
import { VkSender } from '@vunk-plus/components/sender'
import { ref } from 'vue'

const text = ref('')
const fileList = ref([]) as Ref<UploadFile[]>
</script>

<template>
  <VkSender
    v-model="text"
    v-model:file-list="fileList"
    action="http://localhost:4545/upload"
    attachments-button-placement="footer"
    :modules="['Attachments']"
    :auto-size="{
      minRows: 1,
      maxRows: 3,
    }"
  >
    <!-- 附件按钮不在输入框内，由 footer 槽自己摆放 -->
    <template #footer="{ attachmentsButton, sendButton }">
      <div class="sender-footer-demo">
        <div class="sender-footer-demo__left">
          <component :is="attachmentsButton" />
          <span class="sender-footer-demo__hint">附件按钮已移出输入框</span>
        </div>
        <component :is="sendButton" />
      </div>
    </template>
  </VkSender>
</template>

<style>
.sender-footer-demo {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
}

.sender-footer-demo__left {
  display: flex;
  align-items: center;
  gap: 8px;
}

.sender-footer-demo__hint {
  color: rgb(0 0 0 / 45%);
  font-size: 12px;
}
</style>
