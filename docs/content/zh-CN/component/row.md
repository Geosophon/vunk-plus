---
title: Row
description: VkRow —— ElRow 的超集，去掉 gutter 负边距导致的容器溢出
---

# Row 行

`VkRow` 是 `ElRow` 的超集：属性、插槽、`ElCol` 的用法全部一致，区别只有一处 —— 它不会因为 `gutter` 的负边距把内容顶出父容器。

## 为什么需要它

`ElRow` 的 `gutter` 实现方式是：每个 `ElCol` 左右各 `padding: gutter/2`，再由 `ElRow` 左右各 `margin: -gutter/2` 把这两份 padding 拉回容器边缘。这条负边距假设父容器自带等量内边距 —— 父容器没有留白时，整行会被顶出 `gutter/2`，在 `overflow: auto` 的祖先上表现为一条横向滚动条。

`VkRow` 只保留左侧那一半负边距：左侧溢出不会产生滚动条，首列内容依然贴左边缘、换行时行与行也不会错位；右侧归零，宽度永远收在容器内。代价是最右列内容距容器右边多出 `gutter/2`。

如果需要和既有 `ElRow` 布局逐像素对齐，用 `native` 退回原生行为。

## 基础用法

:::demo{preview="row/basic.vue"}
:::

## API

### VkRow Props

| 属性名 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| gutter | 列间距，单位 px | `number` | `0` |
| justify | flex 布局下的水平排列方式 | `'start' \| 'center' \| 'end' \| 'space-around' \| 'space-between' \| 'space-evenly'` | `'start'` |
| align | flex 布局下的垂直排列方式 | `'top' \| 'middle' \| 'bottom'` | — |
| tag | 自定义元素标签 | `string` | `'div'` |
| native | 退回 `ElRow` 的原生行为（保留左右两侧负边距） | `boolean` | `false` |

### VkRow Slots

| 插槽名 | 说明 | 子标签 |
| --- | --- | --- |
| default | 默认内容 | `ElCol` |
