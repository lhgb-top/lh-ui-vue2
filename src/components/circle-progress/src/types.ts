import type { LhSxProps } from '@lh-ui/share/core/shared/sx'
import type {
  LhCircleProgressFormatter,
  LhCircleProgressLinecap,
} from '@lh-ui/share/core/circle-progress'

/** CircleProgress Props（vue2 运行时声明镜像；跨文件 interface 红线走 PropType） */
export interface LhCircleProgressProps {
  /** 进度百分比 0-100（受控；越界由 share core 钳制） */
  modelValue?: number
  /** 环尺寸 px（直径） */
  size?: number
  /** 描边宽度 px */
  strokeWidth?: number
  /** 进度色：单色字符串或渐变色数组（数组 ≥2 项作 linearGradient 端点） */
  color?: string | string[]
  /** 轨道色（未传走 lh-circle-progress-track 令牌兜底） */
  trackColor?: string
  /** 顺时针（默认 true；false 时 svg 追加 scaleX(-1) 翻转方向） */
  clockwise?: boolean
  /** 起始角度（度，0 = 12 点钟方向，顺时针为正） */
  startAngle?: number
  /** 展示默认百分比文案 */
  showText?: boolean
  /** 文案格式化（默认取整百分号；formatCircleText 消费） */
  format?: LhCircleProgressFormatter
  /** 描边端点形状（默认 round） */
  linecap?: LhCircleProgressLinecap
  /** 无障碍可达名称（aria-label） */
  label?: string
  /** sx 快速布局属性 */
  sx?: LhSxProps
}
