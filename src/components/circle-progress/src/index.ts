import { computed } from 'vue'
import {
  formatCircleText,
  getCircleCenter,
  getCircleCircumference,
  getCircleDashArray,
  getCircleProgressAria,
  getCircleProgressClassNames,
  getCircleRadius,
  getCircleRotation,
  resolveCircleColors,
  resolveCircleProgressProps,
} from '@lh-ui/share/core/circle-progress'
import { LH_CIRCLE_PROGRESS_DEFAULTS } from '@lh-ui/share/core/circle-progress'
import { generateId } from '@lh-ui/share/utils'
import { sxToStyle } from '@lh-ui/share/core/shared/sx'
import type { LhCircleProgressProps } from './types'

/**
 * CircleProgress 组件 Composable（环几何 / 颜色 / 文案换算在 @lh-ui/share/core/circle-progress）
 *
 * 视图化只做三件事：
 *   - 由 resolveCircleProgressProps 归一 props（含 LH_CIRCLE_PROGRESS_DEFAULTS 默认值与越界钳制）
 *   - 派生 svg 几何（圆心 / 半径 / 周长 / dasharray / 起笔旋转 + 逆时针 scaleX(-1)）
 *   - 派生描边色（单色直传；渐变色组生成唯一 gradientId 供 defs 引用）
 *
 * 纯受控、无内部态、无事件：进度完全由 modelValue 驱动。
 */
export function useLhCircleProgress(props: LhCircleProgressProps) {
  /** 契约归一（默认值 + 钳制都在 share core） */
  const resolved = computed(() => resolveCircleProgressProps(props))

  const size = computed(() => resolved.value.size)
  const strokeWidth = computed(() => resolved.value.strokeWidth)

  /** 半径：直径减去两侧描边宽度 */
  const radius = computed(() => getCircleRadius(size.value, strokeWidth.value))

  /** 圆心（size 正中心） */
  const center = computed(() => getCircleCenter(size.value))

  /** 周长（dasharray 分母） */
  const circumference = computed(() => getCircleCircumference(size.value, strokeWidth.value))

  /** dasharray / dashoffset（消费端钳制百分比） */
  const dash = computed(() => getCircleDashArray(circumference.value, resolved.value.percent))

  /**
   * svg 内联变换：rotate 把起笔角从 3 点钟挪到 startAngle（12 点钟为 0）；
   * 逆时针再追加 scaleX(-1)整体翻转扫描方向。
   */
  const svgTransform = computed(() => {
    const rotation = getCircleRotation(resolved.value.startAngle)
    return `rotate(${rotation}deg)${resolved.value.clockwise ? '' : ' scaleX(-1)'}`
  })

  /** 进度色归一：单色 / 渐变色组 */
  const colors = computed(() => resolveCircleColors(props.color))

  /** 渐变唯一 id（同页多实例不冲突） */
  const gradientId = generateId('lh-circle-progress-gradient')

  /** 渐变端点偏移：i / (n - 1) 等分 0% - 100% */
  const gradientStops = computed(() =>
    colors.value.colors.map((_, i) => `${(i / (colors.value.colors.length - 1)) * 100}%`),
  )

  /** arc 描边：渐变走 url(#id)，单色直传；未传色时不设属性、走样式令牌兜底 */
  const arcStroke = computed(() => {
    if (colors.value.isGradient) return `url(#${gradientId})`
    return colors.value.solid || undefined
  })

  /** track 描边：未传 trackColor 时不设属性、走样式令牌兜底 */
  const trackStroke = computed(() => props.trackColor || undefined)

  /** 默认文案（format 优先，取整百分号兜底；已钳制） */
  const text = computed(() => formatCircleText(resolved.value.percent, props.format))

  /** 根类名：lh-circle-progress + 无文案修饰 --no-text */
  const rootClasses = computed(() => getCircleProgressClassNames({ showText: resolved.value.showText }))

  /** 无障碍属性包：role=progressbar + 值域（百分比已钳制） */
  const ariaAttrs = computed(() =>
    getCircleProgressAria({ percentage: resolved.value.percent, label: props.label }),
  )

  /** 端点形状（resolveCircleProgressProps 未含 linecap，取 props + 契约默认值） */
  const linecap = computed(() => props.linecap ?? LH_CIRCLE_PROGRESS_DEFAULTS.linecap)

  const sxStyle = computed(() => sxToStyle(props.sx ?? {}))

  return {
    size,
    strokeWidth,
    radius,
    center,
    dash,
    svgTransform,
    colors,
    gradientId,
    gradientStops,
    arcStroke,
    trackStroke,
    showText: computed(() => resolved.value.showText),
    linecap,
    text,
    rootClasses,
    ariaAttrs,
    sxStyle,
  }
}
