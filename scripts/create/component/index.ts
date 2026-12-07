import mri from 'mri'

import fsp from 'fs/promises'
import path from 'path'
import { pkgsComponentsDir } from '@lib-env/path'
import { camelize, capitalize } from 'vue'
import { createCtxStr, createIndexStr, createTypesStr, createVueStr } from './temp'

interface MriData {
  name: string // aaa-bbb
}

const argv = process.argv.slice(2)
const mriData = mri<MriData>(argv)
const componentPath = path.resolve(pkgsComponentsDir, mriData.name)
const srcPath = path.resolve(componentPath, './src')

// aaa-bbb => AaaBbb
const capName = capitalize(camelize(mriData.name))

async function main(): Promise<void> {
  await fsp.mkdir(srcPath, {
    recursive: true,
  })

  await Promise.all([
    fsp.appendFile(
      path.resolve(componentPath, './index.ts'),
      createIndexStr(capName),
    ),
    fsp.appendFile(
      path.resolve(srcPath, './types.ts'),
      createTypesStr(),
    ),
    fsp.appendFile(
      path.resolve(srcPath, './index.vue'),
      createVueStr(capName),
    ),
    fsp.appendFile(
      path.resolve(srcPath, './ctx.ts'),
      createCtxStr(),
    ),
  ])
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
