import type {
  LhTabbarItem as LhTabbarItemContract,
  LhTabbarProps as LhTabbarContractProps,
} from '@lh-ui/share/core/tabbar'
import type { LhIconName } from '@lh-ui/share/core/icon'

/** 单个标签项（镜像 share 契约，图标名收窄为本仓 LhIcon 名字表） */
export interface LhTabbarItem extends LhTabbarItemContract {
  /** 图标名（收窄为本仓 LhIcon 名字表，与 share 契约 string 兼容） */
  icon?: LhIconName
  /** 激活态图标名（不传则用 icon） */
  activeIcon?: LhIconName
}

/** Tabbar Props（镜像 share 契约；label 为本端无障碍扩展） */
export interface LhTabbarProps extends LhTabbarContractProps {
  /** 标签项列表 */
  items?: LhTabbarItem[]
  /** 无障碍可达名称（未传走默认标识） */
  label?: string
}

/** Emits 签名（update:modelValue 走 2.7 .sync 约定，select 为业务侧切换钩子） */
export interface LhTabbarEmits {
  (event: 'update:modelValue', index: number): void
  (event: 'select', index: number): void
}
