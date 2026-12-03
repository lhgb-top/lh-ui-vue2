import { computed, nextTick, onMounted, ref, watch } from 'vue'
import {
  clampTabbarIndex,
  formatTabbarBadge,
  getTabbarClassNames,
  getTabbarItemAria,
  getTabbarItemClassNames,
  normalizeTabbarItems,
  resolveTabbarProps,
  tabbarPlaceholderHeight,
} from '@lh-ui/share/core/tabbar'
import type { LhTabbarEmits, LhTabbarProps } from './types'

/**
 * Tabbar 组件 Composable（纯逻辑在 @lh-ui/share/core/tabbar）
 *
 * 本端只做四件事：
 *   - items 归一 + 激活下标钳制（modelValue 受控，越界归零/钳到末项）
 *   - 角标格式化（formatTabbarBadge 的 'dot' / '99+' / 数字 / '' 由模板分支消费）
 *   - 点击转发：启用项抛 update:modelValue + select（禁用项静默）
 *   - fixed + placeholder 时按实测量高度渲染占位元素（防文档流塌陷）
 * 不集成路由（DEV-F1 先例）：切换语义全部经 select 抛给业务侧。
 */
export function useLhTabbar(props: LhTabbarProps, emit: LhTabbarEmits) {
  const rootRef = ref<HTMLElement | null>(null)
  /** 实测根高度（jsdom 等 0 宽环境为 0，占位元素仍渲染但高度 0） */
  const measuredHeight = ref(0)

  /** props 默认值补齐（fixed / placeholder / safeAreaInsetBottom 默认均 true） */
  const resolved = computed(() => resolveTabbarProps(props))

  /** items 安全获取（过滤 null/undefined 项） */
  const normalized = computed(() => normalizeTabbarItems(props.items))

  /** 激活下标钳制（越界 / 负值 / 非整数归零；空列表归零） */
  const activeIndex = computed(() => clampTabbarIndex(props.modelValue, normalized.value.length))

  /** 项级类名（active / disabled 修饰） */
  const itemClasses = computed(() =>
    normalized.value.map((item, index) =>
      getTabbarItemClassNames({
        active: index === activeIndex.value,
        disabled: item.disabled === true,
      }),
    ),
  )

  /** 项级无障碍标签：默认「{text}，第 n 项」，激活项追加「当前」 */
  const itemAria = computed(() =>
    normalized.value.map((item, index) =>
      getTabbarItemAria(item, index, index === activeIndex.value),
    ),
  )

  /** 项级角标文本（'dot' → 模板画圆点；'' → 不渲染） */
  const itemBadges = computed(() =>
    normalized.value.map((item) => formatTabbarBadge(item.badge, item.dot)),
  )

  /** 项级图标名：激活态优先 activeIcon，回退 icon */
  const itemIcons = computed(() =>
    normalized.value.map((item, index) => {
      if (index === activeIndex.value) return item.activeIcon ?? item.icon
      return item.icon
    }),
  )

  /** 根类名：lh-tabbar + --fixed + --safe-area */
  const rootClasses = computed(() =>
    getTabbarClassNames({
      fixed: resolved.value.fixed,
      safeAreaInsetBottom: resolved.value.safeAreaInsetBottom,
    }),
  )

  /** 无障碍名称（label 可覆盖默认「底部标签栏」文案；core 未收口根级 aria） */
  const ariaLabel = computed(() => props.label ?? '底部标签栏')

  /** 占位高度：非 fixed 或 placeholder=false → 0（无需占位） */
  const placeholderHeight = computed(() =>
    tabbarPlaceholderHeight(resolved.value.fixed, resolved.value.placeholder, measuredHeight.value),
  )

  /** 是否需要渲染占位元素（jsdom 下高度为 0 仍渲染，便于测试断言） */
  const showPlaceholder = computed(() => resolved.value.fixed && resolved.value.placeholder)

  /** 点击项：禁用项静默；启用项抛 update:modelValue + select（下标即切换语义） */
  function onItemClick(index: number): void {
    const item = normalized.value[index]
    if (!item || item.disabled === true) return
    if (index === activeIndex.value) return
    emit('update:modelValue', index)
    emit('select', index)
  }

  /** 实测根元素高度（占位元素防塌陷用） */
  function measureHeight(): void {
    if (rootRef.value) measuredHeight.value = rootRef.value.offsetHeight
  }

  onMounted(() => {
    measureHeight()
  })

  // items 增删或激活项变化都可能改变根高度，下一帧重测
  watch(
    () => [normalized.value.length, activeIndex.value] as const,
    () => {
      void nextTick(measureHeight)
    },
  )

  return {
    rootRef,
    normalized,
    activeIndex,
    itemClasses,
    itemAria,
    itemBadges,
    itemIcons,
    rootClasses,
    ariaLabel,
    placeholderHeight,
    showPlaceholder,
    onItemClick,
  }
}

