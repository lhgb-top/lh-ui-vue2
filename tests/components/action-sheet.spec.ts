import { afterEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { groupActionSheetItems } from '@lh-ui/share/core/action-sheet'
import LhActionSheet from '../../src/components/action-sheet'
import type { LhActionSheetItem } from '../../src/components/action-sheet'

const ITEMS: LhActionSheetItem[] = [
  { name: '复制', subname: '复制到剪贴板' },
  { name: '转发' },
  { name: '收藏' },
]

/** 触发一次 keydown（document 级监听，对齐 Dialog 的 Esc 路径） */
const fireEscape = () =>
  document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))

describe('LhActionSheet', () => {
  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('默认关闭：host 挂到 body（Vue2 无 Teleport），无遮罩无 --visible', () => {
    const wrapper = mount(LhActionSheet, { propsData: { items: ITEMS } })
    const host = document.querySelector('.lh-action-sheet__host')
    expect(host).toBeTruthy()
    expect(host!.contains(wrapper.find('.lh-action-sheet__host').element)).toBe(true)
    expect(document.querySelector('.lh-action-sheet__mask')).toBeNull()
    const panel = wrapper.find('.lh-action-sheet')
    expect(panel.exists()).toBe(true)
    expect(panel.classes()).not.toContain('lh-action-sheet--visible')
    expect(panel.attributes('aria-hidden')).toBe('true')
    wrapper.destroy()
  })

  it('modelValue=true：遮罩渲染 + 面板加 --visible + role=dialog/aria-modal', async () => {
    const wrapper = mount(LhActionSheet, { propsData: { items: ITEMS, modelValue: true } })
    await wrapper.vm.$nextTick()
    expect(document.querySelector('.lh-action-sheet__mask')).toBeTruthy()
    const panel = wrapper.find('.lh-action-sheet')
    expect(panel.classes()).toContain('lh-action-sheet--visible')
    expect(panel.classes()).toContain('lh-action-sheet--safe-area')
    expect(panel.attributes('role')).toBe('dialog')
    expect(panel.attributes('aria-modal')).toBe('true')
    expect(panel.attributes('aria-hidden')).toBe('false')
    wrapper.destroy()
  })

  it('标题渲染：.lh-action-sheet__header', async () => {
    const wrapper = mount(LhActionSheet, {
      propsData: { items: ITEMS, modelValue: true, title: '选择操作' },
    })
    await wrapper.vm.$nextTick()
    expect(wrapper.find('.lh-action-sheet__header').text()).toBe('选择操作')
    // 无标题时不渲染 header
    const noTitle = mount(LhActionSheet, { propsData: { items: ITEMS, modelValue: true } })
    await noTitle.vm.$nextTick()
    expect(noTitle.find('.lh-action-sheet__header').exists()).toBe(false)
    noTitle.destroy()
    wrapper.destroy()
  })

  it('分组：相邻同 group 划分为一组（core groupActionSheetItems 对齐）', async () => {
    expect(
      groupActionSheetItems([
        { name: 'a', group: 'x' },
        { name: 'b', group: 'x' },
        { name: 'c' },
        { name: 'd', group: 'y' },
      ]).map((g) => g.length),
    ).toEqual([2, 1, 1])
    const groupItems: LhActionSheetItem[] = [
      { name: '新建文档', group: 'a' },
      { name: '新建表格', group: 'a' },
      { name: '导出', group: 'b' },
    ]
    const wrapper = mount(LhActionSheet, {
      propsData: { items: groupItems, modelValue: true },
    })
    await wrapper.vm.$nextTick()
    expect(wrapper.findAll('.lh-action-sheet__group')).toHaveLength(2)
    wrapper.destroy()
  })

  it('点击启用项抛 select（全局下标，组内不重置）后自动关闭', async () => {
    const groupItems: LhActionSheetItem[] = [
      { name: '新建', group: 'a' },
      { name: '导出', group: 'b' },
      { name: '删除', group: 'b' },
    ]
    const wrapper = mount(LhActionSheet, {
      propsData: { items: groupItems, modelValue: true },
    })
    await wrapper.vm.$nextTick()
    const buttons = wrapper.findAll('.lh-action-sheet__item')
    // 第三项位于第二组内 index 1，全局下标为 2
    await buttons.at(2)!.trigger('click')
    expect(wrapper.emitted('select')).toEqual([[2]])
    expect(wrapper.emitted('update:modelValue')).toEqual([[false]])
    expect(wrapper.find('.lh-action-sheet').classes()).not.toContain('lh-action-sheet--visible')
    wrapper.destroy()
  })

  it('禁用项不抛 select（core isActionSheetItemEnabled）', async () => {
    const items: LhActionSheetItem[] = [
      { name: '可用' },
      { name: '禁用', disabled: true },
    ]
    const wrapper = mount(LhActionSheet, { propsData: { items, modelValue: true } })
    await wrapper.vm.$nextTick()
    const buttons = wrapper.findAll('.lh-action-sheet__item')
    expect(buttons.at(1)!.classes()).toContain('lh-action-sheet__item--disabled')
    await buttons.at(1)!.trigger('click')
    expect(wrapper.emitted('select')).toBeUndefined()
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    wrapper.destroy()
  })

  it('color=danger 加 --danger 类；自定义色内联落地', async () => {
    const items: LhActionSheetItem[] = [
      { name: '删除', color: 'danger' },
      { name: '自定义', color: '#A63D40' },
    ]
    const wrapper = mount(LhActionSheet, { propsData: { items, modelValue: true } })
    await wrapper.vm.$nextTick()
    const buttons = wrapper.findAll('.lh-action-sheet__item')
    expect(buttons.at(0)!.classes()).toContain('lh-action-sheet__item--danger')
    expect(buttons.at(0)!.attributes('style')).toBeUndefined()
    expect((buttons.at(1)!.element as HTMLElement).style.color).toBe('rgb(166, 61, 64)')
    wrapper.destroy()
  })

  it('subname 渲染为次行说明', async () => {
    const wrapper = mount(LhActionSheet, { propsData: { items: ITEMS, modelValue: true } })
    await wrapper.vm.$nextTick()
    expect(wrapper.find('.lh-action-sheet__subname').text()).toBe('复制到剪贴板')
    wrapper.destroy()
  })

  it('取消按钮：默认文案「取消」，点击抛 cancel 并关闭', async () => {
    const wrapper = mount(LhActionSheet, { propsData: { items: ITEMS, modelValue: true } })
    await wrapper.vm.$nextTick()
    const cancel = wrapper.find('.lh-action-sheet__cancel')
    expect(cancel.exists()).toBe(true)
    expect(cancel.text()).toBe('取消')
    expect(cancel.attributes('aria-label')).toBe('取消')
    await cancel.trigger('click')
    expect(wrapper.emitted('cancel')).toHaveLength(1)
    expect(wrapper.emitted('update:modelValue')).toEqual([[false]])
    wrapper.destroy()
  })

  it('cancelText 透传文案；显式空串隐藏取消按钮', async () => {
    const wrapper = mount(LhActionSheet, {
      propsData: { items: ITEMS, modelValue: true, cancelText: '作废' },
    })
    await wrapper.vm.$nextTick()
    expect(wrapper.find('.lh-action-sheet__cancel').text()).toBe('作废')
    wrapper.destroy()
    const hidden = mount(LhActionSheet, {
      propsData: { items: ITEMS, modelValue: true, cancelText: '' },
    })
    await hidden.vm.$nextTick()
    expect(hidden.find('.lh-action-sheet__cancel').exists()).toBe(false)
    hidden.destroy()
  })

  it('点击遮罩默认关闭；closeOnClickMask=false 时不关', async () => {
    const wrapper = mount(LhActionSheet, { propsData: { items: ITEMS, modelValue: true } })
    await wrapper.vm.$nextTick()
    await wrapper.find('.lh-action-sheet__mask').trigger('click')
    expect(wrapper.emitted('update:modelValue')).toEqual([[false]])
    wrapper.destroy()
    const strict = mount(LhActionSheet, {
      propsData: { items: ITEMS, modelValue: true, closeOnClickMask: false },
    })
    await strict.vm.$nextTick()
    await strict.find('.lh-action-sheet__mask').trigger('click')
    expect(strict.emitted('update:modelValue')).toBeUndefined()
    strict.destroy()
  })

  it('Esc 恒可关闭（core canCloseActionSheet 对 escape 放行）', async () => {
    const wrapper = mount(LhActionSheet, { propsData: { items: ITEMS, modelValue: true } })
    await wrapper.vm.$nextTick()
    fireEscape()
    await wrapper.vm.$nextTick()
    expect(wrapper.emitted('update:modelValue')).toEqual([[false]])
    wrapper.destroy()
  })

  it('safeAreaInsetBottom=false：无 --safe-area', async () => {
    const wrapper = mount(LhActionSheet, {
      propsData: { items: ITEMS, modelValue: true, safeAreaInsetBottom: false },
    })
    await wrapper.vm.$nextTick()
    expect(wrapper.find('.lh-action-sheet').classes()).not.toContain('lh-action-sheet--safe-area')
    wrapper.destroy()
  })

  it('无障碍：aria-label 走标题优先、label 次之、本地化兜底', async () => {
    const wrapper = mount(LhActionSheet, { propsData: { items: ITEMS, modelValue: true } })
    await wrapper.vm.$nextTick()
    expect(wrapper.find('.lh-action-sheet').attributes('aria-label')).toBe('动作面板')
    const titled = mount(LhActionSheet, {
      propsData: { items: ITEMS, modelValue: true, title: '提示操作' },
    })
    await titled.vm.$nextTick()
    expect(titled.find('.lh-action-sheet').attributes('aria-label')).toBe('提示操作')
    titled.destroy()
    const labeled = mount(LhActionSheet, {
      propsData: { items: ITEMS, modelValue: true, title: '提示操作', label: '分享面板' },
    })
    await labeled.vm.$nextTick()
    expect(labeled.find('.lh-action-sheet').attributes('aria-label')).toBe('分享面板')
    labeled.destroy()
    wrapper.destroy()
  })

  it('.sync 回流：modelValue true→false 走关闭路径，false→true 重新打开', async () => {
    const wrapper = mount(LhActionSheet, { propsData: { items: ITEMS, modelValue: true } })
    await wrapper.vm.$nextTick()
    await wrapper.setProps({ modelValue: false })
    expect(wrapper.find('.lh-action-sheet').classes()).not.toContain('lh-action-sheet--visible')
    await wrapper.setProps({ modelValue: true })
    expect(wrapper.find('.lh-action-sheet').classes()).toContain('lh-action-sheet--visible')
    wrapper.destroy()
  })
})
