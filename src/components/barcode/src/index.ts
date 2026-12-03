import { computed } from 'vue'
import {
  barcodeToSvgPath,
  encodeBarcode,
  resolveBarcodeProps,
} from '@lh-ui/share/core/barcode'
import type { LhBarcodeEncodeResult } from '@lh-ui/share/core/barcode'
import { t } from '../../../locale'
import type { LhBarcodeProps } from './types'

/** 未传 color 时的条色令牌兜底（与 share styles/barcode 的绘制色同源） */
const LH_BARCODE_COLOR_FALLBACK = 'var(--lh-text-primary, #1D2129)'

/** 模块渲染宽度（px）：SVG viewBox 横向 1 模块 = 1 单位，width 属性按 2px/模块铺版 */
const LH_BARCODE_MODULE_WIDTH = 2

/** 默认无障碍名称兜底（locales 有 ariaLabels.barcode 时走本地化） */
const LH_BARCODE_DEFAULT_LABEL = '条形码'

/**
 * Barcode 组件 Composable（编码链路在 @lh-ui/share/core/barcode）
 *
 * 对应各端 barcode 的视图化层，只做四件事：
 *   - 由 encodeBarcode 派生模块位（空 value 或编码异常 → 空态，console.warn 兜底）
 *   - 模块位 → SVG path（barcodeToSvgPath，每条模块一个 1×1 矩形，含静区偏移）
 *   - svg 尺寸：viewBox `0 0 modules 1` + preserveAspectRatio="none"，
 *     width = modules × 2px、height = props.height（条按要求拉高）
 *   - 底部可读数字（EAN13 为 13 位数字，CODE128 为原文）
 *
 * CODE128 子集择优 / 校验位与 EAN13 奇偶结构全部在 share 纯逻辑里；
 * encodeBarcode 对非法输入抛 RangeError，组件层 try/catch 守卫降级空态。
 */
export function useLhBarcode(props: LhBarcodeProps) {
  /** props 默认值补齐（type CODE128 / height 64 / margin 10 / showText false） */
  const resolved = computed(() => resolveBarcodeProps(props))

  /** 编码结果（空 value / 编码异常 → null 空态） */
  const result = computed<LhBarcodeEncodeResult | null>(() => {
    const value = props.value ?? ''
    if (!value) return null
    try {
      return encodeBarcode(value, {
        type: resolved.value.type,
        margin: resolved.value.margin,
      })
    } catch (err) {
      // 非法输入（CODE128 非 ASCII / EAN13 校验位不匹配）降级空态：根仍在，仅不渲染 svg
      console.warn(`[lh-ui/barcode] ${err instanceof Error ? err.message : String(err)}`)
      return null
    }
  })

  /** 条模块合并 path（空态为空串，模板 v-if 不渲染 svg） */
  const path = computed(() => (result.value ? barcodeToSvgPath(result.value) : ''))

  /** 模块总数（含静区），svg viewBox 横向边长 */
  const modules = computed(() => result.value?.modules ?? 0)

  /** 条高 px（同时驱动 svg height 属性） */
  const height = computed(() => resolved.value.height)

  /** svg 铺版宽度：模块数 × 每模块 2px */
  const svgWidth = computed(() => modules.value * LH_BARCODE_MODULE_WIDTH)

  /** 条色：未传走 lh 令牌兜底 */
  const barColor = computed(() => props.color ?? LH_BARCODE_COLOR_FALLBACK)

  /** 可读数字（EAN13 为补校验位后的 13 位） */
  const text = computed(() => (result.value && resolved.value.showText ? result.value.text : ''))

  /** 根类名：空态加 --empty 修饰 */
  const rootClasses = computed(() =>
    result.value ? ['lh-barcode'] : ['lh-barcode', 'lh-barcode--empty'],
  )

  /** 无障碍名称（label 可覆盖本地化「条形码」文案） */
  const ariaLabel = computed(() => props.label ?? t('ariaLabels.barcode', LH_BARCODE_DEFAULT_LABEL))

  return {
    result,
    path,
    modules,
    height,
    svgWidth,
    barColor,
    text,
    rootClasses,
    ariaLabel,
  }
}
