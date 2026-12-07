/* eslint-disable no-console */
import mri from 'mri'
import { docRoot } from '@lib-env/path'
import path from 'path'
import { createMd, createVue } from './temp'
import fsp from 'fs/promises'
import { camelize, capitalize } from 'vue'
import { readJsonSync, writeJsonSync } from '@vunk/shared/node/fs'

type MriDataP = keyof typeof import(
  '../../../docs/renderer/crowdin/zh-CN/pages/component.json'
)

const componentJsonFile = path.resolve(
  docRoot,
  './renderer/crowdin/zh-CN/pages/component.json',
)

interface MriData {
  p: MriDataP // parent
  l: string // link aaa-bbb
  t: string // text AaaBbb
}

const argv = process.argv.slice(2)
const mriData = mri<MriData>(argv)
if (!mriData.l) {
  console.error('请输入 link 和 title 作为参数')
  process.exit(1)
}

if (!mriData.t) {
  mriData.t = capitalize(camelize(mriData.l))
}

/** 在 docs 里补一个组件页：crowdin 目录项 + +Page.md + examples/basic.vue */
async function main(): Promise<void> {
  // 1. crowdin pages 中的 component.json 补一条链接
  const json = readJsonSync(componentJsonFile)

  const whereAdd = json[mriData.p]
  if (!whereAdd) {
    console.error(`componentJson 中 找不到 p = ${mriData.p}  的键`)
    process.exit(1)
  }

  whereAdd.children ||= []

  whereAdd.children.push({
    link: '/' + mriData.l,
    text: mriData.t,
  })

  writeJsonSync(componentJsonFile, json, 2)

  // 2. pages/zh-CN/component/<link>/+Page.md
  const componentMdRoot = path.resolve(docRoot, './pages/zh-CN/component')

  const componentDir = path.resolve(componentMdRoot, mriData.l)
  await fsp.mkdir(componentDir, {
    recursive: true,
  })

  await fsp.writeFile(
    path.resolve(componentDir, `+Page.md`),
    createMd(mriData.t, mriData.l),
    {
      encoding: 'utf-8',
    },
  )

  // 3. examples/<link>/basic.vue
  const theExamplesPath = path.resolve(docRoot, `./examples/${mriData.l}`)
  await fsp.mkdir(theExamplesPath, {
    recursive: true,
  })

  await fsp.writeFile(
    path.resolve(theExamplesPath, `basic.vue`),
    createVue(mriData),
    {
      encoding: 'utf-8',
    },
  )
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
