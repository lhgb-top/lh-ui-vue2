import { computed } from 'vue'
import {
  countHighlightHits,
  getHighlightAria,
  getHighlightClassNames,
  splitByKeywords,
} from '@lh-ui/share/core/highlight'
import { sxToStyle } from '@lh-ui/share/core/shared/sx'
import type { LhHighlightProps } from './types'

/**
 * Highlight 组件 Composable（关键词切分在 @lh-ui/share/core/highlight）
 *
 * 对应 plus 的 packages/components/highlight/src/index.vue 的 <script setup>。
 * 视图化只做两件事：切分段循环渲染（命中段 <mark>）、根类名随命中态切换
 * （整段无命中时加 --plain 修饰）。匹配语义（大小写归一、最长匹配、
 * 转义元字符、非重叠扫描）全部在 share 纯逻辑里。
 */
export function useLhHighlight(props: LhHighlightProps) {
  /** 切分段：普通文本与命中关键词交替（maxLength 截断在切分前完成） */
  const segments = computed(() =>
    splitByKeywords(props.content ?? '', props.keywords, {
      caseSensitive: props.caseSensitive,
      maxLength: props.maxLength,
    }),
  )

  /** 命中段数（无命中时根加 --plain 修饰） */
  const hitCount = computed(() => countHighlightHits(segments.value))

  const rootClasses = computed(() =>
    getHighlightClassNames({ hasHits: hitCount.value > 0 }),
  )

  const sxStyle = computed(() => sxToStyle(props.sx ?? {}))

  const ariaLabel = computed(() => getHighlightAria(props.highlightLabel, props.content))

  return {
    segments,
    hitCount,
    rootClasses,
    sxStyle,
    ariaLabel,
  }
}
