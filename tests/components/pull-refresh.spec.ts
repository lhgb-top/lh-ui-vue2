import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import LhPullRefresh from '../../src/components/pull-refresh'

/** jsdom 无布局：overflowY 走 inline style 让 findScrollParent 命中 */
function mockScroller(scrollTop: number): HTMLElement {
  const el = document.createElement('div')
  el.style.overflowY = 'auto'
  Object.defineProperty(el, 'scrollTop', { value: scrollTop, configurable: true })
  document.body.appendChild(el)
  return el
}

/** 派发 touch 事件 */
function touch(el: Element, type: string, clientY: number): void {
  el.dispatchEvent(new TouchEvent(type, { touches: [{ clientY } as Touch], bubbles: true }))
}

describe('LhPullRefresh', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })
  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
    document.body.innerHTML = ''
  })

  it('渲染根类名与默认提示文案（idle 下拉即可刷新）', () => {
    const wrapper = mount(LhPullRefresh, { propsData: { headHeight: 50 } })
    expect(wrapper.find('.lh-pull-refresh').exists()).toBe(true)
    expect(wrapper.find('.lh-pull-refresh__text').text()).toBe('下拉即可刷新')
  })

  it('loading 态渲染语言包文案 + 吸附头部高度', () => {
    const wrapper = mount(LhPullRefresh, { propsData: { modelValue: true, headHeight: 60 } })
    expect(wrapper.find('.lh-pull-refresh').classes()).toContain('lh-pull-refresh--loading')
    expect(wrapper.find('.lh-pull-refresh__text').text()).toBe('正在刷新…')
    const content = wrapper.find('.lh-pull-refresh__content')
    expect((content.element as HTMLElement).style.transform).toBe('translateY(60px)')
  })

  it('下拉过阈值释放：触发 refresh 与 update:modelValue(true)', async () => {
    const scroller = mockScroller(0)
    const wrapper = mount(LhPullRefresh, { propsData: { headHeight: 50 } })
    scroller.appendChild(wrapper.element)
    const root = wrapper.find('.lh-pull-refresh')
    await wrapper.vm.$nextTick()
    touch(root.element, 'touchstart', 200)
    touch(root.element, 'touchmove', 270)
    await wrapper.vm.$nextTick()
    expect(wrapper.find('.lh-pull-refresh').classes()).toContain('lh-pull-refresh--loosing')
    touch(root.element, 'touchend', 270)
    await wrapper.vm.$nextTick()
    expect(wrapper.emitted('update:modelValue')).toEqual([[true]])
    expect(wrapper.emitted('refresh')).toHaveLength(1)
  })

  it('未过阈值释放：回弹不触发', async () => {
    const scroller = mockScroller(0)
    const wrapper = mount(LhPullRefresh, { propsData: { headHeight: 50 } })
    scroller.appendChild(wrapper.element)
    const root = wrapper.find('.lh-pull-refresh')
    await wrapper.vm.$nextTick()
    touch(root.element, 'touchstart', 200)
    touch(root.element, 'touchmove', 220)
    await wrapper.vm.$nextTick()
    expect(wrapper.find('.lh-pull-refresh').classes()).toContain('lh-pull-refresh--pulling')
    touch(root.element, 'touchend', 220)
    await wrapper.vm.$nextTick()
    expect(wrapper.emitted('update:modelValue')).toBeFalsy()
    expect(wrapper.emitted('refresh')).toBeFalsy()
  })

  it('内容未滚到顶（scrollTop>0）：不下拉', async () => {
    const scroller = mockScroller(100)
    const wrapper = mount(LhPullRefresh)
    scroller.appendChild(wrapper.element)
    const root = wrapper.find('.lh-pull-refresh')
    await wrapper.vm.$nextTick()
    touch(root.element, 'touchstart', 200)
    touch(root.element, 'touchmove', 270)
    await wrapper.vm.$nextTick()
    expect(wrapper.find('.lh-pull-refresh').classes()).not.toContain('lh-pull-refresh--loosing')
    expect(wrapper.emitted('refresh')).toBeFalsy()
  })

  it('禁用：不响应下拉', async () => {
    const scroller = mockScroller(0)
    const wrapper = mount(LhPullRefresh, { propsData: { disabled: true } })
    scroller.appendChild(wrapper.element)
    const root = wrapper.find('.lh-pull-refresh')
    await wrapper.vm.$nextTick()
    touch(root.element, 'touchstart', 200)
    touch(root.element, 'touchmove', 270)
    touch(root.element, 'touchend', 270)
    await wrapper.vm.$nextTick()
    expect(wrapper.emitted('refresh')).toBeFalsy()
  })

  it('超阈值位移阻尼收敛（content 平移 < delta）', async () => {
    const scroller = mockScroller(0)
    const wrapper = mount(LhPullRefresh, { propsData: { headHeight: 50 } })
    scroller.appendChild(wrapper.element)
    const root = wrapper.find('.lh-pull-refresh')
    await wrapper.vm.$nextTick()
    touch(root.element, 'touchstart', 200)
    touch(root.element, 'touchmove', 300) // delta 100 → dampen 75
    await wrapper.vm.$nextTick()
    const content = wrapper.find('.lh-pull-refresh__content')
    expect((content.element as HTMLElement).style.transform).toBe('translateY(75px)')
  })

  it('head 插槽自定义 + 默认插槽内容透传', () => {
    const wrapper = mount(LhPullRefresh, {
      slots: {
        head: '<span class="custom-head">自定义</span>',
        default: '<div class="custom-content">内容</div>',
      },
    })
    expect(wrapper.find('.custom-head').exists()).toBe(true)
    expect(wrapper.find('.custom-content').exists()).toBe(true)
  })

  it('modelValue true → false：进入 success 短暂提示后复位', async () => {
    const wrapper = mount(LhPullRefresh, { propsData: { modelValue: true } })
    await wrapper.setProps({ modelValue: false })
    expect(wrapper.find('.lh-pull-refresh').classes()).toContain('lh-pull-refresh--success')
    expect(wrapper.find('.lh-pull-refresh__text').text()).toBe('刷新成功')
    vi.advanceTimersByTime(500)
    await wrapper.vm.$nextTick()
    expect(wrapper.find('.lh-pull-refresh').classes()).not.toContain('lh-pull-refresh--success')
  })

  it('aria-busy 反映刷新中', () => {
    const idle = mount(LhPullRefresh)
    expect(idle.find('.lh-pull-refresh').attributes('aria-busy')).toBe('false')
    const loading = mount(LhPullRefresh, { propsData: { modelValue: true } })
    expect(loading.find('.lh-pull-refresh').attributes('aria-busy')).toBe('true')
  })
})
