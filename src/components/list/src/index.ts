import { computed, onBeforeUnmount, onMounted, watch } from 'vue'
import {
  getListAria,
  getListClassNames,
  resolveListShowEmpty,
  resolveListState,
  shouldListLoadMore,
} from '@lh-ui/share/core/list'
import { sxToStyle } from '@lh-ui/share/core/shared/sx'
import { t } from '../../../locale'
import type { LhListProps } from './types'

export interface LhListEmits {
  /** 触底（使用方拉数据后改 loading / finished） */
  (e: 'load'): void
  /** 重试点击回写（error 受控清零；清零后重新触底检查） */
  (e: 'update:error', value: boolean): void
}

/**
 * List 组件 Composable（触底判定与状态机在 @lh-ui/share/core/list）
 *
 * web 端自动探测最近可滚动祖先（无则 window），rAF 节流一帧一查；
 * loading 指示由模板复用 spinner；error 底部重试入口回写 update:error 并重发 load。
 */
export function useLhList(
  props: LhListProps,
  emit: LhListEmits,
  slots: { default?: () => unknown[] },
  rootRef: { value: HTMLElement | null },
) {
  const state = computed(() =>
    resolveListState({ loading: props.loading, finished: props.finished, error: props.error }),
  )

  const listClasses = computed(() => getListClassNames(state.value))

  const sxStyle = computed(() => sxToStyle(props.sx ?? {}))

  const listAria = computed(() => getListAria({ label: props.ariaLabel, state: state.value }))

  /** 内容有无：默认插槽子节点数（无插槽 = 空内容） */
  const hasContent = computed<boolean | null>(() => {
    const children = slots.default?.()
    return children ? children.length > 0 : false
  })

  const showEmpty = computed(() =>
    resolveListShowEmpty(state.value, props.emptyText, hasContent.value),
  )

  const finishedText = computed(() => t('list.finished', '没有更多了'))
  const errorText = computed(() => t('list.error', '加载失败，点击重试'))

  // ── 触底检查（最近滚动容器 / window 兜底；core shouldListLoadMore 驱动） ──
  let scrollParent: HTMLElement | Window | null = null
  let pending = false

  /** 容器度量（window 时取文档滚动指标） */
  function containerRects(): { scrollTop: number; clientHeight: number; scrollHeight: number } | null {
    if (!scrollParent) return null
    if (scrollParent === window) {
      const doc = document.scrollingElement ?? document.documentElement
      return {
        scrollTop: window.scrollY,
        clientHeight: window.innerHeight,
        scrollHeight: doc.scrollHeight,
      }
    }
    const c = scrollParent as HTMLElement
    return { scrollTop: c.scrollTop, clientHeight: c.clientHeight, scrollHeight: c.scrollHeight }
  }

  function check(): void {
    const rects = containerRects()
    if (!rects) return
    if (shouldListLoadMore(state.value, rects, props.offset ?? 100)) emit('load')
  }

  /** 滚动事件 rAF 节流（一帧最多一次检查） */
  function onScroll(): void {
    if (pending) return
    pending = true
    requestAnimationFrame(() => {
      pending = false
      check()
    })
  }

  /** 向上找最近的可滚动祖先（overflowY auto / scroll），无则回落 window */
  function findScrollParent(): HTMLElement | Window | null {
    let node: HTMLElement | null = rootRef.value?.parentElement ?? null
    while (node && node !== document.body) {
      const overflowY = getComputedStyle(node).overflowY
      if (overflowY === 'auto' || overflowY === 'scroll') return node
      node = node.parentElement
    }
    return window
  }

  /** error 重试：清零受控标记并直接重发 load（使用方拉数据后自行改 loading） */
  function retry(): void {
    emit('update:error', false)
    emit('load')
  }

  function startListening(): void {
    if (!scrollParent) return
    ;(scrollParent as HTMLElement).addEventListener('scroll', onScroll, { passive: true })
  }

  function stopListening(): void {
    if (!scrollParent) return
    ;(scrollParent as HTMLElement).removeEventListener('scroll', onScroll)
  }

  onMounted(() => {
    scrollParent = findScrollParent()
    startListening()
    if (props.immediateCheck !== false) check()
  })

  onBeforeUnmount(stopListening)

  watch(
    () => [props.loading, props.error, props.offset],
    () => {
      // loading 结束 / error 清零后补一次检查（数据未满一屏的场景）
      check()
    },
  )

  return {
    state,
    listClasses,
    sxStyle,
    listAria,
    showEmpty,
    finishedText,
    errorText,
    retry,
  }
}
