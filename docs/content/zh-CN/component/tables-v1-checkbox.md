---
title: TablesV1Checkbox
lang: zh-CN
---

# TablesV1Checkbox

表格与选框集成, 从表格中选择 Row

## Basic

:::demo{preview="tables-v1-checkbox/basic.vue"}

## TablesV1Checkbox Props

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
<td><a href="../tables-v1/+Page.md#tablesv1-props">TableV1</a></td>
<td>-</td>
<td>-</td>
<td>Omit&lt;_, 'disabled'&gt;</td>
</tr>
<tr>
<td>modelValue</td>
<td>any[]</td>
<td>[]</td>
<td>v-model 绑定值</td>
</tr>
<tr>
<td>oidField</td>
<td>String</td>
<td>'id'</td>
<td>必须保证主键唯一且生效，选择逻辑才生效</td>
</tr>
<tr>
<td>disabled</td>
<td>Boolean</td>
<td>undefined</td>
<td>是否禁用</td>
</tr>
<tr>
<td>multiple</td>
<td>Boolean</td>
<td>true</td>
<td>允许多个</td>
</tr>
<tr>
<td>selectionHidden</td>
<td>Boolean</td>
<td>false</td>
<td>隐藏选择列</td>
</tr>
<tr>
<td>checkTrigger</td>
<td>'check' | 'rowClick'</td>
<td>'check'</td>
<td>check触发方式</td>
</tr>
<tr>
<td>paginationDisabled</td>
<td>Boolean</td>
<td>false</td>
<td>同 TableV1 disabled， 用于控制分页组件是否禁用</td>
</tr>
<tr>
<td>readonly</td>
<td>Boolean</td>
<td>false</td>
<td>是否只读</td>
</tr>
</tbody>
</table>

## TablesV1Checkbox Emits

|name|arguments| description |
|-|-|-|
| [TableV1](../tables-v1/+Page.md#tablesv1-emits) | - | - |
