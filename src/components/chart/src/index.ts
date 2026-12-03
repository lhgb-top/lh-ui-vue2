import { computed, ref } from 'vue'
import {
  LH_CHART_TYPE_CONST,
  LH_CHART_DONUT_INNER_RATIO,
  formatChartValue,
  normalizeSeries,
  isChartEmpty,
  getChartPalette,
  resolveSeriesColor,
  getBarGeometry,
  getStackedBarGeometry,
  getLineGeometry,
  getAreaGeometry,
  getStackedAreaGeometry,
  getPieGeometry,
  getChartClassNames,
  hitTestBar,
  hitTestLine,
  hitTestPie,
} from '@lh-ui/share/core/chart'
import type {
  LhChartType,
  LhChartLayout,
  LhBarItem,
  LhLinePoint,
  LhPieSlice,
} from '@lh-ui/share/core/chart'
import { sxToStyle } from '@lh-ui/share/core/shared/sx'
import { t } from '../../../locale'
import type { LhChartProps } from './types'

/** 逻辑画布默认尺寸 */
const DEFAULT_WIDTH = 480
const DEFAULT_HEIGHT = 320
/** 坐标轴开启时的留白（左 40 给 y 轴刻度，底 28 给 x 轴标签） */
const PADDING_WITH_AXIS = { top: 16, right: 16, bottom: 28, left: 40 }
/** 无坐标轴（pie 或 showAxis=false）时的最小留白 */
const PADDING_MINIMAL = { top: 8, right: 8, bottom: 8, left: 8 }

/** 悬浮提示行 */
export interface LhChartTooltipRow {
  name: string
  value: string
  color: string
}

/** 悬浮提示状态（逻辑坐标 + 百分比定位） */
export interface LhChartTooltip {
  title: string
  rows: LhChartTooltipRow[]
  /** 提示层锚点：相对画布宽的百分比 */
  left: string
  /** 提示层锚点：相对画布高的百分比 */
  top: string
  /** 锚点贴近画布顶部时翻转到下方 */
  below: boolean
}

/** 图例条目 */
export interface LhChartLegendItem {
  name: string
  color: string
  /** 原始系列索引（切换隐藏用；pie 下恒为 -1 表示不可点击） */
  index: number
  hidden: boolean
  /** 是否可点击切换（pie 的图例仅展示扇区颜色） */
  interactive: boolean
}

/**
 * Chart 组件 Composable（纯几何 / 命中检测在 @lh-ui/share/core/chart）
 *
 * 性能要点：固定逻辑画布 + viewBox 矢量缩放，零 resize 监听；
 * 几何全为 computed，仅 props / 图例隐藏态变化时重算；
 * 悬浮提示单一 pointermove 事件 + 事件委托式命中检测。
 */
export function useLhChart(props: LhChartProps) {
  const sxStyle = computed(() => sxToStyle(props.sx ?? {}))

  /**
   * 类型守卫：非法 type 值收敛回 bar（validator 仅警告，红线 #3 要求胶水统一兜底）
   */
  const chartType = computed<LhChartType>(() => {
    const type = props.type ?? 'bar'
    return (LH_CHART_TYPE_CONST as readonly LhChartType[]).includes(type) ? type : 'bar'
  })

  const layoutWidth = computed(() => props.width ?? DEFAULT_WIDTH)
  const layoutHeight = computed(() => props.height ?? DEFAULT_HEIGHT)

  const layout = computed<LhChartLayout>(() => {
    const type = chartType.value
    const withAxis = (props.showAxis ?? true) && type !== 'pie' && type !== 'donut'
    return {
      width: layoutWidth.value,
      height: layoutHeight.value,
      padding: withAxis ? PADDING_WITH_AXIS : PADDING_MINIMAL,
    }
  })

  /** 类目标签：缺失时按数据长度生成序号兜底 */
  const resolvedLabels = computed<string[]>(() => {
    const labels = props.labels
    const count = Array.isArray(props.series)
      ? props.series.reduce((max, s) => Math.max(max, s?.data?.length ?? 0), 0)
      : 0
    if (labels && labels.length > 0) return labels
    return Array.from({ length: count }, (_, i) => String(i + 1))
  })

  /** 全量归一化系列（数据表与图例取色用，不受隐藏影响） */
  const allNormalized = computed(() =>
    normalizeSeries(props.series ?? [], resolvedLabels.value.length),
  )

  /** 图例隐藏的原始系列索引（ref 数组，Vue2 reactivity 红线 #4） */
  const hiddenIndexes = ref<number[]>([])

  /** 可视系列（几何计算输入） */
  const visibleNormalized = computed(() => {
    const hidden = hiddenIndexes.value
    if (hidden.length === 0) return allNormalized.value
    return allNormalized.value.filter((s) => !hidden.includes(s.originIndex ?? 0))
  })

  const barGeometry = computed(() =>
    props.stack
      ? getStackedBarGeometry(resolvedLabels.value, visibleNormalized.value, layout.value)
      : getBarGeometry(resolvedLabels.value, visibleNormalized.value, layout.value),
  )
  const lineGeometry = computed(() =>
    getLineGeometry(resolvedLabels.value, visibleNormalized.value, layout.value, {
      smooth: props.smooth ?? false,
    }),
  )
  const areaGeometry = computed(() =>
    props.stack
      ? getStackedAreaGeometry(resolvedLabels.value, visibleNormalized.value, layout.value, {
          smooth: props.smooth ?? false,
        })
      : getAreaGeometry(resolvedLabels.value, visibleNormalized.value, layout.value, {
          smooth: props.smooth ?? false,
        }),
  )
  const pieGeometry = computed(() =>
    getPieGeometry(resolvedLabels.value, visibleNormalized.value, layout.value, {
      innerRadius: chartType.value === 'donut' ? LH_CHART_DONUT_INNER_RATIO : 0,
    }),
  )

  /** 当前激活的笛卡尔几何（bar / line / area 共用网格与坐标轴；pie / donut 为 null） */
  const cartesian = computed(() => {
    if (chartType.value === 'line') return lineGeometry.value
    if (chartType.value === 'area') return areaGeometry.value
    if (chartType.value === 'bar') return barGeometry.value
    return null
  })

  const isEmpty = computed(
    () =>
      isChartEmpty(resolvedLabels.value, props.series ?? []) ||
      visibleNormalized.value.length === 0,
  )

  const chartClasses = computed(() =>
    getChartClassNames({
      type: chartType.value,
      animated: props.animated ?? true,
      empty: isEmpty.value,
    }),
  )

  const emptyText = computed(() => props.emptyText || t('chart.empty', '暂无数据'))
  const ariaLabelText = computed(() => props.ariaLabel || t('chart.ariaLabel', '统计图'))

  const viewBox = computed(() => `0 0 ${layoutWidth.value} ${layoutHeight.value}`)

  /** x 轴标签抽稀：类目超过 12 个时隔点显示，防拥挤 */
  const xLabelStep = computed(() =>
    Math.max(1, Math.ceil(resolvedLabels.value.length / 12)),
  )

  const legendItems = computed<LhChartLegendItem[]>(() => {
    const type = chartType.value
    if (type === 'pie' || type === 'donut') {
      const first = allNormalized.value[0]
      if (!first) return []
      return first.data.map((_, i) => ({
        name: resolvedLabels.value[i] ?? String(i + 1),
        color: getChartPalette(i),
        index: -1,
        hidden: false,
        interactive: false,
      }))
    }
    return allNormalized.value.map((s) => ({
      name: s.name,
      color: resolveSeriesColor(s, s.originIndex ?? 0),
      index: s.originIndex ?? 0,
      hidden: hiddenIndexes.value.includes(s.originIndex ?? 0),
      interactive: true,
    }))
  })

  /** 切换系列隐藏（图例点击；hiddenIndexes 整体替换保证响应式） */
  function toggleSeries(index: number): void {
    const next = hiddenIndexes.value.slice()
    const pos = next.indexOf(index)
    if (pos >= 0) next.splice(pos, 1)
    else next.push(index)
    hiddenIndexes.value = next
  }

  // ———— 悬浮提示（pointermove 命中检测 + focus 键盘可达） ————

  const svgRef = ref<SVGSVGElement | null>(null)
  const hover = ref<LhChartTooltip | null>(null)

  function buildRows(labelIndex: number): LhChartTooltipRow[] {
    return visibleNormalized.value.map((s) => ({
      name: s.name,
      value: formatChartValue(s.data[labelIndex] ?? 0),
      color: resolveSeriesColor(s, s.originIndex ?? 0),
    }))
  }

  function showHover(title: string, rows: LhChartTooltipRow[], x: number, y: number): void {
    hover.value = {
      title,
      rows,
      left: `${(x / layoutWidth.value) * 100}%`,
      top: `${(y / layoutHeight.value) * 100}%`,
      below: y < 48,
    }
  }

  function showBarHover(item: LhBarItem): void {
    showHover(
      item.label,
      buildRows(item.labelIndex),
      item.centerX,
      item.y,
    )
  }

  function showLineHover(point: LhLinePoint): void {
    showHover(point.label, buildRows(point.labelIndex), point.x, point.y)
  }

  function showSliceHover(slice: LhPieSlice): void {
    showHover(slice.label, [
      {
        name: slice.label,
        value: formatChartValue(slice.value),
        color: slice.color,
      },
    ], slice.centerX, slice.centerY)
  }

  /** 客户端坐标 → 逻辑画布坐标（viewBox 等比换算） */
  function toLogical(event: PointerEvent): { x: number; y: number } | null {
    const svg = svgRef.value
    if (!svg) return null
    const rect = svg.getBoundingClientRect()
    if (!rect || rect.width <= 0 || rect.height <= 0) return null
    return {
      x: ((event.clientX - rect.left) / rect.width) * layoutWidth.value,
      y: ((event.clientY - rect.top) / rect.height) * layoutHeight.value,
    }
  }

  function onPointerMove(event: PointerEvent): void {
    if (isEmpty.value) return
    const point = toLogical(event)
    if (!point) return
    const type = chartType.value
    if (type === 'bar') {
      const item = hitTestBar(barGeometry.value, point.x, point.y)
      if (item) showBarHover(item)
      else hover.value = null
    } else if (type === 'line' || type === 'area') {
      const geometry = type === 'line' ? lineGeometry.value : areaGeometry.value
      const pointHit = hitTestLine(geometry, point.x, point.y)
      if (pointHit) showLineHover(pointHit)
      else hover.value = null
    } else {
      const slice = hitTestPie(pieGeometry.value, point.x, point.y)
      if (slice) showSliceHover(slice)
      else hover.value = null
    }
  }

  function clearHover(): void {
    hover.value = null
  }

  return {
    sxStyle,
    chartType,
    layout,
    layoutWidth,
    layoutHeight,
    viewBox,
    resolvedLabels,
    allNormalized,
    visibleNormalized,
    hiddenIndexes,
    barGeometry,
    lineGeometry,
    areaGeometry,
    pieGeometry,
    cartesian,
    isEmpty,
    chartClasses,
    emptyText,
    ariaLabelText,
    xLabelStep,
    legendItems,
    toggleSeries,
    svgRef,
    hover,
    onPointerMove,
    clearHover,
    showBarHover,
    showLineHover,
    showSliceHover,
  }
}
