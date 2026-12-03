<template>
  <div
    ref="rootRef"
    :class="refreshClasses"
    :style="sxStyle"
    v-bind="refreshAria"
    @touchstart.passive="onTouchStart"
    @touchmove.passive="onTouchMove"
    @touchend.passive="onTouchEnd"
    @touchcancel.passive="onTouchEnd"
  >
    <div class="lh-pull-refresh__head" :style="headStyle">
      <slot name="head" :state="state">
        <span class="lh-pull-refresh__text">{{ headText }}</span>
      </slot>
    </div>

    <div class="lh-pull-refresh__content" :style="contentStyle">
      <slot></slot>
    </div>
  </div>
</template>

<script lang="ts">
export default { name: 'LhPullRefresh' }
</script>

<script lang="ts" setup>
import type { PropType } from 'vue'
import { ref } from 'vue'
import { useLhPullRefresh } from './index'
import type { LhSxProps } from '@lh-ui/share/core/shared/sx'

/**
 * 2.7 type-only defineProps 不支持跨文件 interface：运行时声明 + PropType（AGENTS.md 红线 #2）
 */
const props = defineProps({
  modelValue: { type: Boolean, default: false },
  headHeight: { type: Number, default: 50 },
  pullingText: { type: String, default: undefined },
  loosingText: { type: String, default: undefined },
  loadingText: { type: String, default: undefined },
  successText: { type: String, default: undefined },
  disabled: { type: Boolean, default: false },
  sx: { type: [Object, Array, String] as PropType<LhSxProps>, default: undefined },
})

const emit = defineEmits(['update:modelValue', 'refresh'])

const rootRef = ref<HTMLElement | null>(null)

const {
  state,
  refreshClasses,
  sxStyle,
  refreshAria,
  headStyle,
  contentStyle,
  headText,
  onTouchStart,
  onTouchMove,
  onTouchEnd,
} = useLhPullRefresh(
  props,
  emit as (e: 'update:modelValue' | 'refresh', ...args: unknown[]) => void,
  rootRef,
)
</script>
