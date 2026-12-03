import type { LhImagePreviewProps as LhImagePreviewContractProps } from '@lh-ui/share/core/image-preview'

/** ImagePreview Props（镜像 share 契约；label 为本端无障碍扩展） */
export interface LhImagePreviewProps extends LhImagePreviewContractProps {
  /** 无障碍可达名称（未传走 getImagePreviewAria 默认文案） */
  label?: string
}

/** Emits 签名（2.7 update:modelValue 走 .sync 约定） */
export interface LhImagePreviewEmits {
  (event: 'update:modelValue', value: number): void
  (event: 'change', index: number): void
  (event: 'close'): void
}

/** 水平滑动翻页阈值 px（scale==1 时拖拽超阈翻页） */
export const LH_IMAGE_PREVIEW_SWIPE_THRESHOLD = 50

/** 缩放手势每档因子（滚轮 / 双指每次缩放倍率） */
export const LH_IMAGE_PREVIEW_ZOOM_STEP = 1.1
