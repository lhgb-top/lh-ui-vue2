import { computed } from 'vue'
import { encodeQrcode, qrcodeToSvgPath } from '@lh-ui/share/core/qrcode'
import type { LhQrcodeMatrix } from '@lh-ui/share/core/qrcode'
import type { LhQrcodeProps } from './types'

/** 未传 color 时的模块色令牌兜底（与 share styles/qrcode 的 $lh-qrcode-color 同源） */
const LH_QRCODE_MODULE_COLOR_FALLBACK = 'var(--lh-text-primary, #1D2129)'

/** 默认无障碍名称 */
const LH_QRCODE_DEFAULT_LABEL = '二维码'

/** size prop 缺省值（与 share styles 的 --lh-qrcode-size 默认 120px 对齐） */
const LH_QRCODE_DEFAULT_SIZE = 120

/**
 * Qrcode 组件 Composable（编码链路在 @lh-ui/share/core/qrcode）
 *
 * 对应各端 qrcode 的视图化层，只做三件事：
 *   - 由 encodeQrcode 派生矩阵（空 value 或编码异常 → 空态，console.warn 兜底）
 *   - 矩阵 → SVG path（qrcodeToSvgPath，每深色模块一个 1×1 矩形，含静默区偏移）
 *   - 根 CSS 变量 --lh-qrcode-size 驱动 svg 尺寸（share styles 消费）
 *
 * 纠错分块 / 掩码择优 / 容量换算全部在 share 纯逻辑里；encodeQrcode 对超容量
 * 文本抛错，组件层 try/catch 守卫降级为空态（不渲染 svg）。
 */
export function useLhQrcode(props: LhQrcodeProps) {
  /** 编码矩阵（空 value / 编码异常 → null 空态） */
  const matrix = computed<LhQrcodeMatrix | null>(() => {
    const value = props.value ?? ''
    if (!value) return null
    try {
      return encodeQrcode(value, {
        level: props.level,
        version: props.version,
        margin: props.margin,
      })
    } catch (err) {
      // 超容量 / 非法选项降级空态：根仍在（保持布局），仅不渲染 svg
      console.warn(`[lh-ui/qrcode] ${err instanceof Error ? err.message : String(err)}`)
      return null
    }
  })

  /** 每边总模块数（size + 2 * margin），svg viewBox 边长 */
  const total = computed(() => {
    const m = matrix.value
    return m ? m.size + m.margin * 2 : 0
  })

  /** 深色模块合并 path（空态为空串，模板 v-if 不渲染 svg） */
  const path = computed(() => (matrix.value ? qrcodeToSvgPath(matrix.value) : ''))

  /** 模块色：未传走 lh 令牌兜底（与 share styles 的 $lh-qrcode-color 同源） */
  const moduleColor = computed(() => props.color ?? LH_QRCODE_MODULE_COLOR_FALLBACK)

  /** 渲染尺寸 px（同时写入根 CSS 变量供 styles 消费） */
  const size = computed(() => props.size ?? LH_QRCODE_DEFAULT_SIZE)

  /** 根类名：空态加 --empty 修饰 */
  const rootClasses = computed(() =>
    matrix.value ? ['lh-qrcode'] : ['lh-qrcode', 'lh-qrcode--empty'],
  )

  /** 根 CSS 变量：--lh-qrcode-size 是 share styles 中 __svg 宽高的真源 */
  const rootStyle = computed(() => ({
    '--lh-qrcode-size': `${size.value}px`,
  }))

  /** 无障碍名称（label 可覆盖默认「二维码」） */
  const ariaLabel = computed(() => props.label ?? LH_QRCODE_DEFAULT_LABEL)

  return {
    matrix,
    total,
    path,
    moduleColor,
    size,
    rootClasses,
    rootStyle,
    ariaLabel,
  }
}
