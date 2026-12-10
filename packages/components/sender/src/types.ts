export type Module = 'Attachments'

/**
 * 附件按钮的渲染位置。
 *
 * - `prefix` 输入框内的前缀区（默认，与历史行为一致）
 * - `footer` 不渲染前缀按钮，改由 `#footer` 槽的 `attachmentsButton` 参数交给宿主摆放
 * - `none` 组件不再渲染按钮，上传面板仍由 `attachmentsVisible` 控制，按钮由宿主自建
 */
export type AttachmentsButtonPlacement = 'prefix' | 'footer' | 'none'

