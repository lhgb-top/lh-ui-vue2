import type {
  LhActionSheetItem,
  LhActionSheetProps as LhActionSheetContractProps,
} from '@lh-ui/share/core/action-sheet'

export type { LhActionSheetItem }

/** ActionSheet Props（镜像 share 契约；label 为本端无障碍扩展） */
export interface LhActionSheetProps extends LhActionSheetContractProps {
  /** 无障碍可达名称（未传时标题优先、再回退本地化「动作面板」文案） */
  label?: string
}

/** Emits 签名（update:modelValue 走 2.7 .sync 约定；cancel 为取消按钮语义） */
export interface LhActionSheetEmits {
  (event: 'update:modelValue', visible: boolean): void
  (event: 'select', index: number): void
  (event: 'cancel'): void
}
