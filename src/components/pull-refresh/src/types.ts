import type { LhSxProps } from '@lh-ui/share/core/shared'

export interface LhPullRefreshProps {
  /** 刷新中（受控，v-model）：使用方拉到数据完成后置 false 结束刷新 */
  modelValue?: boolean
  /** 头部高度 / 触发阈值 px（默认 50） */
  headHeight?: number
  /** 下拉提示文案（未传走语言包 pullRefresh.pulling） */
  pullingText?: string
  /** 释放提示文案（未传走语言包 pullRefresh.loosing） */
  loosingText?: string
  /** 刷新中提示文案（未传走语言包 pullRefresh.loading） */
  loadingText?: string
  /** 成功提示文案（未传走语言包 pullRefresh.success） */
  successText?: string
  /** 禁用下拉 */
  disabled?: boolean
  /** sx 快速布局属性 */
  sx?: LhSxProps
}
