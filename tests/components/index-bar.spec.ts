import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mount, type WrapperArray, type Wrapper } from '@vue/test-utils'
import {
  defineComponent,
  type CreateElement,
  type VNode,
  type ComponentOptions,
} from 'vue'
import type Vue from 'vue'
import LhIndexBar from '../../src/components/index-bar'
import LhIndexBarGroup from '../../src/components/index-bar/src/group.vue'
import LhIndexBarItem from '../../src/components/index-bar/src/item.vue'

const BarComp = LhIndexBar as unknown as ComponentOptions<Vue>
const GroupComp = LhIndexBarGroup as unknown as ComponentOptions<Vue>
const ItemComp = LhIndexBarItem as unknown as ComponentOptions<Vue>

type Emit = (event: string, ...args: unknown[]) => void

/** 节点文本辅助（VTU v1 WrapperArray 无 map：转 wrappers 数组） */
function texts(list: WrapperArray<Vue>): string[] {
  return list.wrappers.map((w: Wrapper<Vue>) => w.text())
}

/** 索引项节点（VTU v1 findAll 返回 WrapperArray：索引访问不可用，统一 .at） */
function indexAt(wrapper: Wrapper<Vue>, i: number): ReturnType<WrapperArray<Vue>['at']> {
  return wrapper.findAll('.lh-index-bar__index').at(i)
}

/**
 * jsdom 无布局：为侧栏 / 内容区 / 锚点分别桩出 getBoundingClientRect，
 * 使触摸换算与 scroll-spy 度量在测试中可计算。
 *
 * 度量口径（measureGroups）：offset = anchorTop - contentTop + scrollTop
 * 锚点 A/B/C 的基准 top 为 10/210/510，内容区 top 10 → offset 0/200/500；
 * 锚点 top 随 scrollTop 上移（模拟真实布局，度量结果与 scrollTop 无关）。
 */
function mockRects(): void {
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (
    this: HTMLElement,
  ) {
    const base = { left: 0, right: 0, bottom: 0, width: 28, height: 0, x: 0, y: 0, toJSON() {} }
    if (this.classList.contains('lh-index-bar__sidebar')) {
      return { ...base, top: 100, height: 260 }
    }
    if (this.classList.contains('lh-index-bar__content')) {
      return { ...base, top: 10, height: 600, width: 300 }
    }
    if (this.hasAttribute('data-lh-index-anchor')) {
      const key = this.getAttribute('data-lh-index-anchor')
      const baseTop = key === 'A' ? 10 : key === 'B' ? 210 : key === 'C' ? 510 : 10
      const scrolled = this.closest('.lh-index-bar__content')?.scrollTop ?? 0
      return { ...base, top: baseTop - scrolled, height: 30, width: 300 }
    }
    return { ...base, top: 0 }
  })
}

/** 宿主组件：渲染 LhIndexBar + 一组 group/item，转发 select 事件 */
function mountBar(barProps: Record<string, unknown> = {}) {
  const Host = defineComponent({
    name: 'IndexBarHost',
    render(this: Vue & { $emit: Emit }, h: CreateElement): VNode {
      const groups = ['A', 'B', 'C']
      return h(
        BarComp,
        {
          props: barProps,
          on: { select: (index: string) => this.$emit('select', index) },
        },
        groups.map((key) =>
          h(GroupComp, { props: { index: key } }, [h(ItemComp, `${key}组条目`)]),
        ),
      )
    },
  })
  return mount(Host as unknown as ComponentOptions<Vue>, { attachTo: document.body })
}

function touch(el: Element, type: string, clientY: number): void {
  el.dispatchEvent(new TouchEvent(type, { touches: [{ clientY } as Touch], bubbles: true }))
}

describe('LhIndexBar', () => {
  beforeEach(() => {
    mockRects()
  })
  afterEach(() => {
    vi.restoreAllMocks()
    document.body.innerHTML = ''
  })

  it('默认渲染 A-Z 26 项侧栏', () => {
    const wrapper = mountBar()
    const indexes = wrapper.findAll('.lh-index-bar__index')
    expect(indexes).toHaveLength(26)
    expect(indexAt(wrapper, 0)!.text()).toBe('A')
    expect(indexAt(wrapper, 25)!.text()).toBe('Z')
  })

  it('自定义 indexList 渲染对应项；空数组无侧栏', () => {
    const wrapper = mountBar({ indexList: ['一', '二', '三'] })
    expect(wrapper.findAll('.lh-index-bar__index')).toHaveLength(3)
    const empty = mountBar({ indexList: [] })
    expect(empty.find('.lh-index-bar__sidebar').exists()).toBe(false)
  })

  it('渲染分组锚点与条目（group / item 子件）', () => {
    const wrapper = mountBar({ indexList: ['A', 'B', 'C'] })
    expect(texts(wrapper.findAll('.lh-index-bar__anchor'))).toEqual(['A', 'B', 'C'])
    expect(texts(wrapper.findAll('.lh-index-bar__item'))).toEqual([
      'A组条目',
      'B组条目',
      'C组条目',
    ])
  })

  it('点击侧栏项触发 select 事件并滚动到锚点', async () => {
    const wrapper = mountBar({ indexList: ['A', 'B', 'C'] })
    const content = wrapper.find('.lh-index-bar__content').element as HTMLDivElement
    await indexAt(wrapper, 2)!.trigger('click')
    expect(wrapper.emitted('select')).toEqual([['C']])
    expect(content.scrollTop).toBe(500)
    await wrapper.vm.$nextTick()
    expect(indexAt(wrapper, 2)!.classes()).toContain('lh-index-bar__index--active')
  })

  it('scroll-spy：滚动位置激活对应分组锚点', async () => {
    const wrapper = mountBar({ indexList: ['A', 'B', 'C'] })
    const content = wrapper.find('.lh-index-bar__content').element as HTMLDivElement
    content.scrollTop = 250
    content.dispatchEvent(new Event('scroll'))
    await wrapper.vm.$nextTick()
    expect(wrapper.findAll('.lh-index-bar__anchor').at(1)!.classes()).toContain(
      'lh-index-bar__anchor--active',
    )
    expect(indexAt(wrapper, 1)!.classes()).toContain('lh-index-bar__index--active')
  })

  it('触摸侧栏：start/move 实时换算并显示提示气泡，end 隐藏', async () => {
    const wrapper = mountBar({ indexList: ['A', 'B', 'C', 'D'] })
    const sidebar = wrapper.find('.lh-index-bar__sidebar')
    touch(sidebar.element, 'touchstart', 100)
    await wrapper.vm.$nextTick()
    expect(wrapper.find('.lh-index-bar__toast').text()).toBe('A')
    expect(wrapper.emitted('select')).toEqual([['A']])
    touch(sidebar.element, 'touchmove', 200)
    await wrapper.vm.$nextTick()
    expect(wrapper.find('.lh-index-bar__toast').text()).toBe('B')
    expect(wrapper.emitted('select')).toEqual([['A'], ['B']])
    touch(sidebar.element, 'touchend', 200)
    await wrapper.vm.$nextTick()
    expect(wrapper.find('.lh-index-bar__toast').exists()).toBe(false)
  })

  it('触摸越界不换算（hitIndexBar 返回 null 保留上一命中）', async () => {
    const wrapper = mountBar({ indexList: ['A', 'B', 'C', 'D'] })
    const sidebar = wrapper.find('.lh-index-bar__sidebar')
    touch(sidebar.element, 'touchstart', 50)
    await wrapper.vm.$nextTick()
    expect(wrapper.find('.lh-index-bar__toast').exists()).toBe(false)
    expect(wrapper.emitted('select')).toBeUndefined()
  })

  it('highlightColor 自定义高亮色作用于激活索引项', async () => {
    const wrapper = mountBar({ indexList: ['A', 'B', 'C'], highlightColor: '#f00' })
    await indexAt(wrapper, 1)!.trigger('click')
    // jsdom 归一化颜色值
    expect((indexAt(wrapper, 1)!.element as HTMLElement).style.color).toBe('rgb(255, 0, 0)')
  })

  it('highlightColor 注入子件：激活分组锚点同色', async () => {
    const wrapper = mountBar({ indexList: ['A', 'B', 'C'], highlightColor: '#f00' })
    const content = wrapper.find('.lh-index-bar__content').element as HTMLDivElement
    content.scrollTop = 250
    content.dispatchEvent(new Event('scroll'))
    await wrapper.vm.$nextTick()
    const anchor = wrapper.findAll('.lh-index-bar__anchor').at(1)!.element as HTMLElement
    expect(anchor.style.color).toBe('rgb(255, 0, 0)')
  })

  it('sticky=true 根节点带吸顶修饰', () => {
    const wrapper = mountBar({ sticky: true })
    expect(wrapper.find('.lh-index-bar').classes()).toContain('lh-index-bar--sticky')
    const flat = mountBar({ sticky: false })
    expect(flat.find('.lh-index-bar').classes()).not.toContain('lh-index-bar--sticky')
  })

  it('IndexBarItem disabled 加禁用修饰类', () => {
    const disabled = mount(ItemComp as unknown as ComponentOptions<Vue>, {
      propsData: { disabled: true },
    })
    expect(disabled.find('.lh-index-bar__item').classes()).toContain('lh-index-bar__item--disabled')
    const plain = mount(ItemComp as unknown as ComponentOptions<Vue>)
    expect(plain.find('.lh-index-bar__item').classes()).not.toContain(
      'lh-index-bar__item--disabled',
    )
  })
})
