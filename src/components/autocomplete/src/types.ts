import type { LhAutocompleteOption } from '@lh-ui/share/core/autocomplete'
import type { LhSxProps } from '@lh-ui/share/core/shared/sx'

export type { LhAutocompleteOption }

export interface LhAutocompleteProps {
  /** 输入值（受控 v-model） */
  modelValue?: string
  /** 建议选项 */
  options?: LhAutocompleteOption[]
  /** 大小写敏感匹配 */
  caseSensitive?: boolean
  /** 去除查询串首尾空白后再匹配（默认 true） */
  trim?: boolean
  /** 占位提示 */
  placeholder?: string
  /** 禁用 */
  disabled?: boolean
  /** 聚焦时是否直接展开建议面板（默认 true） */
  openOnFocus?: boolean
  /** 无障碍名称（未传时取语言包 autocomplete.label） */
  ariaLabel?: string
  /** sx 快速布局属性 */
  sx?: LhSxProps
}
