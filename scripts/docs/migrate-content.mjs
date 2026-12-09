/**
 * 把旧站 pages/zh-CN/**\/+Page.md 迁移成 vike-vue-content 的 content 布局。
 *
 * 旧站有三种容器，新站（vike-vue-content）只有 :::demo 内置：
 *
 *   :::demo                    -> :::demo{preview="a/b.vue"}
 *   a/b
 *   :::
 *
 *   :::props   从 TS 源码抽 props 表  -> 迁移期用 getPropsContainerTableData 算好，
 *                                      直接写成 markdown 表格
 *   :::source  展示源码              -> 迁移期读文件，写成代码块
 *
 * 这样新站不依赖任何自定义容器插件，内容全是纯 markdown。
 * 代价是 props 改了要重跑本脚本 —— 但改 props 本来就要改文档，可接受。
 *
 * 用法：node scripts/docs/migrate-content.mjs [--dry] [--only=kind/name]
 */
import { readFile, writeFile, mkdir, readdir, copyFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import MarkdownIt from 'markdown-it'
import { propsContainerPlugin } from '@vunk/shared/markdown/plugins/propsContainerPlugin'
const here = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(here, '../..')
const docs = path.join(root, 'docs')
const pagesDir = path.join(docs, 'pages/zh-CN')
const examplesDir = path.join(docs, 'examples')
const contentDir = path.join(docs, 'content/zh-CN')
const demosDir = path.join(docs, 'demos')

const packagesDir = path.join(root, 'packages')
const componentsDir = path.join(packagesDir, 'components')

// props 表格没法直接 import 提取函数（包没导出），但插件本身就是把 props
// 渲染成 markdown 表格再 parse，所以这里跑一遍插件拿它产出的 HTML 表格，
// HTML 表格内联在 markdown 里是合法的，comark 会照常渲染。
const mdProps = new MarkdownIt({ html: true })
mdProps.use(propsContainerPlugin, { root: componentsDir })

function renderPropsTable(bodyLines) {
  // 容器体可能带 >>>leading / >>>trailing 追加行，这些是插件自己支持的语法，
  // 所以整块原样交给它，不要逐行当路径解析
  const body = bodyLines.join('\n')
  const html = mdProps.render(`:::props\n${body}\n:::`)
    .replace(/<!--[\s\S]*?-->/g, '')
    .trim()
  if (!html || !html.includes('<table')) return null
  return html
}

const dry = process.argv.includes('--dry')
const onlyArg = process.argv.find(a => a.startsWith('--only='))
const only = onlyArg ? onlyArg.slice('--only='.length) : null

/** 探针：补全无扩展名的源码路径 */
function resolveSource(base) {
  const tries = [base, `${base}.ts`, `${base}.tsx`, `${base}.d.ts`, `${base}.vue`, `${base}.js`, path.join(base, 'index.ts'), path.join(base, 'index.vue')]
  for (const t of tries) if (existsSync(t) && !t.endsWith(path.sep)) return t
  return null
}

function escapeCell(v) {
  return String(v ?? '').replace(/\|/g, '\\|').replace(/\n+/g, ' ').trim()
}

/** props 行数据 -> markdown 表格 */
function propsTable(rows) {
  if (!rows.length) return '_无_'
  const head = ['属性', '类型', '默认值', '说明']
  const lines = [
    `| ${head.join(' | ')} |`,
    `| ${head.map(() => '---').join(' | ')} |`,
  ]
  for (const r of rows) {
    const name = r.link ? `[${r.prop}](${r.link})` : r.prop
    const flags = []
    if (r.required) flags.push('必填')
    if (r.isMember) flags.push('双向绑定')
    const desc = [r.description, flags.length ? `（${flags.join('，')}）` : ''].join('')
    lines.push(`| ${escapeCell(name)} | ${escapeCell(r.type)} | ${escapeCell(r.default || '-')} | ${escapeCell(desc || '-')} |`)
  }
  return lines.join('\n')
}

/** 源码 -> 代码块 */
async function sourceBlock(absPath, relForTitle) {
  const code = await readFile(absPath, 'utf8')
  const ext = path.extname(absPath).replace('.', '') || 'ts'
  const lang = ext === 'vue' ? 'vue' : ext === 'tsx' ? 'tsx' : 'ts'
  const title = relForTitle.replace(/\\/g, '/')
  return [`\`\`\`${lang}`, `// ${title}`, code.replace(/\n+$/, ''), '```'].join('\n')
}

/** 把 demo 相对路径补全成 demos 目录里真实存在的键（含扩展名） */
function demoKey(rel) {
  const abs = resolveSource(path.join(examplesDir, rel))
  if (!abs) return null
  return path.relative(examplesDir, abs).replace(/\\/g, '/')
}

function convertDemo(source) {
  const lines = source.split(/\r?\n/)
  const out = []
  const demos = []
  const warnList = []
  for (let i = 0; i < lines.length; i++) {
    if (/^:::demo\s*$/.test(lines[i])) {
      const body = []
      let j = i + 1
      while (j < lines.length && !/^:::\s*$/.test(lines[j])) { body.push(lines[j]); j++ }
      const entries = body.map(l => l.trim()).filter(Boolean)
      if (!entries.length) { out.push(lines[i]); continue }

      let preview = null
      const subs = []
      let inInject = false
      for (const entry of entries) {
        // `>>>var` ... `[a, b]` ... `>>>` 是旧站给 demo 附加「额外源码标签页」，
        // 不是注入到组件变量里，demo 本身照常跑，丢的只是那几个源码 tab
        if (entry.startsWith('>>>')) { inInject = !inInject; continue }
        if (inInject) {
          const m = entry.match(/\[(.*?)\]/)
          if (m) m[1].split(',').forEach(x => { const t = x.trim(); if (t) subs.push(t) })
          continue
        }
        if (!preview) preview = entry
      }
      if (!preview) { out.push(lines[i]); continue }

      const pk = demoKey(preview)
      if (!pk) { warnList.push(`demo 文件缺失: ${preview}`); out.push(`> demo 文件缺失：\`${preview}\``); i = j; continue }

      // vike-vue-content 支持多源码：`:source='[...]'`（冒号是 MDC 的 JS 表达式绑定）
      const subKeys = subs.map(demoKey).filter(Boolean)
      const missing = subs.filter(s => !demoKey(s))
      if (missing.length) warnList.push(`附加源码缺失: ${missing.join(', ')}`)
      const sourceList = [pk, ...subKeys.filter(k => k !== pk)]

      if (sourceList.length > 1) {
        const arr = sourceList.map(s => `"${s}"`).join(', ')
        out.push(`:::demo{preview="${pk}", :source='[${arr}]'}`)
      } else {
        out.push(`:::demo{preview="${pk}"}`)
      }
      demos.push(pk)
      i = j
      continue
    }
    out.push(lines[i])
  }
  return { text: out.join('\n'), demos, warnList }
}

/** 把 :::props / :::source 就地展开成静态内容 */
async function inlineContainers(source, label) {
  const lines = source.split(/\r?\n/)
  const out = []
  const warnings = []
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(/^(:{3,4})(props|source)\s*$/)
    if (!m) { out.push(lines[i]); continue }
    const [, fence, kind] = m
    const body = []
    let j = i + 1
    const closeRe = new RegExp(`^${fence}\\s*$`)
    while (j < lines.length && !closeRe.test(lines[j])) { body.push(lines[j]); j++ }
    const entries = body.map(l => l.trim()).filter(Boolean)

    for (const entry of entries) {
      if (kind === 'props') break
      // >>>>leading 之类是旧站的追加语法，这里没有等价能力，保留原文并告警
      if (entry.startsWith('>')) { warnings.push(`${label}: ${kind} 里有 >>> 追加语法: ${entry}`); out.push(entry); continue }
      const abs = resolveSource(path.join(packagesDir, entry))
      if (!abs) { warnings.push(`${label}: 找不到 ${kind} 源码 ${entry}`); out.push(`> 源码缺失：\`${entry}\``); continue }
      out.push(await sourceBlock(abs, path.relative(packagesDir, abs)))
    }
    if (kind === 'props') {
      const html = renderPropsTable(body)
      if (!html) { warnings.push(`${label}: props 解析为空 (${entries[0] ?? '空容器'})`); out.push(`> props 解析失败：\`${entries[0] ?? ''}\``) }
      else out.push(html)
    }
    i = j
  }
  return { text: out.filter(l => l !== undefined).join('\n'), warnings }
}

async function walk(dir, acc = []) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) await walk(full, acc)
    else if (entry.name === '+Page.md') acc.push(full)
  }
  return acc
}

async function copyDemo(name) {
  const from = path.join(examplesDir, name)
  if (!existsSync(from)) return 0
  const to = path.join(demosDir, name)
  let n = 0
  // 整个示例目录照搬：demo 可能拆在子目录里，也可能 import 同目录的 .ts/.json，
  // 只拷顶层 .vue 会让这些 demo 在 build 时报 Module not found
  async function copyDir(srcDir, dstDir) {
    const entries = await readdir(srcDir, { withFileTypes: true })
    if (!dry) await mkdir(dstDir, { recursive: true })
    for (const e of entries) {
      const s = path.join(srcDir, e.name)
      const d = path.join(dstDir, e.name)
      if (e.isDirectory()) { await copyDir(s, d); continue }
      if (!dry) await copyFile(s, d)
      n++
    }
  }
  await copyDir(from, to)
  return n
}

const files = await walk(pagesDir)
const migrated = []
const skipped = []
const allWarnings = []

for (const file of files) {
  const kind = path.basename(path.dirname(path.dirname(file)))
  const name = path.basename(path.dirname(file))
  const label = `${kind}/${name}`
  if (only && only !== label) continue

  const raw = await readFile(file, 'utf8')

  // >>> 变量注入在 vike-vue-content 的 :::demo 下没有等价表达，
  // 但它在 :::props / :::source 里是可忽略的追加行，所以不整页跳过，
  // 由各容器的解析各自处理
  const rawHasDemoInject = /^>>>/m.test(raw)

  let text = raw
  // HTML 注释里常裹着「暂时隐藏」的示例，形如 `:::demo ... ::: -->`，
  // 闭合行带 `-->` 会让容器解析吞掉后面整篇内容；注释本身不渲染，直接剥掉
  const stripped = text.replace(/<!--[\s\S]*?-->/g, '')
  if (stripped !== text) {
    allWarnings.push(`${label}: 移除了 HTML 注释块（其中若有 :::demo 不会被迁移）`)
    text = stripped
  }
  const containers = await inlineContainers(text, label)
  text = containers.text
  allWarnings.push(...containers.warnings)

  const demo = convertDemo(text)
  text = demo.text
  if (demo.warnList.length) allWarnings.push(`${label}: ${demo.warnList.join(' / ')}`)
  const demoDirs = [...new Set(demo.demos.map(p => p.split('/')[0]))]
  for (const d of demoDirs) await copyDemo(d)

  const outPath = path.join(contentDir, kind, `${name}.md`)
  if (!dry) {
    await mkdir(path.dirname(outPath), { recursive: true })
    await writeFile(outPath, text.endsWith('\n') ? text : text + '\n', 'utf8')
  }
  migrated.push(`${label}  (${demo.demos.length} demos${containers.warnings.length ? ', ' + containers.warnings.length + ' warn' : ''})`)
}

console.log(`\n迁移 ${migrated.length} 个页面${dry ? '（dry-run）' : ''}：`)
migrated.forEach(m => console.log('  ✓ ' + m))
if (skipped.length) {
  console.log(`\n跳过 ${skipped.length} 个：`)
  skipped.forEach(s => console.log('  - ' + s))
}
if (allWarnings.length) {
  console.log(`\n告警 ${allWarnings.length} 条：`)
  allWarnings.forEach(w => console.log('  ! ' + w))
}
