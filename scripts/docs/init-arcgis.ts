import fsp from 'fs/promises'
import path from 'path'
import { workRoot, docRoot } from '@lib-env/path'

const inputAssets = path.resolve(workRoot, './node_modules/@arcgis/core/assets')
const outputAssets = path.resolve(docRoot, './public/Esri')

/** 把 @arcgis/core 的静态资源拷到 docs/public/Esri */
async function main(): Promise<void> {
  await fsp.cp(inputAssets, outputAssets, {
    recursive: true,
  })
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
