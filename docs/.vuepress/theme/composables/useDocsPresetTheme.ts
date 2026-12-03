/**
 * 文档站预设主题切换（VuePress 1.x / Vue 2.7 版）
 *
 * 与 VitePress 站的 docs/.vitepress/composables/useDocsPresetTheme.ts 同机制，
 * 但 VuePress 1 的主题入口在 Node 侧、客户端走 webpack 4：
 * - 客户端经 scripts/local-share-alias-webpack.mjs 解析到同级 share 仓源码，
 *   兄弟仓不存在时回退 npm 包（webpack 4 无 exports 字段，故用裸导入
 *   '@lh-ui/share' 走 main → lib/index.js，theme 由根入口聚合导出）；
 * - 预设变量写 <style id="lh-preset-theme"> 样式表节点（特异性 0,1,0），
 *   不能写 documentElement 内联 style（1,0,0,0 会压过暗色变量表）；
 * - localStorage 键统一 lh-docs-preset，与 config.ts 的防闪烁脚本同键读写。
 *
 * 本模块刻意不依赖 Vue 响应式：组件层（Options API）自己持有 data 状态。
 */
import {
  LH_THEME_PRESETS,
  buildPresetStyleText,
  LH_PRESET_THEME_STYLE_ID,
} from '@lh-ui/share'

export const STORAGE_KEY = 'lh-docs-preset'

/** 预设清单（真源在 @lh-ui/share，本仓不持有副本） */
export const PRESETS = LH_THEME_PRESETS

/** 读取持久化的预设名，未命中或失效时回退默认预设（青花瓷） */
export function readStoredPreset(): string {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored && LH_THEME_PRESETS.some((p) => p.name === stored)) return stored
  } catch {
    /* localStorage 不可用时静默失败 */
  }
  return LH_THEME_PRESETS[0].name
}

/**
 * 把预设 vars 写入 <style id="lh-preset-theme"> 并挪到 head 末尾。
 * 与 config.ts 的 FOUC 脚本共用同一个元素（同一机制、同一特异性）。
 */
export function applyPreset(name: string) {
  if (typeof document === 'undefined') return
  const preset = LH_THEME_PRESETS.find((p) => p.name === name)
  if (!preset) return
  let styleEl = document.getElementById(LH_PRESET_THEME_STYLE_ID) as HTMLStyleElement | null
  if (!styleEl) {
    styleEl = document.createElement('style')
    styleEl.id = LH_PRESET_THEME_STYLE_ID
  }
  styleEl.textContent = buildPresetStyleText(preset.vars)
  document.head.appendChild(styleEl)
}

/** 持久化预设名 */
export function storePreset(name: string) {
  try {
    localStorage.setItem(STORAGE_KEY, name)
  } catch {
    /* localStorage 不可用时静默失败 */
  }
}
