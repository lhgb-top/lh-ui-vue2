import { afterEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import {
  anchorHeightAt,
  computeDragHeight,
  normalizeAnchors,
} from '@lh-ui/share/core/floating-panel'
import LhFloatingPanel from '../../src/components/floating-panel'

/** jsdom 默认视口高度；与组件同口径经 normalizeAnchors 换算锚点 */
const VH = window.innerHeight

/** jsdom 无 PointerEvent 构造器：原生 MouseEvent 透传 clientY */
const firePointer = (el: Element, type: string, clientY: number) => {
  el.dispatchEvent(
    new MouseEvent(type, { bubbles: true, cancelable: true, clientY } as MouseEventInit),
  )
}

const rootHeight = (wrapper: ReturnType<typeof mount>) =>
  (wrapper.element as HTMLElement).style.height

/** 锚点 px 换算（与组件同口径，避免百分比浮点直算漂移） */
const pxOf = (anchors: (number | string)[]) => normalizeAnchors(anchors, VH).px

describe('LhFloatingPanel', () => {
  afterEach(() => {
    vi.restoreAllMocks()
    document.body.innerHTML = ''
  })

  it('默认渲染：根类 + --content-draggable + --safe-area，默认锚点 [60, "40%"] 最高档', () => {
    const wrapper = mount(LhFloatingPanel)
    expect(wrapper.classes()).toContain('lh-floating-panel')
    expect(wrapper.classes()).toContain('lh-floating-panel--content-draggable')
    expect(wrapper.classes()).toContain('lh-floating-panel--safe-area')
    expect(wrapper.classes()).not.toContain('lh-floating-panel--dragging')
    const px = pxOf([60, '40%'])
    expect(rootHeight(wrapper)).toBe(`${px[px.length - 1]}px`)
    // 默认头部把手
    expect(wrapper.find('.lh-floating-panel__handle').exists()).toBe(true)
    // 无障碍
    expect(wrapper.attributes('role')).toBe('region')
    expect(wrapper.attributes('aria-label')).toBe(`悬浮面板 第 ${px.length} / ${px.length} 档`)
  })

  it('自定义 px 锚点：默认吸附最高档；modelValue 受控初始档位', () => {
    const wrapper = mount(LhFloatingPanel, {
      propsData: { anchors: [100, 200, 300] },
    })
    expect(rootHeight(wrapper)).toBe('300px')
    expect(wrapper.attributes('aria-label')).toBe('悬浮面板 第 3 / 3 档')
    const controlled = mount(LhFloatingPanel, {
      propsData: { anchors: [100, 200, 300], modelValue: 0 },
    })
    expect(rootHeight(controlled)).toBe('100px')
    expect(controlled.attributes('aria-label')).toBe('悬浮面板 第 1 / 3 档')
  })

  it('拖拽吸附：跟手（--dragging + heightChange）→ 松手吸附最近锚点并抛 change / update:modelValue', async () => {
    const anchors = [60, '40%', '80%']
    const px = pxOf(anchors)
    const wrapper = mount(LhFloatingPanel, {
      propsData: { anchors, modelValue: 1 },
    })
    const header = wrapper.find('.lh-floating-panel__header').element
    const startH = anchorHeightAt(1, px)
    firePointer(header, 'pointerdown', 400)
    await wrapper.vm.$nextTick()
    expect(wrapper.classes()).toContain('lh-floating-panel--dragging')
    // 上拖 200：computeDragHeight 跟手（钳制到锚点区间）
    firePointer(header, 'pointermove', 200)
    expect(wrapper.emitted('heightChange')?.at(-1)?.[0]).toBe(
      computeDragHeight(startH, 400, 200, px),
    )
    // 松手：最近锚点为 80%（index 2）
    firePointer(header, 'pointerup', 200)
    await wrapper.vm.$nextTick()
    expect(wrapper.emitted('change')?.at(-1)?.[0]).toBe(2)
    expect(wrapper.emitted('update:modelValue')?.at(-1)?.[0]).toBe(2)
    expect(rootHeight(wrapper)).toBe(`${anchorHeightAt(2, px)}px`)
    expect(wrapper.classes()).not.toContain('lh-floating-panel--dragging')
  })

  it('拖拽未越档：松手回弹原档，不抛 change', async () => {
    const anchors = [60, '40%', '80%']
    const px = pxOf(anchors)
    const wrapper = mount(LhFloatingPanel, {
      propsData: { anchors, modelValue: 1 },
    })
    const header = wrapper.find('.lh-floating-panel__header').element
    firePointer(header, 'pointerdown', 400)
    firePointer(header, 'pointermove', 350)
    firePointer(header, 'pointerup', 350)
    await wrapper.vm.$nextTick()
    expect(wrapper.emitted('change')).toBeUndefined()
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    expect(rootHeight(wrapper)).toBe(`${anchorHeightAt(1, px)}px`)
  })

  it('受控外部推进：setProps modelValue=0 → change 0 + 回最低档高度', async () => {
    const wrapper = mount(LhFloatingPanel, {
      propsData: { anchors: [100, 200], modelValue: 1 },
    })
    await wrapper.setProps({ modelValue: 0 })
    expect(wrapper.emitted('change')?.at(-1)?.[0]).toBe(0)
    expect(wrapper.emitted('update:modelValue')?.at(-1)?.[0]).toBe(0)
    expect(wrapper.emitted('heightChange')?.at(-1)?.[0]).toBe(100)
    expect(rootHeight(wrapper)).toBe('100px')
  })

  it('disabled：根加 --disabled，拖拽无响应（无 heightChange / change）', () => {
    const wrapper = mount(LhFloatingPanel, {
      propsData: { anchors: [100, 200], modelValue: 0, disabled: true },
    })
    expect(wrapper.classes()).toContain('lh-floating-panel--disabled')
    const header = wrapper.find('.lh-floating-panel__header').element
    firePointer(header, 'pointerdown', 300)
    firePointer(header, 'pointermove', 100)
    firePointer(header, 'pointerup', 100)
    expect(wrapper.emitted('heightChange')).toBeUndefined()
    expect(wrapper.emitted('change')).toBeUndefined()
    expect(rootHeight(wrapper)).toBe('100px')
  })

  it('safeAreaInsetBottom=false：根无 --safe-area 修饰', () => {
    const wrapper = mount(LhFloatingPanel, {
      propsData: { safeAreaInsetBottom: false },
    })
    expect(wrapper.classes()).not.toContain('lh-floating-panel--safe-area')
  })

  it('contentDraggable=false：内容区不响应拖拽，头部把手仍可拖', async () => {
    const wrapper = mount(LhFloatingPanel, {
      propsData: { anchors: [100, 200], modelValue: 0, contentDraggable: false },
    })
    const content = wrapper.find('.lh-floating-panel__content').element
    firePointer(content, 'pointerdown', 300)
    firePointer(content, 'pointermove', 100)
    firePointer(content, 'pointerup', 100)
    expect(wrapper.emitted('heightChange')).toBeUndefined()
    // 头部仍可拖
    const header = wrapper.find('.lh-floating-panel__header').element
    firePointer(header, 'pointerdown', 300)
    firePointer(header, 'pointermove', 100)
    firePointer(header, 'pointerup', 100)
    await wrapper.vm.$nextTick()
    expect(wrapper.emitted('change')?.at(-1)?.[0]).toBe(1)
    expect(rootHeight(wrapper)).toBe('200px')
  })

  it('header 插槽覆盖默认把手；default 插槽渲染内容', () => {
    const wrapper = mount(LhFloatingPanel, {
      slots: {
        header: '<div class="custom-handle">拖我</div>',
        default: '面板内容',
      },
    })
    expect(wrapper.find('.lh-floating-panel__handle').exists()).toBe(false)
    expect(wrapper.find('.custom-handle').exists()).toBe(true)
    expect(wrapper.find('.lh-floating-panel__content').text()).toContain('面板内容')
  })

  it('anchors 变化：当前档位高度按新锚点重落（钳制到新区间）', async () => {
    const wrapper = mount(LhFloatingPanel, {
      propsData: { anchors: [100, 200], modelValue: 1 },
    })
    expect(rootHeight(wrapper)).toBe('200px')
    await wrapper.setProps({ anchors: [100, 300] })
    expect(wrapper.emitted('heightChange')?.at(-1)?.[0]).toBe(300)
    expect(rootHeight(wrapper)).toBe('300px')
  })

  it('label 覆盖默认 aria-label', () => {
    const wrapper = mount(LhFloatingPanel, { propsData: { label: '筛选面板' } })
    expect(wrapper.attributes('aria-label')).toBe('筛选面板')
  })
})
