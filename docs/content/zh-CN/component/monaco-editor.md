--- 
title: MonacoEditor
lang: zh-CN
---

# MonacoEditor


[monaco-editor](https://www.npmjs.com/package/monaco-editor) for Vue


## Basic

:::demo{preview="monaco-editor/basic/index.vue", :source='["monaco-editor/basic/index.vue", "monaco-editor/basic/MonacoEnvironment.vue"]'}


## Auto Height

:::demo{preview="monaco-editor/auto-height/index.vue", :source='["monaco-editor/auto-height/index.vue", "monaco-editor/basic/MonacoEnvironment.vue"]'}


## MonacoEnvironment

:::warning
You must define a function MonacoEnvironment.getWorkerUrl or MonacoEnvironment.getWorker？
:::

在浏览器环境中，MonacoEditor 会加载 worker 来处理代码的解析和分析。你需要在全局中自定义配置 `MonacoEnvironment.getWorkerUrl` 或 `MonacoEnvironment.getWorker` 方法来指定 worker 的加载路径。

下面是在 `vite` 中的一个示例

```vue
// components/monaco-environment/src/index.vue
<script lang="ts">
import type { NormalObject } from '@vunk/shared'
import EditorWorker from 'monaco-editor/esm/vs/editor/editor.worker?worker'
import CssWorker from 'monaco-editor/esm/vs/language/css/css.worker?worker'
import HtmlWorker from 'monaco-editor/esm/vs/language/html/html.worker?worker'
import JsonWorker from 'monaco-editor/esm/vs/language/json/json.worker?worker'
import TsWorker from 'monaco-editor/esm/vs/language/typescript/ts.worker?worker'
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'VkMonacoEnvironment',
  setup () {
    /**
     * @description for warning:
     * You must define a function MonacoEnvironment.getWorkerUrl or MonacoEnvironment.getWorker？
     */
    ;(globalThis as NormalObject).MonacoEnvironment = {
      getWorker (_, label) {
        if (label === 'json') {
          return new JsonWorker()
        }
        if (label === 'css' || label === 'scss' || label === 'less') {
          return new CssWorker()
        }
        if (label === 'html' || label === 'handlebars' || label === 'razor') {
          return new HtmlWorker()
        }
        if (['typescript', 'javascript'].includes(label)) {
          return new TsWorker()
        }
        return new EditorWorker()
      },
    }

    return {}
  },
})
</script>

<template>
  <slot></slot>
</template>
```


你可以把他放在 App.vue / Layout.vue 中，就像这样

```vue
  <template>
    <monaco-environment>
      <router-view /> 
    </monaco-environment>
  </template>
```



## MonacoEditor Props
<table>
<thead>
<tr>
<th>prop</th>
<th>type</th>
<th>default</th>
<th>description</th>
</tr>
</thead>
<tbody>
<tr>
<td>modelValue</td>
<td>String</td>
<td>''</td>
<td></td>
</tr>
<tr>
<td>defaultOptions</td>
<td>editor.IStandaloneEditorConstructionOptions</td>
<td>{}</td>
<td></td>
</tr>
<tr>
<td>readOnly</td>
<td>Boolean</td>
<td>false</td>
<td></td>
</tr>
<tr>
<td>autoHeight</td>
<td>Boolean</td>
<td>false</td>
<td></td>
</tr>
</tbody>
</table>
