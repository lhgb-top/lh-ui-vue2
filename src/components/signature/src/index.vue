<template>
  <div :class="rootClasses" :style="rootStyle" role="img" :aria-label="ariaLabel">
    <canvas
      ref="canvasRef"
      class="lh-signature__canvas"
      @pointerdown="onPointerDown"
      @pointermove="onPointerMove"
      @pointerup="onPointerUp"
      @pointercancel="onPointerUp"
    ></canvas>
    <div v-if="empty" class="lh-signature__placeholder">{{ placeholder }}</div>
  </div>
</template>

<script lang="ts">
// 2.7 无 defineOptions：并列普通 <script> 声明组件名（registry 测试依赖 name 一致）
export default { name: 'LhSignature' }
</script>

<script lang="ts" setup>
import { useLhSignature } from './index'

/**
 * 2.7 type-only defineProps 不支持跨文件 interface：运行时声明 + PropType（AGENTS.md 红线 #2）
 */
const props = defineProps({
  penColor: { type: String, default: undefined },
  lineWidth: { type: Number, default: 3 },
  backgroundColor: { type: String, default: undefined },
  disabled: { type: Boolean, default: false },
  guideline: { type: Boolean, default: false },
  height: { type: Number, default: 200 },
  eraser: { type: Boolean, default: false },
  label: { type: String, default: undefined },
})

const emit = defineEmits(['start', 'signing', 'end'])

const {
  canvasRef,
  empty,
  placeholder,
  rootClasses,
  rootStyle,
  ariaLabel,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  toDataURL,
  clear,
  undo,
  isEmpty,
} = useLhSignature(props, emit)

defineExpose({ toDataURL, clear, undo, isEmpty })
</script>
