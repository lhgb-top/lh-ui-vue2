import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import {
  drawSignatureGuideline,
  drawSmoothSegment,
  drawStroke,
  isSnapshotEmpty,
  pushStroke,
  toSignaturePoint,
  undoStroke,
} from '@lh-ui/share/core/signature'
import { LH_SIGNATURE_DEFAULTS } from '@lh-ui/share/core/signature'
import type {
  LhSignaturePoint,
  LhSignatureSnapshot,
  LhSignatureStroke,
} from '@lh-ui/share/core/signature'
import type { LhSignatureEmits, LhSignatureProps } from './types'

/** 未传 penColor 时的笔色令牌兜底（与 share styles/signature 的墨色同源） */
const LH_SIGNATURE_PEN_COLOR_FALLBACK = 'var(--lh-text-primary, #1D2129)'

/** 默认无障碍名称 */
const LH_SIGNATURE_ARIA_LABEL = '签名'

/** 空态占位文案 */
const LH_SIGNATURE_PLACEHOLDER = '在此签名'

/**
 * Signature 组件 Composable（笔迹平滑 / 去抖 / 快照重绘在 @lh-ui/share/core/signature）
 *
 * 视图化只做四件事：
 *   - 画布位图尺寸按 css 尺寸 1:1 落位（mount / height 变化 / 窗口 resize 时重设并重绘）
 *   - pointer 归一为 LhSignaturePoint（toSignaturePoint 按位图/css 比例换算），
 *     移动时 drawSmoothSegment 增量绘制，橡皮擦笔迹叠 destination-out
 *   - 每笔结束压入快照（pushStroke），undo 出栈后整幅重绘（清屏 → 背景 → 辅助线 → 逐笔）
 *   - 空态由快照判定（isSnapshotEmpty），驱动 __placeholder 显隐
 *
 * 画布坐标系：原点在组件左上，x/y 为位图像素；视口与位图比例由 toSignaturePoint 消费。
 */
export function useLhSignature(props: LhSignatureProps, emit: LhSignatureEmits) {
  const canvasRef = ref<HTMLCanvasElement | null>(null)

  /** 笔迹快照（undo 数据源：一笔 = strokes 一项） */
  const snapshot = ref<LhSignatureSnapshot>({ strokes: [] })

  /** 与 snapshot.strokes 并行的橡皮擦标记（同按下标；true = 该笔为擦除） */
  const eraserFlags = ref<boolean[]>([])

  /** 契约归一（默认值取 LH_SIGNATURE_DEFAULTS） */
  const resolved = computed(() => ({
    lineWidth: props.lineWidth ?? LH_SIGNATURE_DEFAULTS.lineWidth,
    disabled: props.disabled ?? LH_SIGNATURE_DEFAULTS.disabled,
    guideline: props.guideline ?? LH_SIGNATURE_DEFAULTS.guideline,
    height: props.height ?? LH_SIGNATURE_DEFAULTS.height,
    eraser: props.eraser ?? LH_SIGNATURE_DEFAULTS.eraser,
  }))

  /** 笔色：未传走 lh 令牌兜底（与 share styles 的墨色同源） */
  const penColor = computed(() => props.penColor ?? LH_SIGNATURE_PEN_COLOR_FALLBACK)

  /** 空态（无笔迹或全为空笔）→ 占位文案显隐 */
  const empty = computed(() => isSnapshotEmpty(snapshot.value))

  /** 根类名：禁用 / 橡皮擦修饰 */
  const rootClasses = computed(() => {
    const classes = ['lh-signature']
    if (resolved.value.disabled) classes.push('lh-signature--disabled')
    if (resolved.value.eraser) classes.push('lh-signature--eraser')
    return classes
  })

  /** 根高度（画布 css 高度 = height prop） */
  const rootStyle = computed(() => ({ height: `${resolved.value.height}px` }))

  /** 无障碍名称（label 可覆盖默认「签名」） */
  const ariaLabel = computed(() => props.label ?? LH_SIGNATURE_ARIA_LABEL)

  /** 占位文案 */
  const placeholder = LH_SIGNATURE_PLACEHOLDER

  // ── 画布表面 ───────────────────────────────────────────────────────
  function getCtx(): CanvasRenderingContext2D | null {
    const canvas = canvasRef.value
    if (!canvas) return null
    /**
     * jsdom 等无原生 canvas 实现的环境 getContext 返回 null：
     * 绘制路径全部空操作，事件 / 快照 / 方法照常（导出由端侧自行 stub）。
     */
    return canvas.getContext('2d')
  }

  /**
   * 画布位图尺寸落位：宽度取 css 宽（getBoundingClientRect，零度量环境回退
   * 已有位图宽），高度取 height prop（根容器 css 高度 = prop，画布 100% 撑满）。
   */
  function setupCanvas(): void {
    const canvas = canvasRef.value
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    const width = rect.width > 0 ? Math.round(rect.width) : canvas.width
    const height = resolved.value.height
    // 设 width/height 会清空画布，随后按快照重绘
    if (canvas.width !== width) canvas.width = width
    if (canvas.height !== height) canvas.height = height
    repaint()
  }

  /**
   * 按快照整幅重绘：清屏 → 背景填充 → 辅助线 → 逐笔（drawStroke）。
   * 橡皮擦笔迹以 destination-out 叠加，恢复擦除语义。
   */
  function repaint(): void {
    const ctx = getCtx()
    const canvas = canvasRef.value
    if (!ctx || !canvas) return
    const { width, height } = canvas
    ctx.clearRect(0, 0, width, height)
    if (props.backgroundColor) {
      ctx.fillStyle = props.backgroundColor
      ctx.fillRect(0, 0, width, height)
    }
    if (resolved.value.guideline) drawSignatureGuideline(ctx, width, height)
    snapshot.value.strokes.forEach((stroke, i) => {
      ctx.save()
      if (eraserFlags.value[i]) ctx.globalCompositeOperation = 'destination-out'
      drawStroke({ ctx, lineWidth: resolved.value.lineWidth, color: penColor.value }, stroke)
      ctx.restore()
    })
  }

  // ── 手势（pointer 事件统一鼠标 / 触摸；与 image-preview 同口径） ──────
  let drawing = false
  let currentStroke: LhSignaturePoint[] = []
  let prevPoint: LhSignaturePoint | null = null

  /** 事件坐标 → 画布坐标点（含位图/css 比例与时间戳采样） */
  function toPoint(event: PointerEvent): LhSignaturePoint {
    const canvas = canvasRef.value
    if (!canvas) return { x: 0, y: 0 }
    const rect = canvas.getBoundingClientRect()
    const scale = rect.width > 0 ? canvas.width / rect.width : 1
    return {
      ...toSignaturePoint(event.clientX, event.clientY, rect.left, rect.top, scale),
      t: event.timeStamp,
    }
  }

  function onPointerDown(event: PointerEvent): void {
    if (resolved.value.disabled) return
    drawing = true
    const point = toPoint(event)
    currentStroke = [point]
    prevPoint = point
    emit('start')
    // 起笔即落点：点击也有圆点反馈（drawStroke 单点路径）
    const ctx = getCtx()
    if (ctx) {
      ctx.save()
      if (resolved.value.eraser) ctx.globalCompositeOperation = 'destination-out'
      drawStroke({ ctx, lineWidth: resolved.value.lineWidth, color: penColor.value }, {
        points: [point],
      })
      ctx.restore()
    }
  }

  function onPointerMove(event: PointerEvent): void {
    if (!drawing || resolved.value.disabled) return
    const prev = prevPoint
    if (!prev) return
    const point = toPoint(event)
    currentStroke.push(point)
    emit('signing', point)
    const ctx = getCtx()
    if (!ctx) return
    ctx.save()
    if (resolved.value.eraser) ctx.globalCompositeOperation = 'destination-out'
    drawSmoothSegment({ ctx, lineWidth: resolved.value.lineWidth, color: penColor.value }, prev, point)
    ctx.restore()
    prevPoint = point
  }

  function onPointerUp(): void {
    if (!drawing) return
    drawing = false
    const stroke: LhSignatureStroke = { points: currentStroke }
    currentStroke = []
    prevPoint = null
    if (stroke.points.length > 0) {
      snapshot.value = pushStroke(snapshot.value, stroke)
      eraserFlags.value = [...eraserFlags.value, resolved.value.eraser]
      // 整幅重绘：增量段与快照口径对齐（末段收笔也补齐）
      repaint()
    }
    emit('end')
  }

  // ── 对外方法（defineExpose 暴露给 ref） ─────────────────────────────
  /** 导出画布 dataURL（type / quality 透传 canvas.toDataURL） */
  function toDataURL(type = 'image/png', quality?: number): string {
    return canvasRef.value?.toDataURL(type, quality) ?? ''
  }

  /** 清空画布（背景 / 辅助线重绘，快照清零） */
  function clear(): void {
    snapshot.value = { strokes: [] }
    eraserFlags.value = []
    repaint()
  }

  /** 撤销最后一笔（快照出栈 + 整幅重绘） */
  function undo(): void {
    if (isSnapshotEmpty(snapshot.value)) return
    snapshot.value = undoStroke(snapshot.value)
    eraserFlags.value = eraserFlags.value.slice(0, -1)
    repaint()
  }

  /** 是否无笔迹（快照口径：isSnapshotEmpty） */
  function isEmpty(): boolean {
    return isSnapshotEmpty(snapshot.value)
  }

  // ── 响应式同步 ─────────────────────────────────────────────────────
  watch(
    () => [
      props.penColor,
      props.lineWidth,
      props.backgroundColor,
      props.guideline,
      props.eraser,
    ] as const,
    () => repaint(),
  )

  watch(
    () => props.height,
    () => setupCanvas(),
  )

  onMounted(() => {
    setupCanvas()
    window.addEventListener('resize', setupCanvas)
  })

  onBeforeUnmount(() => {
    window.removeEventListener('resize', setupCanvas)
  })

  return {
    canvasRef,
    snapshot,
    empty,
    placeholder,
    rootClasses,
    rootStyle,
    ariaLabel,
    onPointerDown,
    onPointerMove,
    onPointerUp,
    toDataURL,
    clear,
    undo,
    isEmpty,
  }
}
