import { afterEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import {
  getCircleCircumference,
  getCircleDashArray,
  getCircleRadius,
} from '@lh-ui/share/core/circle-progress'
import LhCircleProgress from '../../src/components/circle-progress'

/** size=100 / strokeWidth=10 的几何常量（r=45，与组件同口径由 share core 换算） */
const SIZE = 100
const STROKE = 10
const RADIUS = getCircleRadius(SIZE, STROKE)
const CIRCUMFERENCE = getCircleCircumference(SIZE, STROKE)

describe('LhCircleProgress', () => {
  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('默认渲染：svg / 双 circle 结构 + r / cx / cy / viewBox + 默认文案 0%', () => {
    const wrapper = mount(LhCircleProgress)
    expect(wrapper.classes()).toContain('lh-circle-progress')
    const svg = wrapper.find('.lh-circle-progress__svg')
    expect(svg.exists()).toBe(true)
    expect((svg.element as SVGElement).tagName).toBe('svg')
    expect(svg.attributes('width')).toBe('120')
    expect(svg.attributes('height')).toBe('120')
    expect(svg.attributes('viewBox')).toBe('0 0 120 120')
    const circles = wrapper.findAll('circle')
    expect(circles.length).toBe(2)
    const track = circles.at(0)
    expect(track.classes()).toContain('lh-circle-progress__track')
    expect(track.attributes('cx')).toBe('60')
    expect(track.attributes('cy')).toBe('60')
    expect(track.attributes('r')).toBe('57')
    expect(track.attributes('fill')).toBe('none')
    const arc = circles.at(1)
    expect(arc.classes()).toContain('lh-circle-progress__arc')
    expect(arc.attributes('cx')).toBe('60')
    expect(arc.attributes('cy')).toBe('60')
    expect(arc.attributes('r')).toBe('57')
    expect(arc.attributes('stroke-width')).toBe('6')
    expect(arc.attributes('stroke-linecap')).toBe('round')
    // 默认文案在根节点内绝对定位的 .lh-circle-progress__text
    const text = wrapper.find('.lh-circle-progress__text')
    expect(text.exists()).toBe(true)
    expect(text.text()).toBe('0%')
  })

  it('自定义 size / strokeWidth：viewBox、半径与描边宽度随之换算', () => {
    const wrapper = mount(LhCircleProgress, {
      propsData: { modelValue: 30, size: SIZE, strokeWidth: STROKE },
    })
    const svg = wrapper.find('.lh-circle-progress__svg')
    expect(svg.attributes('viewBox')).toBe(`0 0 ${SIZE} ${SIZE}`)
    const arc = wrapper.find('.lh-circle-progress__arc')
    expect(arc.attributes('r')).toBe(String(RADIUS))
    expect(arc.attributes('stroke-width')).toBe(String(STROKE))
  })

  it('dasharray 随 modelValue 变化（与 share core 同口径）', () => {
    const wrapper = mount(LhCircleProgress, {
      propsData: { modelValue: 50, size: SIZE, strokeWidth: STROKE },
    })
    const arc = wrapper.find('.lh-circle-progress__arc')
    expect(arc.attributes('stroke-dasharray')).toBe(
      getCircleDashArray(CIRCUMFERENCE, 50).dasharray,
    )
    expect(wrapper.find('.lh-circle-progress__text').text()).toBe('50%')
    // 0% 时可见长度为 0
    const zero = mount(LhCircleProgress, {
      propsData: { modelValue: 0, size: SIZE, strokeWidth: STROKE },
    })
    expect(zero.find('.lh-circle-progress__arc').attributes('stroke-dasharray')).toBe(
      getCircleDashArray(CIRCUMFERENCE, 0).dasharray,
    )
  })

  it('越界钳制：120% 等价 100%，-30% 等价 0%', () => {
    const over = mount(LhCircleProgress, {
      propsData: { modelValue: 120, size: SIZE, strokeWidth: STROKE },
    })
    expect(over.find('.lh-circle-progress__arc').attributes('stroke-dasharray')).toBe(
      getCircleDashArray(CIRCUMFERENCE, 100).dasharray,
    )
    // 文案也消费钳制后的值（取整百分号）
    expect(over.find('.lh-circle-progress__text').text()).toBe('100%')
    const under = mount(LhCircleProgress, {
      propsData: { modelValue: -30, size: SIZE, strokeWidth: STROKE },
    })
    expect(under.find('.lh-circle-progress__arc').attributes('stroke-dasharray')).toBe(
      getCircleDashArray(CIRCUMFERENCE, 0).dasharray,
    )
    expect(under.find('.lh-circle-progress__text').text()).toBe('0%')
  })

  it('clockwise=false：svg transform 追加 scaleX(-1)，默认（顺时针）不含', () => {
    const ccw = mount(LhCircleProgress, {
      propsData: { modelValue: 50, clockwise: false },
    })
    const ccwTransform = (ccw.find('.lh-circle-progress__svg').element as SVGElement).style.transform
    expect(ccwTransform).toContain('scaleX(-1)')
    // 追加在 rotate 之后（翻转作用于已旋转的起笔角）
    expect(ccwTransform.indexOf('rotate(')).toBeLessThan(ccwTransform.indexOf('scaleX(-1)'))
    const cw = mount(LhCircleProgress, { propsData: { modelValue: 50 } })
    const cwTransform = (cw.find('.lh-circle-progress__svg').element as SVGElement).style.transform
    expect(cwTransform).not.toContain('scaleX(-1)')
  })

  it('startAngle 旋转角：0 → rotate(-90deg)，90 → rotate(0deg)，180 → rotate(90deg)', () => {
    const attrs = (modelValue: number, startAngle: number) =>
      (mount(LhCircleProgress, { propsData: { modelValue, startAngle } })
        .find('.lh-circle-progress__svg')
        .element as SVGElement).style.transform
    expect(attrs(50, 0)).toBe('rotate(-90deg)')
    expect(attrs(50, 90)).toBe('rotate(0deg)')
    expect(attrs(50, 180)).toBe('rotate(90deg)')
  })

  it('渐变色：color 数组 → defs linearGradient 唯一 id + 等分 stops，arc 引用 url(#id)', () => {
    const wrapper = mount(LhCircleProgress, {
      propsData: { modelValue: 50, color: ['#2B4C7C', '#3A7D5A'] },
    })
    const gradient = wrapper.find('linearGradient')
    expect(gradient.exists()).toBe(true)
    const id = gradient.attributes('id')
    expect(id).toBeTruthy()
    const arc = wrapper.find('.lh-circle-progress__arc')
    expect(arc.attributes('stroke')).toBe(`url(#${id})`)
    // 同页多实例 id 不冲突：第二个实例的 id 与第一个不同
    const other = mount(LhCircleProgress, {
      propsData: { modelValue: 50, color: ['#2B4C7C', '#3A7D5A'] },
    })
    expect(other.find('linearGradient').attributes('id')).not.toBe(id)
    const stops = wrapper.findAll('stop')
    expect(stops.length).toBe(2)
    expect(stops.at(0).attributes('offset')).toBe('0%')
    expect(stops.at(0).attributes('stop-color')).toBe('#2B4C7C')
    expect(stops.at(1).attributes('offset')).toBe('100%')
    expect(stops.at(1).attributes('stop-color')).toBe('#3A7D5A')
    // 单色时无 defs
    const solid = mount(LhCircleProgress, {
      propsData: { modelValue: 50, color: '#A63D40' },
    })
    expect(solid.find('linearGradient').exists()).toBe(false)
    expect(solid.find('.lh-circle-progress__arc').attributes('stroke')).toBe('#A63D40')
  })

  it('单色数组（长度 1）退化为纯色描边，无 linearGradient', () => {
    const wrapper = mount(LhCircleProgress, {
      propsData: { modelValue: 50, color: ['#A63D40'] },
    })
    expect(wrapper.find('linearGradient').exists()).toBe(false)
    expect(wrapper.find('.lh-circle-progress__arc').attributes('stroke')).toBe('#A63D40')
  })

  it('未传 color / trackColor：描边属性缺省，走样式令牌兜底', () => {
    const wrapper = mount(LhCircleProgress)
    expect(wrapper.find('.lh-circle-progress__arc').attributes('stroke')).toBeUndefined()
    expect(wrapper.find('.lh-circle-progress__track').attributes('stroke')).toBeUndefined()
  })

  it('showText=false：根加 --no-text 修饰且不渲染文案节点', () => {
    const wrapper = mount(LhCircleProgress, {
      propsData: { modelValue: 50, showText: false },
    })
    expect(wrapper.classes()).toContain('lh-circle-progress--no-text')
    expect(wrapper.find('.lh-circle-progress__text').exists()).toBe(false)
  })

  it('format 自定义文案（入参为钳制后的百分比）', () => {
    const wrapper = mount(LhCircleProgress, {
      propsData: {
        modelValue: 65,
        format: (v: number) => `${v} 成`,
      },
    })
    expect(wrapper.find('.lh-circle-progress__text').text()).toBe('65 成')
    const clamped = mount(LhCircleProgress, {
      propsData: {
        modelValue: 150,
        format: (v: number) => `${v}/100`,
      },
    })
    expect(clamped.find('.lh-circle-progress__text').text()).toBe('100/100')
  })

  it('默认插槽覆盖文案', () => {
    const wrapper = mount(LhCircleProgress, {
      propsData: { modelValue: 70 },
      slots: { default: '自定义文案 70/100' },
    })
    expect(wrapper.find('.lh-circle-progress__text').text()).toBe('自定义文案 70/100')
    // 默认文案被完全替换（不再出现 70%）
    expect(wrapper.find('.lh-circle-progress__text').text()).not.toContain('70%')
  })

  it('trackColor 透传到轨道 circle', () => {
    const wrapper = mount(LhCircleProgress, {
      propsData: { modelValue: 50, trackColor: '#EDE8E0' },
    })
    expect(wrapper.find('.lh-circle-progress__track').attributes('stroke')).toBe('#EDE8E0')
  })

  it('linecap 透传到 arc', () => {
    const wrapper = mount(LhCircleProgress, {
      propsData: { modelValue: 50, linecap: 'butt' },
    })
    expect(wrapper.find('.lh-circle-progress__arc').attributes('stroke-linecap')).toBe('butt')
  })

  it('无障碍属性：role=progressbar + 值域（已钳制）+ label 可达名称', () => {
    const wrapper = mount(LhCircleProgress, {
      propsData: { modelValue: 42, label: '数字化进度' },
    })
    expect(wrapper.attributes('role')).toBe('progressbar')
    expect(wrapper.attributes('aria-valuemin')).toBe('0')
    expect(wrapper.attributes('aria-valuemax')).toBe('100')
    expect(wrapper.attributes('aria-valuenow')).toBe('42')
    expect(wrapper.attributes('aria-label')).toBe('数字化进度')
    const clamped = mount(LhCircleProgress, { propsData: { modelValue: 250 } })
    expect(clamped.attributes('aria-valuenow')).toBe('100')
  })

  it('sx 透传为根内联样式', () => {
    const wrapper = mount(LhCircleProgress, {
      propsData: { modelValue: 50, sx: { mt: '8px' } },
    })
    expect((wrapper.element as HTMLElement).style.marginTop).toBe('8px')
  })
})
