import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import {
  anchorHeightAt,
  clampPanelHeight,
  computeDragHeight,
  getFloatingPanelAria,
  getFloatingPanelClassNames,
  getContentDraggableClass,
  normalizeAnchors,
  resolveFloatingPanelProps,
  resolveSnapIndex,
} from '@lh-ui/share/core/floating-panel'
import type { LhFloatingPanelEmits, LhFloatingPanelProps } from './types'

/** 视口高度读取（jsdom 等环境兜底 0：normalizeAnchors 空列表回退默认锚点） */
function readViewportHeight(): number {
  return typeof window === 'undefined' ? 0 : window.innerHeight
}

/**
 * FloatingPanel 组件 Composable（锚点换算 / 吸附 / 拖拽钳制在
 * @lh-ui/share/core/floating-panel）
 *
 * 视图化只做四件事：
 *   - 由 normalizeAnchors 把 anchors 换算 px（视口高度响应 window resize）
 *   - 档位状态：受控（modelValue 镜像 + change/update:modelValue）与
 *     非受控（内部 snapIndex）统一走 commit；未传 modelValue 默认最高档
 *   - 头部 / 内容区（contentDraggable）pointer 拖拽：computeDragHeight 跟手
 *     （--dragging 关过渡），松手 resolveSnapIndex 吸附
 *   - 高度变化统一经 applyHeight 落位并抛 heightChange
 *
 * 受控优先：外部 modelValue 推进覆盖内部档位；拖拽提交仅抛事件 +
 * 即时落位，最终档位由受控回流裁决（与 image-preview 同口径）。
 */
export function useLhFloatingPanel(props: LhFloatingPanelProps, emit: LhFloatingPanelEmits) {
  const rootRef = ref<HTMLElement | null>(null)

  /** 契约归一（contentDraggable / safeAreaInsetBottom / disabled 默认值都在 share core） */
  const resolved = computed(() => resolveFloatingPanelProps(props))

  /** 视口高度（resize 时刷新，驱动 anchors 重算） */
  const viewport = ref(readViewportHeight())

  /** 锚点换算（px 升序去重 + 原始声明保留） */
  const anchors = computed(() => normalizeAnchors(props.anchors, viewport.value))
  const pxAnchors = computed(() => anchors.value.px)

  /** 档位下标钳制到 [0, len-1] */
  function clampIndex(index: number): number {
    return Math.min(Math.max(index, 0), Math.max(pxAnchors.value.length - 1, 0))
  }

  /** 初始档位：受控取 modelValue（钳制），否则默认最高档（最后一档） */
  const snapIndex = ref(
    clampIndex(props.modelValue ?? Math.max(pxAnchors.value.length - 1, 0)),
  )

  /** 当前面板高度 px（拖拽跟手 / 吸附落位都写它） */
  const currentHeight = ref(anchorHeightAt(snapIndex.value, pxAnchors.value))

  /** 拖拽中（叠加 --dragging：关闭高度过渡，跟手） */
  const dragging = ref(false)

  /** 档位总数 */
  const total = computed(() => pxAnchors.value.length)

  /** 根类名：lh-floating-panel + 内容可拖 / 安全区 / 拖拽中 / 禁用修饰 */
  const rootClasses = computed(() => {
    const classes = getFloatingPanelClassNames({ disabled: resolved.value.disabled })
    if (getContentDraggableClass(resolved.value.contentDraggable)) {
      classes.push('lh-floating-panel--content-draggable')
    }
    if (resolved.value.safeAreaInsetBottom) classes.push('lh-floating-panel--safe-area')
    if (dragging.value) classes.push('lh-floating-panel--dragging')
    return classes
  })

  /** 根内联高度（吸附档位 px；拖拽中跟手） */
  const rootStyle = computed(() => ({ height: `${currentHeight.value}px` }))

  /** 无障碍标签：自定义优先，否则「悬浮面板 第 i/N 档」 */
  const ariaLabel = computed(() => getFloatingPanelAria(props.label, snapIndex.value, total.value))

  /** 高度落位：钳制到锚点区间，变化时抛 heightChange */
  function applyHeight(height: number): void {
    const next = clampPanelHeight(height, pxAnchors.value)
    if (next === currentHeight.value) return
    currentHeight.value = next
    emit('heightChange', next)
  }

  /** 档位提交：落位高度，档位变化时抛 change / update:modelValue */
  function commit(index: number): void {
    const target = clampIndex(index)
    const changed = target !== snapIndex.value
    snapIndex.value = target
    applyHeight(anchorHeightAt(target, pxAnchors.value))
    if (changed) {
      emit('change', target)
      emit('update:modelValue', target)
    }
  }

  // ── 手势（pointer 事件统一鼠标 / 触摸；与 image-preview 同口径） ──────
  let dragStartY = 0
  let dragStartHeight = 0

  function startDrag(event: PointerEvent): void {
    if (resolved.value.disabled) return
    dragging.value = true
    dragStartY = event.clientY
    dragStartHeight = currentHeight.value
  }

  /** 头部拖拽（始终可用，把手区） */
  function onHeaderPointerDown(event: PointerEvent): void {
    startDrag(event)
  }

  /** 内容区拖拽（contentDraggable 时生效） */
  function onContentPointerDown(event: PointerEvent): void {
    if (!resolved.value.contentDraggable) return
    startDrag(event)
  }

  function onPointerMove(event: PointerEvent): void {
    if (!dragging.value || resolved.value.disabled) return
    event.preventDefault()
    applyHeight(computeDragHeight(dragStartHeight, dragStartY, event.clientY, pxAnchors.value))
  }

  function onPointerUp(): void {
    if (!dragging.value) return
    dragging.value = false
    // 松手吸附：拖拽高度 → 最近锚点（resolveSnapIndex）
    commit(resolveSnapIndex(currentHeight.value, pxAnchors.value))
  }

  // ── 响应式同步 ─────────────────────────────────────────────────────
  /** 受控外部推进（:model-value.sync 回流） */
  watch(
    () => props.modelValue,
    (value) => {
      if (value === undefined) return
      const target = clampIndex(value)
      if (target !== snapIndex.value) {
        snapIndex.value = target
        applyHeight(anchorHeightAt(target, pxAnchors.value))
        emit('change', target)
        emit('update:modelValue', target)
      }
    },
  )

  /** 锚点 / 视口变化：当前档位高度按新锚点重落（钳制到新区间） */
  watch(
    () => pxAnchors.value,
    () => {
      applyHeight(anchorHeightAt(clampIndex(snapIndex.value), pxAnchors.value))
    },
  )

  function onResize(): void {
    viewport.value = readViewportHeight()
  }

  onMounted(() => {
    window.addEventListener('resize', onResize)
  })

  onBeforeUnmount(() => {
    window.removeEventListener('resize', onResize)
  })

  return {
    rootRef,
    resolved,
    anchors,
    pxAnchors,
    snapIndex,
    currentHeight,
    total,
    rootClasses,
    rootStyle,
    ariaLabel,
    onHeaderPointerDown,
    onContentPointerDown,
    onPointerMove,
    onPointerUp,
  }
}
