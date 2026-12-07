# Sender

[Sender](https://antd-design-x-vue.netlify.app/component/sender.html)

## Basic

:::demo
sender/basic
:::

## Custom

:::demo
sender/custom
:::

## Attachments Button Placement

附件按钮默认渲染在输入框内的 prefix 区。需要把它挪到输入框下方时，用 `attachments-button-placement="footer"`，再在 `#footer` 槽里通过插槽参数 `attachmentsButton` 自行摆放；`none` 则组件完全不渲染按钮，只保留上传面板与 `fileList`，按钮由宿主自建。

:::demo
sender/footer-attachments
:::

## Sender Props

:::props
sender/src/ctx
:::

### Sender Emits

| name | arguments | description |
| ---- | --------- | ----------- |
| submit | string | 非自定义 Send 触发提交事件 |
| cancel | - | 非自定义 Send 触发取消事件 |
