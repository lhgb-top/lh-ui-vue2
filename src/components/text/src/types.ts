import type { LhTextLevel, LhTextType } from '@lh-ui/share/core/text'
import type { LhSxProps } from '@lh-ui/share/core/shared/sx'

export type { LhTextLevel, LhTextType }

export interface LhTextProps {
  /** 标题级别与段落形态：h1~h6 标题、p 正文（默认）、caption 行内小字 */
  level?: LhTextLevel
  /** 语义色：default 常规、secondary 次要、其余为状态色 */
  type?: LhTextType
  /** 加粗 */
  strong?: boolean
  /** 斜体 */
  italic?: boolean
  /** 下划线 */
  underline?: boolean
  /** 标记高亮 */
  mark?: boolean
  /** 代码风格 */
  code?: boolean
  /** 省略：true 单行省略，数字按行数截断（上限 10） */
  ellipsis?: boolean | number
  /** 追加复制按钮，点击写入剪贴板并短暂切换为「已复制」 */
  copyable?: boolean
  /** 复制按钮的无障碍名称（未传时取语言包 text.copy / text.copied） */
  copyLabel?: string
  /** 禁用：文本灰化、不复制 */
  disabled?: boolean
  /** 自定义渲染标签（默认按 level） */
  tag?: string
  /** sx 快速布局属性 */
  sx?: LhSxProps
}
