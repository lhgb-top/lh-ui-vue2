import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import LhSearch from '../../src/components/search'

describe('LhSearch', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })
  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  it('渲染根类名（默认 round）与 input 元素', () => {
    const wrapper = mount(LhSearch, { propsData: { placeholder: '请输入关键词' } })
    const root = wrapper.find('.lh-search')
    expect(root.exists()).toBe(true)
    expect(root.classes()).toContain('lh-search--round')
    expect(root.find('input').exists()).toBe(true)
    expect(root.find('input').attributes('placeholder')).toBe('请输入关键词')
  })

  it('square 形态修饰', () => {
    const wrapper = mount(LhSearch, { propsData: { shape: 'square' } })
    expect(wrapper.find('.lh-search').classes()).toContain('lh-search--square')
  })

  it('输入经防抖合并回写 update:modelValue', async () => {
    const wrapper = mount(LhSearch)
    const input = wrapper.find('input')
    await input.setValue('口')
    await input.setValue('口红')
    // 窗口内两次输入：未到窗口不回写
    expect(wrapper.emitted('update:modelValue')).toBeFalsy()
    vi.advanceTimersByTime(300)
    expect(wrapper.emitted('update:modelValue')).toHaveLength(1)
    expect(wrapper.emitted('update:modelValue')![0]).toEqual(['口红'])
  })

  it('Enter 提交 search 事件', async () => {
    const wrapper = mount(LhSearch)
    await wrapper.find('input').setValue('口红')
    await wrapper.find('input').trigger('keydown', { key: 'Enter' })
    expect(wrapper.emitted('update:modelValue')).toHaveLength(1)
    expect(wrapper.emitted('search')![0]).toEqual(['口红'])
  })

  it('Enter 提交在 IME 组合态不触发', async () => {
    const wrapper = mount(LhSearch)
    await wrapper.find('input').setValue('口红')
    await wrapper.find('input').trigger('keydown', { key: 'Enter', isComposing: true })
    expect(wrapper.emitted('search')).toBeFalsy()
  })

  it('清除按钮：有值且可交互才显示，点击清空并回写', async () => {
    const wrapper = mount(LhSearch, { propsData: { modelValue: '口红' } })
    expect(wrapper.find('.lh-search__clear').exists()).toBe(true)
    await wrapper.find('.lh-search__clear').trigger('click')
    expect(wrapper.emitted('update:modelValue')![0]).toEqual([''])
    expect(wrapper.emitted('clear')).toHaveLength(1)
  })

  it('clearable=false 不显示清除按钮', () => {
    const wrapper = mount(LhSearch, { propsData: { modelValue: '口红', clearable: false } })
    expect(wrapper.find('.lh-search__clear').exists()).toBe(false)
  })

  it('禁用态不显示清除且带修饰类', () => {
    const wrapper = mount(LhSearch, { propsData: { modelValue: '口红', disabled: true } })
    expect(wrapper.find('.lh-search').classes()).toContain('lh-search--disabled')
    expect(wrapper.find('.lh-search__clear').exists()).toBe(false)
  })

  it('只读态不显示清除按钮', () => {
    const wrapper = mount(LhSearch, { propsData: { modelValue: '口红', readonly: true } })
    expect(wrapper.find('.lh-search__clear').exists()).toBe(false)
  })

  it('cancelText 传入才渲染取消按钮并回调', async () => {
    const wrapper = mount(LhSearch, { propsData: { cancelText: '取消' } })
    expect(wrapper.find('.lh-search__action').exists()).toBe(true)
    await wrapper.find('.lh-search__action').trigger('click')
    expect(wrapper.emitted('cancel')).toHaveLength(1)

    const noCancel = mount(LhSearch)
    expect(noCancel.find('.lh-search__action').exists()).toBe(false)
  })

  it('maxLength 截断输入', async () => {
    const wrapper = mount(LhSearch, { propsData: { maxLength: 5 } })
    await wrapper.find('input').setValue('1234567890')
    vi.advanceTimersByTime(300)
    expect(wrapper.emitted('update:modelValue')![0]).toEqual(['12345'])
  })

  it('aria-label 兜底取 placeholder', () => {
    const wrapper = mount(LhSearch, { propsData: { placeholder: '搜索商品' } })
    expect(wrapper.find('.lh-search').attributes('aria-label')).toBe('搜索商品')
  })

  it('focus / blur 事件与聚焦修饰', async () => {
    const wrapper = mount(LhSearch)
    const input = wrapper.find('input')
    // VTU v1 的 trigger 不真派发 focus/blur（非冒泡事件），用原生 dispatchEvent
    input.element.dispatchEvent(new Event('focus', { bubbles: true }))
    await wrapper.vm.$nextTick()
    expect(wrapper.find('.lh-search').classes()).toContain('lh-search--focused')
    expect(wrapper.emitted('focus')).toHaveLength(1)
    input.element.dispatchEvent(new Event('blur', { bubbles: true }))
    await wrapper.vm.$nextTick()
    expect(wrapper.find('.lh-search').classes()).not.toContain('lh-search--focused')
    expect(wrapper.emitted('blur')).toHaveLength(1)
  })
})
