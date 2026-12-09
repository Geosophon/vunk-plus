---
title: Thinking 思考
lang: zh-CN
---

# Thinking 思考

用于展示 AI 模型思考过程的组件，支持折叠、状态切换及跳过操作。

## 基础用法

展示基本的思考链卡片样式，包含标题、状态图标和内容区域。

:::demo{preview="thinking/basic.vue"}

## Thinking Props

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
<td>Boolean</td>
<td>true</td>
<td>展开/收起状态（v-model）</td>
</tr>
<tr>
<td>content</td>
<td>String</td>
<td>''</td>
<td>思考内容文本</td>
</tr>
<tr>
<td>status</td>
<td>ThinkingStatus</td>
<td>'start' as ThinkingStatus</td>
<td>当前思考状态</td>
</tr>
<tr>
<td>disabled</td>
<td>Boolean</td>
<td>false</td>
<td>是否禁用交互</td>
</tr>
<tr>
<td>autoCollapse</td>
<td>Boolean</td>
<td>false</td>
<td>status=end 时是否自动收起</td>
</tr>
<tr>
<td>duration</td>
<td>String</td>
<td>'0.2s'</td>
<td>动画过渡时长</td>
</tr>
<tr>
<td>buttonWidth</td>
<td>String</td>
<td>'160px'</td>
<td>头部触发按钮最小宽度</td>
</tr>
<tr>
<td>maxWidth</td>
<td>String</td>
<td>'100%'</td>
<td>组件最大宽度</td>
</tr>
<tr>
<td>backgroundColor</td>
<td>String</td>
<td>'#fcfcfc'</td>
<td>卡片背景色</td>
</tr>
<tr>
<td>color</td>
<td>String</td>
<td>'var(--el-color-info)'</td>
<td>正文字体颜色</td>
</tr>
<tr>
<td>title</td>
<td>String</td>
<td>'分析用户需求'</td>
<td>标题文案</td>
</tr>
<tr>
<td>skipText</td>
<td>String</td>
<td>'跳过思考'</td>
<td>跳过按钮文案</td>
</tr>
<tr>
<td>showSkip</td>
<td>Boolean</td>
<td>false</td>
<td>是否显示跳过按钮</td>
</tr>
<tr>
<td>radius</td>
<td>String</td>
<td>'22px'</td>
<td>卡片圆角</td>
</tr>
<tr>
<td>borderColor</td>
<td>String</td>
<td>'#e4e7ed'</td>
<td>卡片边框颜色</td>
</tr>
<tr>
<td>maxHeight</td>
<td>String</td>
<td>''</td>
<td>内容区域最大高度（超过后滚动）</td>
</tr>
</tbody>
</table>
