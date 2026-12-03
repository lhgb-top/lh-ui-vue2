import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import LhText from '../../src/components/text'

describe('LhText', () => {
  it('默认渲染 <p> 与级别类', () => {
    const wrapper = mount(LhText, { slots: { default: '正文' } })
    expect(wrapper.element.tagName).toBe('P')
    expect(wrapper.classes()).toContain('lh-text')
    expect(wrapper.classes()).toContain('lh-text--p')
    expect(wrapper.text()).toContain('正文')
  })

  it('level 决定渲染标签；caption 渲染为 span', () => {
    const h1 = mount(LhText, { propsData: { level: 'h1' }, slots: { default: '标题' } })
    expect(h1.element.tagName).toBe('H1')
    expect(h1.classes()).toContain('lh-text--h1')

    const caption = mount(LhText, { propsData: { level: 'caption' }, slots: { default: 'x' } })
    expect(caption.element.tagName).toBe('SPAN')
    expect(caption.classes()).toContain('lh-text--caption')
  })

  it('自定义 tag 覆盖级别默认', () => {
    const wrapper = mount(LhText, {
      propsData: { level: 'h2', tag: 'strong' },
      slots: { default: 'x' },
    })
    expect(wrapper.element.tagName).toBe('STRONG')
    expect(wrapper.classes()).toContain('lh-text--h2')
  })

  it('语义色与布尔修饰落成 BEM 类名', () => {
    const wrapper = mount(LhText, {
      propsData: {
        type: 'secondary',
        strong: true,
        italic: true,
        underline: true,
        mark: true,
        code: true,
      },
      slots: { default: 'x' },
    })
    const cls = wrapper.classes()
    expect(cls).toContain('lh-text--secondary')
    expect(cls).toContain('lh-text--strong')
    expect(cls).toContain('lh-text--italic')
    expect(cls).toContain('lh-text--underline')
    expect(cls).toContain('lh-text--mark')
    expect(cls).toContain('lh-text--code')
  })

  it('ellipsis=true 走单行省略类；数值走多行类 + 内联 line-clamp', () => {
    const single = mount(LhText, { propsData: { ellipsis: true }, slots: { default: 'x' } })
    expect(single.classes()).toContain('lh-text--ellipsis')
    expect(single.attributes('style') ?? '').not.toContain('-webkit-line-clamp')

    const multi = mount(LhText, { propsData: { ellipsis: 3 }, slots: { default: 'x' } })
    expect(multi.classes()).toContain('lh-text--ellipsis-3')
    expect(multi.attributes('style')).toContain('-webkit-line-clamp')

    const none = mount(LhText, { propsData: { ellipsis: 0 }, slots: { default: 'x' } })
    expect(none.classes()).not.toContain('lh-text--ellipsis')

    // 上限 10：超出截断
    const clamped = mount(LhText, { propsData: { ellipsis: 99 }, slots: { default: 'x' } })
    expect(clamped.classes()).toContain('lh-text--ellipsis-10')
  })

  it('copyable 渲染复制按钮，点击触发 copy（jsdom 无剪贴板时仍降级抛事件）', async () => {
    const wrapper = mount(LhText, { propsData: { copyable: true }, slots: { default: '要复制的文案' } })
    const button = wrapper.find('.lh-text__copy')
    expect(button.exists()).toBe(true)
    await button.trigger('click')
    const emitted = wrapper.find('.lh-text').emitted('copy')
    expect(emitted).toHaveLength(1)
    expect((emitted as unknown[][])[0][0]).toBe('要复制的文案')
    // 复制后短暂切到「已复制」态
    expect(button.classes()).toContain('lh-text__copy--copied')
  })

  it('disabled 不渲染复制按钮、文案灰化', () => {
    const wrapper = mount(LhText, {
      propsData: { copyable: true, disabled: true },
      slots: { default: 'x' },
    })
    expect(wrapper.find('.lh-text__copy').exists()).toBe(false)
    expect(wrapper.classes()).toContain('lh-text--disabled')
  })

  it('copyable 时输出 aria-labelledby 关联复制按钮', () => {
    const wrapper = mount(LhText, { propsData: { copyable: true }, slots: { default: 'x' } })
    const buttonId = wrapper.find('.lh-text__copy').attributes('id')
    expect(buttonId).toBeTruthy()
    expect(wrapper.find('.lh-text').attributes('aria-labelledby')).toBe(buttonId)
  })
})
