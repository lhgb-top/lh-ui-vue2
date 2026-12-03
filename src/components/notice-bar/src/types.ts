import type {
  LhNoticeBarMode,
  LhNoticeBarProps as LhNoticeBarContractProps,
} from '@lh-ui/share/core/notice-bar'
import type { LhIconName } from '@lh-ui/share/core/icon'

export type { LhNoticeBarMode }

/** NoticeBar Props（镜像 share 契约；label 为本端无障碍扩展） */
export interface LhNoticeBarProps extends LhNoticeBarContractProps {
  /** 无障碍可达名称（未传走本地化「公告」文案） */
  label?: string
  /** 左侧通告图标名（收窄为本仓 LhIcon 名字表，与 share 契约 string 兼容） */
  leftIcon?: LhIconName
}

/** Emits 签名（close 为用户关闭公告；replay 为重播开始，经 expose 方法触发） */
export interface LhNoticeBarEmits {
  (event: 'close'): void
  (event: 'replay'): void
}
