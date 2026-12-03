import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import {
  getNoticeBarAria,
  getNoticeBarClassNames,
  noticeLoopText,
  noticeRollDurationMs,
  resolveNoticeBarProps,
  shouldRollNotice,
  splitNoticeLines,
} from '@lh-ui/share/core/notice-bar'
import { t } from '../../../locale'
import type { LhNoticeBarEmits, LhNoticeBarProps } from './types'

/**
 * NoticeBar 组件 Composable（滚动几何在 @lh-ui/share/core/notice-bar）
 *
 * 渲染层双驱动：
 *   - CSS animation 优先：内容元素 el.animate（WAAPI）linear 无缝循环，
 *     translateX(0) → translateX(-loopPeriod)，一周期 = 复制后内容总宽的一半；
 *   - rAF 兜底：无 animate 的环境（jsdom 等）用时间驱动逐帧写 inline transform。
 * 滚动判定 / 时长 / 复制份数全部消费 core 纯函数；`\n` 分隔多行时按周期
 * 逐条轮播（两种驱动共用同一切换定时器）。几何在挂载、文案/速度变化与
 * 窗口 resize 后重测。
 */
export function useLhNoticeBar(props: LhNoticeBarProps, emit: LhNoticeBarEmits) {
  const viewportRef = ref<HTMLElement | null>(null)
  const contentRef = ref<HTMLElement | null>(null)

  /** 用户关闭后整体不渲染（模板 v-if） */
  const closed = ref(false)

  /** 当前播报行的下标（多行逐条轮播） */
  const lineIndex = ref(0)

  /** 单行文案的实测宽度（shouldRollNotice / noticeLoopText 的 contentWidth 入参） */
  const singleWidth = ref(0)

  /** 视口（容器）实测宽度 */
  const containerWidth = ref(0)

  /** 渲染内容（复制后）的实测总宽，无缝循环周期 = 总宽 / 2 */
  const contentWidth = ref(0)

  let rafId = 0
  let rotateTimer = 0
  let waapiAnim: Animation | null = null
  /** rAF 路径的首播起始时间戳（含 delay） */
  let startedAt = 0

  /** props 默认值补齐（mode 默认 roll、speed 60、delay 1000、closeable false） */
  const resolved = computed(() => resolveNoticeBarProps(props))

  /** 文案拆成播报条目（`\n` 分隔，去空行保序） */
  const lines = computed(() => splitNoticeLines(props.text))

  /** 当前播报行 */
  const lineText = computed(() => {
    const list = lines.value
    if (list.length === 0) return ''
    return list[lineIndex.value % list.length]
  })

  /** 是否需要滚动：关闭后 / 无文案 / mode=none / 内容未溢出均不滚 */
  const rolling = computed(
    () =>
      !closed.value &&
      lines.value.length > 0 &&
      shouldRollNotice(resolved.value.mode, singleWidth.value, containerWidth.value),
  )

  /** 渲染文本：滚动时复制一份保证视口内始终有内容（core noticeLoopText） */
  const display = computed(() =>
    rolling.value
      ? noticeLoopText(lineText.value, singleWidth.value, containerWidth.value)
      : lineText.value,
  )

  /** 无缝循环周期：滚动中为复制后总宽的一半，静止时即单行宽（动画位移上界） */
  const loopPeriod = computed(() =>
    rolling.value ? contentWidth.value / 2 : singleWidth.value,
  )

  /** 一次循环时长：速率 speed px/s（core noticeRollDurationMs；容器宽传 0 即「周期 / 速率」语义） */
  const duration = computed(() => noticeRollDurationMs(loopPeriod.value, 0, resolved.value.speed))

  /** 根类名：lh-notice-bar + --rollable + --closeable */
  const rootClasses = computed(() =>
    getNoticeBarClassNames({ mode: resolved.value.mode, closeable: resolved.value.closeable }),
  )

  /** 无障碍名称（label 可覆盖本地化「公告」文案） */
  const ariaLabel = computed(() => getNoticeBarAria(props.label ?? t('ariaLabels.announcement', '公告')))

  /** 关闭按钮无障碍名称 */
  const closeLabel = computed(() => t('ariaLabels.close', '关闭'))

  /** 停止两种驱动的播放并清零位移 */
  function stopPlayback(): void {
    if (waapiAnim) {
      waapiAnim.cancel()
      waapiAnim = null
    }
    if (rafId) {
      cancelAnimationFrame(rafId)
      rafId = 0
    }
    if (rotateTimer) {
      clearTimeout(rotateTimer)
      rotateTimer = 0
    }
    startedAt = 0
    if (contentRef.value) contentRef.value.style.transform = ''
  }

  /** 启动播放：WAAPI 优先，rAF 兜底；多行时按周期切下一条 */
  function startPlayback(): void {
    stopPlayback()
    if (!rolling.value || !contentRef.value) return
    const el = contentRef.value
    const ms = duration.value
    const delay = resolved.value.delay

    if (typeof el.animate === 'function') {
      // CSS animation 等价形态：linear 无缝循环
      waapiAnim = el.animate(
        [
          { transform: 'translateX(0)' },
          { transform: `translateX(${-loopPeriod.value}px)` },
        ],
        { duration: ms, delay, iterations: Infinity, easing: 'linear' },
      )
    } else {
      // rAF 兜底：时间驱动逐帧位移，首播延迟由 startedAt 承载
      const tick = (ts: number): void => {
        if (startedAt === 0) startedAt = ts + delay
        if (ts >= startedAt && ms > 0) {
          const progress = ((ts - startedAt) % ms) / ms
          el.style.transform = `translateX(${-loopPeriod.value * progress}px)`
        }
        rafId = requestAnimationFrame(tick)
      }
      rafId = requestAnimationFrame(tick)
    }

    // 多行逐条滚动：一个完整周期（含首播延迟）后轮到下一行
    if (lines.value.length > 1) {
      rotateTimer = window.setTimeout(rotateLine, delay + ms)
    }
  }

  /** 切换到下一播报行（watch 驱动重测与重启） */
  function rotateLine(): void {
    lineIndex.value = (lineIndex.value + 1) % lines.value.length
  }

  /**
   * 重测几何并按需重启播放：
   *   - 第一拍测容器宽与内容宽（此刻 display 为单行 → singleWidth 精确）
   *   - rolling 成立后 display 变为复制文本，第二拍测总宽得循环周期
   *   - 最后一拍重启播放（文案 / 速率 / 周期变化都走同一收口）
   */
  async function refresh(): Promise<void> {
    await nextTick()
    if (!contentRef.value || !viewportRef.value) return
    containerWidth.value = viewportRef.value.offsetWidth
    singleWidth.value = contentRef.value.offsetWidth
    // 等 display（可能变为复制文本）重渲染后测总宽
    await new Promise<void>((r) => requestAnimationFrame(() => r()))
    if (!contentRef.value) return
    contentWidth.value = contentRef.value.offsetWidth
    await new Promise<void>((r) => requestAnimationFrame(() => r()))
    stopPlayback()
    if (rolling.value) startPlayback()
  }

  /** 关闭公告：停止播放并整体移除（模板 v-if） */
  function handleClose(): void {
    stopPlayback()
    closed.value = true
    emit('close')
  }

  /** 重播：外部经 expose 调用，重启测量与播放并抛 replay 事件 */
  function replay(): void {
    stopPlayback()
    closed.value = false
    lineIndex.value = 0
    emit('replay')
    void refresh()
  }

  watch(
    () => [props.text, resolved.value.mode, resolved.value.speed, resolved.value.delay, lineIndex.value] as const,
    () => {
      void refresh()
    },
  )

  function handleResize(): void {
    void refresh()
  }

  onMounted(() => {
    void refresh()
    if (typeof window !== 'undefined') {
      window.addEventListener('resize', handleResize)
    }
  })

  onBeforeUnmount(() => {
    stopPlayback()
    if (typeof window !== 'undefined') {
      window.removeEventListener('resize', handleResize)
    }
  })

  return {
    viewportRef,
    contentRef,
    closed,
    display,
    rootClasses,
    ariaLabel,
    closeLabel,
    rolling,
    duration,
    loopPeriod,
    handleClose,
    replay,
    refresh,
  }
}
