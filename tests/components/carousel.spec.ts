import { describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import type Vue from 'vue'
import type { CreateElement, VNode } from 'vue'
import LhCarousel from '../../src/components/carousel'

/**
 * VTU v1 的字符串插槽会包一层根节点（count 恒 1），用 render 函数宿主组件
 * 构造多页默认插槽（红线 #10：测试用 render 函数，不写模板字符串）。
 */
const Host = {
  components: { LhCarousel },
  props: ['carouselProps'],
  render(this: Vue & { carouselProps?: Record<string, unknown> }, h: CreateElement): VNode {
    return h(LhCarousel, { props: this.carouselProps }, [
      h('div', '水墨'),
      h('div', '丹青'),
    ])
  },
}

const firePointer = (el: Element, type: string, clientX: number) => {
  // jsdom 无 PointerEvent 构造器：原生 MouseEvent 透传 clientX（pointerId 缺省一致）
  el.dispatchEvent(new MouseEvent(type, { bubbles: true, clientX } as MouseEventInit))
}

describe('LhCarousel', () => {
  it('渲染根类名（指示器形态/位置）与 aria 播报', () => {
    const wrapper = mount(Host, { propsData: { carouselProps: { ariaLabel: '画卷' } } })
    const root = wrapper.find('.lh-carousel')
    expect(root.exists()).toBe(true)
    expect(root.classes()).toContain('lh-carousel--indicator-dots')
    expect(root.attributes('role')).toBe('region')
    expect(root.attributes('aria-label')).toBe('画卷')
  })

  it('默认插槽计页：2 个子节点渲染 2 页与 2 个指示点', () => {
    const wrapper = mount(Host)
    expect(wrapper.findAll('.lh-carousel__page')).toHaveLength(2)
    expect(wrapper.findAll('.lh-carousel__dot')).toHaveLength(2)
  })

  it('非 loop：末页 next 不再切换；受控 v-model 外部推进', async () => {
    const wrapper = mount(Host, { propsData: { carouselProps: { loop: false, autoplay: 0 } } })
    const carousel = wrapper.findComponent(LhCarousel)
    const vm = carousel.vm as unknown as { next(): void; prev(): void }
    vm.next()
    await wrapper.vm.$nextTick()
    expect(carousel.emitted('change')?.at(-1)?.[0]).toBe(1)
    vm.next()
    await wrapper.vm.$nextTick()
    expect(carousel.emitted('change')).toHaveLength(1)
    // 受控推进回 0：轨道位移归零（setProps 打在顶层宿主，透传给 LhCarousel）
    await wrapper.setProps({ carouselProps: { modelValue: 0 } })
    const track = wrapper.find('.lh-carousel__track')
    expect(track.attributes('style')).not.toContain('-100%')
  })

  it('拖拽手势：pointer 位移超阈值翻页', async () => {
    const wrapper = mount(Host, { propsData: { carouselProps: { loop: false } } })
    const el = wrapper.find('.lh-carousel').element as HTMLElement
    Object.defineProperty(el, 'clientWidth', { value: 300, configurable: true })
    firePointer(el, 'pointerdown', 200)
    firePointer(el, 'pointermove', 100)
    firePointer(el, 'pointerup', 100)
    await wrapper.vm.$nextTick()
    const carousel = wrapper.findComponent(LhCarousel)
    expect(carousel.emitted('change')?.at(-1)?.[0]).toBe(1)
  })

  it('自动轮播：autoplay 到点推进并在末页（非 loop）停止', async () => {
    vi.useFakeTimers()
    const wrapper = mount(Host, {
      propsData: { carouselProps: { autoplay: 100, loop: false } },
    })
    vi.advanceTimersByTime(120)
    await wrapper.vm.$nextTick()
    const carousel = wrapper.findComponent(LhCarousel)
    expect(carousel.emitted('change')?.at(-1)?.[0]).toBe(1)
    vi.advanceTimersByTime(200)
    await wrapper.vm.$nextTick()
    expect(carousel.emitted('change')).toHaveLength(1)
    vi.useRealTimers()
  })

  it('指示器点击跳页', async () => {
    const wrapper = mount(Host)
    const dots = wrapper.findAll('.lh-carousel__dot')
    await dots.at(1)!.trigger('click')
    const carousel = wrapper.findComponent(LhCarousel)
    expect(carousel.emitted('change')?.at(-1)?.[0]).toBe(1)
    expect(dots.at(1)!.classes()).toContain('lh-carousel__dot--active')
  })

  it('disabled 灰化类且手势不翻页', async () => {
    const wrapper = mount(Host, { propsData: { carouselProps: { disabled: true } } })
    expect(wrapper.find('.lh-carousel').classes()).toContain('lh-carousel--disabled')
    const el = wrapper.find('.lh-carousel').element as HTMLElement
    firePointer(el, 'pointerdown', 200)
    firePointer(el, 'pointermove', 0)
    firePointer(el, 'pointerup', 0)
    await wrapper.vm.$nextTick()
    const carousel = wrapper.findComponent(LhCarousel)
    expect(carousel.emitted('change')).toBeUndefined()
  })
})
