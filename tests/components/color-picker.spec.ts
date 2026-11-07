import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import LhColorPicker from '../../src/components/color-picker'

/** jsdom 的 getBoundingClientRect 恒返回 0：给容器 stub 一个 100×100 的矩形 */
function stubRect(el: Element, rect: { left?: number; top?: number; width?: number; height?: number }) {
  const full = { left: 0, top: 0, width: 100, height: 100, right: 100, bottom: 100, x: 0, y: 0, toJSON: () => ({}) }
  el.getBoundingClientRect = () => ({ ...full, ...rect })
}

/** 拿到挂在 body 的面板 */
const panel = () => document.querySelector('.lh-color-picker__panel') as HTMLElement

/** host 挂 body：用例间清理上一轮残留的面板节点（destroy 移除是组件职责，此处兜底防御） */
function cleanupPanels() {
  document.querySelectorAll('.lh-color-picker__panel').forEach((p) => p.parentElement?.remove())
}

describe('LhColorPicker', () => {
  beforeEach(() => {
    cleanupPanels()
  })

  it('渲染触发器：色块 + 值文本，空值走占位', () => {
    const empty = mount(LhColorPicker)
    expect(empty.find('.lh-color-picker').exists()).toBe(true)
    expect(empty.find('.lh-color-picker__swatch').attributes('style')).toContain(
      'background-color: transparent',
    )
    expect(empty.find('.lh-color-picker__value').text()).toBe('选择颜色')
    empty.destroy()

    const wrapper = mount(LhColorPicker, { propsData: { value: '#2B4C7C' } })
    // jsdom style 序列化把 a=1 的 rgba() 转成 rgb()
    expect(wrapper.find('.lh-color-picker__swatch').attributes('style')).toContain(
      'background-color: rgb(43, 76, 124)',
    )
    expect(wrapper.find('.lh-color-picker__value').text()).toBe('#2B4C7C')
    wrapper.destroy()
  })

  it('点击打开面板（挂到 body），含饱和度板/色相杆/透明度杆/输入框', async () => {
    const wrapper = mount(LhColorPicker, { attachToDocument: true })
    await wrapper.find('.lh-color-picker').trigger('click')
    await new Promise((r) => setTimeout(r, 150))
    const el = panel()
    expect(el).toBeTruthy()
    expect(el.closest('.lh-color-picker')).toBeNull()
    expect(el.querySelector('.lh-color-picker__saturation')).toBeTruthy()
    expect(el.querySelector('.lh-color-picker__hue')).toBeTruthy()
    expect(el.querySelector('.lh-color-picker__alpha')).toBeTruthy()
    expect(el.querySelector('.lh-color-picker__input')).toBeTruthy()
    expect(wrapper.classes()).toContain('lh-color-picker--open')
    wrapper.destroy()
  })

  it('showAlpha=false 时不渲染透明度滑杆', async () => {
    const wrapper = mount(LhColorPicker, {
      attachToDocument: true,
      propsData: { showAlpha: false },
    })
    await wrapper.find('.lh-color-picker').trigger('click')
    await new Promise((r) => setTimeout(r, 150))
    expect(panel().querySelector('.lh-color-picker__alpha')).toBeNull()
    wrapper.destroy()
  })

  it('饱和度板 pointerdown 提交颜色（s=1, v=1 → 纯色相色）', async () => {
    const wrapper = mount(LhColorPicker, { attachToDocument: true })
    await wrapper.find('.lh-color-picker').trigger('click')
    await new Promise((r) => setTimeout(r, 150))
    const saturation = panel().querySelector('.lh-color-picker__saturation') as HTMLElement
    stubRect(saturation, { width: 100, height: 100 })
    // 空值默认 hsv = { h:0, s:1, v:1, a:1 }，pointer 到右下角 (s→1, v→0) → 黑 #000000
    // jsdom 无 PointerEvent 构造器：用 MouseEvent 派发同名事件（type 只是字符串）
    saturation.dispatchEvent(
      new MouseEvent('pointerdown', { clientX: 100, clientY: 100, bubbles: true }),
    )
    expect(wrapper.emitted('input')?.[0]).toEqual(['#000000'])
    wrapper.destroy()
  })

  it('色相杆 pointerdown 改变色相并提交', async () => {
    const wrapper = mount(LhColorPicker, { attachToDocument: true })
    await wrapper.find('.lh-color-picker').trigger('click')
    await new Promise((r) => setTimeout(r, 150))
    const hue = panel().querySelector('.lh-color-picker__hue') as HTMLElement
    stubRect(hue, { width: 100 })
    // 默认 s=1 v=1；色相 180（clientX 50 → 50%）→ 青 #00ffff
    hue.dispatchEvent(new MouseEvent('pointerdown', { clientX: 50, bubbles: true }))
    expect(wrapper.emitted('input')?.[0]).toEqual(['#00ffff'])
    wrapper.destroy()
  })

  it('透明度杆 pointerdown 输出 8 位 hex（a<1）', async () => {
    const wrapper = mount(LhColorPicker, {
      attachToDocument: true,
      propsData: { value: '#2B4C7C' },
    })
    await wrapper.find('.lh-color-picker').trigger('click')
    await new Promise((r) => setTimeout(r, 150))
    const alpha = panel().querySelector('.lh-color-picker__alpha') as HTMLElement
    stubRect(alpha, { width: 100 })
    // a = 0.5；通道值经 hsv 往返有 1 位量化损耗（core 的 h 取整 / s,v 两位小数量化）
    alpha.dispatchEvent(new MouseEvent('pointerdown', { clientX: 50, bubbles: true }))
    expect(wrapper.emitted('input')?.[0]).toEqual(['#2c4c7d7f'])
    wrapper.destroy()
  })

  it('format=rgb 时输出 rgb()/rgba() 字符串', async () => {
    const wrapper = mount(LhColorPicker, {
      attachToDocument: true,
      propsData: { value: '#2B4C7C', format: 'rgb' },
    })
    await wrapper.find('.lh-color-picker').trigger('click')
    await new Promise((r) => setTimeout(r, 150))
    const alpha = panel().querySelector('.lh-color-picker__alpha') as HTMLElement
    stubRect(alpha, { width: 100 })
    alpha.dispatchEvent(new MouseEvent('pointerdown', { clientX: 50, bubbles: true }))
    // 同上：hsv 往返量化（43→44, 124→125），alpha 0.5→0x7f
    expect(wrapper.emitted('input')?.[0]).toEqual(['rgba(44, 76, 125, 0.5)'])
    wrapper.destroy()
  })

  it('输入框合法 hex 提交，非法输入回退', async () => {
    const wrapper = mount(LhColorPicker, { attachToDocument: true })
    await wrapper.find('.lh-color-picker').trigger('click')
    await new Promise((r) => setTimeout(r, 150))
    const input = panel().querySelector('.lh-color-picker__input') as HTMLInputElement
    input.value = '#3A7D5A'
    input.dispatchEvent(new Event('change', { bubbles: true }))
    expect(wrapper.emitted('input')?.[0]).toEqual(['#3a7d5a'])

    // 非法输入：不提交，文本清空
    input.value = 'not-a-color'
    input.dispatchEvent(new Event('change', { bubbles: true }))
    expect(wrapper.emitted('input')?.length).toBe(1)
    expect(input.value).toBe('')
    wrapper.destroy()
  })

  it('点击预设色提交并关闭面板', async () => {
    const wrapper = mount(LhColorPicker, {
      attachToDocument: true,
      propsData: { predefine: ['#3A7D5A', '#A63D40'] },
    })
    await wrapper.find('.lh-color-picker').trigger('click')
    await new Promise((r) => setTimeout(r, 150))
    const items = panel().querySelectorAll('.lh-color-picker__predefine-item')
    expect(items.length).toBe(2)
    ;(items[1] as HTMLElement).click()
    await new Promise((r) => setTimeout(r, 150))
    expect(wrapper.emitted('input')?.[0]).toEqual(['#a63d40'])
    // 点击预设后自动关闭（v-show 收起面板）
    expect(panel().style.display).toBe('none')
    wrapper.destroy()
  })

  it('disabled 不打开面板', async () => {
    const wrapper = mount(LhColorPicker, {
      attachToDocument: true,
      propsData: { disabled: true },
    })
    await wrapper.find('.lh-color-picker').trigger('click')
    await new Promise((r) => setTimeout(r, 150))
    expect(wrapper.classes()).toContain('lh-color-picker--disabled')
    // v-show 面板仍隐藏
    expect(wrapper.find('.lh-color-picker__panel').isVisible()).toBe(false)
    wrapper.destroy()
  })

  it('非法 value 字符串渲染空态且不报错', () => {
    const wrapper = mount(LhColorPicker, { propsData: { value: 'not-a-color' } })
    expect(wrapper.classes()).toContain('lh-color-picker--empty')
    expect(wrapper.find('.lh-color-picker__value').text()).toBe('选择颜色')
    wrapper.destroy()
  })

  it('触发器键盘 Enter 打开面板、Escape 关闭', async () => {
    const wrapper = mount(LhColorPicker, { attachToDocument: true })
    await wrapper.find('.lh-color-picker').trigger('keydown', { key: 'Enter' })
    await new Promise((r) => setTimeout(r, 150))
    expect(wrapper.find('.lh-color-picker__panel').isVisible()).toBe(true)
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
    await new Promise((r) => setTimeout(r, 150))
    expect(wrapper.find('.lh-color-picker__panel').isVisible()).toBe(false)
    wrapper.destroy()
  })

  it('destroy 后 body 无残留 panel（host 移除防泄漏，覆盖原 cp-leak 回归）', async () => {
    const wrapper = mount(LhColorPicker, { attachToDocument: true })
    await wrapper.find('.lh-color-picker').trigger('click')
    await new Promise((r) => setTimeout(r, 150))
    expect(document.querySelectorAll('.lh-color-picker__panel').length).toBe(1)
    wrapper.destroy()
    expect(document.querySelectorAll('.lh-color-picker__panel').length).toBe(0)
  })
})
