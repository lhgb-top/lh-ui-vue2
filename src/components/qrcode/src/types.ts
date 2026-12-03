import type { LhQrcodeProps as LhQrcodeContractProps } from '@lh-ui/share/core/qrcode'

/** Qrcode Props（镜像 share 契约；label 为本端无障碍扩展） */
export interface LhQrcodeProps extends LhQrcodeContractProps {
  /** 无障碍可达名称（未传走默认「二维码」文案） */
  label?: string
}
