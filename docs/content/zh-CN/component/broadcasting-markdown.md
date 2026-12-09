---
title: BroadcastingMarkdown
lang: zh-CN
---

# BroadcastingMarkdown

BroadcastingMarkdown

## Basic

:::demo{preview="broadcasting-markdown/basic/index.vue"}



## BroadcastingMarkdown Props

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
<td>render</td>
<td>(text: string) =&gt; string</td>
<td>defaultRender</td>
<td>md文本转纯文本的函数</td>
</tr>
<tr>
<td>data</td>
<td>Array&lt;Paragraph&gt;</td>
<td>undefined</td>
<td>段落详情</td>
</tr>
<tr>
<td>source</td>
<td>String</td>
<td>''</td>
<td>md 文本</td>
</tr>
<tr>
<td>delay</td>
<td>Number</td>
<td>0</td>
<td>游标阅读延迟</td>
</tr>
<tr>
<td>separators</td>
<td>Array&lt;string&gt;</td>
<td>['\n\n', '\n']</td>
<td>段落切割符号</td>
</tr>
<tr>
<td>keepRead</td>
<td>Boolean</td>
<td>false</td>
<td>组件内会根据当前游标是否和 source 长度一致来判断，是否持续阅读, 当一致时，会关闭阅读状态。但若设置为 true，则会持续阅读, 这在动态接收数据时会有用</td>
</tr>
<tr>
<td>textToSpeech</td>
<td>TextToSpeech</td>
<td>undefined</td>
<td>是否使用自定义语音合成</td>
</tr>
<tr>
<td>processing</td>
<td>(paragraph: Paragraph) =&gt; void</td>
<td>noop</td>
<td>段落处理函数</td>
</tr>
<tr>
<td>status</td>
<td>TickerStatus</td>
<td>TickerStatus.pending</td>
<td></td>
</tr>
<tr>
<td>paragraphMinlength</td>
<td>Number</td>
<td>20</td>
<td></td>
</tr>
<tr>
<td>disabled</td>
<td>Boolean</td>
<td>false</td>
<td>禁用, 即不产出段落</td>
</tr>
</tbody>
</table>

## BroadcastingMarkdown Emits

| name | arguments | description |
| ---- | --------- | ----------- |
| setData | SetDataEvent | - |
| interrupt | - | 用户中断 |
| update:broadcasting | boolean | 播放 |
| update:completed | boolean | 完成 |
| update:error | boolean | 错误 |
| paragraphLoad | ParagraphLoadEvent | 段落加载 |
