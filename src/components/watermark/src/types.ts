import type { LhSxProps } from '@lh-ui/share/core/shared/sx'

/** Watermark Props（vue2 运行时声明镜像；跨文件 interface 红线走 PropType） */
export interface LhWatermarkProps {
  content?: string
  image?: string
  opacity?: number
  rotate?: number
  gapX?: number
  gapY?: number
  fontSize?: number
  fontColor?: string
  zIndex?: number
  fullscreen?: boolean
  disabled?: boolean
  sx?: LhSxProps
}
