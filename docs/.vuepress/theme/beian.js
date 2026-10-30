/**
 * 备案/版权 footer 行（VuePress 1.x 适配器）
 *
 * 数据来自 docs/.beian/beian.json —— 由工作区根 scripts/sync-beian.mjs 从
 * lh-feng-mo-workspace 的 sharedSite 真源生成（含本站 beian.local.json 覆盖，
 * 机制见工作区 docs/备案资源同步方案.md）。本文件只负责渲染格式，不含数据副本。
 *
 * 渲染约定（与 feng-mo 五站及家族另九站一致）：
 * - 中文界面（lang 以 zh 开头）：版权 | ICP 备案 | 公安备案（带徽标图标）。
 * - 非中文界面：仅版权（英文署名）。
 * - 结束年份取当前年，禁止硬编码年份。
 *
 * 用 .js 而非 .ts：VuePress 1 子工程的 SFC 走 ts-loader，未配 resolveJsonModule；
 * 纯 JS + webpack 原生 json loader 最稳。
 */
import beian from '../../.beian/beian.json'

const isZh = (lang) => String(lang || '').startsWith('zh')

/**
 * 生成备案/版权行 HTML（v-html 渲染）。
 * @param {string} lang 当前页语言（this.$lang）
 * @param {string} base 站点 base（this.$site.base，首尾带斜杠）
 */
export function beianCopyright(lang, base) {
  const year = new Date().getFullYear()
  const cy = beian.copyright
  const parts = [`Copyright © ${cy.foundedYear}-${year} ${isZh(lang) ? cy.holder : cy.holderEn}`]
  if (cy.suffixHtml) parts.push(cy.suffixHtml)

  const b = beian.beian
  if (b && !b.hide && isZh(lang)) {
    parts.push(`<a href="${b.icp.url}" target="_blank" rel="noopener">${b.icp.label}</a>`)
    const icon = `${String(base || '/').replace(/\/$/, '')}${b.police.icon}`
    parts.push(
      `<a href="${b.police.url}" target="_blank" rel="noopener">` +
        `<img src="${icon}" alt="公安备案徽标" style="height:1em;width:auto;vertical-align:-0.15em;margin:0 2px">` +
        `${b.police.label}</a>`,
    )
  }
  return parts.join(' | ')
}

export default { beianCopyright }
