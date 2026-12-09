# Sender

[Sender](https://antd-design-x-vue.netlify.app/component/sender.html)

## Basic

:::demo{preview="sender/basic.vue"}

## Custom

:::demo{preview="sender/custom.vue"}

## Sender Props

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
<td>fileList</td>
<td>any[]</td>
<td>undefined</td>
<td>v-model 绑定文件列表</td>
</tr>
<tr>
<td>action</td>
<td>String</td>
<td>''</td>
<td>文件上传地址</td>
</tr>
<tr>
<td>modelValue</td>
<td>String</td>
<td>''</td>
<td>v-model 绑定文本</td>
</tr>
<tr>
<td>loading</td>
<td>Boolean</td>
<td>undefined</td>
<td>是否加载中，表现在发送按钮上</td>
</tr>
<tr>
<td>modules</td>
<td>Array&lt;Module&gt;</td>
<td>[]</td>
<td>可选模块, 包含: Attachments 文件上传;</td>
</tr>
<tr>
<td>sendDisabled</td>
<td>Boolean</td>
<td>false</td>
<td>非自定义Send Button时，禁用态</td>
</tr>
<tr>
<td>attachmentsVisible</td>
<td>Boolean</td>
<td>undefined</td>
<td>v-model attachments显隐 在 Attachments 模块存在时有效</td>
</tr>
<tr>
<td>createSendButton</td>
<td>AnyFunc</td>
<td>undefined</td>
<td>自定义 Send Button</td>
</tr>
<tr>
<td>createAttachmentsButton</td>
<td>AnyFunc</td>
<td>undefined</td>
<td>自定义 Attachments Button, 在 Attachments 模块存在时有效</td>
</tr>
<tr>
<td>autoSize</td>
<td>{<br/>      minRows?: number<br/>      maxRows?: number<br/>    }</td>
<td>undefined</td>
<td>调整文本域大小</td>
</tr>
<tr>
<td><a href="https://antd-design-x-vue.netlify.app/component/attachments.html">attachmentsProps</a></td>
<td>Object</td>
<td>{}</td>
<td></td>
</tr>
<tr>
<td>attachmentsPlaceholder</td>
<td>String</td>
<td>'点击上传或拖拽文件到此处'</td>
<td></td>
</tr>
</tbody>
</table>

### Sender Emits

| name | arguments | description |
| ---- | --------- | ----------- |
| submit | string | 非自定义 Send 触发提交事件 |
| cancel | - | 非自定义 Send 触发取消事件 |
