import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import {
  clampPan,
  clampScale,
  getNextIndex,
  getPrevIndex,
  getImagePreviewAria,
  getImagePreviewClassNames,
  getImagePreviewIndexText,
  isPreviewOpen,
  resolveImagePreviewIndex,
  resolveImagePreviewProps,
} from '@lh-ui/share/core/image-preview'
import { LH_IMAGE_PREVIEW_CLOSED } from '@lh-ui/share/core/image-preview'
import type { LhImagePreviewEmits, LhImagePreviewProps } from './types'
import { LH_IMAGE_PREVIEW_SWIPE_THRESHOLD, LH_IMAGE_PREVIEW_ZOOM_STEP } from './types'

/**
 * ImagePreview 组件 Composable（下标换算 / 缩放钳制 / 拖拽边界在
 * @lh-ui/share/core/image-preview）
 *
 * 视图化只做四件事：
 *   - 由 resolveImagePreviewProps 归一 props（过滤空 url、默认值、受控下标归一）
 *   - 受控下标（内部 ref 镜像 modelValue，change 时抛 update:modelValue / change）
 *   - 手势子集：拖拽平移（scale>1）+ 水平滑动翻页（scale==1，阈值 50px）+ 滚轮缩放
 *   - 键盘 ←/→ 翻页、Escape 关闭（visible 时生效，document keydown）
 *
 * 弹层挂载遵循 2.7 无 Teleport 红线：host 根元素在 mounted 时挂到 body，
 * 销毁时由 Vue 正常移除（与 dialog 同口径）。
 */
export function useLhImagePreview(props: LhImagePreviewProps, emit: LhImagePreviewEmits) {
  const rootRef = ref<HTMLElement | null>(null)
  const wrapperRef = ref<HTMLElement | null>(null)
  const imageRef = ref<HTMLImageElement | null>(null)

  /** 契约归一（默认值 + 空 url 过滤都在 share core） */
  const resolved = computed(() => resolveImagePreviewProps(props))

  const total = computed(() => resolved.value.images.length)

  /**
   * 下标归一（保留关闭哨兵：resolveImagePreviewIndex 会把 -1 按总数取模，
   * 关闭态须在归一前短路）
   */
  function normalizeIndex(value: number): number {
    if (value === LH_IMAGE_PREVIEW_CLOSED) return LH_IMAGE_PREVIEW_CLOSED
    return resolveImagePreviewIndex(value, total.value, resolved.value.loop)
  }

  /** 受控下标镜像（-1 = 关闭；初始即按 loop / 边界归一） */
  const current = ref(normalizeIndex(props.modelValue ?? LH_IMAGE_PREVIEW_CLOSED))

  /** 预览是否打开（modelValue >= 0 且图片列表非空） */
  const visible = computed(() => isPreviewOpen(current.value, total.value))

  /** 当前图片 url（关闭态为空） */
  const currentImage = computed(() =>
    visible.value ? resolved.value.images[current.value] : undefined,
  )

  /** 下标文案（如「1 / 5」；关闭 / 空列表返回空串） */
  const indexText = computed(() => getImagePreviewIndexText(current.value, total.value))

  /** 根类名：lh-image-preview + 可见修饰 */
  const rootClasses = computed(() => getImagePreviewClassNames({ visible: visible.value }))

  /** 无障碍标签：自定义优先，否则「图片预览 第 i / N 张」 */
  const ariaLabel = computed(() =>
    getImagePreviewAria(props.label, current.value, total.value),
  )

  /** 桌面翻页按钮目标下标（-1 = 边界且非循环 / 关闭态 → 隐藏） */
  const prevIndex = computed(() =>
    visible.value ? getPrevIndex(current.value, total.value, resolved.value.loop) : -1,
  )
  const nextIndex = computed(() =>
    visible.value ? getNextIndex(current.value, total.value, resolved.value.loop) : -1,
  )

  // ── 缩放与平移（transform: translate + scale） ─────────────────────
  const scale = ref(1)
  const pan = ref({ x: 0, y: 0 })
  const dragging = ref(false)
  let pointerId: number | undefined
  let dragStartX = 0
  let dragStartY = 0
  let panStartX = 0
  let panStartY = 0

  /** 图片未缩放的展示尺寸（offset 不受 transform 影响） */
  const imageSize = computed(() => {
    const img = imageRef.value
    return { width: img?.offsetWidth ?? 0, height: img?.offsetHeight ?? 0 }
  })

  /** 手势作用域视口尺寸 */
  const viewportSize = computed(() => {
    const wrapper = wrapperRef.value
    const rect = wrapper?.getBoundingClientRect()
    return { width: rect?.width ?? 0, height: rect?.height ?? 0 }
  })

  /** 图片 transform：平移 + 缩放（拖拽中禁用过渡，翻页 / 回弹走 swipeDuration） */
  const imageStyle = computed(() => ({
    transform: `translate(${pan.value.x}px, ${pan.value.y}px) scale(${scale.value})`,
    transition: dragging.value
      ? 'none'
      : `transform ${resolved.value.swipeDuration}ms ease`,
  }))

  function resetTransform(): void {
    scale.value = 1
    pan.value = { x: 0, y: 0 }
  }

  // ── 受控下标提交 ──────────────────────────────────────────────────
  /** 下标切换（open / prev / next / 滑动翻页共用）：归一 → 落值 → 抛事件 */
  function commit(index: number): void {
    const target = normalizeIndex(index)
    if (target === current.value) return
    current.value = target
    resetTransform()
    emit('change', target)
    emit('update:modelValue', target)
  }

  /** 打开预览（默认第 0 张；下标经 resolveImagePreviewIndex 归一） */
  function open(index = 0): void {
    if (total.value <= 0) return
    commit(index)
  }

  /** 关闭预览（置 -1 并抛 close） */
  function close(): void {
    if (!visible.value) return
    current.value = LH_IMAGE_PREVIEW_CLOSED
    resetTransform()
    emit('update:modelValue', LH_IMAGE_PREVIEW_CLOSED)
    emit('close')
  }

  /** 上一张（getPrevIndex 为 -1 时无操作） */
  function prev(): void {
    if (prevIndex.value < 0) return
    commit(prevIndex.value)
  }

  /** 下一张（getNextIndex 为 -1 时无操作） */
  function next(): void {
    if (nextIndex.value < 0) return
    commit(nextIndex.value)
  }

  /** 点击遮罩（closeOnPressOverlay 时关闭） */
  function handleOverlayClick(): void {
    if (resolved.value.closeOnPressOverlay) close()
  }

  // ── 手势（pointer 事件统一鼠标 / 触摸；与 carousel 同口径） ──────────
  function onPointerDown(event: PointerEvent): void {
    if (!visible.value) return
    pointerId = event.pointerId
    dragging.value = true
    dragStartX = event.clientX
    dragStartY = event.clientY
    panStartX = pan.value.x
    panStartY = pan.value.y
  }

  function onPointerMove(event: PointerEvent): void {
    if (!dragging.value || event.pointerId !== pointerId) return
    const dx = event.clientX - dragStartX
    const dy = event.clientY - dragStartY
    if (scale.value > 1) {
      // 放大态：拖拽平移，clampPan 钳制不露边缘
      pan.value = clampPan(
        panStartX + dx,
        panStartY + dy,
        scale.value,
        imageSize.value,
        viewportSize.value,
      )
    } else {
      // 原尺寸态：跟随手指水平滑动（松手后按阈值翻页或回弹）
      pan.value = { x: dx, y: 0 }
    }
  }

  function onPointerUp(): void {
    if (!dragging.value) return
    dragging.value = false
    pointerId = undefined
    if (scale.value > 1) return
    const dx = pan.value.x
    pan.value = { x: 0, y: 0 }
    // 水平滑动超阈值翻页（右滑 → 上一张，左滑 → 下一张）
    if (Math.abs(dx) > LH_IMAGE_PREVIEW_SWIPE_THRESHOLD) {
      if (dx > 0) prev()
      else next()
    }
  }

  /** 滚轮缩放（以当前缩放为中心按档位进退，钳制到 [minZoom, maxZoom]） */
  function onWheel(event: WheelEvent): void {
    if (!visible.value) return
    event.preventDefault()
    const factor = event.deltaY < 0 ? LH_IMAGE_PREVIEW_ZOOM_STEP : 1 / LH_IMAGE_PREVIEW_ZOOM_STEP
    const nextScale = clampScale(
      scale.value * factor,
      resolved.value.minZoom,
      resolved.value.maxZoom,
    )
    scale.value = nextScale
    // 缩回最小档时平移归零（图片回正）
    if (nextScale === resolved.value.minZoom) {
      pan.value = { x: 0, y: 0 }
    }
  }

  // ── 键盘（←/→ 翻页、Escape 关闭；visible 时生效，与 dialog 同口径） ──
  function handleKeyDown(event: KeyboardEvent): void {
    if (!visible.value) return
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      prev()
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      next()
    } else if (event.key === 'Escape') {
      event.preventDefault()
      close()
    }
  }

  // 外部受控推进（:model-value.sync 回流）
  watch(
    () => props.modelValue,
    (value) => {
      if (value === undefined) return
      if (value === LH_IMAGE_PREVIEW_CLOSED) {
        // -1 = 关闭：直接落值（close() 已抛 update:modelValue / close，此处不重复）
        if (visible.value) {
          current.value = LH_IMAGE_PREVIEW_CLOSED
          resetTransform()
        }
        return
      }
      const target = normalizeIndex(value)
      if (target !== current.value) {
        current.value = target
        resetTransform()
        emit('change', target)
        emit('update:modelValue', target)
      }
    },
  )

  // 图片列表变化导致当前下标越界时归一（如受控外部改 images）
  watch(
    () => total.value,
    () => {
      if (!visible.value) return
      const target = normalizeIndex(current.value)
      if (target !== current.value) {
        current.value = target
        resetTransform()
      }
    },
  )

  onMounted(() => {
    document.addEventListener('keydown', handleKeyDown)
    /**
     * Vue2 无 Teleport（红线 #4）：mounted 时把 host 根元素挂到 body，
     * 组件保持完整的响应式连接；销毁时 Vue 正常移除节点
     */
    if (rootRef.value && rootRef.value.parentElement !== document.body) {
      document.body.appendChild(rootRef.value)
    }
  })

  onBeforeUnmount(() => {
    document.removeEventListener('keydown', handleKeyDown)
  })

  return {
    rootRef,
    wrapperRef,
    imageRef,
    resolved,
    total,
    current,
    visible,
    currentImage,
    indexText,
    rootClasses,
    ariaLabel,
    prevIndex,
    nextIndex,
    scale,
    imageStyle,
    open,
    close,
    prev,
    next,
    handleOverlayClick,
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onWheel,
  }
}
