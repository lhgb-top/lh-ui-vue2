<template>
  <span
    :class="countdownClasses"
    :style="sxStyle"
    v-bind="countdownAria"
  >
    <template v-for="(seg, index) in segments">
      <span
        v-if="isToken(seg)"
        :key="`v-${index}`"
        class="lh-countdown__value"
      >{{ values[seg] }}</span>
      <span
        v-else
        :key="`s-${index}`"
        class="lh-countdown__sep"
      >{{ seg }}</span>
    </template>
    <slot></slot>
  </span>
</template>

<script lang="ts">
// 2.7 自定义 model：modelValue prop + input 事件（受控直显）
export default { name: 'LhCountdown', model: { prop: 'modelValue', event: 'input' } }
</script>

<script lang="ts" setup>
import type { PropType } from 'vue'
import { useLhCountdown } from './index'
import type { LhSxProps } from '@lh-ui/share/core/shared/sx'

/**
 * 2.7 type-only defineProps 不支持跨文件 interface：运行时声明 + PropType（AGENTS.md 红线 #2）
 */
const props = defineProps({
  modelValue: { type: Number, default: undefined },
  time: { type: Number, default: undefined },
  format: { type: String, default: 'HH:mm:ss' },
  autoStart: { type: Boolean, default: true },
  millisecond: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  ariaLabel: { type: String, default: undefined },
  sx: { type: [Object, Array, String] as PropType<LhSxProps>, default: undefined },
})

const emit = defineEmits(['input', 'change', 'finish'])

const {
  segments,
  isToken,
  values,
  sxStyle,
  countdownClasses,
  countdownAria,
  start,
  pause,
  reset,
} = useLhCountdown(props, emit)

defineExpose({ start, pause, reset })
</script>
