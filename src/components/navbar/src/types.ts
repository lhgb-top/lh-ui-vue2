import type { LhNavbarProps as LhNavbarContractProps } from '@lh-ui/share/core/navbar'
import type { LhIconName } from '@lh-ui/share/core/icon'

/** Navbar Props（镜像 share 契约；label 为本端无障碍扩展） */
export interface LhNavbarProps extends LhNavbarContractProps {
  /** 无障碍可达名称（未传走 getNavbarAria 默认标识） */
  label?: string
  /** 左侧图标名（收窄为本仓 LhIcon 名字表，与 share 契约 string 兼容） */
  leftIcon?: LhIconName
  /** 右侧图标名 */
  rightIcon?: LhIconName
}

/** Emits 签名（2.7 显式事件名，左侧/右侧按钮点击对外抛出） */
export interface LhNavbarEmits {
  (event: 'left-click'): void
  (event: 'right-click'): void
}
