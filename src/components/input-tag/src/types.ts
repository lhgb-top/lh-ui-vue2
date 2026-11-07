import type { LhSxProps } from '@lh-ui/share/core/shared/sx'
import type { LhInputTagTrigger } from '@lh-ui/share/core/input-tag'

export interface LhInputTagProps {
  /** 标签列表（v-model） */
  value?: string[]
  /** 提交标签的触发键 */
  trigger?: LhInputTagTrigger
  /** 标签上限（非正数表示不限制） */
  max?: number
  /** 允许重复标签 */
  allowDuplicate?: boolean
  /** 禁用 */
  disabled?: boolean
  /** 只读（不生成标签、不响应删除键、不渲染输入框） */
  readonly?: boolean
  /** 占位文本 */
  placeholder?: string
  /** sx 快速布局属性 */
  sx?: LhSxProps
}
