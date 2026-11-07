import type { LhSxProps } from '@lh-ui/share/core/shared/sx'
import type { LhResultStatus } from '@lh-ui/share/core/result'

export interface LhResultProps {
  /** 结果状态（决定图标与配色，默认 info） */
  status?: LhResultStatus
  /** 标题 */
  title?: string
  /** 副标题描述 */
  subtitle?: string
  /** 自定义图标名（覆盖状态默认图标，如 'refresh'） */
  icon?: string
  /** sx 快速布局属性 */
  sx?: LhSxProps
}
