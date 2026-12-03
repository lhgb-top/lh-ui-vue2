import type { LhSxProps } from '@lh-ui/share/core/shared/sx'

/** Highlight Props（vue2 运行时声明镜像；跨文件 interface 红线走 PropType） */
export interface LhHighlightProps {
  /** 文本内容（必填） */
  content: string
  /** 关键词（字符串或数组；数组按长度降序去重，同位置取最长匹配） */
  keywords?: string | string[]
  /** 大小写敏感（默认 false：大小写归一匹配，原样输出命中文本） */
  caseSensitive?: boolean
  /** 追加到 mark 的类名 */
  highlightClass?: string
  /** mark 内联样式字符串 */
  highlightStyle?: string
  /** 内容最大长度（>0 时截断至该长度并追加 …，再切分） */
  maxLength?: number
  /** 无障碍名称（未传取内容前 40 字符摘要） */
  highlightLabel?: string
  /** sx 快速布局属性 */
  sx?: LhSxProps
}
