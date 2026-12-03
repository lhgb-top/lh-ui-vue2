import { afterEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import LhEllipsis from '../../src/components/ellipsis'

const longText = 'lh-ui 是一个跨端组件库家族，双血脉架构，八仓齐发，文档站十站齐备'

describe('LhEllipsis', () => {
  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('渲染根类名与文本内容（end 位置默认单行 line-clamp）', () => {
    const wrapper = mount(LhEllipsis, { propsData: { content: longText } })
    expect(wrapper.find('.lh-ellipsis').exists()).toBe(true)
    expect(wrapper.find('.lh-ellipsis__text').text()).toBe(longText)
    expect(wrapper.find('.lh-ellipsis__action').exists()).toBe(false)
  })

  it('rows / rows 非法值：CSS 变量规范化', () => {
    const rows3 = mount(LhEllipsis, { propsData: { content: longText, rows: 3 } })
    expect(
      (rows3.find('.lh-ellipsis__text').element as HTMLElement).style.getPropertyValue('--lh-ellipsis-rows'),
    ).toBe('3')
    const rows0 = mount(LhEllipsis, { propsData: { content: longText, rows: 0 } })
    expect(
      (rows0.find('.lh-ellipsis__text').element as HTMLElement).style.getPropertyValue('--lh-ellipsis-rows'),
    ).toBe('1')
  })

  it('middle 位置：JS 截断首尾 8 字符 + 中段省略号', () => {
    const wrapper = mount(LhEllipsis, {
      propsData: { content: longText, position: 'middle' },
    })
    const text = wrapper.find('.lh-ellipsis__text').text()
    expect(text).toContain('…')
    expect(text.startsWith('lh-ui 是')).toBe(true)
    expect(wrapper.find('.lh-ellipsis').classes()).toContain('lh-ellipsis--middle')
  })

  it('middle 位置：短于阈值不截断', () => {
    const wrapper = mount(LhEllipsis, {
      propsData: { content: '短文本', position: 'middle' },
    })
    expect(wrapper.find('.lh-ellipsis__text').text()).toBe('短文本')
  })

  it('expandable：渲染 action + 点击切换（非受控）', async () => {
    const wrapper = mount(LhEllipsis, {
      propsData: { content: longText, expandable: true },
    })
    const action = wrapper.find('.lh-ellipsis__action')
    expect(action.exists()).toBe(true)
    expect(action.text()).toBe('展开')
    expect(action.attributes('aria-expanded')).toBe('false')
    await action.trigger('click')
    expect(wrapper.emitted('change')).toEqual([[true]])
    expect(wrapper.emitted('clickAction')).toHaveLength(1)
    expect(wrapper.emitted('update:expanded')).toEqual([[true]])
    expect(wrapper.find('.lh-ellipsis__action').text()).toBe('收起')
  })

  it('受控模式：expanded 传入时由使用方控制', async () => {
    const wrapper = mount(LhEllipsis, {
      propsData: { content: longText, expandable: true, expanded: false },
    })
    expect(wrapper.find('.lh-ellipsis__action').attributes('aria-expanded')).toBe('false')
    await wrapper.find('.lh-ellipsis__action').trigger('click')
    expect(wrapper.emitted('update:expanded')).toEqual([[true]])
    expect(wrapper.find('.lh-ellipsis__action').attributes('aria-expanded')).toBe('false')
  })

  it('actionText 自定义文案不随展开态切换', async () => {
    const wrapper = mount(LhEllipsis, {
      propsData: { content: longText, expandable: true, actionText: '更多' },
    })
    expect(wrapper.find('.lh-ellipsis__action').text()).toBe('更多')
    await wrapper.find('.lh-ellipsis__action').trigger('click')
    expect(wrapper.find('.lh-ellipsis__action').text()).toBe('更多')
  })

  it('键盘操作：Enter / Space 触发 action', async () => {
    const wrapper = mount(LhEllipsis, {
      propsData: { content: longText, expandable: true },
    })
    const action = wrapper.find('.lh-ellipsis__action')
    await action.trigger('keydown', { key: 'Enter' })
    expect(wrapper.emitted('change')).toEqual([[true]])
    // vue2 .space 修饰符匹配 key === ' '（空格字符而非 'Space'）
    await action.trigger('keydown', { key: ' ' })
    expect(wrapper.emitted('change')).toEqual([[true], [false]])
  })

  it('无障碍标签：自定义优先 / 内容摘要兜底', () => {
    const custom = mount(LhEllipsis, {
      propsData: { content: longText, ellipsisLabel: '详情' },
    })
    expect(custom.attributes('aria-label')).toBe('详情')
    const fallback = mount(LhEllipsis, { propsData: { content: '一二三四五六' } })
    expect(fallback.attributes('aria-label')).toBe('一二三四五六')
  })
})
