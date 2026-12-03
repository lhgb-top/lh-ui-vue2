import type { LhChartType, LhChartSeries } from '@lh-ui/share/core/chart'
import type { LhSxProps } from '@lh-ui/share/core/shared/sx'

export type { LhChartSeries } from '@lh-ui/share/core/chart'

export interface LhChartProps {
  /** 图表类型：柱状图 / 折线图 / 面积图 / 饼图 / 环形图（默认 bar） */
  type?: LhChartType
  /** 类目标签（x 轴类目名 / 扇区名）；缺失时按序号 1/2/3… 兜底 */
  labels?: string[]
  /** 数据序列（pie / donut 取首个可视系列） */
  series: LhChartSeries[]
  /** 逻辑画布宽（矢量等比缩放至容器宽度，默认 480） */
  width?: number
  /** 逻辑画布高（默认 320） */
  height?: number
  /** 是否显示网格线（默认 true） */
  showGrid?: boolean
  /** 是否显示坐标轴刻度文本（默认 true） */
  showAxis?: boolean
  /** 是否显示图例（默认 true） */
  showLegend?: boolean
  /** 折线 / 面积是否平滑（单调三次贝塞尔，默认 false） */
  smooth?: boolean
  /** 柱状图 / 面积图是否堆叠（系列自 0 基线逐层累加，默认 false） */
  stack?: boolean
  /** 是否启用入场动画（默认 true） */
  animated?: boolean
  /** 空态文案（默认取 chart.empty 多语言文案） */
  emptyText?: string
  /** 无障碍可达名称（默认取 chart.ariaLabel 多语言文案） */
  ariaLabel?: string
  /** sx 快速布局属性 */
  sx?: LhSxProps
}
