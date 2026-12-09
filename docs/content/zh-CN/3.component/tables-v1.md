# TablesV1

`ElTable`、`ElTableColumn`、`ElPagination` 的集成组件

## Basic

:::demo{preview="tables-v1/basic.vue"}

## Start

:::demo{preview="tables-v1/start.vue"}

## TablesV1 Props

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
<td><a href="https://element-plus.org/zh-CN/component/table#table-%E5%B1%9E%E6%80%A7">ElTable</a></td>
<td>-</td>
<td>-</td>
<td>-</td>
</tr>
<tr>
<td><a href="https://element-plus.org/zh-CN/component/table#tablecolumn-%E5%B1%9E%E6%80%A7">ElTableColumn</a></td>
<td>-</td>
<td>-</td>
<td>-</td>
</tr>
<tr>
<td><a href="https://element-plus.org/zh-CN/component/pagination#%E5%B1%9E%E6%80%A7">ElPagination</a></td>
<td>-</td>
<td>-</td>
<td>-</td>
</tr>
<tr>
<td>border</td>
<td>Boolean</td>
<td>true</td>
<td></td>
</tr>
<tr>
<td>tableClass</td>
<td>String</td>
<td>''</td>
<td></td>
</tr>
<tr>
<td>tableStyle</td>
<td>CSSProperties</td>
<td>undefined</td>
<td></td>
</tr>
<tr>
<td>layout</td>
<td>String</td>
<td>undefined</td>
<td></td>
</tr>
<tr>
<td>pageSize</td>
<td>Number</td>
<td>10</td>
<td></td>
</tr>
<tr>
<td>currentPage</td>
<td>Number</td>
<td>1</td>
<td></td>
</tr>
<tr>
<td>start</td>
<td>Number</td>
<td>undefined</td>
<td>表示偏移量 v-model:start 和 v-model:currentPage 二选一</td>
</tr>
<tr>
<td><a href="./table-columns">columns</a></td>
<td>Column[]</td>
<td>[]</td>
<td>表格列</td>
</tr>
<tr>
<td>modules</td>
<td>('pagination')[]</td>
<td>['pagination']</td>
<td>组件模块。 如无需分页，可传入 <code>:modules=&quot;[]&quot;</code></td>
</tr>
<tr>
<td>align</td>
<td>String</td>
<td>'center'</td>
<td></td>
</tr>
<tr>
<td>headerAlign</td>
<td>String</td>
<td>'center'</td>
<td></td>
</tr>
<tr>
<td>elRef</td>
<td>AnyFunc</td>
<td>undefined</td>
<td></td>
</tr>
<tr>
<td>duplexFull</td>
<td>Boolean</td>
<td>true</td>
<td>若为 false, 表格根据其内容高度自适应; 依赖 &quot;@vunk/core&quot;: &quot;&gt;=1.4.6&quot;</td>
</tr>
</tbody>
</table>

## TablesV1 Emits

|name|arguments|description|
|---|---|---|
| [ElTable](https://element-plus.org/zh-CN/component/table#table-事件) | - | - |
