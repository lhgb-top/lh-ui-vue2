import { afterEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import {
  noticeRollDurationMs,
  shouldRollNotice,
  splitNoticeLines,
} from '@lh-ui/share/core/notice-bar'
import LhNoticeBar from '../../src/components/notice-bar'

/** 给元素打固定 offsetWidth（jsdom 量值为 0，模拟真实视口/文案宽度） */
const mockWidths = (wrapper: ReturnType<typeof mount>, content: number, container: number) => {
  Object.defineProperty(wrapper.find('.lh-notice-bar__content').element, 'offsetWidth', {
    configurable: true,
    get: () => content,
  })
  Object.defineProperty(wrapper.find('.lh-notice-bar__viewport').element, 'offsetWidth', {
    configurable: true,
    get: () => container,
  })
}

/** 等 refresh 的 nextTick + 两帧 rAF 走完，并给 rAF 兜底逐帧位移留出足够帧数
 *  （jsdom 首帧 progress=0，需若干帧后才写入负位移） */
const flushFrames = () => new Promise((r) => setTimeout(r, 200))

const TEXT = 'lh-ui 家族公告：水墨设计语言已发布，欢迎使用。'
const MULTI = '第一条公告。\n第二条公告。\n第三条公告。'

/**
 * defineExpose 暴露的成员在 VTU v1 的 vm 类型上不可见（运行时可用，纯类型摩擦）：
 * 统一经此断言收窄，避免 any 逃逸到断言点
 */
interface LhNoticeBarVm {
  rolling: boolean
  duration: number
  loopPeriod: number
  replay: () => void
}
const exposed = (wrapper: ReturnType<typeof mount>) => wrapper.vm as unknown as LhNoticeBarVm

describe('LhNoticeBar', () => {
  afterEach(() => {
    vi.restoreAllMocks()
    document.body.innerHTML = ''
  })

  it('默认渲染：lh-notice-bar + --rollable（mode 默认 roll）+ role=alert', () => {
    const wrapper = mount(LhNoticeBar, { propsData: { text: TEXT } })
    const root = wrapper.find('.lh-notice-bar')
    expect(root.exists()).toBe(true)
    expect(root.classes()).toContain('lh-notice-bar--rollable')
    expect(root.classes()).not.toContain('lh-notice-bar--closeable')
    expect(root.attributes('role')).toBe('alert')
    expect(root.attributes('aria-label')).toBe('公告')
    wrapper.destroy()
  })

  it('文案渲染：.lh-notice-bar__content 承载播报内容', () => {
    const wrapper = mount(LhNoticeBar, { propsData: { text: TEXT } })
    expect(wrapper.find('.lh-notice-bar__content').text()).toBe(TEXT)
    wrapper.destroy()
  })

  it('mode=none：无 --rollable 修饰（静止展示）', () => {
    const wrapper = mount(LhNoticeBar, { propsData: { text: TEXT, mode: 'none' } })
    expect(wrapper.find('.lh-notice-bar').classes()).not.toContain('lh-notice-bar--rollable')
    wrapper.destroy()
  })

  it('closeable：--closeable 修饰 + 关闭按钮，点击抛 close 且整体移除', async () => {
    const wrapper = mount(LhNoticeBar, { propsData: { text: TEXT, closeable: true } })
    expect(wrapper.find('.lh-notice-bar').classes()).toContain('lh-notice-bar--closeable')
    await wrapper.find('.lh-notice-bar__close').trigger('click')
    expect(wrapper.emitted('close')).toHaveLength(1)
    expect(wrapper.find('.lh-notice-bar').exists()).toBe(false)
    wrapper.destroy()
  })

  it('leftIcon 渲染左侧通告图标（不传不渲染）', () => {
    const withIcon = mount(LhNoticeBar, {
      propsData: { text: TEXT, leftIcon: 'bell' },
    })
    expect(withIcon.find('.lh-notice-bar__icon').exists()).toBe(true)
    withIcon.destroy()
    const noIcon = mount(LhNoticeBar, { propsData: { text: TEXT } })
    expect(noIcon.find('.lh-notice-bar__icon').exists()).toBe(false)
    noIcon.destroy()
  })

  it('label 覆盖无障碍名称', () => {
    const wrapper = mount(LhNoticeBar, { propsData: { text: TEXT, label: '站点公告' } })
    expect(wrapper.find('.lh-notice-bar').attributes('aria-label')).toBe('站点公告')
    wrapper.destroy()
  })

  it('多行文案：初始渲染第一行（splitNoticeLines 拆分 + 逐条轮播）', () => {
    // 纯函数对齐
    expect(splitNoticeLines(MULTI)).toEqual(['第一条公告。', '第二条公告。', '第三条公告。'])
    expect(splitNoticeLines('  \n空行过滤\n')).toEqual(['空行过滤'])
    const wrapper = mount(LhNoticeBar, { propsData: { text: MULTI } })
    expect(wrapper.find('.lh-notice-bar__content').text()).toBe('第一条公告。')
    wrapper.destroy()
  })

  it('滚动判定：内容溢出容器才滚（core shouldRollNotice 对齐）', () => {
    expect(shouldRollNotice('roll', 400, 200)).toBe(true)
    expect(shouldRollNotice('roll', 100, 200)).toBe(false)
    expect(shouldRollNotice('none', 400, 200)).toBe(false)
    expect(shouldRollNotice('roll', 0, 200)).toBe(false)
  })

  it('溢出时内容复制一份（core noticeLoopText 的无缝循环节），并启动滚动', async () => {
    const wrapper = mount(LhNoticeBar, {
      propsData: { text: TEXT, speed: 60, delay: 0 },
    })
    mockWidths(wrapper, 400, 200)
    await flushFrames()
    const content = wrapper.find('.lh-notice-bar__content')
    // 复制后内容包含两份文案（间隔两个非断行空格）
    expect(content.text()).toContain(TEXT)
    expect(content.text().length).toBeGreaterThan(TEXT.length * 2 - 2)
    // rAF 兜底路径已逐帧写位移（jsdom 无 el.animate）
    expect((content.element as HTMLElement).style.transform).toContain('translateX(-')
    wrapper.destroy()
  })

  it('未溢出不复制、不滚动（静态居左无位移）', async () => {
    const wrapper = mount(LhNoticeBar, {
      propsData: { text: '短文案', speed: 60, delay: 0 },
    })
    mockWidths(wrapper, 100, 200)
    await flushFrames()
    const content = wrapper.find('.lh-notice-bar__content')
    expect(content.text()).toBe('短文案')
    expect((content.element as HTMLElement).style.transform).toBe('')
    wrapper.destroy()
  })

  it('时长换算：周期 / 速率（core noticeRollDurationMs 对齐）', async () => {
    const wrapper = mount(LhNoticeBar, {
      propsData: { text: TEXT, speed: 50, delay: 0 },
    })
    mockWidths(wrapper, 400, 200)
    await flushFrames()
    // 复制后总宽 400 → 循环周期 200；50 px/s → 4000ms
    expect(exposed(wrapper).duration).toBe(4000)
    expect(exposed(wrapper).loopPeriod).toBe(200)
    // 纯函数对齐（speed<=0 时回退默认 60）
    expect(noticeRollDurationMs(120, 0, 60)).toBe(2000)
    expect(noticeRollDurationMs(120, 0, 0)).toBe(2000)
    expect(noticeRollDurationMs(120, 100, 60)).toBe(Math.ceil((220 / 60) * 1000))
    wrapper.destroy()
  })

  it('mode=none 不滚动：即使内容溢出', async () => {
    const wrapper = mount(LhNoticeBar, {
      propsData: { text: TEXT, mode: 'none', delay: 0 },
    })
    mockWidths(wrapper, 400, 200)
    await flushFrames()
    const content = wrapper.find('.lh-notice-bar__content')
    expect(content.text()).toBe(TEXT)
    expect((content.element as HTMLElement).style.transform).toBe('')
    wrapper.destroy()
  })

  it('replay()：抛 replay 事件并复位（关闭后可重播）', async () => {
    const wrapper = mount(LhNoticeBar, { propsData: { text: TEXT, closeable: true } })
    await wrapper.find('.lh-notice-bar__close').trigger('click')
    expect(wrapper.find('.lh-notice-bar').exists()).toBe(false)
    exposed(wrapper).replay()
    expect(wrapper.emitted('replay')).toHaveLength(1)
    await wrapper.vm.$nextTick()
    expect(wrapper.find('.lh-notice-bar').exists()).toBe(true)
    // 复位后回到第一行
    expect(wrapper.find('.lh-notice-bar__content').text()).toBe(TEXT)
    wrapper.destroy()
  })

  it('文案动态切换：重测几何并按新文案重播', async () => {
    const wrapper = mount(LhNoticeBar, { propsData: { text: TEXT, delay: 0 } })
    mockWidths(wrapper, 400, 200)
    await flushFrames()
    await wrapper.setProps({ text: '新公告内容，换一条。' })
    mockWidths(wrapper, 400, 200)
    await flushFrames()
    expect(wrapper.find('.lh-notice-bar__content').text()).toContain('新公告内容，换一条。')
    wrapper.destroy()
  })

  it('多行轮播：一个周期后切到下一行（计时器驱动）', async () => {
    vi.useFakeTimers()
    try {
      const wrapper = mount(LhNoticeBar, {
        propsData: { text: MULTI, speed: 60, delay: 0 },
      })
      mockWidths(wrapper, 400, 200)
      // 让测量链走完（rAF 两帧）并积累若干动画帧
      await vi.advanceTimersByTimeAsync(200)
      // 一周期 = 200px / 60px/s ≈ 3334ms，推进后切行
      await vi.advanceTimersByTimeAsync(3400)
      await wrapper.vm.$nextTick()
      // 切到第二行（溢出即复制，文本含两份「第二条公告。」）
      const content = wrapper.find('.lh-notice-bar__content').text()
      expect(content).not.toContain('第一条公告')
      expect(content).toContain('第二条公告。')
      expect(content.length).toBeGreaterThan('第二条公告。'.length * 2 - 1)
      wrapper.destroy()
    } finally {
      vi.useRealTimers()
    }
  })

  it('卸载清理：停止播放（无遗留 rAF / 定时器错写已移除元素）', async () => {
    const wrapper = mount(LhNoticeBar, { propsData: { text: TEXT, delay: 0 } })
    mockWidths(wrapper, 400, 200)
    await flushFrames()
    const el = wrapper.find('.lh-notice-bar__content').element as HTMLElement
    wrapper.destroy()
    expect(el.style.transform).toBe('')
    expect(document.querySelector('.lh-notice-bar')).toBeNull()
  })
})

