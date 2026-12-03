import { afterEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { formatTabbarBadge } from '@lh-ui/share/core/tabbar'
import LhTabbar from '../../src/components/tabbar'
import type { LhTabbarItem } from '../../src/components/tabbar'

const ITEMS: LhTabbarItem[] = [
  { text: '首页', icon: 'home' },
  { text: '分类', icon: 'search' },
  { text: '我的', icon: 'user' },
]

describe('LhTabbar', () => {
  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('默认渲染：lh-tabbar + --fixed + --safe-area + role=tablist', () => {
    const wrapper = mount(LhTabbar, { propsData: { items: ITEMS } })
    const root = wrapper.find('.lh-tabbar')
    expect(root.exists()).toBe(true)
    expect(root.classes()).toContain('lh-tabbar')
    expect(root.classes()).toContain('lh-tabbar--fixed')
    expect(root.classes()).toContain('lh-tabbar--safe-area')
    expect(root.attributes('role')).toBe('tablist')
    expect(root.attributes('aria-label')).toBe('底部标签栏')
    wrapper.destroy()
  })

  it('items 渲染：每项一个 button（role=tab）+ 文案 + 图标', () => {
    const wrapper = mount(LhTabbar, { propsData: { items: ITEMS } })
    const tabs = wrapper.findAll('.lh-tabbar__item')
    expect(tabs).toHaveLength(3)
    expect(tabs.at(1)!.text()).toContain('分类')
    expect(tabs.at(0)!.find('.lh-tabbar__icon .lh-icon').exists()).toBe(true)
    expect(tabs.at(0)!.attributes('role')).toBe('tab')
    wrapper.destroy()
  })

  it('items 为空：不渲染任何项（normalizeTabbarItems 过滤）', () => {
    const wrapper = mount(LhTabbar)
    expect(wrapper.findAll('.lh-tabbar__item')).toHaveLength(0)
    wrapper.destroy()
  })

  it('modelValue 激活态：--active 修饰 + aria-selected 字符串化', () => {
    const wrapper = mount(LhTabbar, { propsData: { items: ITEMS, modelValue: 1 } })
    const tabs = wrapper.findAll('.lh-tabbar__item')
    expect(tabs.at(1)!.classes()).toContain('lh-tabbar__item--active')
    expect(tabs.at(0)!.classes()).not.toContain('lh-tabbar__item--active')
    expect(tabs.at(1)!.attributes('aria-selected')).toBe('true')
    expect(tabs.at(0)!.attributes('aria-selected')).toBe('false')
    wrapper.destroy()
  })

  it('modelValue 越界钳制：99 → 末项激活；-1 → 首项激活', () => {
    const over = mount(LhTabbar, { propsData: { items: ITEMS, modelValue: 99 } })
    expect(over.findAll('.lh-tabbar__item').at(2)!.classes()).toContain('lh-tabbar__item--active')
    over.destroy()
    const under = mount(LhTabbar, { propsData: { items: ITEMS, modelValue: -1 } })
    expect(under.findAll('.lh-tabbar__item').at(0)!.classes()).toContain('lh-tabbar__item--active')
    under.destroy()
  })

  it('点击未激活项抛 update:modelValue + select（payload 为下标）', async () => {
    const wrapper = mount(LhTabbar, { propsData: { items: ITEMS, modelValue: 0 } })
    await wrapper.findAll('.lh-tabbar__item').at(2)!.trigger('click')
    expect(wrapper.emitted('update:modelValue')).toEqual([[2]])
    expect(wrapper.emitted('select')).toEqual([[2]])
    wrapper.destroy()
  })

  it('点击已激活项不重复抛事件（防抖语义）', async () => {
    const wrapper = mount(LhTabbar, { propsData: { items: ITEMS, modelValue: 1 } })
    await wrapper.findAll('.lh-tabbar__item').at(1)!.trigger('click')
    expect(wrapper.emitted('select')).toBeUndefined()
    wrapper.destroy()
  })

  it('禁用项：--disabled 类 + disabled 属性，点击静默不抛事件', async () => {
    const items: LhTabbarItem[] = [
      { text: '可用', icon: 'home' },
      { text: '禁用', icon: 'close', disabled: true },
    ]
    const wrapper = mount(LhTabbar, { propsData: { items, modelValue: 0 } })
    const tabs = wrapper.findAll('.lh-tabbar__item')
    expect(tabs.at(1)!.classes()).toContain('lh-tabbar__item--disabled')
    expect(tabs.at(1)!.attributes('disabled')).toBe('disabled')
    await tabs.at(1)!.trigger('click')
    expect(wrapper.emitted('select')).toBeUndefined()
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    wrapper.destroy()
  })

  it('角标格式化（core formatTabbarBadge 对齐）：数字 / 99+ / dot / 空', () => {
    // 纯函数对齐
    expect(formatTabbarBadge(12)).toBe('12')
    expect(formatTabbarBadge(120)).toBe('99+')
    expect(formatTabbarBadge(true)).toBe('dot')
    expect(formatTabbarBadge(undefined, true)).toBe('dot')
    expect(formatTabbarBadge(0)).toBe('')
    expect(formatTabbarBadge(undefined, false)).toBe('')
    const items: LhTabbarItem[] = [
      { text: '消息', icon: 'bell', badge: 12 },
      { text: '待办', icon: 'edit', badge: 120 },
      { text: '提醒', icon: 'clock', dot: true },
      { text: '静默', icon: 'star' },
    ]
    const wrapper = mount(LhTabbar, { propsData: { items } })
    const icons = wrapper.findAll('.lh-tabbar__icon')
    expect(icons.at(0)!.find('.lh-tabbar__badge').text()).toBe('12')
    expect(icons.at(1)!.find('.lh-tabbar__badge').text()).toBe('99+')
    expect(icons.at(2)!.find('.lh-tabbar__dot').exists()).toBe(true)
    expect(icons.at(2)!.find('.lh-tabbar__badge').exists()).toBe(false)
    expect(icons.at(3)!.find('.lh-tabbar__badge').exists()).toBe(false)
    expect(icons.at(3)!.find('.lh-tabbar__dot').exists()).toBe(false)
    wrapper.destroy()
  })

  it('badge 与 dot 同传时 badge 优先（数字形态）', () => {
    const items: LhTabbarItem[] = [{ text: '项', icon: 'bell', dot: true, badge: 3 }]
    const wrapper = mount(LhTabbar, { propsData: { items } })
    expect(wrapper.find('.lh-tabbar__badge').exists()).toBe(true)
    expect(wrapper.find('.lh-tabbar__dot').exists()).toBe(false)
    wrapper.destroy()
  })

  it('激活态图标切换：activeIcon 优先于 icon', async () => {
    const items: LhTabbarItem[] = [
      { text: '首页', icon: 'home', activeIcon: 'star' },
      { text: '我的', icon: 'user' },
    ]
    const wrapper = mount(LhTabbar, { propsData: { items, modelValue: 0 } })
    // 激活项用 activeIcon（lh-icon--star 类名可证）
    expect(wrapper.findAll('.lh-tabbar__icon').at(0)!.find('.lh-icon--star').exists()).toBe(true)
    await wrapper.setProps({ modelValue: 1 })
    // 切走后回到 icon；另一项无 activeIcon 时激活仍用 icon
    expect(wrapper.findAll('.lh-tabbar__icon').at(0)!.find('.lh-icon--home').exists()).toBe(true)
    expect(wrapper.findAll('.lh-tabbar__icon').at(1)!.find('.lh-icon--user').exists()).toBe(true)
    wrapper.destroy()
  })

  it('fixed=false：无 --fixed、无占位元素', () => {
    const wrapper = mount(LhTabbar, { propsData: { items: ITEMS, fixed: false } })
    const root = wrapper.find('.lh-tabbar')
    expect(root.classes()).not.toContain('lh-tabbar--fixed')
    expect(wrapper.find('.lh-tabbar__placeholder').exists()).toBe(false)
    wrapper.destroy()
  })

  it('fixed 默认占位：placeholder 元素渲染（jsdom 实测高度 0，无内联高度）', () => {
    const wrapper = mount(LhTabbar, { propsData: { items: ITEMS } })
    const placeholder = wrapper.find('.lh-tabbar__placeholder')
    expect(placeholder.exists()).toBe(true)
    expect(placeholder.attributes('style')).toBeUndefined()
    wrapper.destroy()
  })

  it('safeAreaInsetBottom=false：无 --safe-area', () => {
    const wrapper = mount(LhTabbar, {
      propsData: { items: ITEMS, safeAreaInsetBottom: false },
    })
    expect(wrapper.find('.lh-tabbar').classes()).not.toContain('lh-tabbar--safe-area')
    wrapper.destroy()
  })

  it('无障碍：激活项 aria-label 前缀「当前」+ 「第 n 项」序号', () => {
    const wrapper = mount(LhTabbar, { propsData: { items: ITEMS, modelValue: 2 } })
    const tabs = wrapper.findAll('.lh-tabbar__item')
    expect(tabs.at(2)!.attributes('aria-label')).toContain('当前')
    expect(tabs.at(2)!.attributes('aria-label')).toContain('第 3 项')
    expect(tabs.at(0)!.attributes('aria-label')).not.toContain('当前')
    expect(tabs.at(0)!.attributes('aria-label')).toContain('第 1 项')
    wrapper.destroy()
  })

  it('label 覆盖根无障碍名称', () => {
    const wrapper = mount(LhTabbar, { propsData: { items: ITEMS, label: '主导航' } })
    expect(wrapper.find('.lh-tabbar').attributes('aria-label')).toBe('主导航')
    wrapper.destroy()
  })

  it('受控切换：modelValue 变化后激活态跟随（不抛事件，纯受控更新）', async () => {
    const wrapper = mount(LhTabbar, { propsData: { items: ITEMS, modelValue: 0 } })
    await wrapper.setProps({ modelValue: 1 })
    const tabs = wrapper.findAll('.lh-tabbar__item')
    expect(tabs.at(0)!.classes()).not.toContain('lh-tabbar__item--active')
    expect(tabs.at(1)!.classes()).toContain('lh-tabbar__item--active')
    wrapper.destroy()
  })
})
