import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import LhLink from '../../src/components/link'

describe('LhLink', () => {
  it('渲染 <a> 与 href/target', () => {
    const wrapper = mount(LhLink, {
      propsData: { href: 'https://www.lhgb.top', target: '_blank' },
      slots: { default: '链接' },
    })
    const el = wrapper.find('a')
    expect(el.exists()).toBe(true)
    expect(el.attributes('href')).toBe('https://www.lhgb.top')
    expect(el.attributes('target')).toBe('_blank')
    expect(el.classes()).toContain('lh-link')
    expect(el.text()).toContain('链接')
    expect(el.find('.lh-link__text').text()).toBe('链接')
  })

  it('type/underline 落成 BEM 类名（default/hover 不出修饰类）', () => {
    const wrapper = mount(LhLink, {
      propsData: { type: 'danger', underline: 'always' },
      slots: { default: 'x' },
    })
    const cls = wrapper.find('a').classes()
    expect(cls).toContain('lh-link--danger')
    expect(cls).toContain('lh-link--underline-always')
    expect(cls).not.toContain('lh-link--default')
    expect(cls).not.toContain('lh-link--underline-hover')
  })

  it('underline=none 输出修饰类；非法 type 降级 default', () => {
    const none = mount(LhLink, { propsData: { underline: 'none' }, slots: { default: 'x' } })
    expect(none.find('a').classes()).toContain('lh-link--underline-none')

    // 运行时 props 不因 default 收窄 undefined（M2 红线 #3）：非法值由 core 白名单降级
    const invalid = mount(LhLink, {
      propsData: { type: 'nope' as never },
      slots: { default: 'x' },
    })
    expect(invalid.find('a').classes()).not.toContain('lh-link--nope')
  })

  it('点击触发 click 事件', async () => {
    const wrapper = mount(LhLink, { slots: { default: 'x' } })
    await wrapper.find('a').trigger('click')
    expect(wrapper.find('a').emitted('click')).toHaveLength(1)
  })

  it('disabled 渲染为 span：无 href、不触发 click、输出 aria-disabled 与 role', async () => {
    const wrapper = mount(LhLink, {
      propsData: { href: 'https://www.lhgb.top', disabled: true },
      slots: { default: 'x' },
    })
    const el = wrapper.find('span')
    expect(el.exists()).toBe(true)
    expect(wrapper.find('a').exists()).toBe(false)
    expect(el.attributes('href')).toBeUndefined()
    expect(el.attributes('aria-disabled')).toBe('true')
    expect(el.attributes('role')).toBe('link')
    await el.trigger('click')
    expect(wrapper.find('span').emitted('click')).toBeUndefined()
  })

  it('current 输出 aria-current', () => {
    const wrapper = mount(LhLink, {
      propsData: { current: 'page' },
      slots: { default: 'x' },
    })
    expect(wrapper.find('a').attributes('aria-current')).toBe('page')
  })

  it('prefix / suffix 插槽渲染', () => {
    const wrapper = mount(LhLink, {
      slots: { default: '文本', prefix: '→', suffix: '←' },
    })
    expect(wrapper.find('a').text()).toBe('→文本←')
  })
})
