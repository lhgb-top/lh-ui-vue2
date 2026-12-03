import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import LhChart from '../../src/components/chart'

const SERIES = [
  { name: '营收', data: [10, 40, 25, 60] },
  { name: '成本', data: [8, 22, 18, 35] },
]
const LABELS = ['一月', '二月', '三月', '四月']

describe('LhChart', () => {
  it('默认 bar 类型：根类名、role 与 aria-label', () => {
    const wrapper = mount(LhChart, {
      propsData: { labels: LABELS, series: SERIES },
    })
    expect(wrapper.classes()).toContain('lh-chart')
    expect(wrapper.classes()).toContain('lh-chart--bar')
    expect(wrapper.classes()).toContain('lh-chart--animated')
    expect(wrapper.attributes('role')).toBe('img')
    expect(wrapper.attributes('aria-label')).toBe('统计图')
    wrapper.destroy()
  })

  it('渲染柱形与坐标系：柱数 = 类目 × 系列，含网格线与 0 基线', () => {
    const wrapper = mount(LhChart, {
      propsData: { labels: LABELS, series: SERIES },
    })
    const bars = wrapper.findAll('.lh-chart__bar')
    expect(bars).toHaveLength(8)
    // 4 个类目 4 个 x 轴标签
    expect(wrapper.findAll('.lh-chart__axis .lh-chart__axis-label').length).toBeGreaterThanOrEqual(4)
    // 网格线（含 0 基线高亮）
    expect(wrapper.findAll('.lh-chart__grid-line').length).toBeGreaterThan(0)
    expect(wrapper.findAll('.lh-chart__grid-line--zero')).toHaveLength(1)
    wrapper.destroy()
  })

  it('line 类型：每系列一条 path，数据点圆圈齐全', () => {
    const wrapper = mount(LhChart, {
      propsData: { type: 'line', labels: LABELS, series: SERIES },
    })
    expect(wrapper.classes()).toContain('lh-chart--line')
    const paths = wrapper.findAll('.lh-chart__line')
    expect(paths).toHaveLength(2)
    expect(wrapper.findAll('.lh-chart__line-point')).toHaveLength(8)
    // 折线带 dasharray（入场动画用）
    expect(paths.at(0)!.attributes('stroke-dasharray')).toBeTruthy()
    wrapper.destroy()
  })

  it('smooth 开启后折线带三次贝塞尔段', () => {
    const wrapper = mount(LhChart, {
      propsData: { type: 'line', labels: LABELS, series: SERIES, smooth: true },
    })
    const d = wrapper.findAll('.lh-chart__line').at(0)!.attributes('d')
    expect(d).toContain(' C ')
    wrapper.destroy()
  })

  it('pie / donut：扇区 path 齐全，donut 内半径生效', () => {
    const pie = mount(LhChart, {
      propsData: { type: 'pie', labels: LABELS, series: SERIES },
    })
    expect(pie.findAll('.lh-chart__slice')).toHaveLength(4)
    expect(pie.findAll('.lh-chart__grid-line')).toHaveLength(0)
    pie.destroy()

    const donut = mount(LhChart, {
      propsData: { type: 'donut', labels: LABELS, series: SERIES },
    })
    expect(donut.classes()).toContain('lh-chart--donut')
    expect(donut.findAll('.lh-chart__slice')).toHaveLength(4)
    donut.destroy()
  })

  it('area：每系列一条填充带与顶线，平滑与堆叠均生效', () => {
    const wrapper = mount(LhChart, {
      propsData: { type: 'area', labels: LABELS, series: SERIES },
    })
    expect(wrapper.classes()).toContain('lh-chart--area')
    expect(wrapper.findAll('.lh-chart__area')).toHaveLength(2)
    expect(wrapper.findAll('.lh-chart__line')).toHaveLength(2)
    // 填充带闭合到 0 基线
    const d = wrapper.findAll('.lh-chart__area').at(0)!.attributes('d')
    expect(d).toContain(' Z')
    wrapper.destroy()

    const stacked = mount(LhChart, {
      propsData: { type: 'area', labels: LABELS, series: SERIES, stack: true },
    })
    expect(stacked.findAll('.lh-chart__area')).toHaveLength(2)
    stacked.destroy()
  })

  it('堆叠柱图：每类目单柱，系列逐层累加', () => {
    const wrapper = mount(LhChart, {
      propsData: { labels: LABELS, series: SERIES, stack: true },
    })
    const bars = wrapper.findAll('.lh-chart__bar')
    // 4 个类目 × 2 系列：堆叠模式下每类目 1 柱 × 2 层
    expect(bars).toHaveLength(8)
    // 同类目内两柱 x 相同（层叠而非并排）
    const x0 = bars.at(0)!.attributes('x')
    const x1 = bars.at(1)!.attributes('x')
    expect(x0).toBe(x1)
    wrapper.destroy()
  })

  it('空数据渲染空态占位（含默认文案与 slot 覆盖）', () => {
    const wrapper = mount(LhChart, {
      propsData: { labels: [], series: [] },
    })
    expect(wrapper.classes()).toContain('lh-chart--empty')
    expect(wrapper.find('.lh-chart__empty').text().trim()).toBe('暂无数据')
    expect(wrapper.find('.lh-chart__svg').exists()).toBe(false)
    wrapper.destroy()

    const slotted = mount(LhChart, {
      propsData: { labels: [], series: [] },
      slots: { empty: '<b>定制空态</b>' },
    })
    expect(slotted.find('.lh-chart__empty').text()).toContain('定制空态')
    slotted.destroy()
  })

  it('emptyText prop 覆盖默认空态文案', () => {
    const wrapper = mount(LhChart, {
      propsData: { labels: [], series: [], emptyText: '没有数据哦' },
    })
    expect(wrapper.find('.lh-chart__empty').text().trim()).toBe('没有数据哦')
    wrapper.destroy()
  })

  it('labels 缺失时按序号兜底', () => {
    const wrapper = mount(LhChart, {
      propsData: { series: [{ name: 'a', data: [3, 5] }] },
    })
    const labels = wrapper.findAll('.lh-chart__axis .lh-chart__axis-label')
    const texts = labels.wrappers.map((w) => w.text())
    expect(texts).toEqual(expect.arrayContaining(['1', '2']))
    wrapper.destroy()
  })

  it('图例渲染并可点击隐藏系列（柱数收缩、隐藏态类名）', async () => {
    const wrapper = mount(LhChart, {
      propsData: { labels: LABELS, series: SERIES },
    })
    const items = wrapper.findAll('.lh-chart__legend-item')
    expect(items).toHaveLength(2)
    expect(items.at(0)!.attributes('aria-pressed')).toBe('true')

    await items.at(1)!.trigger('click')
    // 第二系列被隐藏：图例项变隐藏态、柱子只剩 4 根
    expect(wrapper.findAll('.lh-chart__legend-item--hidden')).toHaveLength(1)
    expect(wrapper.findAll('.lh-chart__bar')).toHaveLength(4)
    // 剩余系列颜色保持原调色板位置（不漂移到 series-1）
    const bar = wrapper.findAll('.lh-chart__bar').at(0)!
    expect(bar.attributes('fill')).toBe('var(--lh-chart-series-1)')
    wrapper.destroy()
  })

  it('pie / donut 图例仅展示扇区颜色，不可点击', () => {
    const wrapper = mount(LhChart, {
      propsData: { type: 'donut', labels: LABELS, series: SERIES },
    })
    expect(wrapper.findAll('.lh-chart__legend-item--static')).toHaveLength(4)
    expect(wrapper.find('button.lh-chart__legend-item').exists()).toBe(false)
    wrapper.destroy()
  })

  it('showLegend / showGrid / showAxis 关闭后对应 DOM 消失', () => {
    const wrapper = mount(LhChart, {
      propsData: {
        labels: LABELS,
        series: SERIES,
        showLegend: false,
        showGrid: false,
        showAxis: false,
      },
    })
    expect(wrapper.find('.lh-chart__legend').exists()).toBe(false)
    expect(wrapper.findAll('.lh-chart__grid-line')).toHaveLength(0)
    expect(wrapper.findAll('.lh-chart__axis-label')).toHaveLength(0)
    // 柱子仍渲染
    expect(wrapper.findAll('.lh-chart__bar')).toHaveLength(8)
    wrapper.destroy()
  })

  it('非法 type 被 validator 拦截后仍按 bar 兜底渲染', () => {
    const wrapper = mount(LhChart, {
      propsData: { type: 'radar' as never, labels: LABELS, series: SERIES },
    })
    expect(wrapper.classes()).toContain('lh-chart--bar')
    wrapper.destroy()
  })

  it('focus 柱子触发悬浮提示（键盘可达），blur 后消失', async () => {
    const wrapper = mount(LhChart, {
      propsData: { labels: LABELS, series: SERIES },
    })
    const bar = wrapper.findAll('.lh-chart__bar').at(0)!
    await bar.trigger('focus')
    const tooltip = wrapper.find('.lh-chart__tooltip')
    expect(tooltip.exists()).toBe(true)
    expect(tooltip.text()).toContain('一月')
    expect(tooltip.text()).toContain('营收')
    // 提示层定位为百分比锚点
    expect(tooltip.attributes('style') ?? '').toContain('left:')
    await bar.trigger('blur')
    expect(wrapper.find('.lh-chart__tooltip').exists()).toBe(false)
    wrapper.destroy()
  })

  it('focus 折线数据点与扇区触发提示', async () => {
    const line = mount(LhChart, {
      propsData: { type: 'line', labels: LABELS, series: SERIES },
    })
    await line.findAll('.lh-chart__line-point').at(1)!.trigger('focus')
    expect(line.find('.lh-chart__tooltip').text()).toContain('二月')
    line.destroy()

    const pie = mount(LhChart, {
      propsData: { type: 'pie', labels: LABELS, series: SERIES },
    })
    await pie.findAll('.lh-chart__slice').at(1)!.trigger('focus')
    const tip = pie.find('.lh-chart__tooltip')
    expect(tip.text()).toContain('二月')
    pie.destroy()
  })

  it('ariaLabel prop 覆盖默认可达名称', () => {
    const wrapper = mount(LhChart, {
      propsData: { labels: LABELS, series: SERIES, ariaLabel: '季度营收' },
    })
    expect(wrapper.attributes('aria-label')).toBe('季度营收')
    wrapper.destroy()
  })

  it('无障碍数据表（屏读原始数据）随系列渲染', () => {
    const wrapper = mount(LhChart, {
      propsData: { labels: LABELS, series: SERIES },
    })
    const table = wrapper.find('.lh-chart__sr-table')
    expect(table.exists()).toBe(true)
    expect(wrapper.findAll('.lh-chart__sr-table thead th')).toHaveLength(3)
    expect(wrapper.findAll('.lh-chart__sr-table tbody tr')).toHaveLength(4)
    wrapper.destroy()
  })
})
