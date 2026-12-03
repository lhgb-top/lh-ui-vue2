import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import LhList from '../../src/components/list'

/** jsdom 无真实滚动；window 滚动指标由 mock 控制 */
function mockContainerMetrics(scrollTop: number, clientHeight: number, scrollHeight: number) {
  vi.spyOn(window, 'scrollY', 'get').mockReturnValue(scrollTop)
  vi.spyOn(window, 'innerHeight', 'get').mockReturnValue(clientHeight)
  Object.defineProperty(document.documentElement, 'scrollHeight', {
    configurable: true,
    value: scrollHeight,
  })
  const scrolling = document.scrollingElement ?? document.documentElement
  Object.defineProperty(scrolling, 'scrollTop', { configurable: true, value: scrollTop })
}

describe('LhList', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    // 默认页面度量：未触底（1000 + 500 < 2000 - 100）
    mockContainerMetrics(1000, 500, 2000)
  })
  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  it('渲染根类名与 aria-busy', () => {
    const wrapper = mount(LhList, { propsData: { ariaLabel: '订单列表' } })
    const root = wrapper.find('.lh-list')
    expect(root.exists()).toBe(true)
    expect(root.attributes('aria-label')).toBe('订单列表')
    expect(root.attributes('aria-busy')).toBe('false')
  })

  it('loading 态渲染 spinner 指示与 aria-busy', () => {
    const wrapper = mount(LhList, { propsData: { loading: true } })
    expect(wrapper.find('.lh-list').classes()).toContain('lh-list--loading')
    expect(wrapper.find('.lh-list').attributes('aria-busy')).toBe('true')
    expect(wrapper.find('.lh-list__footer').exists()).toBe(true)
    expect(wrapper.find('.lh-spinner').exists()).toBe(true)
  })

  it('finished 态渲染语言包文案（没有更多了）与 finished 插槽优先', () => {
    const finished = mount(LhList, { propsData: { finished: true } })
    expect(finished.find('.lh-list').classes()).toContain('lh-list--finished')
    expect(finished.find('.lh-list__footer').text()).toBe('没有更多了')

    const custom = mount(LhList, {
      propsData: { finished: true },
      scopedSlots: { finished: '<em>到底啦</em>' },
    })
    expect(custom.find('.lh-list__footer').text()).toBe('到底啦')
  })

  it('error 态渲染重试入口，点击回写 update:error 并重发 load', async () => {
    const wrapper = mount(LhList, { propsData: { error: true } })
    expect(wrapper.find('.lh-list').classes()).toContain('lh-list--error')
    await wrapper.find('.lh-list__error').trigger('click')
    expect(wrapper.emitted('update:error')).toEqual([[false]])
    expect(wrapper.emitted('load')).toBeTruthy()
  })

  it('immediateCheck 默认开：首屏即触底时立即 emit load', () => {
    mockContainerMetrics(1500, 500, 2000)
    const wrapper = mount(LhList)
    expect(wrapper.emitted('load')).toBeTruthy()
  })

  it('触底 + idle 才触发（滚动监听 → rAF 节流）', async () => {
    // rAF 节流链路用真实定时器（fake timers 不含 rAF）
    vi.useRealTimers()
    const wrapper = mount(LhList)
    expect(wrapper.emitted('load')).toBeUndefined()
    mockContainerMetrics(1900, 500, 2000)
    window.dispatchEvent(new Event('scroll'))
    await new Promise((resolve) => requestAnimationFrame(resolve))
    await wrapper.vm.$nextTick()
    expect(wrapper.emitted('load')).toHaveLength(1)
    // loading 期间触底不重入
    await wrapper.setProps({ loading: true })
    mockContainerMetrics(1950, 500, 2000)
    window.dispatchEvent(new Event('scroll'))
    await new Promise((resolve) => requestAnimationFrame(resolve))
    await wrapper.vm.$nextTick()
    expect(wrapper.emitted('load')).toHaveLength(1)
  })

  it('emptyText：finished 且无内容时渲染空态；有内容不渲染', () => {
    const empty = mount(LhList, { propsData: { finished: true, emptyText: '暂无订单' } })
    expect(empty.find('.lh-list__empty').text()).toBe('暂无订单')

    const hasContent = mount(LhList, {
      propsData: { finished: true, emptyText: '暂无订单' },
      slots: { default: '<div>订单一</div>' },
    })
    expect(hasContent.find('.lh-list__empty').exists()).toBe(false)
  })

  it('empty 插槽优先于 emptyText', () => {
    const wrapper = mount(LhList, {
      propsData: { finished: true, emptyText: '暂无订单' },
      scopedSlots: { empty: '<b>自定义空态</b>' },
    })
    expect(wrapper.find('.lh-list__empty').text()).toBe('自定义空态')
  })
})
