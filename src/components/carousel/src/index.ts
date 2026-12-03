import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import {
  getCarouselAria,
  getCarouselClassNames,
  nextPageIndex,
  normalizePageIndex,
  resolveSwipeTarget,
  stepAutoplay,
} from '@lh-ui/share/core/carousel'
import { sxToStyle } from '@lh-ui/share/core/shared/sx'
import { t } from '../../../locale'
import type { LhCarouselProps } from './types'

export interface LhCarouselEmits {
  /** 2.7 自定义 model：modelValue prop + input 事件 */
  (e: 'input', value: number): void
  /** 页面切换（含非受控自走） */
  (e: 'change', value: number): void
}

/**
 * Carousel 组件 Composable（页序数学在 @lh-ui/share/core/carousel）
 *
 * web 端 translateX 自绘 + pointer 手势 + 墙钟间隔 autoplay；
 * 三小程序端另有 swiper 封装形态（不共用本 composable 的手势部分）。
 */
export function useLhCarousel(props: LhCarouselProps, emit: LhCarouselEmits, slots: {
  item?: (ctx: { index: number }) => unknown[]
  default?: () => unknown[]
}) {
  /** 页数：item 具名插槽 / 默认插槽各算一页 */
  const count = computed(() => {
    if (slots.item) return slots.item({ index: 0 }).length
    return slots.default?.().length ?? 0
  })

  const current = ref(normalizePageIndex(props.modelValue ?? 0, count.value, props.loop !== false))

  const carouselClasses = computed(() =>
    getCarouselClassNames({
      indicator: props.indicator,
      indicatorPosition: props.indicatorPosition,
      disabled: !!props.disabled,
    }),
  )

  const rootStyle = computed(() => ({
    height: `${props.height ?? 200}px`,
    ...sxToStyle(props.sx ?? {}),
  }))

  const carouselAria = computed(() =>
    getCarouselAria({ label: props.ariaLabel, current: current.value, count: count.value }),
  )

  // ── 平移与手势（web 自绘：translateX） ─────────────────────────────
  const dragging = ref(false)
  const dragX = ref(0)
  let dragStartX = 0
  let dragStartAt = 0
  let pointerId: number | undefined

  const trackClass = computed(() => ({
    'lh-carousel__track--dragging': dragging.value,
  }))

  const trackStyle = computed(() => ({
    transform: `translateX(calc(${-current.value * 100}% + ${(dragX.value / Math.max(count.value, 1)) * 100}%))`,
  }))

  function isControlled(): boolean {
    return props.modelValue !== undefined
  }

  function commit(index: number): void {
    if (index === current.value) return
    current.value = index
    emit('change', index)
    if (isControlled()) emit('input', index)
  }

  function goTo(index: number): void {
    if (props.disabled) return
    commit(normalizePageIndex(index, count.value, props.loop !== false))
  }

  function go(direction: 1 | -1): void {
    if (props.disabled || count.value === 0) return
    const target = nextPageIndex(current.value, count.value, props.loop !== false, direction)
    if (target !== null) commit(target)
  }

  // ── 手势（pointer 事件统一鼠标 / 触摸；Vue2 事件对象透传原生 PointerEvent） ──
  function onPointerDown(event: PointerEvent): void {
    if (props.disabled || count.value <= 1) return
    pointerId = event.pointerId
    dragging.value = true
    dragStartX = event.clientX
    dragStartAt = Date.now()
    dragX.value = 0
    stopAutoplay()
  }

  function onPointerMove(event: PointerEvent): void {
    if (!dragging.value || event.pointerId !== pointerId) return
    dragX.value = event.clientX - dragStartX
  }

  function onPointerUp(event: PointerEvent & { currentTarget?: { clientWidth?: number } }): void {
    if (!dragging.value || event.pointerId !== pointerId) return
    const width =
      (event.currentTarget as HTMLElement | undefined)?.clientWidth || props.height || 200
    const target = resolveSwipeTarget(
      current.value,
      dragX.value,
      width,
      Date.now() - dragStartAt,
      props.loop !== false,
      count.value,
    )
    dragging.value = false
    dragX.value = 0
    pointerId = undefined
    commit(target)
    resumeAutoplay()
  }

  function onKeydown(event: KeyboardEvent): void {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      go(-1)
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      go(1)
    }
  }

  // ── 自动轮播（墙钟间隔；hover / 拖拽暂停） ──────────────────────────
  let autoplayTimer: ReturnType<typeof setInterval> | null = null

  function startAutoplay(): void {
    if (
      autoplayTimer !== null ||
      props.disabled ||
      !props.autoplay ||
      count.value <= 1
    ) {
      return
    }
    autoplayTimer = setInterval(() => {
      if (dragging.value) return
      const target = stepAutoplay(current.value, count.value, props.loop !== false)
      if (target === null) {
        stopAutoplay()
        return
      }
      commit(target)
    }, props.autoplay)
  }

  function stopAutoplay(): void {
    if (autoplayTimer !== null) {
      clearInterval(autoplayTimer)
      autoplayTimer = null
    }
  }

  function pauseAutoplay(): void {
    stopAutoplay()
  }

  function resumeAutoplay(): void {
    if (!dragging.value) startAutoplay()
  }

  watch(
    () => props.modelValue,
    (value) => {
      if (value !== undefined) {
        current.value = normalizePageIndex(value, count.value, props.loop !== false)
      }
    },
  )

  watch(
    [count, () => props.autoplay, () => props.disabled],
    () => {
      stopAutoplay()
      startAutoplay()
    },
    { immediate: true },
  )

  onMounted(() => {
    // immediate watch 已启动；此处兜底（autoplay prop 迟到场景）
    startAutoplay()
  })

  onBeforeUnmount(stopAutoplay)

  return {
    count,
    current,
    carouselClasses,
    rootStyle,
    carouselAria,
    trackClass,
    trackStyle,
    prevLabel: computed(() => t('carousel.prev', '上一页')),
    nextLabel: computed(() => t('carousel.next', '下一页')),
    goTo,
    go,
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onKeydown,
    pauseAutoplay,
    resumeAutoplay,
  }
}
