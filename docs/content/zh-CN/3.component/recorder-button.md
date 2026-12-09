---
title: RecorderButton
lang: zh-CN
---

# RecorderButton

RecorderButton

## Basic

:::demo{preview="recorder-button/basic.vue"}

## RecorderButton Props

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
<td>onTextZone</td>
<td>OnTextZone</td>
<td>undefined</td>
<td>自定义转为文本区域事件</td>
</tr>
<tr>
<td>appendTo</td>
<td>null</td>
<td>'body'</td>
<td>遮罩层 appendTo</td>
</tr>
<tr>
<td>disabled</td>
<td>Boolean</td>
<td>false</td>
<td></td>
</tr>
<tr>
<td>speechToText</td>
<td>SpeechToText</td>
<td>undefined</td>
<td>语音转文本函数</td>
</tr>
<tr>
<td>submitToText</td>
<td>Boolean</td>
<td>false</td>
<td>是否直接使用提交文本输出</td>
</tr>
</tbody>
</table>

## RecorderButton Emits

| name | arguments | description |
| ---- | --------- | ----------- |
| submitText | string | 提交文本 |
| submit | SubmitRawEvent | 提交事件 |
| error | Error | 错误事件 |

## Types

```ts
// components/recorder-button/src/types.ts
import type { ReturnVoid } from '@vunk/shared'

export interface SubmitRawEvent {
  blob: Blob
  url: string
}

export type OnTextZone = (e: SubmitRawEvent) => ReturnVoid

export type SpeechToText = (blob: Blob) => Promise<string>
```
