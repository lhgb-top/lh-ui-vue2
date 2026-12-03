import type { LhBarcodeProps as LhBarcodeContractProps, LhBarcodeType } from '@lh-ui/share/core/barcode'

export type { LhBarcodeType }

/** Barcode Props（镜像 share 契约；label 为本端无障碍扩展） */
export interface LhBarcodeProps extends LhBarcodeContractProps {
  /** 无障碍可达名称（未传走本地化「条形码」文案） */
  label?: string
}
