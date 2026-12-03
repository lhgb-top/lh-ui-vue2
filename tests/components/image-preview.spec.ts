import { afterEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import LhImagePreview from '../../src/components/image-preview'

const IMAGES = [
  'https://example.com/shan.png',
  'https://example.com/qing.png',
  'https://example.com/song.png',
]

/** jsdom 无 PointerEvent 构造器：原生 MouseEvent 透传 clientX（pointerId 缺省一致） */
const firePointer = (el: Element, type: string, clientX: number) => {
  el.dispatchEvent(new MouseEvent(type, { bubbles: true, clientX } as MouseEventInit))
}

const fireWheel = (el: Element, deltaY: number) => {
  el.dispatchEvent(new WheelEvent('wheel', { bubbles: true, cancelable: true, deltaY }))
}

const fireKey = (key: string) => {
  document.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }))
}

/** 组件根元素 mounted 时被移到 body（dialog 同口径），VTU wrapper 仍可从 element 检索 */
const imageStyleOf = (wrapper: ReturnType<typeof mount>) =>
  (wrapper.find('.lh-image-preview__image').element as HTMLElement).style

describe('LhImagePreview', () => {
  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('默认关闭态：根类名无 --visible，不渲染图片 / 下标 / 按钮', () => {
    const wrapper = mount(LhImagePreview, {
      propsData: { images: IMAGES },
    })
    expect(wrapper.classes()).toContain('lh-image-preview')
    expect(wrapper.classes()).not.toContain('lh-image-preview--visible')
    expect(wrapper.find('.lh-image-preview__image').exists()).toBe(false)
    expect(wrapper.find('.lh-image-preview__index').exists()).toBe(false)
    expect(wrapper.find('.lh-image-preview__close').exists()).toBe(false)
    expect(wrapper.findAll('.lh-image-preview__nav')).toHaveLength(0)
  })

  it('受控打开：modelValue=1 → --visible + 图片 src 与下标文案 2 / 3', async () => {
    const wrapper = mount(LhImagePreview, {
      propsData: { images: IMAGES, modelValue: 1 },
    })
    await wrapper.vm.$nextTick()
    expect(wrapper.classes()).toContain('lh-image-preview--visible')
    const img = wrapper.find('.lh-image-preview__image')
    expect(img.exists()).toBe(true)
    expect(img.attributes('src')).toBe(IMAGES[1])
    expect(wrapper.find('.lh-image-preview__index').text().trim()).toBe('2 / 3')
  })

  it('open()：默认 0，经 resolveImagePreviewIndex 归一，抛 change / update:modelValue', async () => {
    const wrapper = mount(LhImagePreview, {
      propsData: { images: IMAGES },
    })
    const vm = wrapper.vm as unknown as { open(index?: number): void }
    vm.open()
    await wrapper.vm.$nextTick()
    expect(wrapper.emitted('change')?.at(-1)?.[0]).toBe(0)
    expect(wrapper.emitted('update:modelValue')?.at(-1)?.[0]).toBe(0)
    expect(wrapper.find('.lh-image-preview__index').text().trim()).toBe('1 / 3')
  })

  it('open(99)：loop 下取模归一到 0', async () => {
    const wrapper = mount(LhImagePreview, {
      propsData: { images: IMAGES },
    })
    const vm = wrapper.vm as unknown as { open(index?: number): void }
    vm.open(99)
    await wrapper.vm.$nextTick()
    expect(wrapper.emitted('change')?.at(-1)?.[0]).toBe(0)
  })

  it('open() 空图片列表：无操作（不抛事件）', () => {
    const wrapper = mount(LhImagePreview, {
      propsData: { images: [] },
    })
    const vm = wrapper.vm as unknown as { open(index?: number): void }
    vm.open()
    expect(wrapper.emitted('change')).toBeUndefined()
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
  })

  it('close()：置 -1，抛 update:modelValue(-1) 与 close，回到关闭态', async () => {
    const wrapper = mount(LhImagePreview, {
      propsData: { images: IMAGES, modelValue: 1 },
    })
    const vm = wrapper.vm as unknown as { close(): void }
    vm.close()
    await wrapper.vm.$nextTick()
    expect(wrapper.emitted('update:modelValue')?.at(-1)?.[0]).toBe(-1)
    expect(wrapper.emitted('close')).toHaveLength(1)
    expect(wrapper.classes()).not.toContain('lh-image-preview--visible')
  })

  it('prev / next loop（默认）：首尾回绕', async () => {
    const wrapper = mount(LhImagePreview, {
      propsData: { images: IMAGES, modelValue: 0 },
    })
    const vm = wrapper.vm as unknown as { prev(): void; next(): void }
    vm.prev()
    await wrapper.vm.$nextTick()
    expect(wrapper.emitted('change')?.at(-1)?.[0]).toBe(2)
    vm.next()
    await wrapper.vm.$nextTick()
    // 2 → 0 回绕
    expect(wrapper.emitted('change')?.at(-1)?.[0]).toBe(0)
  })

  it('非 loop：边界隐藏桌面翻页按钮，prev / next 无操作', async () => {
    const wrapper = mount(LhImagePreview, {
      propsData: { images: IMAGES, modelValue: 0, loop: false },
    })
    await wrapper.vm.$nextTick()
    expect(wrapper.findAll('.lh-image-preview__nav')).toHaveLength(1)
    expect(wrapper.find('.lh-image-preview__nav--next').exists()).toBe(true)
    expect(wrapper.find('.lh-image-preview__nav--prev').exists()).toBe(false)
    const vm = wrapper.vm as unknown as { prev(): void }
    vm.prev()
    expect(wrapper.emitted('change')).toBeUndefined()
  })

  it('翻页按钮点击：next 前进并抛 change / update:modelValue', async () => {
    const wrapper = mount(LhImagePreview, {
      propsData: { images: IMAGES, modelValue: 0 },
    })
    await wrapper.vm.$nextTick()
    wrapper.find('.lh-image-preview__nav--next').trigger('click')
    await wrapper.vm.$nextTick()
    expect(wrapper.emitted('change')?.at(-1)?.[0]).toBe(1)
    expect(wrapper.emitted('update:modelValue')?.at(-1)?.[0]).toBe(1)
  })

  it('受控外部推进：setProps modelValue 2 → change 2', async () => {
    const wrapper = mount(LhImagePreview, {
      propsData: { images: IMAGES, modelValue: 0 },
    })
    await wrapper.setProps({ modelValue: 2 })
    expect(wrapper.emitted('change')?.at(-1)?.[0]).toBe(2)
    expect(wrapper.find('.lh-image-preview__index').text().trim()).toBe('3 / 3')
  })

  it('点击遮罩关闭（默认 closeOnPressOverlay）', async () => {
    const wrapper = mount(LhImagePreview, {
      propsData: { images: IMAGES, modelValue: 0 },
    })
    wrapper.find('.lh-image-preview__overlay').trigger('click')
    await wrapper.vm.$nextTick()
    expect(wrapper.emitted('update:modelValue')?.at(-1)?.[0]).toBe(-1)
    expect(wrapper.emitted('close')).toHaveLength(1)
  })

  it('closeOnPressOverlay=false：点击遮罩不关闭', async () => {
    const wrapper = mount(LhImagePreview, {
      propsData: { images: IMAGES, modelValue: 0, closeOnPressOverlay: false },
    })
    wrapper.find('.lh-image-preview__overlay').trigger('click')
    await wrapper.vm.$nextTick()
    expect(wrapper.emitted('close')).toBeUndefined()
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    expect(wrapper.classes()).toContain('lh-image-preview--visible')
  })

  it('showClose / showIndex 关闭各自节点', async () => {
    const wrapper = mount(LhImagePreview, {
      propsData: { images: IMAGES, modelValue: 0, showClose: false, showIndex: false },
    })
    await wrapper.vm.$nextTick()
    expect(wrapper.find('.lh-image-preview__close').exists()).toBe(false)
    expect(wrapper.find('.lh-image-preview__index').exists()).toBe(false)
  })

  it('键盘 ←/→ 翻页、Escape 关闭；关闭态不响应', async () => {
    const wrapper = mount(LhImagePreview, {
      propsData: { images: IMAGES, modelValue: 1 },
    })
    await wrapper.vm.$nextTick()
    fireKey('ArrowRight')
    expect(wrapper.emitted('change')?.at(-1)?.[0]).toBe(2)
    fireKey('ArrowLeft')
    expect(wrapper.emitted('change')?.at(-1)?.[0]).toBe(1)
    fireKey('Escape')
    expect(wrapper.emitted('close')).toHaveLength(1)
    // 关闭态再按键不再触发
    fireKey('ArrowRight')
    expect(wrapper.emitted('change')).toHaveLength(2)
  })

  it('无障碍：默认 aria-label「图片预览 第 i / N 张」+ role / aria-modal + 按钮可达名称', async () => {
    const wrapper = mount(LhImagePreview, {
      propsData: { images: IMAGES, modelValue: 1 },
    })
    await wrapper.vm.$nextTick()
    expect(wrapper.attributes('role')).toBe('dialog')
    expect(wrapper.attributes('aria-modal')).toBe('true')
    expect(wrapper.attributes('aria-label')).toBe('图片预览 第 2 / 3 张')
    expect(wrapper.find('.lh-image-preview__nav--prev').attributes('aria-label')).toBe('上一张')
    expect(wrapper.find('.lh-image-preview__nav--next').attributes('aria-label')).toBe('下一张')
    expect(wrapper.find('.lh-image-preview__close').attributes('aria-label')).toBe('关闭')
    expect(wrapper.find('.lh-image-preview__image').attributes('alt')).toBe('图片预览 第 2 / 3 张')
  })

  it('label 覆盖默认 aria-label', async () => {
    const wrapper = mount(LhImagePreview, {
      propsData: { images: IMAGES, modelValue: 0, label: '水墨画册' },
    })
    await wrapper.vm.$nextTick()
    expect(wrapper.attributes('aria-label')).toBe('水墨画册')
  })

  it('滚轮缩放：放大档位钳制到 maxZoom，缩回最小档时平移归零', async () => {
    const wrapper = mount(LhImagePreview, {
      propsData: { images: IMAGES, modelValue: 0 },
    })
    await wrapper.vm.$nextTick()
    const wrapperEl = wrapper.find('.lh-image-preview__wrapper').element
    // 连续放大：钳制在 maxZoom=3，transform 不超过 scale(3)
    for (let i = 0; i < 30; i++) fireWheel(wrapperEl, -100)
    await wrapper.vm.$nextTick()
    expect(imageStyleOf(wrapper).transform).toContain('scale(3)')
    // 缩回：回到最小档
    for (let i = 0; i < 30; i++) fireWheel(wrapperEl, 100)
    await wrapper.vm.$nextTick()
    expect(imageStyleOf(wrapper).transform).toContain('scale(1)')
    expect(imageStyleOf(wrapper).transform).toContain('translate(0px, 0px)')
  })

  it('缩放态拖拽平移：clampPan 钳制（零尺寸视口下平移被钳到 0）', async () => {
    const wrapper = mount(LhImagePreview, {
      propsData: { images: IMAGES, modelValue: 0 },
    })
    await wrapper.vm.$nextTick()
    const wrapperEl = wrapper.find('.lh-image-preview__wrapper').element
    fireWheel(wrapperEl, -100)
    await wrapper.vm.$nextTick()
    expect(imageStyleOf(wrapper).transform).toContain('scale(1.1)')
    // 放大态拖拽 300px：jsdom 零尺寸度量下 clampPan 钳制到 0（不露边）
    firePointer(wrapperEl, 'pointerdown', 200)
    firePointer(wrapperEl, 'pointermove', -100)
    await wrapper.vm.$nextTick()
    expect(imageStyleOf(wrapper).transform).toContain('translate(0px, 0px)')
    firePointer(wrapperEl, 'pointerup', -100)
  })

  it('原尺寸态水平滑动：超 50px 阈值翻页；未超阈值回弹不翻页', async () => {
    const wrapper = mount(LhImagePreview, {
      propsData: { images: IMAGES, modelValue: 0 },
    })
    await wrapper.vm.$nextTick()
    const wrapperEl = wrapper.find('.lh-image-preview__wrapper').element
    // 跟随手指：拖拽中图片平移 -200（无过渡）
    firePointer(wrapperEl, 'pointerdown', 200)
    firePointer(wrapperEl, 'pointermove', 0)
    await wrapper.vm.$nextTick()
    expect(imageStyleOf(wrapper).transform).toContain('translate(-200px, 0px)')
    expect(imageStyleOf(wrapper).transition).toBe('none')
    // 松手：超阈值 → 下一张
    firePointer(wrapperEl, 'pointerup', 0)
    await wrapper.vm.$nextTick()
    expect(wrapper.emitted('change')?.at(-1)?.[0]).toBe(1)
    expect(imageStyleOf(wrapper).transform).toContain('translate(0px, 0px)')
    expect(imageStyleOf(wrapper).transition).toContain('300ms')

    // 未超阈值：回弹，不翻页
    firePointer(wrapperEl, 'pointerdown', 200)
    firePointer(wrapperEl, 'pointermove', 180)
    firePointer(wrapperEl, 'pointerup', 180)
    await wrapper.vm.$nextTick()
    expect(wrapper.emitted('change')).toHaveLength(1)
  })

  it('右滑翻上一张（dx > 0 → prev）', async () => {
    const wrapper = mount(LhImagePreview, {
      propsData: { images: IMAGES, modelValue: 1 },
    })
    await wrapper.vm.$nextTick()
    const wrapperEl = wrapper.find('.lh-image-preview__wrapper').element
    firePointer(wrapperEl, 'pointerdown', 0)
    firePointer(wrapperEl, 'pointermove', 120)
    firePointer(wrapperEl, 'pointerup', 120)
    await wrapper.vm.$nextTick()
    expect(wrapper.emitted('change')?.at(-1)?.[0]).toBe(0)
  })

  it('swipeDuration 透传为翻页过渡时长', async () => {
    const wrapper = mount(LhImagePreview, {
      propsData: { images: IMAGES, modelValue: 0, swipeDuration: 500 },
    })
    await wrapper.vm.$nextTick()
    expect(imageStyleOf(wrapper).transition).toContain('500ms')
  })
})
