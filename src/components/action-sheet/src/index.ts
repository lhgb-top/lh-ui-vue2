import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import {
  canCloseActionSheet,
  getActionSheetAria,
  getActionSheetClassNames,
  getActionSheetItemClassNames,
  groupActionSheetItems,
  isActionSheetItemEnabled,
  normalizeActionSheetItems,
  resolveActionSheetProps,
  showActionSheetCancel,
} from '@lh-ui/share/core/action-sheet'
import { isEscapeKey } from '@lh-ui/share/core/shared/keyboard'
import { lockScrollTarget, unlockScrollTarget } from '@lh-ui/share/core/shared/scroll-lock'
import { useLhOverlayStack } from '../../../composables'
import { t } from '../../../locale'
import type { LhActionSheetEmits, LhActionSheetProps } from './types'
import type { LhActionSheetItem } from '@lh-ui/share/core/action-sheet'

/** 面板与遮罩之间的 z-index 差（面板本体 1150 由 share styles 声明） */
const LH_ACTION_SHEET_MASK_Z_INDEX = 1149

/**
 * ActionSheet 组件 Composable（纯逻辑在 @lh-ui/share/core/action-sheet）
 *
 * 显隐与弹层栈复用本仓 overlay 体系（同 dialog）：
 *   - useLhOverlayStack 登记/出栈，多弹层叠加时 Esc 只关栈顶
 *   - lockScrollTarget / unlockScrollTarget 共享 body 滚动锁引用计数
 *   - Vue2 无 Teleport（红线 #4）：host 根元素 mounted 时挂到 body
 * 面板常驻 DOM，显隐由 lh-action-sheet--visible 类驱动 share styles 的
 * translateY 过渡（core getActionSheetClassNames 的 visible 即为此设计）。
 */
export function useLhActionSheet(props: LhActionSheetProps, emit: LhActionSheetEmits) {
  const rootRef = ref<HTMLElement | null>(null)
  const isVisible = ref(props.modelValue ?? false)
  /** 弹层打开顺序栈：多弹层叠加时 Esc 只关栈顶（与 Dialog / Drawer 共用同一套栈） */
  const overlay = useLhOverlayStack()

  /** props 默认值补齐（closeOnClickMask / safeAreaInsetBottom 默认均 true） */
  const resolved = computed(() => resolveActionSheetProps(props))

  /** items 安全获取（过滤 null/undefined 项） */
  const normalized = computed(() => normalizeActionSheetItems(props.items))

  /** 按相邻 group 划分为二维组（组间分隔线由 __group + __group 选择器画） */
  const groups = computed(() => groupActionSheetItems(normalized.value))

  /** 各组在扁平列表中的起始下标（模板渲染二维组时还原全局下标，select 抛全列表序号） */
  const groupOffsets = computed(() => {
    const offsets: number[] = []
    let acc = 0
    for (const group of groups.value) {
      offsets.push(acc)
      acc += group.length
    }
    return offsets
  })

  /** 取消按钮是否渲染：显式空串隐藏，否则渲染（文案走本地化兜底） */
  const cancelVisible = computed(() => showActionSheetCancel(props.cancelText))

  /** 取消按钮文案：显式传入优先，未传走 locales 的 ariaLabels.cancel */
  const cancelLabel = computed(() => props.cancelText ?? t('ariaLabels.cancel', '取消'))

  /** 根类名：lh-action-sheet + --visible + --safe-area */
  const rootClasses = computed(() =>
    getActionSheetClassNames({
      visible: isVisible.value,
      safeAreaInsetBottom: resolved.value.safeAreaInsetBottom,
    }),
  )

  /** 无障碍名称：label 扩展优先，标题次之，回退本地化「动作面板」文案 */
  const ariaLabel = computed(() =>
    getActionSheetAria(props.label ?? props.title ?? t('ariaLabels.actionSheet', '动作面板')),
  )

  /** 遮罩样式（share styles 未声明动作面板遮罩，本端按令牌兜底内联声明） */
  const maskStyle = computed(() => ({
    position: 'fixed',
    top: '0',
    left: '0',
    right: '0',
    bottom: '0',
    zIndex: String(LH_ACTION_SHEET_MASK_Z_INDEX),
    backgroundColor: 'var(--lh-bg-color-overlay, rgba(26, 26, 26, 0.4))',
  }))

  /** 项级类名（disabled / danger 修饰） */
  function itemClasses(item: LhActionSheetItem): string[] {
    return getActionSheetItemClassNames(item)
  }

  /** 项级文字色（显式 color 且非 danger 约定时内联落地；danger 走类名） */
  function itemStyle(item: LhActionSheetItem): Record<string, string> {
    if (item.color && item.color !== 'danger') return { color: item.color }
    return {}
  }

  /** 点击项：禁用项不触发（core isActionSheetItemEnabled）；启用项抛 select 后关闭 */
  function onItemClick(item: LhActionSheetItem, index: number): void {
    if (!isActionSheetItemEnabled(item)) return
    emit('select', index)
    close()
  }

  /** 取消按钮：抛 cancel 后关闭（core 未强制取消必关，本端按通行口径关闭） */
  function onCancelClick(): void {
    emit('cancel')
    close()
  }

  /** 点击遮罩：仅 closeOnClickMask 时允许（core canCloseActionSheet） */
  function handleMaskClick(): void {
    if (
      canCloseActionSheet({ closeOnClickMask: resolved.value.closeOnClickMask }, 'maskClick')
    ) {
      close()
    }
  }

  /** 打开面板：登记弹层栈 + 锁定 body 滚动 */
  function open(): void {
    overlay.register()
    lockScrollTarget(document.body)
  }

  /** 关闭面板：出栈 + 解锁 + 抛 update:modelValue（.sync / v-model 回流） */
  function close(): void {
    if (!isVisible.value) return
    isVisible.value = false
    overlay.unregister()
    unlockScrollTarget(document.body)
    emit('update:modelValue', false)
  }

  /** 键盘 Esc：仅栈顶响应（core canCloseActionSheet 对 escape 恒允许） */
  function handleKeyDown(e: KeyboardEvent): void {
    if (!isVisible.value || !overlay.isTopmost()) return
    if (isEscapeKey(e) && canCloseActionSheet(resolved.value, 'escape')) close()
  }

  // 同步外部 modelValue（.sync / v-model 受控回流）
  watch(
    () => props.modelValue,
    (val) => {
      if (val === undefined) return
      if (val && !isVisible.value) {
        isVisible.value = true
        open()
      } else if (!val && isVisible.value) {
        close()
      }
    },
  )

  onMounted(() => {
    if (typeof document !== 'undefined') {
      document.addEventListener('keydown', handleKeyDown)
    }
    if (isVisible.value) {
      // 初始 modelValue=true：watch 不会触发，补上栈登记与滚动锁（对齐 Dialog）
      open()
    }
    // Vue2 无 Teleport（红线 #4）：mounted 时把 host 根元素挂到 body
    if (rootRef.value && rootRef.value.parentElement !== document.body) {
      document.body.appendChild(rootRef.value)
    }
  })

  onBeforeUnmount(() => {
    if (typeof document !== 'undefined') {
      document.removeEventListener('keydown', handleKeyDown)
    }
    overlay.unregister()
    unlockScrollTarget(document.body)
  })

  return {
    rootRef,
    isVisible,
    normalized,
    groups,
    groupOffsets,
    cancelVisible,
    cancelLabel,
    rootClasses,
    ariaLabel,
    maskStyle,
    itemClasses,
    itemStyle,
    onItemClick,
    onCancelClick,
    handleMaskClick,
    open,
    close,
  }
}
