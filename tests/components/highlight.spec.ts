import { afterEach, describe, expect, it } from 'vitest'
import { defineComponent } from 'vue'
import type Vue from 'vue'
import type { ComponentOptions, CreateElement } from 'vue'
import { mount } from '@vue/test-utils'
import LhHighlight from '../../src/components/highlight'

const content = 'lh-ui 是跨端组件库，lh-ui 家族八仓齐发'

// VTU v1 的 scopedSlots 需要作用域参数：用宿主组件 render 传作用域插槽
const mountWithSlot = (
  propsData: Record<string, unknown>,
  renderSlot: (scope: {
    keyword?: string
    index?: number
    segment: { text: string; hit: boolean }
  }) => string,
) => {
  const Host = defineComponent({
    name: 'HighlightHost',
    render(this: Vue, h: CreateElement) {
      return h(LhHighlight, {
        props: propsData,
        scopedSlots: {
          highlight: (scope: {
            keyword?: string
            index?: number
            segment: { text: string; hit: boolean }
          }) => renderSlot(scope),
        },
      })
    },
  })
  return mount(Host as unknown as ComponentOptions<Vue>)
}

describe('LhHighlight', () => {
  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('默认分段渲染：命中段 mark、普通段原样输出', () => {
    const wrapper = mount(LhHighlight, { propsData: { content, keywords: 'lh-ui' } })
    const marks = wrapper.findAll('.lh-highlight__mark')
    expect(marks.length).toBe(2)
    expect(marks.at(0).text()).toBe('lh-ui')
    expect(marks.at(1).text()).toBe('lh-ui')
    expect(wrapper.text()).toContain(' 是跨端组件库，')
    expect(wrapper.text()).toContain(' 家族八仓齐发')
    // mark 为语义标签，根类名带命中态
    expect(marks.at(0).element.tagName).toBe('MARK')
    expect(wrapper.classes()).toContain('lh-highlight')
    expect(wrapper.classes()).not.toContain('lh-highlight--plain')
  })

  it('大小写归一（默认）：匹配大小写不敏感、原样输出命中文本', () => {
    const wrapper = mount(LhHighlight, {
      propsData: { content: 'Lh-UI 家族', keywords: 'lh-ui' },
    })
    const marks = wrapper.findAll('.lh-highlight__mark')
    expect(marks.length).toBe(1)
    expect(marks.at(0).text()).toBe('Lh-UI')
  })

  it('caseSensitive：大小写敏感时不归一匹配', () => {
    const wrapper = mount(LhHighlight, {
      propsData: { content: 'Lh-UI 家族', keywords: 'lh-ui', caseSensitive: true },
    })
    expect(wrapper.findAll('.lh-highlight__mark').length).toBe(0)
    expect(wrapper.classes()).toContain('lh-highlight--plain')
    const hit = mount(LhHighlight, {
      propsData: { content: 'Lh-UI 家族', keywords: 'Lh-UI', caseSensitive: true },
    })
    expect(hit.findAll('.lh-highlight__mark').length).toBe(1)
    expect(hit.classes()).not.toContain('lh-highlight--plain')
  })

  it('多关键词最长匹配 + 数组形态 + 去重', () => {
    const wrapper = mount(LhHighlight, {
      propsData: { content, keywords: ['lh', 'lh-ui', 'lh-ui'] },
    })
    const marks = wrapper.findAll('.lh-highlight__mark')
    // 同位置多关键词命中取最长者（lh-ui），命中段仍是 2 处
    expect(marks.length).toBe(2)
    expect(marks.at(0).text()).toBe('lh-ui')
  })

  it('多关键词命中多段：各段各自命中', () => {
    const wrapper = mount(LhHighlight, {
      propsData: { content, keywords: ['lh-ui', '家族'] },
    })
    const marks = wrapper.findAll('.lh-highlight__mark')
    expect(marks.length).toBe(3)
    expect(marks.at(2).text()).toBe('家族')
  })

  it('无命中：整段纯文本 + --plain 修饰、不输出 mark', () => {
    const wrapper = mount(LhHighlight, {
      propsData: { content, keywords: '不存在的关键词' },
    })
    expect(wrapper.findAll('.lh-highlight__mark').length).toBe(0)
    expect(wrapper.classes()).toContain('lh-highlight')
    expect(wrapper.classes()).toContain('lh-highlight--plain')
    expect(wrapper.text()).toBe(content)
  })

  it('未传 keywords：整段纯文本（--plain）', () => {
    const wrapper = mount(LhHighlight, { propsData: { content } })
    expect(wrapper.findAll('.lh-highlight__mark').length).toBe(0)
    expect(wrapper.classes()).toContain('lh-highlight--plain')
    expect(wrapper.text()).toBe(content)
  })

  it('highlightClass / highlightStyle 透传到 mark', () => {
    const wrapper = mount(LhHighlight, {
      propsData: {
        content,
        keywords: 'lh-ui',
        highlightClass: 'my-mark',
        highlightStyle: 'color: red;',
      },
    })
    const mark = wrapper.find('.lh-highlight__mark')
    expect(mark.classes()).toContain('lh-highlight__mark')
    expect(mark.classes()).toContain('my-mark')
    expect((mark.element as HTMLElement).style.color).toBe('red')
  })

  it('maxLength > 0：截断追加省略号再切分', () => {
    const wrapper = mount(LhHighlight, {
      propsData: { content, keywords: 'lh-ui', maxLength: 10 },
    })
    const text = wrapper.text()
    expect(text.endsWith('…')).toBe(true)
    expect(text.startsWith('lh-ui 是跨端组')).toBe(true)
    // 截断发生在切分前：首段命中仍渲染为 mark
    expect(wrapper.findAll('.lh-highlight__mark').length).toBe(1)
    expect(wrapper.find('.lh-highlight__mark').text()).toBe('lh-ui')
  })

  it('maxLength <= 0 不截断', () => {
    const wrapper = mount(LhHighlight, {
      propsData: { content, maxLength: 0 },
    })
    expect(wrapper.text()).toBe(content)
  })

  it('无障碍标签：自定义优先 / 内容前 40 字符摘要兜底', () => {
    const custom = mount(LhHighlight, {
      propsData: { content, keywords: 'lh-ui', highlightLabel: '搜索结果高亮' },
    })
    expect(custom.attributes('aria-label')).toBe('搜索结果高亮')
    const fallback = mount(LhHighlight, { propsData: { content } })
    expect(fallback.attributes('aria-label')).toBe(content.slice(0, 40))
  })

  it('作用域插槽 highlight：收到 keyword / index / segment（渲染在 mark 内部）', () => {
    const wrapper = mountWithSlot(
      { content, keywords: ['lh-ui', '家族'] },
      (scope) => `第${scope.index}处:${scope.keyword}:${scope.segment!.text}`,
    )
    // 提供插槽时命中段仍是 mark（保留语义与 highlightClass），插槽内容渲染在其内部
    const marks = wrapper.findAll('.lh-highlight__mark')
    expect(marks.length).toBe(3)
    expect(marks.at(0).text()).toBe('第0处:lh-ui:lh-ui')
    expect(marks.at(1).text()).toBe('第0处:lh-ui:lh-ui')
    expect(marks.at(2).text()).toBe('第1处:家族:家族')
  })

  it('sx 透传为根内联样式', () => {
    const wrapper = mount(LhHighlight, {
      propsData: { content, keywords: 'lh-ui', sx: { mt: '8px' } },
    })
    expect((wrapper.element as HTMLElement).style.marginTop).toBe('8px')
  })
})
