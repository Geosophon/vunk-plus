import { defineConfig, presetAttributify } from 'unocss'
import { createUnocssSettings } from '@vunk/shared/vite/unocss'
// import { NormalObject } from '@vunk/shared'

/**
 * @link
 * https://eralchen.github.io/vunk-shared/zh-CN/vite/unocss/createUnocssSettings
 */
const settings = createUnocssSettings({
  presetFlexPrefix: 'sk',
  /**
   * @default 'g'
   * class="gmt-m"
   * if you want to use like `mt-m`, you can set it to `''`
   */
  presetGapPrefix: '',
})

/**
 * 不能让 attributify 把 `gap` 属性当工具类。
 *
 * 组件上常有 `gap="var(--vk-tables-v1-gap, 14px)"` 这种直接透传 prop 的写法，
 * attributify 会把 `gap` 当工具类、把整串当任意值，逗号处被截断后产出：
 *
 *   [gap~="var\(--vk-tables-v1-gap\,"]{gap:var(--vk-tables-v1-gap,;}
 *
 * `var(` 没有闭合，浏览器 CSS 解析器从这条规则起会丢弃其后全部声明，
 * 于是整份 uno.css 后半段（h-300px 等全部 utilities）静默失效，
 * 表现为表格高度塌成 0、编辑器空白、"UI 总差点意思"。
 */
const presets = (settings.presets ?? []).map(p =>
  p.name === '@unocss/preset-attributify'
    ? presetAttributify({ ignoreAttributes: ['gap'] })
    : p,
)


// const theme = settings.theme as NormalObject
// theme['colors'].test = '#ff0000'

export default defineConfig({
  ...settings,
  presets,
  // 双保险：万一还有别处把带逗号的 var() 当任意值提取，也挡掉
  blocklist: [/var\(--vk-tables-v1-gap/],
})
