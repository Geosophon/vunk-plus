import fsp from 'fs/promises'
import fs from 'fs'
import path from 'path'
import { sync } from 'fast-glob'
import {
  distDir,
  pkgsAntDir,
  pkgsAntxDir,
  pkgsComponentsDir,
  pkgsComposablesDir,
  pkgsElementDir,
  pkgsEntryDir,
  pkgsIconsDir,
  pkgsSharedDir,
  pkgsVueVirtualScrollerDir,
} from '@lib-env/path'
import { fixPath } from '@lib-env/build-utils'

const packages = [
  { name: 'components', dir: pkgsComponentsDir },
  { name: 'shared', dir: pkgsSharedDir },
  { name: 'composables', dir: pkgsComposablesDir },
  { name: 'icons', dir: pkgsIconsDir },
  { name: 'element', dir: pkgsElementDir },
  { name: 'ant', dir: pkgsAntDir },
  { name: 'antx', dir: pkgsAntxDir },
  { name: 'vue-virtual-scroller', dir: pkgsVueVirtualScrollerDir },
  { name: 'entry', dir: pkgsEntryDir, isEntry: true },
]

/** 把各包 dist 汇总到仓库根的 dist，并改写产物里的源码别名 */
export async function distPackages(): Promise<void> {
  await movePackages()
  await fixAlias()
}

async function movePackages(): Promise<void> {
  for (const pkg of packages) {
    const pkgDist = path.resolve(pkg.dir, 'dist')

    if (!fs.existsSync(pkgDist)) {
      console.warn(`[dist-packages:move] Skipping ${pkg.name}, dist directory not found: ${pkgDist}`)
      continue
    }

    if (pkg.isEntry) {
      const entryFiles = sync('index.{esm.js,d.ts}', {
        cwd: pkgDist,
        absolute: true,
      })
      for (const file of entryFiles) {
        const dest = path.resolve(distDir, path.basename(file))
        await fsp.mkdir(path.dirname(dest), { recursive: true })
        await fsp.rename(file, dest)
      }
    }
    else {
      const targetDir = path.resolve(distDir, pkg.name)
      await fsp.mkdir(distDir, { recursive: true })
      await fsp.rename(pkgDist, targetDir)
    }
  }
}

async function fixAlias(): Promise<void> {
  const files = sync('**/*.{mjs,cjs,js,d.ts}', {
    cwd: distDir,
    onlyFiles: true,
    absolute: true,
  })

  for (const file of files) {
    const content = await fsp.readFile(file, 'utf-8')
    const newContent = fixPath(content)
    if (newContent !== content) {
      await fsp.writeFile(file, newContent, 'utf-8')
    }
  }
}
