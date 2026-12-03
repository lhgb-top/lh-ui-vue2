import type { LhSxProps } from '@lh-ui/share/core/shared/sx'

export interface LhCarouselProps {
  /** 当前页序号（受控 v-model；不传则非受控自走） */
  modelValue?: number
  /** 自动轮播间隔 ms（0 / 不传 = 不自动） */
  autoplay?: number
  /** 循环回绕 */
  loop?: boolean
  /** 指示器形态：dots 圆点 / none 不渲染 */
  indicator?: 'dots' | 'none'
  /** 指示器位置：bottom 文档流 / overlay 叠加内容上 */
  indicatorPosition?: 'bottom' | 'overlay'
  /** 高度 px（默认 200） */
  height?: number
  /** 显示左右箭头（桌面端） */
  showArrow?: boolean
  /** 禁用（灰化并停用自动轮播与手势） */
  disabled?: boolean
  /** 无障碍名称（未传取页码播报文案） */
  ariaLabel?: string
  /** sx 快速布局属性 */
  sx?: LhSxProps
}
