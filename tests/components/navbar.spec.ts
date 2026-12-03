import { afterEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { hasNavbarLeft, hasNavbarRight } from '@lh-ui/share/core/navbar'
import LhNavbar from '../../src/components/navbar'

describe('LhNavbar', () => {
  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('默认渲染：根类 lh-navbar + 默认 bordered（无 --borderless）+ role=navigation', () => {
    const wrapper = mount(LhNavbar, { propsData: { title: '标题' } })
    const nav = wrapper.find('.lh-navbar')
    expect(nav.exists()).toBe(true)
    expect(nav.classes()).toContain('lh-navbar')
    expect(nav.classes()).not.toContain('lh-navbar--borderless')
    expect(nav.classes()).not.toContain('lh-navbar--fixed')
    expect(nav.attributes('role')).toBe('navigation')
    wrapper.destroy()
  })

  it('标题渲染：title 落到 .lh-navbar__title', () => {
    const wrapper = mount(LhNavbar, { propsData: { title: 'lh-ui 家族' } })
    expect(wrapper.find('.lh-navbar__title').text()).toBe('lh-ui 家族')
    wrapper.destroy()
  })

  it('无 left/right 内容时不渲染左右容器（core hasNavbarLeft/hasNavbarRight 判定）', () => {
    const wrapper = mount(LhNavbar, { propsData: { title: '仅标题' } })
    expect(wrapper.find('.lh-navbar__left').exists()).toBe(false)
    expect(wrapper.find('.lh-navbar__right').exists()).toBe(false)
    // 纯函数对齐：空字符串与 undefined 同样视为无内容
    expect(hasNavbarLeft({ leftText: '' })).toBe(false)
    expect(hasNavbarRight({ rightIcon: '' })).toBe(false)
    expect(hasNavbarLeft({ leftIcon: 'arrow-left' })).toBe(true)
    expect(hasNavbarRight({ rightText: '编辑' })).toBe(true)
    wrapper.destroy()
  })

  it('leftText/rightText 渲染按钮文案，点击抛 left-click / right-click', async () => {
    const wrapper = mount(LhNavbar, {
      propsData: { title: '标题', leftText: '返回', rightText: '编辑' },
    })
    const btns = wrapper.findAll('.lh-navbar__btn')
    expect(btns).toHaveLength(2)
    expect(btns.at(0)!.text()).toBe('返回')
    expect(btns.at(1)!.text()).toBe('编辑')
    await btns.at(0)!.trigger('click')
    await btns.at(1)!.trigger('click')
    expect(wrapper.emitted('left-click')).toHaveLength(1)
    expect(wrapper.emitted('right-click')).toHaveLength(1)
    wrapper.destroy()
  })

  it('纯图标按钮：图标渲染 + 无障碍名称走「返回」/「更多」兜底', () => {
    const wrapper = mount(LhNavbar, {
      propsData: { title: '图标导航', leftIcon: 'arrow-left', rightIcon: 'bell' },
    })
    const btns = wrapper.findAll('.lh-navbar__btn')
    expect(btns.at(0)!.find('.lh-icon').exists()).toBe(true)
    expect(btns.at(1)!.find('.lh-icon').exists()).toBe(true)
    expect(btns.at(0)!.attributes('aria-label')).toBe('返回')
    expect(btns.at(1)!.attributes('aria-label')).toBe('更多')
    // 有文字时无障碍名称用文字本身
    const withText = mount(LhNavbar, {
      propsData: { title: '标题', leftText: '回首页', leftIcon: 'arrow-left' },
    })
    expect(withText.find('.lh-navbar__btn').attributes('aria-label')).toBe('回首页')
    withText.destroy()
    wrapper.destroy()
  })

  it('图标与文字同显（leftIcon + leftText）', () => {
    const wrapper = mount(LhNavbar, {
      propsData: { title: '标题', leftText: '返回', leftIcon: 'arrow-left' },
    })
    const btn = wrapper.find('.lh-navbar__btn')
    expect(btn.find('.lh-icon').exists()).toBe(true)
    expect(btn.text()).toContain('返回')
    wrapper.destroy()
  })

  it('bordered=false 加 --borderless 修饰', () => {
    const wrapper = mount(LhNavbar, { propsData: { title: '标题', bordered: false } })
    expect(wrapper.find('.lh-navbar').classes()).toContain('lh-navbar--borderless')
    wrapper.destroy()
  })

  it('fixed 加 --fixed 并渲染占位元素（placeholder 默认跟随 fixed）', () => {
    const wrapper = mount(LhNavbar, { propsData: { title: '标题', fixed: true } })
    expect(wrapper.find('.lh-navbar').classes()).toContain('lh-navbar--fixed')
    expect(wrapper.find('.lh-navbar__placeholder').exists()).toBe(true)
    wrapper.destroy()
  })

  it('非 fixed 不渲染占位元素', () => {
    const wrapper = mount(LhNavbar, { propsData: { title: '标题' } })
    expect(wrapper.find('.lh-navbar__placeholder').exists()).toBe(false)
    wrapper.destroy()
  })

  it('fixed=true + placeholder=false：固定但不占位', () => {
    const wrapper = mount(LhNavbar, {
      propsData: { title: '标题', fixed: true, placeholder: false },
    })
    expect(wrapper.find('.lh-navbar').classes()).toContain('lh-navbar--fixed')
    expect(wrapper.find('.lh-navbar__placeholder').exists()).toBe(false)
    wrapper.destroy()
  })

  it('具名槽：title / left / right 覆盖默认渲染', () => {
    const wrapper = mount(LhNavbar, {
      propsData: { title: '默认标题', leftText: '默认左' },
      slots: {
        title: '<span class="slot-title">槽位标题</span>',
        left: '<span class="slot-left">槽位左</span>',
        right: '<span class="slot-right">槽位右</span>',
      },
    })
    expect(wrapper.find('.lh-navbar__title .slot-title').exists()).toBe(true)
    expect(wrapper.find('.slot-left').exists()).toBe(true)
    expect(wrapper.find('.slot-right').exists()).toBe(true)
    // 槽位 left 渲染时默认按钮不出现
    expect(wrapper.find('.lh-navbar__btn').exists()).toBe(false)
    wrapper.destroy()
  })

  it('无障碍：aria-label 默认 getNavbarAria 标识，label prop 可覆盖', () => {
    const wrapper = mount(LhNavbar, { propsData: { title: '标题' } })
    expect(wrapper.find('.lh-navbar').attributes('aria-label')).toBe('lh-navbar')
    const labeled = mount(LhNavbar, { propsData: { title: '标题', label: '主导航栏' } })
    expect(labeled.find('.lh-navbar').attributes('aria-label')).toBe('主导航栏')
    labeled.destroy()
    wrapper.destroy()
  })

  it('透传：$attrs 落到 nav 元素（inheritAttrs: false 不落 host 容器）', () => {
    const wrapper = mount(LhNavbar, {
      propsData: { title: '标题' },
      attrs: { id: 'page-navbar', 'data-foo': 'bar' },
    })
    const nav = wrapper.find('.lh-navbar')
    expect(nav.attributes('id')).toBe('page-navbar')
    expect(nav.attributes('data-foo')).toBe('bar')
    expect(wrapper.find('.lh-navbar__host').attributes('id')).toBeUndefined()
    wrapper.destroy()
  })

  it('响应式：title 动态切换即时更新', async () => {
    const wrapper = mount(LhNavbar, { propsData: { title: '旧标题' } })
    await wrapper.setProps({ title: '新标题' })
    expect(wrapper.find('.lh-navbar__title').text()).toBe('新标题')
    await wrapper.setProps({ fixed: true })
    expect(wrapper.find('.lh-navbar__placeholder').exists()).toBe(true)
    wrapper.destroy()
  })
})
