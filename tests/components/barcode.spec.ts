import { afterEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import {
  canEncodeCode128,
  canEncodeEan13,
  countBarcodeDarkModules,
  ean13ChecksumDigit,
  encodeBarcode,
} from '@lh-ui/share/core/barcode'
import LhBarcode from '../../src/components/barcode'

/** path d 中 M 段数 = 条（深色）模块数 */
const segmentCount = (wrapper: ReturnType<typeof mount>) =>
  (wrapper.find('.lh-barcode__module').attributes('d') ?? '').split('M').length - 1

describe('LhBarcode', () => {
  afterEach(() => {
    document.body.innerHTML = ''
    vi.restoreAllMocks()
  })

  it('默认渲染（CODE128）：根类 lh-barcode + svg + viewBox 含静默区', () => {
    const wrapper = mount(LhBarcode, { propsData: { value: 'ABC' } })
    expect(wrapper.classes()).toContain('lh-barcode')
    expect(wrapper.classes()).not.toContain('lh-barcode--empty')
    const svg = wrapper.find('.lh-barcode__svg')
    expect(svg.exists()).toBe(true)
    // 'ABC' → 5 个 11 模块符号 + 13 模块终止符 = 68 模块，静区 10×2 → 88
    expect(svg.attributes('viewBox')).toBe('0 0 88 1')
    expect(segmentCount(wrapper)).toBeGreaterThan(0)
    wrapper.destroy()
  })

  it('模块位对齐：渲染条数 = core countBarcodeDarkModules（仅画条不画空）', () => {
    const wrapper = mount(LhBarcode, { propsData: { value: 'ABC' } })
    const result = encodeBarcode('ABC', { type: 'CODE128', margin: 10 })
    expect(segmentCount(wrapper)).toBe(countBarcodeDarkModules(result))
    wrapper.destroy()
  })

  it('margin 透传：viewBox 横向边长 = 模块位 + 2×静区', () => {
    const withMargin = mount(LhBarcode, {
      propsData: { value: 'ABC', margin: 4 },
    })
    // 68 + 8 = 76
    expect(withMargin.find('.lh-barcode__svg').attributes('viewBox')).toBe('0 0 76 1')
    withMargin.destroy()
    const defaultMargin = mount(LhBarcode, { propsData: { value: 'ABC' } })
    expect(defaultMargin.find('.lh-barcode__svg').attributes('viewBox')).toBe('0 0 88 1')
    defaultMargin.destroy()
  })

  it('EAN13：12 位输入自动补校验位，text 为 13 位数字', () => {
    // 校验位纯函数对齐：690123456789 → 2
    expect(ean13ChecksumDigit('690123456789')).toBe(2)
    const wrapper = mount(LhBarcode, {
      propsData: { value: '690123456789', type: 'EAN13', showText: true },
    })
    // EAN13 位 = 3 + 42 + 5 + 42 + 3 = 95 模块，静区 20 → 115
    expect(wrapper.find('.lh-barcode__svg').attributes('viewBox')).toBe('0 0 115 1')
    expect(wrapper.find('.lh-barcode__text').text()).toBe('6901234567892')
    wrapper.destroy()
  })

  it('EAN13 13 位合法输入（校验位匹配）正常编码', () => {
    const wrapper = mount(LhBarcode, {
      propsData: { value: '6901234567892', type: 'EAN13' },
    })
    expect(wrapper.classes()).not.toContain('lh-barcode--empty')
    wrapper.destroy()
  })

  it('EAN13 校验失败：console.warn 兜底 + 空态', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const wrapper = mount(LhBarcode, {
      propsData: { value: '6901234567893', type: 'EAN13' },
    })
    expect(wrapper.find('.lh-barcode__svg').exists()).toBe(false)
    expect(wrapper.classes()).toContain('lh-barcode--empty')
    expect(warn).toHaveBeenCalledTimes(1)
    expect(warn.mock.calls.at(0)?.[0]).toContain('[lh-ui/barcode]')
    // 纯函数对齐
    expect(canEncodeEan13('6901234567893')).toBe(false)
    expect(canEncodeEan13('6901234567892')).toBe(true)
    expect(canEncodeEan13('123')).toBe(false)
    wrapper.destroy()
  })

  it('showText 默认 false 不渲染可读数字；CODE128 原文输出', () => {
    const hidden = mount(LhBarcode, { propsData: { value: 'ABC' } })
    expect(hidden.find('.lh-barcode__text').exists()).toBe(false)
    hidden.destroy()
    const shown = mount(LhBarcode, { propsData: { value: 'LH-UI', showText: true } })
    expect(shown.find('.lh-barcode__text').text()).toBe('LH-UI')
    shown.destroy()
  })

  it('height 透传：svg height 属性；默认 64', () => {
    const wrapper = mount(LhBarcode, { propsData: { value: 'ABC', height: 80 } })
    expect(wrapper.find('.lh-barcode__svg').attributes('height')).toBe('80')
    wrapper.destroy()
    const def = mount(LhBarcode, { propsData: { value: 'ABC' } })
    expect(def.find('.lh-barcode__svg').attributes('height')).toBe('64')
    def.destroy()
  })

  it('svg 铺版宽度：模块数 × 2px', () => {
    const wrapper = mount(LhBarcode, { propsData: { value: 'ABC' } })
    expect(wrapper.find('.lh-barcode__svg').attributes('width')).toBe('176')
    wrapper.destroy()
  })

  it('color 透传：条色注入 path fill；未传走令牌兜底', () => {
    const colored = mount(LhBarcode, {
      propsData: { value: 'ABC', color: '#A63D40' },
    })
    expect(colored.find('.lh-barcode__module').attributes('fill')).toBe('#A63D40')
    colored.destroy()
    const token = mount(LhBarcode, { propsData: { value: 'ABC' } })
    expect(token.find('.lh-barcode__module').attributes('fill')).toBe(
      'var(--lh-text-primary, #1D2129)',
    )
    token.destroy()
  })

  it('bgColor 透传：铺满模块总数的背景 rect；未传不渲染 rect', () => {
    const withBg = mount(LhBarcode, {
      propsData: { value: 'ABC', bgColor: '#F6F1EA' },
    })
    const rect = withBg.find('.lh-barcode__svg rect')
    expect(rect.exists()).toBe(true)
    expect(rect.attributes('width')).toBe('88')
    expect(rect.attributes('height')).toBe('1')
    expect(rect.attributes('fill')).toBe('#F6F1EA')
    withBg.destroy()
    const noBg = mount(LhBarcode, { propsData: { value: 'ABC' } })
    expect(noBg.find('.lh-barcode__svg rect').exists()).toBe(false)
    noBg.destroy()
  })

  it('空 value：空态不渲染 svg（无 warn 噪音）', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const wrapper = mount(LhBarcode, { propsData: { value: '' } })
    expect(wrapper.find('.lh-barcode__svg').exists()).toBe(false)
    expect(wrapper.classes()).toContain('lh-barcode--empty')
    expect(warn).not.toHaveBeenCalled()
    wrapper.destroy()
  })

  it('CODE128 非 ASCII（中文）：canEncodeCode128 拒绝 → warn 空态', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    // 纯函数对齐
    expect(canEncodeCode128('ABC')).toBe(true)
    expect(canEncodeCode128('')).toBe(false)
    expect(canEncodeCode128('中文')).toBe(false)
    const wrapper = mount(LhBarcode, { propsData: { value: '中文' } })
    expect(wrapper.find('.lh-barcode__svg').exists()).toBe(false)
    expect(wrapper.classes()).toContain('lh-barcode--empty')
    expect(warn).toHaveBeenCalledTimes(1)
    wrapper.destroy()
  })

  it('value 动态切换：编码重算，viewBox 与 path 随之改变', async () => {
    const wrapper = mount(LhBarcode, { propsData: { value: 'ABC' } })
    const first = segmentCount(wrapper)
    await wrapper.setProps({ value: 'ABCD' })
    expect(wrapper.find('.lh-barcode__svg').attributes('viewBox')).not.toBe('0 0 88 1')
    expect(segmentCount(wrapper)).not.toBe(first)
    // 切回：确定性编码（同输入同输出）
    await wrapper.setProps({ value: 'ABC' } as object)
    expect(segmentCount(wrapper)).toBe(first)
    wrapper.destroy()
  })

  it('无障碍：根 role="img" + aria-label 默认「条形码」，label 可覆盖；空态保留', () => {
    const wrapper = mount(LhBarcode, { propsData: { value: 'ABC' } })
    expect(wrapper.attributes('role')).toBe('img')
    expect(wrapper.attributes('aria-label')).toBe('条形码')
    const labeled = mount(LhBarcode, {
      propsData: { value: 'ABC', label: '订单条形码' },
    })
    expect(labeled.attributes('aria-label')).toBe('订单条形码')
    labeled.destroy()
    const empty = mount(LhBarcode, { propsData: { value: '' } })
    expect(empty.attributes('role')).toBe('img')
    expect(empty.attributes('aria-label')).toBe('条形码')
    empty.destroy()
    wrapper.destroy()
  })

  it('幂等：同 props 重复挂载 path 一致（确定性编码）', () => {
    const first = mount(LhBarcode, { propsData: { value: 'ABC', margin: 4 } })
    const second = mount(LhBarcode, { propsData: { value: 'ABC', margin: 4 } })
    expect(second.find('.lh-barcode__module').attributes('d')).toBe(
      first.find('.lh-barcode__module').attributes('d'),
    )
    first.destroy()
    second.destroy()
  })
})
