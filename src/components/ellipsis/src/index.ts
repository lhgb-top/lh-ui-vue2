import { computed, ref } from 'vue'
import {
  getEllipsisAria,
  getEllipsisClassNames,
  getEllipsisClampStyle,
  normalizeEllipsisPosition,
  resolveEllipsisExpanded,
  truncateMiddle,
} from '@lh-ui/share/core/ellipsis'
import { sxToStyle } from '@lh-ui/share/core/shared/sx'
import { t } from '../../../locale'
import type { LhEllipsisProps } from './types'

export interface LhEllipsisEmits {
  (e: 'update:expanded', value: boolean): void
  (e: 'change', expanded: boolean): void
  (e: 'clickAction'): void
}

/**
 * Ellipsis 组件 Composable（截断与状态换算在 @lh-ui/share/core/ellipsis）
 *
 * 对应 plus 的 packages/components/ellipsis/src/index.vue 的 <script setup>。
 * middle 位置走 JS 截断（首尾 8 字符），end 位置走 CSS line-clamp（WXSS /
  ACSS 均支持；类名与 CSS 变量由 share styles 驱动）。
 */
export function useLhEllipsis(props: LhEllipsisProps, emit: LhEllipsisEmits) {
  /** 非受控内部展开态 */
  const internal = ref(false)
  const isExpanded = computed(() => resolveEllipsisExpanded(props.expanded, internal.value))

  const position = computed(() => normalizeEllipsisPosition(props.position))

  const rootClasses = computed(() =>
    getEllipsisClassNames({ position: position.value, expanded: isExpanded.value }),
  )
  const clampStyle = computed(() =>
    getEllipsisClampStyle({ position: position.value, rows: props.rows }),
  )
  const sxStyle = computed(() => sxToStyle(props.sx ?? {}))

  const displayText = computed(() => {
    if (position.value !== 'middle' || isExpanded.value) return props.content ?? ''
    return truncateMiddle(props.content ?? '', 8, 8)
  })

  const actionLabel = computed(() => {
    if (props.actionText) return props.actionText
    return isExpanded.value ? t('ellipsis.collapse', '收起') : t('ellipsis.expand', '展开')
  })

  const ariaLabel = computed(() => getEllipsisAria(props.ellipsisLabel, props.content))

  function onActionClick(): void {
    const next = !isExpanded.value
    internal.value = next
    emit('update:expanded', next)
    emit('change', next)
    emit('clickAction')
  }

  return {
    isExpanded,
    rootClasses,
    clampStyle,
    sxStyle,
    displayText,
    actionLabel,
    ariaLabel,
    onActionClick,
  }
}
