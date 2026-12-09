import { spawnSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import fsp from 'node:fs/promises'
import path from 'node:path'
import { distDir, entryPackage } from '@lib-env/path'

import { readdirAsFlattenedTree, readJsonSync, writeJsonSync } from '@vunk/shared/node/fs'
import { replaceRight } from '@vunk/shared/string'

interface DistPackageJson {
  module: string
  main: string
  exports: Record<string, {
    import?: string
    types?: string
    require?: string
  }>
}

/**
 * 发布：把 packages/entry 的 package.json 投到 dist 根、按产物重新生成 exports，再 npm publish。
 * `tsx scripts/publish.ts --dry-run` 只做打包预检。
 */
async function main(): Promise<void> {
  const isDryRun = process.argv.slice(2).includes('--dry-run')

  // --provenance 要拿 CI 的 OIDC 身份签名，本地跑会直接失败，所以只在 Actions 里加
  const provenance = Boolean(process.env.GITHUB_ACTIONS) && !isDryRun

  await destPkg()

  const args = [
    'publish',
    '--registry',
    'https://registry.npmjs.org',
    '--access',
    'public',
  ]

  if (provenance)
    args.push('--provenance')

  if (isDryRun)
    args.push('--dry-run')

  // 用 spawnSync 自己收退出码：npm publish 会因为版本低于 registry 上的 latest
  // 而拒绝（比如仓库版本号落后于已发布版本），这种情况下绝不能让流水线报成功。
  const result = spawnSync('npm', args, {
    cwd: distDir,
    stdio: 'inherit',
    shell: process.platform === 'win32',
  })

  if (result.error)
    throw result.error

  if (result.status !== 0)
    throw new Error(`npm publish 失败，退出码 ${result.status}`)
}

async function destPkg(): Promise<void> {
  const distPkgFile = path.resolve(distDir, './package.json')

  await fsp.cp(
    entryPackage,
    distPkgFile,
  )

  const jsonObj = readJsonSync(distPkgFile) as DistPackageJson

  jsonObj.module = 'index.esm.js'
  jsonObj.main = 'index.esm.js'
  jsonObj.exports = {
    '.': {
      import: './index.esm.js',
      types: './index.d.ts',
    },
  }

  const distTree = readdirAsFlattenedTree(distDir)
  const modelEntries = distTree
    .filter(item => item.filename === 'index.mjs')

  modelEntries.forEach((item) => {
    const cjsPath = replaceRight(item.id, '.mjs', '.cjs')

    let relativePath = path.relative(distDir, item.pid ?? '').replace(/\\/g, '/')

    relativePath = relativePath
      ? `./${relativePath}`
      : '.'

    jsonObj.exports[relativePath] = {
      import: `${relativePath}` + `/${item.filename}`,
      types: `${relativePath}` + `/${item.filename.replace('.mjs', '.d.ts')}`,
    }

    if (existsSync(cjsPath)) {
      jsonObj.exports[relativePath].require = `${relativePath}` + `/${item.filename.replace('.mjs', '.cjs')}`
    }
  })

  const cssEntries = distTree
    .filter(item => item.filename === 'index.css')

  cssEntries.forEach((item) => {
    let relativePath = path.relative(distDir, item.pid ?? '').replace(/\\/g, '/')

    relativePath = relativePath
      ? `./${relativePath}`
      : '.'

    const relativeFile = `${relativePath}` + `/${item.filename}`

    jsonObj.exports[relativeFile] = {
      import: relativeFile,
    }
  })

  writeJsonSync(distPkgFile, jsonObj, 2)
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
