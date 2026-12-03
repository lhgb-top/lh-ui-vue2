<template>
  <div
    ref="rootRef"
    :class="rootClasses"
    :style="rootStyle"
    role="region"
    :aria-label="ariaLabel"
    @pointermove="onPointerMove"
    @pointerup="onPointerUp"
    @pointercancel="onPointerUp"
  >
    <div
      class="lh-floating-panel__header"
      @pointerdown="onHeaderPointerDown"
    >
      <slot name="header"><div class="lh-floating-panel__handle"></div></slot>
    </div>
    <div
      class="lh-floating-panel__content"
      @pointerdown="onContentPointerDown"
    >
      <slot></slot>
    </div>
  </div>
</template>

<script lang="ts">
// 2.7 无 defineOptions：并列普通 <script> 声明组件名（registry 测试依赖 name 一致）
export default { name: 'LhFloatingPanel' }
</script>

<script lang="ts" setup>
import type { PropType } from 'vue'
import { useLhFloatingPanel } from './index'
import type { LhFloatingPanelAnchor } from '@lh-ui/share/core/floating-panel'

/**
 * 2.7 type-only defineProps 不支持跨文件 interface：运行时声明 + PropType（AGENTS.md 红线 #2）
 */
const props = defineProps({
  anchors: { type: Array as PropType<LhFloatingPanelAnchor[]>, default: undefined },
  modelValue: { type: Number, default: undefined },
  contentDraggable: { type: Boolean, default: true },
  safeAreaInsetBottom: { type: Boolean, default: true },
  disabled: { type: Boolean, default: false },
  label: { type: String, default: undefined },
})

const emit = defineEmits(['update:modelValue', 'change', 'heightChange'])

const {
  rootRef,
  rootClasses,
  rootStyle,
  ariaLabel,
  onHeaderPointerDown,
  onContentPointerDown,
  onPointerMove,
  onPointerUp,
} = useLhFloatingPanel(props, emit)
</script>
