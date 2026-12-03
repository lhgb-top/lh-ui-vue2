import type {
  LhSignaturePoint,
  LhSignatureProps as LhSignatureContractProps,
} from '@lh-ui/share/core/signature'

/** Signature Props（镜像 share 契约；label 为本端无障碍扩展） */
export interface LhSignatureProps extends LhSignatureContractProps {
  /** 无障碍可达名称（未传走默认「签名」文案） */
  label?: string
}

/** Emits 签名（2.7 无事件泛型，仅作 composable 入参类型） */
export interface LhSignatureEmits {
  (event: 'start'): void
  (event: 'signing', point: LhSignaturePoint): void
  (event: 'end'): void
}
