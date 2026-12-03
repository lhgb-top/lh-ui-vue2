import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import {
  getIndexBarAria,
  getIndexBarClassNames,
  getIndexBarItemClassNames,
  hitIndexBar,
  isActiveIndex,
  LH_INDEX_BAR_STICKY_OFFSET_DEFAULT,
  normalizeIndexList,
  resolveActiveIndex,
  type LhIndexBarGroupOffset,
} from '@lh-ui/share/core/index-bar'
import { sxToStyle } from '@lh-ui/share/core/shared/sx'
import type { LhIndexBarProps } from './types'

export interface LhIndexBarEmits {
  (e: 'select', index: string): void
}

/**
 * IndexBar 组件 Composable（scroll-spy 与触摸换算在 @lh-ui/share/core/index-bar）
 *
 * web 端 DOM 胶水：内容区滚动时度量各分组锚点偏移换算激活项；侧栏
 * 点击 / 触摸滚动到锚点并 emit select。
 */
export function useLhIndexBar(
  props: LhIndexBarProps,
  emit: LhIndexBarEmits,
  refs: {
    contentRef: { value: HTMLDivElement | null }
    sidebarRef: { value: HTMLDivElement | null }
  },
) {
  const active = ref('')
  const toastVisible = ref(false)
  const toastIndex = ref('')

  const list = computed(() => normalizeIndexList(props.indexList ?? undefined))
  const barClasses = computed(() =>
    getIndexBarClassNames({ sticky: props.sticky ?? true, active: active.value !== '' }),
  )
  const sxStyle = computed(() => sxToStyle(props.sx ?? {}))
  const barAria = computed(() => ({
    role: 'navigation',
    'aria-label': getIndexBarAria(),
  }))

  /** 测量各分组锚点相对滚动内容顶部的偏移（按 offset 升序） */
  function measureGroups(): LhIndexBarGroupOffset[] {
    const content = refs.contentRef.value
    if (!content) return []
    const cRect = content.getBoundingClientRect()
    const groups: LhIndexBarGroupOffset[] = []
    content.querySelectorAll<HTMLElement>('[data-lh-index-anchor]').forEach((el) => {
      const key = el.getAttribute('data-lh-index-anchor') || ''
      if (!key) return
      groups.push({ index: key, offset: el.getBoundingClientRect().top - cRect.top + content.scrollTop })
    })
    return groups.sort((a, b) => a.offset - b.offset)
  }

  function getItemClasses(key: string): string[] {
    return getIndexBarItemClassNames(isActiveIndex(active.value, key))
  }

  function getItemStyle(key: string): Record<string, string> {
    if (props.highlightColor && isActiveIndex(active.value, key)) return { color: props.highlightColor }
    return {}
  }

  function syncActive(): void {
    const content = refs.contentRef.value
    if (!content) return
    active.value = resolveActiveIndex(measureGroups(), content.scrollTop, props.stickyOffsetTop ?? LH_INDEX_BAR_STICKY_OFFSET_DEFAULT)
  }

  function onScroll(): void {
    syncActive()
  }

  /** 滚动到指定索引的分组锚点 */
  function scrollToIndex(key: string): void {
    const content = refs.contentRef.value
    if (!content) return
    const target = measureGroups().find((g) => g.index === key)
    if (target) content.scrollTop = target.offset
    active.value = key
  }

  function onSelect(key: string): void {
    scrollToIndex(key)
    emit('select', key)
  }

  function hitFromTouch(event: TouchEvent): string | null {
    const sidebar = refs.sidebarRef.value
    if (!sidebar || !event.touches.length) return null
    return hitIndexBar(list.value, event.touches[0].clientY, sidebar.getBoundingClientRect())
  }

  function onTouchStart(event: TouchEvent): void {
    const hit = hitFromTouch(event)
    if (hit === null) return
    toastVisible.value = true
    toastIndex.value = hit
    scrollToIndex(hit)
    emit('select', hit)
  }

  function onTouchMove(event: TouchEvent): void {
    const hit = hitFromTouch(event)
    if (hit === null) return
    if (toastIndex.value !== hit) {
      toastIndex.value = hit
      scrollToIndex(hit)
      emit('select', hit)
    }
  }

  function onTouchEnd(): void {
    toastVisible.value = false
  }

  watch(
    () => props.indexList,
    () => {
      void nextTick(syncActive)
    },
    { deep: true },
  )

  onBeforeUnmount(() => {
    toastVisible.value = false
  })

  return {
    active,
    list,
    barClasses,
    sxStyle,
    barAria,
    toastVisible,
    toastIndex,
    getItemClasses,
    getItemStyle,
    onScroll,
    onSelect,
    onTouchStart,
    onTouchMove,
    onTouchEnd,
    syncActive,
    scrollToIndex,
  }
}
