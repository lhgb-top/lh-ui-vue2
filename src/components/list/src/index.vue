<template>
  <div
    ref="rootRef"
    :class="listClasses"
    :style="sxStyle"
    v-bind="listAria"
  >
    <slot></slot>

    <div
      v-if="state === 'loading'"
      class="lh-list__footer"
    >
      <slot name="loading">
        <LhSpinner size="small" />
      </slot>
    </div>
    <div
      v-else-if="showEmpty"
      class="lh-list__empty"
    >
      <slot name="empty">{{ emptyText }}</slot>
    </div>
    <div
      v-else-if="state === 'finished'"
      class="lh-list__footer"
    >
      <slot name="finished">{{ finishedText }}</slot>
    </div>
    <div
      v-else-if="state === 'error'"
      class="lh-list__footer"
    >
      <slot name="error">
        <button
          type="button"
          class="lh-list__error"
          @click="retry"
        >{{ errorText }}</button>
      </slot>
    </div>
  </div>
</template>

<script lang="ts">
export default { name: 'LhList' }
</script>

<script lang="ts" setup>
import type { PropType } from 'vue'
import { ref, useSlots } from 'vue'
import { useLhList } from './index'
import LhSpinner from '../../spinner'
import type { LhSxProps } from '@lh-ui/share/core/shared/sx'

/**
 * 2.7 type-only defineProps 不支持跨文件 interface：运行时声明 + PropType（AGENTS.md 红线 #2）
 */
const props = defineProps({
  loading: { type: Boolean, default: false },
  finished: { type: Boolean, default: false },
  error: { type: Boolean, default: false },
  offset: { type: Number, default: 100 },
  immediateCheck: { type: Boolean, default: true },
  emptyText: { type: String, default: undefined },
  ariaLabel: { type: String, default: undefined },
  sx: { type: [Object, Array, String] as PropType<LhSxProps>, default: undefined },
})

const emit = defineEmits(['load', 'update:error'])

const rootRef = ref<HTMLElement | null>(null)
const slots = useSlots()

const { state, listClasses, sxStyle, listAria, showEmpty, finishedText, errorText, retry } =
  useLhList(props, emit, slots as { default?: () => unknown[] }, rootRef)
</script>
