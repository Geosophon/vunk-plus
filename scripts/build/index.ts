import { workRoot } from '@lib-env/path'
import { run } from '@vunk/shared/node/process'
import { clearDist } from './clear-dist'
import { distPackages } from './dist-packages'
import { mergeCssToDist } from './merge-css-to-dist'

/** 库构建总入口：清 dist → 并行构建各包 → 汇总产物 → 合并入口样式 */
async function main(): Promise<void> {
  await clearDist()

  await run(
    'pnpm run --filter "./packages/**/*" --parallel build',
    workRoot,
  )

  await distPackages()
  await mergeCssToDist()
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
