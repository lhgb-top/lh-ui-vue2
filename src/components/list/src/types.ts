import type { LhSxProps } from '@lh-ui/share/core/shared/sx'

export interface LhListProps {
  /** 加载中（使用方拉数据前置 true，完成后置 false） */
  loading?: boolean
  /** 没有更多（底部渲染「没有更多了」文案或 finished 插槽） */
  finished?: boolean
  /** 加载失败（底部渲染重试入口，点击回写 update:error 并重新触发 load） */
  error?: boolean
  /** 触底提前量 px（默认 100） */
  offset?: number
  /** 挂载后立即执行一次触底检查（默认 true） */
  immediateCheck?: boolean
  /** 空态文案（finished 且无内容时渲染；不传则不渲染空态） */
  emptyText?: string
  /** 无障碍名称 */
  ariaLabel?: string
  /** sx 快速布局属性 */
  sx?: LhSxProps
}
