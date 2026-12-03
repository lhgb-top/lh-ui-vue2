import type { LhSxProps } from '@lh-ui/share/core/shared/sx'
import type { LhEllipsisPosition } from '@lh-ui/share/core/ellipsis'

/** Ellipsis Props（vue2 运行时声明镜像；跨文件 interface 红线走 PropType） */
export interface LhEllipsisProps {
  content?: string
  rows?: number
  expandable?: boolean
  expanded?: boolean
  actionText?: string
  position?: LhEllipsisPosition
  ellipsisLabel?: string
  sx?: LhSxProps
}
