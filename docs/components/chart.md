# Chart 统计图

轻量统计图组件，纯 SVG 渲染、零三方依赖。支持柱状图、折线图、面积图、饼图、环形图五种形态，bar / area 另可堆叠；内置 nice 刻度算法、悬浮提示、图例筛选与入场动画；固定 viewBox 矢量缩放，`--lh-chart-*` 令牌联动明暗主题与五套预设。

<DemoBlock name="chart" title="统计图" :height="560">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col">
    <div class="demo-row" style="gap: 24px; align-items: flex-start; flex-wrap: wrap">
      <div style="flex: 1; min-width: 320px">
        <p class="demo-note">柱状图（点击图例隐藏系列）</p>
        <LhChart :labels="labels" :series="series" />
      </div>
      <div style="flex: 1; min-width: 320px">
        <p class="demo-note">堆叠柱状图（stack）</p>
        <LhChart :labels="labels" :series="series" stack />
      </div>
    </div>
    <div class="demo-row" style="gap: 24px; align-items: flex-start; margin-top: 16px">
      <div style="flex: 1; min-width: 320px">
        <p class="demo-note">平滑折线图</p>
        <LhChart type="line" :labels="labels" :series="series" smooth />
      </div>
      <div style="flex: 1; min-width: 320px">
        <p class="demo-note">堆叠面积图（area + smooth）</p>
        <LhChart type="area" :labels="labels" :series="series" stack smooth />
      </div>
    </div>
    <div class="demo-row" style="gap: 24px; align-items: flex-start; margin-top: 16px">
      <div style="flex: 1; min-width: 320px">
        <p class="demo-note">环形图（donut）</p>
        <LhChart type="donut" :labels="pieLabels" :series="pieSeries" />
      </div>
      <div style="flex: 1; min-width: 320px">
        <p class="demo-note">空数据</p>
        <LhChart :labels="emptyLabels" :series="emptySeries" />
      </div>
    </div>
    <p class="demo-note">纯 SVG 渲染、零三方依赖：viewBox 矢量缩放，悬浮提示，--lh-chart-* 令牌联动明暗主题。</p>
  </div>
</template>

<script>
export default {
  data: () => ({
    labels: ['一月', '二月', '三月', '四月', '五月', '六月'],
    series: [
      { name: '营收', data: [12, 28, 35, 22, 48, 40] },
      { name: '成本', data: [8, 15, 20, 14, 25, 22] },
    ],
    pieLabels: ['线上', '门店', '经销', '其他'],
    pieSeries: [{ name: '渠道占比', data: [30, 25, 20, 25] }],
    emptyLabels: [],
    emptySeries: [],
  }),
}
</script>
```
<!-- gen-demo-code:end -->

</DemoBlock>

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| type | 图表类型 | `'bar' \| 'line' \| 'area' \| 'pie' \| 'donut'` | `'bar'` |
| labels | 类目标签（x 轴类目名 / 扇区名）；缺失时按序号 1/2/3… 兜底 | `string[]` | — |
| series | 数据序列（pie / donut 取首个可视系列） | `LhChartSeries[]` | `[]` |
| width | 逻辑画布宽（矢量等比缩放至容器宽度） | `number` | `480` |
| height | 逻辑画布高 | `number` | `320` |
| showGrid | 是否显示网格线 | `boolean` | `true` |
| showAxis | 是否显示坐标轴刻度文本 | `boolean` | `true` |
| showLegend | 是否显示图例 | `boolean` | `true` |
| smooth | 折线 / 面积是否平滑（单调三次贝塞尔） | `boolean` | `false` |
| stack | 柱状图 / 面积图是否堆叠（系列自 0 基线逐层累加） | `boolean` | `false` |
| animated | 是否启用入场动画 | `boolean` | `true` |
| emptyText | 空态文案 | `string` | 多语言文案（默认「暂无数据」） |
| ariaLabel | 无障碍可达名称 | `string` | 多语言文案（默认「统计图」） |
| sx | sx 快速布局属性 | — | — |

`LhChartSeries` 形态：`{ name: string, data: number[], color?: string }`——自定义 `color` 覆盖默认调色板（可传任意 CSS 颜色值）。

## Slots

| 插槽 | 说明 |
| --- | --- |
| empty | 空态占位内容（优先于 emptyText） |

## 设计要点

- **零三方依赖**：不引入 ECharts / Chart.js 等任何图表库，运行时体积只有组件本身。
- **零测量监听**：固定逻辑画布 + `width: 100%` 矢量缩放，无 ResizeObserver / resize 监听。
- **nice 刻度算法**：刻度按 1 / 2 / 5 × 10ⁿ 圆整（d3 nice() 同款），柱状图强制 0 基线。
- **主题联动**：调色板、网格、坐标轴、提示层全部走 `--lh-chart-*` 令牌，暗色模式零适配。

## 无障碍

根元素 `role="img"` + `aria-label`；视觉隐藏的数据表承载原始数值供屏读；柱 / 数据点 / 扇区支持键盘聚焦触发提示；图例为 `button` + `aria-pressed`；`prefers-reduced-motion` 下跳过入场动画。

## 示例

```vue
<template>
  <LhChart
    type="bar"
    :labels="['一月', '二月', '三月']"
    :series="[{ name: '营收', data: [12, 28, 35] }]"
    aria-label="季度营收统计"
  />
</template>
```
