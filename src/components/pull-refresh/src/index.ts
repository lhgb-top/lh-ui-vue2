import { computed, onBeforeUnmount, ref, watch } from 'vue'
import {
  canPull,
  dampenPull,
  getPullRefreshAria,
  getPullRefreshClassNames,
  LH_PULL_REFRESH_HEAD_HEIGHT_DEFAULT,
  resolvePullState,
  shouldTriggerRefresh,
} from '@lh-ui/share/core/pull-refresh'
import { sxToStyle } from '@lh-ui/share/core/shared/sx'
import { t } from '../../../locale'
import type { LhPullRefreshProps } from './types'

export interface LhPullRefreshEmits {
  /** 到顶下拉过阈值后释放：进入 loading，使用方拉数据后置 modelValue=false */
  (e: 'update:modelValue', value: boolean): void
  (e: 'refresh'): void
}

/**
 * PullRefresh 组件 Composable（阻尼换算与状态机在 @lh-ui/share/core/pull-refresh）
 *
 * web 端 touch 手势：touchstart 记起点，touchmove 阻尼跟手（scrollTop 非 0
 * 让位滚动），touchend 过阈值触发 refresh；外部置 modelValue=false 进入
 * success 短暂提示后复位。
 */
export function useLhPullRefresh(
  props: LhPullRefreshProps,
  emit: LhPullRefreshEmits,
  rootRef: { value: HTMLElement | null },
) {
  const distance = ref(0)
  const success = ref(false)
  let startY = 0
  let active = false
  let successTimer: ReturnType<typeof setTimeout> | null = null

  const state = computed(() =>
    resolvePullState(props.modelValue, distance.value, props.headHeight ?? LH_PULL_REFRESH_HEAD_HEIGHT_DEFAULT, success.value),
  )

  const refreshClasses = computed(() => getPullRefreshClassNames(state.value))

  const sxStyle = computed(() => sxToStyle(props.sx ?? {}))

  const refreshAria = computed(() => getPullRefreshAria({ state: state.value }))

  const headStyle = computed(() => {
    const stuck = state.value === 'loading' || state.value === 'success'
    const d = stuck ? (props.headHeight ?? LH_PULL_REFRESH_HEAD_HEIGHT_DEFAULT) : distance.value
    return { height: `${Math.max(0, d)}px` }
  })

  const contentStyle = computed(() => {
    const stuck = state.value === 'loading' || state.value === 'success'
    const d = stuck ? (props.headHeight ?? LH_PULL_REFRESH_HEAD_HEIGHT_DEFAULT) : distance.value
    return { transform: `translateY(${Math.max(0, d)}px)` }
  })

  const headText = computed(() => {
    if (state.value === 'loading') return props.loadingText || t('pullRefresh.loading', '正在刷新…')
    if (state.value === 'success') return props.successText || t('pullRefresh.success', '刷新成功')
    if (state.value === 'loosing') return props.loosingText || t('pullRefresh.loosing', '释放即可刷新')
    return props.pullingText || t('pullRefresh.pulling', '下拉即可刷新')
  })

  function clearSuccessTimer(): void {
    if (successTimer !== null) {
      clearTimeout(successTimer)
      successTimer = null
    }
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

  function currentScrollTop(): number {
    const parent = findScrollParent()
    if (parent === window) return window.scrollY
    return (parent as HTMLElement).scrollTop
  }

  function onTouchStart(event: TouchEvent): void {
    if (props.disabled || props.modelValue) return
    active = true
    startY = event.touches[0].clientY
  }

  function onTouchMove(event: TouchEvent): void {
    if (!active || props.disabled || props.modelValue) return
    if (!canPull(currentScrollTop())) {
      active = false
      distance.value = 0
      return
    }
    const delta = event.touches[0].clientY - startY
    if (delta <= 0) {
      distance.value = 0
      return
    }
    distance.value = dampenPull(delta, props.headHeight ?? LH_PULL_REFRESH_HEAD_HEIGHT_DEFAULT)
  }

  function onTouchEnd(): void {
    if (!active || props.disabled || props.modelValue) return
    active = false
    if (shouldTriggerRefresh(props.modelValue, distance.value, props.headHeight ?? LH_PULL_REFRESH_HEAD_HEIGHT_DEFAULT)) {
      distance.value = 0
      emit('update:modelValue', true)
      emit('refresh')
    } else {
      distance.value = 0
    }
  }

  watch(
    () => props.modelValue,
    (val, old) => {
      if (!val && old) {
        success.value = true
        clearSuccessTimer()
        successTimer = setTimeout(() => {
          success.value = false
        }, 500)
      }
    },
  )

  onBeforeUnmount(() => {
    clearSuccessTimer()
  })

  return {
    state,
    refreshClasses,
    sxStyle,
    refreshAria,
    headStyle,
    contentStyle,
    headText,
    onTouchStart,
    onTouchMove,
    onTouchEnd,
  }
}
