import type { LhLinkType, LhLinkUnderline } from '@lh-ui/share/core/link'
import type { LhSxProps } from '@lh-ui/share/core/shared/sx'

export type { LhLinkType, LhLinkUnderline }

export interface LhLinkProps {
  /** 链接地址（disabled 时不渲染 href） */
  href?: string
  /** 目标窗口（如 _blank） */
  target?: string
  /** 链接语义类型 */
  type?: LhLinkType
  /** 下划线形态：always 常驻 / hover 悬停（默认）/ none 无 */
  underline?: LhLinkUnderline
  /** 禁用：灰化、不跳转、读屏播报不可用 */
  disabled?: boolean
  /** 当前页 / 当前位置标记（面包屑等场景，输出 aria-current） */
  current?: 'page' | 'location' | true
  /** sx 快速布局属性 */
  sx?: LhSxProps
}
