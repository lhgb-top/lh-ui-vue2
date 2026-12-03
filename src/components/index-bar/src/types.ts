import type { LhSxProps } from '@lh-ui/share/core/shared/sx'

/** IndexBar Props（vue2 运行时声明镜像；跨文件 interface 红线走 PropType） */
export interface LhIndexBarProps {
  indexList?: string[]
  sticky?: boolean
  stickyOffsetTop?: number
  highlightColor?: string
  sx?: LhSxProps
}

export interface LhIndexBarGroupProps {
  /** 分组索引键（如 A） */
  index: string
  sx?: LhSxProps
}

export interface LhIndexBarItemProps {
  disabled?: boolean
  sx?: LhSxProps
}

/** 父子件注入键 */
export const LH_INDEX_BAR_ACTIVE_KEY = 'lhIndexBarActive'
export const LH_INDEX_BAR_HIGHLIGHT_KEY = 'lhIndexBarHighlightColor'
