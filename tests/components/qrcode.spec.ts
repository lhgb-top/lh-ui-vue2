import { afterEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import LhQrcode from '../../src/components/qrcode'

const VALUE = 'lh-ui 家族 · 水墨丹青'

/** 取 svg path 的 d 属性（深色模块合并路径） */
const pathOf = (wrapper: ReturnType<typeof mount>) =>
  wrapper.find('.lh-qrcode__module').attributes('d') as string

describe('LhQrcode', () => {
  afterEach(() => {
    document.body.innerHTML = ''
    vi.restoreAllMocks()
  })

  it('默认渲染：根类 lh-qrcode + svg + viewBox 含静默区 + 非空 path', () => {
    const wrapper = mount(LhQrcode, { propsData: { value: VALUE } })
    expect(wrapper.classes()).toContain('lh-qrcode')
    expect(wrapper.classes()).not.toContain('lh-qrcode--empty')
    const svg = wrapper.find('.lh-qrcode__svg')
    expect(svg.exists()).toBe(true)
    // VALUE 28 字节（UTF-8）→ 自动选 v3-M：size = 4*3+17 = 29，margin 4 → total = 37
    expect(svg.attributes('viewBox')).toBe('0 0 37 37')
    expect(pathOf(wrapper).length).toBeGreaterThan(0)
  })

  it('value 变化：矩阵重算，path 随之改变', async () => {
    const wrapper = mount(LhQrcode, { propsData: { value: '山水' } })
    const first = pathOf(wrapper)
    await wrapper.setProps({ value: '花鸟人物' })
    expect(pathOf(wrapper)).not.toBe(first)
    // 切回：确定性编码（同输入同输出）
    await wrapper.setProps({ value: '山水' })
    expect(pathOf(wrapper)).toBe(first)
  })

  it('level 透传：不同纠错级别产生不同矩阵', () => {
    const low = mount(LhQrcode, { propsData: { value: VALUE, level: 'L' } })
    const high = mount(LhQrcode, { propsData: { value: VALUE, level: 'H' } })
    expect(pathOf(low)).not.toBe(pathOf(high))
  })

  it('version 透传：固定版本 → viewBox 边长 = 4*version+17+2*margin', () => {
    const wrapper = mount(LhQrcode, {
      propsData: { value: VALUE, version: 5 },
    })
    // v5：size = 37，margin 4 → total = 45
    expect(wrapper.find('.lh-qrcode__svg').attributes('viewBox')).toBe('0 0 45 45')
  })

  it('version=0（默认）：自动选最小可容纳版本', () => {
    const wrapper = mount(LhQrcode, { propsData: { value: '一' } })
    // 单个三字节字符：v1-M 容量 14 字节足够
    expect(wrapper.find('.lh-qrcode__svg').attributes('viewBox')).toBe('0 0 29 29')
  })

  it('margin 透传：viewBox 边长随静默区变化', () => {
    // VALUE（28 字节）固定 v3：size = 29，margin 2 → total = 33
    const wrapper = mount(LhQrcode, {
      propsData: { value: VALUE, version: 3, margin: 2 },
    })
    expect(wrapper.find('.lh-qrcode__svg').attributes('viewBox')).toBe('0 0 33 33')
    // margin 4（默认）→ total = 37
    const bordered = mount(LhQrcode, {
      propsData: { value: VALUE, version: 3 },
    })
    expect(bordered.find('.lh-qrcode__svg').attributes('viewBox')).toBe('0 0 37 37')
  })

  it('超容量文本：try/catch 守卫降级空态（不渲染 svg）并 console.warn 兜底', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    // v40-H 最大约 1.2k 字节，3000 字节必超
    const wrapper = mount(LhQrcode, {
      propsData: { value: 'lh-ui'.repeat(600) },
    })
    expect(wrapper.find('.lh-qrcode__svg').exists()).toBe(false)
    expect(wrapper.classes()).toContain('lh-qrcode--empty')
    expect(warn).toHaveBeenCalledTimes(1)
    expect(warn.mock.calls.at(0)?.[0]).toContain('[lh-ui/qrcode]')
    // 根节点仍在（保持布局与无障碍语义）
    expect(wrapper.classes()).toContain('lh-qrcode')
  })

  it('固定小版本装不下也降级空态（version 与容量冲突）', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const wrapper = mount(LhQrcode, {
      propsData: { value: VALUE, version: 1 },
    })
    expect(wrapper.find('.lh-qrcode__svg').exists()).toBe(false)
    expect(wrapper.classes()).toContain('lh-qrcode--empty')
    expect(warn).toHaveBeenCalled()
  })

  it('空 value：空态不渲染 svg（无 warn 噪音）', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const wrapper = mount(LhQrcode, { propsData: { value: '' } })
    expect(wrapper.find('.lh-qrcode__svg').exists()).toBe(false)
    expect(wrapper.classes()).toContain('lh-qrcode--empty')
    expect(warn).not.toHaveBeenCalled()
  })

  it('未传 value（默认 ""）：与空 value 同空态', () => {
    const wrapper = mount(LhQrcode)
    expect(wrapper.find('.lh-qrcode__svg').exists()).toBe(false)
    expect(wrapper.classes()).toContain('lh-qrcode--empty')
  })

  it('size 透传：svg 宽高属性 + 根 CSS 变量 --lh-qrcode-size', () => {
    const wrapper = mount(LhQrcode, {
      propsData: { value: VALUE, size: 200 },
    })
    const svg = wrapper.find('.lh-qrcode__svg')
    expect(svg.attributes('width')).toBe('200')
    expect(svg.attributes('height')).toBe('200')
    expect((wrapper.element as HTMLElement).style.getPropertyValue('--lh-qrcode-size')).toBe(
      '200px',
    )
  })

  it('color 透传：path fill 为传入色；未传走令牌兜底', () => {
    const colored = mount(LhQrcode, {
      propsData: { value: VALUE, color: '#A63D40' },
    })
    expect(colored.find('.lh-qrcode__module').attributes('fill')).toBe('#A63D40')
    const token = mount(LhQrcode, { propsData: { value: VALUE } })
    expect(token.find('.lh-qrcode__module').attributes('fill')).toBe(
      'var(--lh-text-primary, #1D2129)',
    )
  })

  it('bgColor 透传：渲染铺满 viewBox 的背景 rect；未传不渲染 rect', () => {
    const withBg = mount(LhQrcode, {
      propsData: { value: VALUE, bgColor: '#F6F1EA' },
    })
    const svg = withBg.find('.lh-qrcode__svg')
    const rect = svg.find('rect')
    expect(rect.exists()).toBe(true)
    // rect 铺满 viewBox（VALUE 自动 v3-M：total = 37）
    expect(rect.attributes('width')).toBe('37')
    expect(rect.attributes('height')).toBe('37')
    expect(rect.attributes('fill')).toBe('#F6F1EA')
    const noBg = mount(LhQrcode, { propsData: { value: VALUE } })
    expect(noBg.find('.lh-qrcode__svg rect').exists()).toBe(false)
  })

  it('无障碍：根 role="img" + aria-label 默认「二维码」，label 可覆盖', () => {
    const wrapper = mount(LhQrcode, { propsData: { value: VALUE } })
    expect(wrapper.attributes('role')).toBe('img')
    expect(wrapper.attributes('aria-label')).toBe('二维码')
    const labeled = mount(LhQrcode, {
      propsData: { value: VALUE, label: '家族站点入口码' },
    })
    expect(labeled.attributes('aria-label')).toBe('家族站点入口码')
  })

  it('空态保留无障碍语义：role="img" + aria-label 不丢', () => {
    const wrapper = mount(LhQrcode, { propsData: { value: '' } })
    expect(wrapper.attributes('role')).toBe('img')
    expect(wrapper.attributes('aria-label')).toBe('二维码')
  })

  it('幂等：同 props 重复挂载 path 一致（确定性编码 + 掩码择优稳定）', () => {
    const first = mount(LhQrcode, { propsData: { value: VALUE, level: 'Q', version: 3 } })
    const second = mount(LhQrcode, { propsData: { value: VALUE, level: 'Q', version: 3 } })
    expect(pathOf(second)).toBe(pathOf(first))
  })
})
