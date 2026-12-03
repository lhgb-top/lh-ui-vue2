import { computed } from 'vue'
import {
  getNavbarAria,
  getNavbarClassNames,
  hasNavbarLeft,
  hasNavbarRight,
  resolveNavbarProps,
} from '@lh-ui/share/core/navbar'
import { t } from '../../../locale'
import type { LhNavbarEmits, LhNavbarProps } from './types'

/**
 * Navbar 组件 Composable（纯逻辑在 @lh-ui/share/core/navbar）
 *
 * 本端只做三件事：存在性判定（hasNavbarLeft/Right）驱动左右槽回退渲染、
 * 类名（fixed/bordered 修饰）与无障碍标签换算、左右按钮点击转发。
 * fixed/placeholder 的占位几何（44px 令牌级常量在 share styles 里声明）
 * 由 placeholder 兄弟元素按 resolveNavbarProps 的合成值落地。
 */
export function useLhNavbar(props: LhNavbarProps, emit: LhNavbarEmits) {
  /** props 默认值补齐（bordered 默认 true、placeholder 默认跟随 fixed） */
  const resolved = computed(() => resolveNavbarProps(props))

  /** 左侧是否渲染（文字/图标任一即渲染；槽传入时始终渲染容器） */
  const hasLeft = computed(() => hasNavbarLeft(props))

  /** 右侧是否渲染 */
  const hasRight = computed(() => hasNavbarRight(props))

  /** 根类名：lh-navbar + fixed/bordered 修饰 */
  const rootClasses = computed(() =>
    getNavbarClassNames({ fixed: resolved.value.fixed, bordered: resolved.value.bordered }),
  )

  /** fixed 时是否渲染占位元素（防文档流塌陷） */
  const showPlaceholder = computed(() => resolved.value.fixed && resolved.value.placeholder)

  /** 无障碍名称（label 可覆盖默认标识） */
  const ariaLabel = computed(() => getNavbarAria(props.label))

  /** 左侧按钮无障碍名称：有文字用文字，纯图标走本地化「返回」文案 */
  const leftBtnLabel = computed(() => props.leftText ?? t('ariaLabels.back', '返回'))

  /** 右侧按钮无障碍名称：有文字用文字，纯图标用通用「更多」兜底（locales 无对应键，直取默认） */
  const rightBtnLabel = computed(() => props.rightText ?? '更多')

  function handleLeftClick(): void {
    emit('left-click')
  }

  function handleRightClick(): void {
    emit('right-click')
  }

  return {
    resolved,
    hasLeft,
    hasRight,
    rootClasses,
    showPlaceholder,
    ariaLabel,
    leftBtnLabel,
    rightBtnLabel,
    handleLeftClick,
    handleRightClick,
  }
}
