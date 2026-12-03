import type { LhFloatingPanelProps as LhFloatingPanelContractProps } from '@lh-ui/share/core/floating-panel'

/** FloatingPanel Props（镜像 share 契约；label 为本端无障碍扩展） */
export interface LhFloatingPanelProps extends LhFloatingPanelContractProps {
  /** 无障碍可达名称（未传走 getFloatingPanelAria 默认文案） */
  label?: string
}

/** Emits 签名（2.7 update:modelValue 走 .sync 约定） */
export interface LhFloatingPanelEmits {
  (event: 'update:modelValue', anchorIndex: number): void
  (event: 'change', anchorIndex: number): void
  (event: 'heightChange', height: number): void
}
