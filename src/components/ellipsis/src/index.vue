<template>
  <span :class="rootClasses" :style="sxStyle" :aria-label="ariaLabel">
    <span class="lh-ellipsis__text" :style="clampStyle">{{ displayText }}</span>
    <span
      v-if="props.expandable"
      class="lh-ellipsis__action"
      role="button"
      tabindex="0"
      :aria-expanded="isExpanded ? 'true' : 'false'"
      @click="onActionClick"
      @keydown.enter="onActionClick"
      @keydown.space.prevent="onActionClick"
    >{{ actionLabel }}</span>
  </span>
</template>

<script lang="ts">
export default { name: 'LhEllipsis' }
</script>

<script lang="ts" setup>
import type { PropType } from 'vue'
import { useLhEllipsis } from './index'
import type { LhEllipsisPosition } from '@lh-ui/share/core/ellipsis'
import type { LhSxProps } from '@lh-ui/share/core/shared/sx'

/**
 * 2.7 type-only defineProps 不支持跨文件 interface：运行时声明 + PropType（AGENTS.md 红线 #2）
 */
const props = defineProps({
  content: { type: String, default: undefined },
  rows: { type: Number, default: 1 },
  expandable: { type: Boolean, default: false },
  expanded: { type: Boolean, default: undefined },
  actionText: { type: String, default: undefined },
  position: { type: String as PropType<LhEllipsisPosition>, default: 'end' },
  ellipsisLabel: { type: String, default: undefined },
  sx: { type: [Object, Array, String] as PropType<LhSxProps>, default: undefined },
})

const emit = defineEmits(['update:expanded', 'change', 'clickAction'])

const {
  isExpanded,
  rootClasses,
  clampStyle,
  sxStyle,
  displayText,
  actionLabel,
  ariaLabel,
  onActionClick,
} = useLhEllipsis(props, emit)
</script>
