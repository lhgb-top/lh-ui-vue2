<template>
  <div :class="rootClasses" :style="sxStyle" v-bind="ariaAttrs">
    <svg
      class="lh-circle-progress__svg"
      :width="size"
      :height="size"
      :viewBox="`0 0 ${size} ${size}`"
      :style="{ transform: svgTransform }"
    >
      <defs v-if="colors.isGradient">
        <linearGradient :id="gradientId" x1="0" y1="0" x2="1" y2="1">
          <stop
            v-for="(stop, i) in gradientStops"
            :key="i"
            :offset="stop"
            :stop-color="colors.colors[i]"
          />
        </linearGradient>
      </defs>
      <circle
        class="lh-circle-progress__track"
        :cx="center.cx"
        :cy="center.cy"
        :r="radius"
        fill="none"
        :stroke-width="strokeWidth"
        :stroke="trackStroke"
      />
      <circle
        class="lh-circle-progress__arc"
        :cx="center.cx"
        :cy="center.cy"
        :r="radius"
        fill="none"
        :stroke-width="strokeWidth"
        :stroke="arcStroke"
        :stroke-dasharray="dash.dasharray"
        :stroke-dashoffset="dash.dashoffset"
        :stroke-linecap="linecap"
      />
    </svg>
    <div v-if="showText" class="lh-circle-progress__text">
      <slot>{{ text }}</slot>
    </div>
  </div>
</template>

<script lang="ts">
// 2.7 无 defineOptions：并列普通 <script> 声明组件名（registry 测试依赖 name 一致）
export default { name: 'LhCircleProgress' }
</script>

<script lang="ts" setup>
import type { PropType } from 'vue'
import { useLhCircleProgress } from './index'
import type { LhCircleProgressLinecap } from '@lh-ui/share/core/circle-progress'
import type { LhCircleProgressFormatter } from '@lh-ui/share/core/circle-progress'
import type { LhSxProps } from '@lh-ui/share/core/shared/sx'

/**
 * 2.7 type-only defineProps 不支持跨文件 interface：运行时声明 + PropType（AGENTS.md 红线 #2）
 */
const props = defineProps({
  modelValue: { type: Number, default: 0 },
  size: { type: Number, default: 120 },
  strokeWidth: { type: Number, default: 6 },
  color: { type: [String, Array] as PropType<string | string[]>, default: undefined },
  trackColor: { type: String, default: undefined },
  clockwise: { type: Boolean, default: true },
  startAngle: { type: Number, default: 0 },
  showText: { type: Boolean, default: true },
  format: { type: Function as PropType<LhCircleProgressFormatter>, default: undefined },
  linecap: { type: String as PropType<LhCircleProgressLinecap>, default: 'round' },
  label: { type: String, default: undefined },
  sx: { type: [Object, Array, String] as PropType<LhSxProps>, default: undefined },
})

const {
  size,
  strokeWidth,
  radius,
  center,
  dash,
  svgTransform,
  colors,
  gradientId,
  gradientStops,
  arcStroke,
  trackStroke,
  showText,
  linecap,
  text,
  rootClasses,
  ariaAttrs,
  sxStyle,
} = useLhCircleProgress(props)
</script>
