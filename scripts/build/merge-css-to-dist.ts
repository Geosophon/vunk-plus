import path from 'node:path'
import fs from 'node:fs'
import fsp from 'node:fs/promises'
import { distDir } from '@lib-env/path'
import { sync } from 'fast-glob'

/** 把所有组件样式合并成入口 dist/index.css */
export async function mergeCssToDist(): Promise<void> {
  const cssOutPath = path.resolve(distDir, './components')

  const cssFiles = sync('**/*.css', {
    cwd: cssOutPath,
    onlyFiles: true,
  }).map(css => path.resolve(cssOutPath, css))

  // element CSS
  const elementCssFile = path.resolve(distDir, './element/index.css')
  if (fs.existsSync(elementCssFile)) {
    cssFiles.push(elementCssFile)
  }

  // vue-virtual-scroller CSS
  const vvsCssFile = path.resolve(distDir, './vue-virtual-scroller/vue-virtual-scroller.css')
  if (fs.existsSync(vvsCssFile)) {
    cssFiles.push(vvsCssFile)
  }

  if (!cssFiles.length) {
    return
  }

  const contents = await Promise.all(
    cssFiles.map(file => fsp.readFile(file, 'utf-8')),
  )

  await fsp.writeFile(
    path.resolve(distDir, 'index.css'),
    `${contents.join('\n')}\n`,
    'utf-8',
  )
}
