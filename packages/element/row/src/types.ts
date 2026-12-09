/**
 * 列间距。与 el-row 的 gutter 完全一致，单位 px，会同时作用在本行
 * 左右两侧的补偿量和每个 el-col 的左右 padding 上。
 */
export type VkRowGutter = number

/** 水平排列方式，取值与 el-row 的 justify 一致 */
export type VkRowJustify =
  | 'start'
  | 'center'
  | 'end'
  | 'space-around'
  | 'space-between'
  | 'space-evenly'

/** 垂直排列方式，取值与 el-row 的 align 一致 */
export type VkRowAlign = 'top' | 'middle' | 'bottom'

export interface VkRowProps {
  /** 列间距，单位 px */
  gutter?: VkRowGutter
  /** flex 布局下的水平排列方式 */
  justify?: VkRowJustify
  /** flex 布局下的垂直排列方式 */
  align?: VkRowAlign
  /** 自定义元素标签 */
  tag?: string
  /**
   * 退回 el-row 的原生行为（保留左右两侧的负边距）。
   * 只有在需要和既有 el-row 布局逐像素对齐时才打开。
   */
  native?: boolean
}
