import { workRoot } from '@lib-env/path'
import { run } from '@vunk/shared/node/process'
import mri from 'mri'

interface MriData {
  v: string // aaa-bbb
}

const argv = process.argv.slice(2)
const mriData = mri<MriData>(argv)
if (!mriData.v) {
  mriData.v = 'latest'
}

const remoteImage = `t1.zjsophon.com:58088/snapshot/zz-platform-config:${mriData.v}`

async function main(): Promise<void> {
  await run(`docker build -t zz-platform-config:${mriData.v} .`, workRoot)
  await run(`docker tag zz-platform-config:${mriData.v} ${remoteImage}`, workRoot)
  await run(`docker push ${remoteImage}`, workRoot)
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
