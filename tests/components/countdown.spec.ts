import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import LhCountdown from '../../src/components/countdown'

describe('LhCountdown', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })
  afterEach(() => {
    vi.useRealTimers()
  })

  it('渲染根类名与 role=timer 可达名称', () => {
    const wrapper = mount(LhCountdown, { propsData: { modelValue: 65_000 } })
    const root = wrapper.find('.lh-countdown')
    expect(root.exists()).toBe(true)
    expect(root.attributes('role')).toBe('timer')
    expect(root.attributes('aria-label')).toBeTruthy()
    expect(root.classes()).not.toContain('lh-countdown--disabled')
  })

  it('受控直显：渲染 HH:mm:ss 各段（__value / __sep）', () => {
    // 1 小时 1 分 5 秒
    const wrapper = mount(LhCountdown, { propsData: { modelValue: 3_665_000 } })
    const values = wrapper.findAll('.lh-countdown__value')
    expect(values.at(0)!.text()).toBe('01')
    expect(values.at(1)!.text()).toBe('01')
    expect(values.at(2)!.text()).toBe('05')
    const seps = wrapper.findAll('.lh-countdown__sep')
    expect(seps.at(0)!.text()).toBe(':')
    expect(seps.at(1)!.text()).toBe(':')
  })

  it('受控模式不自驱动（时间推进不产生 change）', async () => {
    const wrapper = mount(LhCountdown, { propsData: { modelValue: 10_000 } })
    vi.advanceTimersByTime(2_000)
    expect(wrapper.emitted('change')).toBeUndefined()
    // 外部推进 modelValue 后显示同步
    await wrapper.setProps({ modelValue: 8_000 })
    const values = wrapper.findAll('.lh-countdown__value')
    expect(values.at(2)!.text()).toBe('08')
  })

  it('非受控自走：time 起步逐秒递减，归零触发 finish', async () => {
    const wrapper = mount(LhCountdown, { propsData: { time: 2_000 } })
    vi.advanceTimersByTime(1_000)
    expect(wrapper.emitted('change')).toBeTruthy()
    vi.advanceTimersByTime(1_500)
    expect(wrapper.emitted('finish')).toHaveLength(1)
  })

  it('autoStart=false 不自走，start() 后起算', async () => {
    const wrapper = mount(LhCountdown, { propsData: { time: 60_000, autoStart: false } })
    vi.advanceTimersByTime(2_000)
    expect(wrapper.emitted('change')).toBeUndefined()
    const vm = wrapper.vm as unknown as { start(): void }
    vm.start()
    vi.advanceTimersByTime(1_000)
    await wrapper.vm.$nextTick()
    expect(wrapper.emitted('change')).toBeTruthy()
  })

  it('自定义格式：DD 天 + 毫秒段', () => {
    // 1 天 0 小时 0 分 1 秒 500 毫秒
    const wrapper = mount(LhCountdown, {
      propsData: { modelValue: 86_401_500, format: 'DD天HH:mm:ss.S' },
    })
    const values = wrapper.findAll('.lh-countdown__value')
    expect(values.at(0)!.text()).toBe('01')
    expect(values.at(4)!.text()).toBe('500')
    expect(wrapper.find('.lh-countdown__sep').text()).toBe('天')
  })

  it('disabled 灰化类', () => {
    expect(
      mount(LhCountdown, { propsData: { modelValue: 1_000, disabled: true } }).classes(),
    ).toContain('lh-countdown--disabled')
  })
})
