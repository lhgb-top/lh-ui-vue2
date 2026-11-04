import { describe, expect, it } from 'vitest'
import { computed } from 'vue'
import { existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'
import { enUS, setLocale, t, zhCN } from '../../src/locale'

const __dirname = dirname(fileURLToPath(import.meta.url))

describe('locale adapter（share emitter → ref）', () => {
  it('t() 透传 share 单例并支持兜底', () => {
    setLocale('zh-CN')
    expect(t('input.placeholder')).toBe('请输入')
    expect(t('not.a.key', '兜底')).toBe('兜底')
  })

  it('语言切换触发重算：computed 消费 t() 能响应 emitter bump', () => {
    setLocale('zh-CN')
    const text = computed(() => t('input.placeholder'))
    expect(text.value).toBe('请输入')
    setLocale('en-US')
    expect(text.value).toBe('Please input')
    setLocale('zh-CN')
    expect(text.value).toBe('请输入')
  })

  it('解构使用不丢失语义（t 内部读 ref，与实例无关）', () => {
    const tt = t
    expect(tt('input.placeholder')).toBe('请输入')
  })

  it('转发语言包', () => {
    expect(Object.keys(zhCN).length).toBeGreaterThan(0)
    expect(Object.keys(enUS).length).toBeGreaterThan(0)
  })

  it('日期/时间组件的导航与占位文案键在六个语言包中齐备', () => {
    setLocale('zh-CN')
    expect(t('datepicker.prevMonth')).toBe('上一月')
    expect(t('datepicker.nextMonth')).toBe('下一月')
    expect(t('datepicker.placeholder')).toBe('请选择日期')
    expect(t('timepicker.placeholder')).toBe('请选择时间')
    expect(t('image.close')).toBe('关闭图片预览')
    // 非中文包同样有这些键（不再回落硬编码中文）
    setLocale('en-US')
    expect(t('datepicker.prevMonth')).toBe('Previous month')
    expect(t('datepicker.nextMonth')).toBe('Next month')
    expect(t('datepicker.placeholder')).toBe('Select date')
    expect(t('timepicker.placeholder')).toBe('Select time')
    expect(t('image.close')).toBe('Close image preview')
    setLocale('zh-CN')
  })
})

/**
 * locale 使用键门禁：本仓源码里 t()/tm() 字面量键 ⊆ share zh-CN 叶子键。
 * S-23 类漏键的根本防线（漏键会让非中文语言回显中文 fallback）。
 * 兄弟仓脚本经 createRequire 加载——绕开 vite 模块图（仓外绝对路径会被
 * 改写成 `/id/D:\...` 外部 id，fs.allow 也救不回）；家族布局下存在、
 * CI 单仓 clone 时不存在则跳过（与 local-share-alias 存在性守卫同口径）。
 */
const SHARE_SCRIPT = join(__dirname, '../../../lh-ui-share/scripts/collect-used-locale-keys.mjs')

describe('locale 使用键门禁', () => {
  it.skipIf(!existsSync(SHARE_SCRIPT))(
    '本仓 t()/tm() 字面量键都在 share zh-CN 语言包内（防漏键回退中文）',
    () => {
      const req = createRequire(import.meta.url)
      const { collectUsedLocaleKeys, collectLocaleLeafKeys, findMissingKeys } = req(SHARE_SCRIPT)
      const used = collectUsedLocaleKeys({ sourceDir: join(__dirname, '../../src') })
      const leaves = collectLocaleLeafKeys(zhCN)
      expect(findMissingKeys(used, leaves)).toEqual([])
    },
  )
})
