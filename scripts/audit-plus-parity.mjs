/**
 * 契约对齐审计：逐组件对比 vue2 与 plus 两仓的公开契约（props / emits / slots）。
 *
 * 用法：node scripts/audit-plus-parity.mjs [--compact]
 * 输出：每个组件的 only-vue2 / only-plus 差异，以及汇总。
 *
 * 语义归一化（Vue2 ↔ Vue3 差异自动标记为「语义差异」不算缺口）：
 *   props:  vue2 value            ↔ plus modelValue
 *   emits:  vue2 input            ↔ plus update:modelValue
 *           vue2 update:visible   ↔ plus update:modelValue（同 visible 双绑）
 *
 * 提取来源：
 *   props  —— types.ts 的 interface LhXxxProps 字段（两仓 58 组件全部声明）
 *   emits  —— types.ts 的 LhXxxEmits + src 下所有 emit('x') / $emit('x') 调用
 *   slots  —— index.vue 模板里的 <slot name="x">（无 name 记为 default）
 */
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import ts from 'typescript'

const root = dirname(dirname(fileURLToPath(import.meta.url)))
const PLUS_ROOT = join(root, '..', 'lh-ui-plus', 'packages', 'components')
const V2_ROOT = join(root, 'src', 'components')

const compact = process.argv.includes('--compact')

if (!existsSync(PLUS_ROOT)) {
  console.error(`[audit] plus 仓不存在：${PLUS_ROOT}，家族布局下才能运行`)
  process.exit(1)
}

/** 扫描组件目录（含 src/ 的目录视为组件） */
function componentDirs(rootDir) {
  return readdirSync(rootDir)
    .filter((name) => statSync(join(rootDir, name)).isDirectory())
    .map((name) => ({ name, dir: join(rootDir, name, 'src') }))
    .filter(({ dir }) => existsSync(dir))
}

/** 递归收集目录下文件 */
function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name)
    if (statSync(full).isDirectory()) walk(full, out)
    else out.push(full)
  }
  return out
}

/** 用 TS compiler API从 types.ts 提取指定 interface 的字段名 */
function interfaceFields(file, suffix) {
  if (!existsSync(file)) return new Set()
  const source = ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true)
  const fields = new Set()
  const visit = (node) => {
    if (ts.isInterfaceDeclaration(node) && node.name.text.endsWith(suffix)) {
      for (const member of node.members) {
        if (ts.isPropertySignature(member) && member.name) fields.add(member.name.getText(source))
      }
    }
    node.forEachChild(visit)
  }
  visit(source)
  return fields
}

/** 从源文件集合提取 emit 事件名（emit('x') / this.$emit('x') / Emits interface） */
function collectEmits(srcDir, typesFile) {
  const names = new Set()
  const files = walk(srcDir).filter((f) => f.endsWith('.ts') || f.endsWith('.vue'))
  for (const file of files) {
    const text = readFileSync(file, 'utf8')
    for (const m of text.matchAll(/\$?emit\(\s*['"]([a-zA-Z][a-zA-Z0-9:]*)['"]/g)) {
      names.add(m[1])
    }
  }
  // LhXxxEmits interface（call 签名式与映射式两种写法）
  if (existsSync(typesFile)) {
    const source = ts.createSourceFile(
      typesFile,
      readFileSync(typesFile, 'utf8'),
      ts.ScriptTarget.Latest,
      true,
    )
    const visit = (node) => {
      if (ts.isInterfaceDeclaration(node) && node.name.text.endsWith('Emits')) {
        for (const member of node.members) {
          if (ts.isPropertySignature(member) && member.name) names.add(member.name.getText(source))
          if (ts.isCallSignatureDeclaration(member) && member.parameters[0]?.type) {
            // (event: 'open'): void 形式
            const literal = member.parameters[0].type.getText(source).replace(/['"]/g, '')
            if (literal) names.add(literal)
          }
        }
      }
      node.forEachChild(visit)
    }
    visit(source)
  }
  return names
}

/** 从 index.vue 提取具名插槽（无 name 的记 default） */
function collectSlots(srcDir) {
  const slots = new Set()
  const vueFile = join(srcDir, 'index.vue')
  if (!existsSync(vueFile)) return slots
  const text = readFileSync(vueFile, 'utf8')
  for (const m of text.matchAll(/<slot[^>]*\bname=['"]([a-zA-Z-]+)['"]/g)) slots.add(m[1])
  if (/<slot(?![^>]*\bname=)[^>]*>/.test(text)) slots.add('default')
  return slots
}

/**
 * 归一化：把 vue2 的 Vue2 风格契约名映射到 plus 语义，便于直接比对。
 * 仅当 plus 侧不存在同名原始契约时才映射（否则是同名对撞，不算差异）。
 * 返回 { name, semantic: 是否为已知 Vue2 语义差异 }
 */
function normalizeV2(prop, kind, plusRaw) {
  if (plusRaw.has(prop)) return { name: prop, semantic: false }
  if (kind === 'prop' && prop === 'value') return { name: 'modelValue', semantic: true }
  if (kind === 'emit' && prop === 'input') return { name: 'update:modelValue', semantic: true }
  if (kind === 'emit' && prop === 'update:visible') return { name: 'update:modelValue', semantic: true }
  return { name: prop, semantic: false }
}

const v2Dirs = componentDirs(V2_ROOT)
const plusDirs = componentDirs(PLUS_ROOT)
const plusNames = new Set(plusDirs.map((d) => d.name))

const results = []
let onlyV2Components = []
let onlyPlusComponents = []

for (const { name, dir } of v2Dirs) {
  if (!plusNames.has(name)) {
    onlyV2Components.push(name)
    continue
  }
  const plusDir = join(PLUS_ROOT, name, 'src')

  const v2Props = interfaceFields(join(dir, 'types.ts'), 'Props')
  const plusProps = interfaceFields(join(plusDir, 'types.ts'), 'Props')
  const v2Emits = collectEmits(dir, join(dir, 'types.ts'))
  const plusEmits = collectEmits(plusDir, join(plusDir, 'types.ts'))
  const v2Slots = collectSlots(dir)
  const plusSlots = collectSlots(plusDir)

  const diff = (v2Set, plusSet, kind) => {
    const plusRaw = new Set(plusSet)
    const v2Norm = new Map([...v2Set].map((p) => [normalizeV2(p, kind, plusRaw).name, p]))
    const plusNorm = new Map([...plusSet].map((p) => [p, p]))
    const onlyV2 = []
    const onlyPlus = []
    for (const [norm, orig] of v2Norm) {
      if (!plusNorm.has(norm)) {
        onlyV2.push(normalizeV2(orig, kind, plusRaw).semantic ? `${orig}（语义差异）` : orig)
      }
    }
    for (const [norm, orig] of plusNorm) {
      if (!v2Norm.has(norm)) onlyPlus.push(orig)
    }
    return { onlyV2, onlyPlus }
  }

  const propsDiff = diff(v2Props, plusProps, 'prop')
  const emitsDiff = diff(v2Emits, plusEmits, 'emit')
  const slotsDiff = diff(v2Slots, plusSlots, 'slot')

  const hasGap =
    propsDiff.onlyV2.length ||
    propsDiff.onlyPlus.length ||
    emitsDiff.onlyV2.filter((e) => !e.includes('语义差异')).length ||
    emitsDiff.onlyPlus.length ||
    slotsDiff.onlyV2.length ||
    slotsDiff.onlyPlus.length

  results.push({ name, propsDiff, emitsDiff, slotsDiff, hasGap })
}

for (const { name } of plusDirs) {
  if (!componentDirs(V2_ROOT).some((d) => d.name === name)) onlyPlusComponents.push(name)
}

// 输出
const gaps = results.filter((r) => r.hasGap)
console.log(`[audit] 对比 ${results.length} 个两仓共有组件`)
if (onlyV2Components.length) console.log(`仅 vue2 有的组件：${onlyV2Components.join(', ')}`)
if (onlyPlusComponents.length) console.log(`仅 plus 有的组件：${onlyPlusComponents.join(', ')}`)

if (compact) {
  console.log(`\n存在差异的组件（${gaps.length}/${results.length}）：`)
  for (const r of gaps) {
    const parts = []
    const fmt = (d) => {
      const a = [...d.onlyV2, ...d.onlyPlus.map((p) => `+${p}`)]
      return a.length ? a.join(' ') : ''
    }
    for (const [label, d] of [
      ['props', r.propsDiff],
      ['emits', r.emitsDiff],
      ['slots', r.slotsDiff],
    ]) {
      const f = fmt(d)
      if (f) parts.push(`${label}: ${f}`)
    }
    console.log(`  ${r.name} — ${parts.join(' | ')}`)
  }
} else {
  for (const r of gaps) {
    console.log(`\n### ${r.name}`)
    for (const [label, d] of [
      ['props', r.propsDiff],
      ['emits', r.emitsDiff],
      ['slots', r.slotsDiff],
    ]) {
      if (d.onlyV2.length) console.log(`  仅 vue2 ${label}: ${d.onlyV2.join(', ')}`)
      if (d.onlyPlus.length) console.log(`  仅 plus ${label}: ${d.onlyPlus.join(', ')}`)
    }
  }
}

const semanticOnly = results.filter(
  (r) =>
    !r.hasGap &&
    (r.emitsDiff.onlyV2.some((e) => e.includes('语义差异')) || r.propsDiff.onlyV2.some((e) => e.includes('语义差异'))),
)
console.log(`\n[audit] 汇总：${gaps.length} 个组件存在实质差异，${semanticOnly.length} 个仅有 Vue2 语义差异（合理）`)
