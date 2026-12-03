import type { LhSxProps } from '@lh-ui/share/core/shared/sx'

export interface LhCountdownProps {
  /** 剩余毫秒（受控直显：传入后组件不自驱动，由外部负责推进与结束回调） */
  modelValue?: number
  /** 非受控总时长 ms（挂载后 autoStart 自走） */
  time?: number
  /** 格式化串（令牌 DD/HH/mm/ss/S，默认 HH:mm:ss；无 DD 时 HH 承载总小时数） */
  format?: string
  /** 非受控模式挂载后是否自动开始 */
  autoStart?: boolean
  /** 逐帧刷新（毫秒位显示时建议开启） */
  millisecond?: boolean
  /** 禁用（灰化；非受控模式同时暂停计时） */
  disabled?: boolean
  /** 无障碍名称（未传时取格式化文案） */
  ariaLabel?: string
  /** sx 快速布局属性 */
  sx?: LhSxProps
}
