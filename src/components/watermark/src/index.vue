<template>
  <div :class="rootClasses" :style="sxStyle" :aria-label="ariaLabel">
    <slot></slot>
    <div
      v-if="renderLayer"
      ref="layerRef"
      :class="layerClasses"
      :style="layerStyle"
      aria-hidden="true"
    ></div>
  </div>
</template>

<script lang="ts">
export default { name: 'LhWatermark' }
</script>

<script lang="ts" setup>
import type { PropType } from 'vue'
import { ref } from 'vue'
import { useLhWatermark } from './index'
import type { LhSxProps } from '@lh-ui/share/core/shared/sx'

/**
 * 2.7 type-only defineProps 不支持跨文件 interface：运行时声明 + PropType（AGENTS.md 红线 #2）
 */
const props = defineProps({
  content: { type: String, default: undefined },
  image: { type: String, default: undefined },
  opacity: { type: Number, default: 0.15 },
  rotate: { type: Number, default: -22 },
  gapX: { type: Number, default: 100 },
  gapY: { type: Number, default: undefined },
  fontSize: { type: Number, default: undefined },
  fontColor: { type: String, default: undefined },
  zIndex: { type: Number, default: undefined },
  fullscreen: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  sx: { type: [Object, Array, String] as PropType<LhSxProps>, default: undefined },
})

const layerRef = ref<HTMLDivElement | null>(null)

const {
  renderLayer,
  rootClasses,
  layerClasses,
  sxStyle,
  ariaLabel,
  layerStyle,
} = useLhWatermark(props, { layerRef })
</script>
