import fs from 'node:fs'
import path from 'node:path'
import type { Plugin } from 'vite'

const VIRTUAL_ID = 'virtual:vvc-demos'
const RESOLVED_ID = '\0vunk-docs-demos'

/**
 * 接管 vike-vue-content 的 `virtual:vvc-demos`。
 *
 * 上游插件在 `load()` 里同步调用 `getVikeConfig()` 取 `docs.demosDir`，依赖
 * vike 的页面配置此刻已经加载完毕。CI（Linux）上 client 环境先加载这个虚拟模块，
 * 拿到的是尚未填充页面配置的结果，于是 `demosByDir` 生成空对象：
 *   - 客户端 `autoDemos['demos']` 为 undefined，所有 demo 渲染成空
 *   - prerender 出来的 HTML 里 demo 是有内容的
 *   → 两端结构不一致，控制台报 `Hydration completed but contains mismatches`，
 *     demo 区域在页面上变成空白框。
 *
 * 这里直接扫文件系统生成同样的模块，不再依赖 vike 配置的加载时序。
 * 只接管 demos，源码模块（virtual:vvc-demo-sources）仍由上游提供。
 */
export function docsDemosPlugin(dirName: string, absDir: string): Plugin {
  const walk = (dir: string): string[] => {
    const out: string[] = []
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name)
      if (entry.isDirectory()) out.push(...walk(full))
      else out.push(full)
    }
    return out
  }

  return {
    name: 'vunk-docs-demos',
    enforce: 'pre',
    resolveId(id) {
      if (id === VIRTUAL_ID) return RESOLVED_ID
    },
    load(id) {
      if (id !== RESOLVED_ID) return

      const files = fs.existsSync(absDir) ? walk(absDir).filter(f => f.endsWith('.vue')) : []
      if (files.length === 0) return 'export const demosByDir = {};'

      const items = files.map((file) => {
        const name = path.relative(absDir, file).split(path.sep).join('/')
        const abs = file.split(path.sep).join('/')
        return `'${name}': () => import('${abs}')`
      })

      return `export const demosByDir = {\n'${dirName}': {\n${items.join(',\n')}\n}\n}`
    },
  }
}
