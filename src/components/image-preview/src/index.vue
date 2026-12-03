<template>
  <!--
    Vue2 无 Teleport（红线 #4）：host 根元素在 mounted 时挂到 body。
    可见性由 --visible 修饰驱动样式 transition，DOM 结构保持稳定。
  -->
  <div
    ref="rootRef"
    :class="rootClasses"
    role="dialog"
    aria-modal="true"
    :aria-label="ariaLabel"
  >
    <div class="lh-image-preview__overlay" @click="handleOverlayClick"></div>
    <div
      ref="wrapperRef"
      class="lh-image-preview__wrapper"
      @pointerdown="onPointerDown"
      @pointermove="onPointerMove"
      @pointerup="onPointerUp"
      @pointercancel="onPointerUp"
      @wheel="onWheel"
    >
      <img
        v-if="currentImage"
        ref="imageRef"
        class="lh-image-preview__image"
        :src="currentImage"
        :alt="ariaLabel"
        draggable="false"
        :style="imageStyle"
      />
    </div>
    <div v-if="visible && resolved.showIndex" class="lh-image-preview__index">{{ indexText }}</div>
    <button
      v-if="visible && resolved.showClose"
      type="button"
      class="lh-image-preview__close"
      aria-label="关闭"
      @click="close"
    >
      ×
    </button>
    <button
      v-if="prevIndex >= 0"
      type="button"
      class="lh-image-preview__nav lh-image-preview__nav--prev"
      aria-label="上一张"
      @click="prev"
    >
      ‹
    </button>
    <button
      v-if="nextIndex >= 0"
      type="button"
      class="lh-image-preview__nav lh-image-preview__nav--next"
      aria-label="下一张"
      @click="next"
    >
      ›
    </button>
  </div>
</template>

<script lang="ts">
// 2.7 无 defineOptions：并列普通 <script> 声明组件名（registry 测试依赖 name 一致）
export default { name: 'LhImagePreview' }
</script>

<script lang="ts" setup>
import type { PropType } from 'vue'
import { useLhImagePreview } from './index'

/**
 * 2.7 type-only defineProps 不支持跨文件 interface：运行时声明 + PropType（AGENTS.md 红线 #2）
 */
const props = defineProps({
  images: { type: Array as PropType<string[]>, default: undefined },
  modelValue: { type: Number, default: undefined },
  loop: { type: Boolean, default: true },
  showIndex: { type: Boolean, default: true },
  swipeDuration: { type: Number, default: 300 },
  closeOnPressOverlay: { type: Boolean, default: true },
  showClose: { type: Boolean, default: true },
  minZoom: { type: Number, default: 1 },
  maxZoom: { type: Number, default: 3 },
  label: { type: String, default: undefined },
})

const emit = defineEmits(['update:modelValue', 'change', 'close'])

const {
  rootRef,
  wrapperRef,
  imageRef,
  resolved,
  visible,
  currentImage,
  indexText,
  rootClasses,
  ariaLabel,
  prevIndex,
  nextIndex,
  imageStyle,
  open,
  close,
  prev,
  next,
  handleOverlayClick,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onWheel,
} = useLhImagePreview(props, emit)

defineExpose({ open, close, prev, next })
</script>
