import type { LhSxProps } from '@lh-ui/share/core/shared/sx'
import type { LhComponentSize } from '@lh-ui/share/core/shared/types'
import type { LhColorFormat } from '@lh-ui/share/core/color-picker'

export interface LhColorPickerProps {
  /** 颜色值（v-model；支持 hex / rgb() / rgba() 字符串） */
  value?: string
  /** 输出格式（hex 格式下 a<1 输出 8 位 #rrggbbaa） */
  format?: LhColorFormat
  /** 尺寸 */
  size?: LhComponentSize
  /** 禁用 */
  disabled?: boolean
  /** 显示透明度滑块 */
  showAlpha?: boolean
  /** 预设颜色列表（hex / rgb() 字符串） */
  predefine?: string[]
  /** 弹出层挂载目标（Vue2 无 Teleport；默认 body） */
  teleportTarget?: string | HTMLElement
  /** sx 快速布局属性 */
  sx?: LhSxProps
}
