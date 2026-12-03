<template>
  <span :class="rootClasses" :style="sxStyle" :aria-label="ariaLabel">
    <template v-for="(segment, i) in segments">
      <mark
        v-if="segment.hit"
        :key="`hit-${i}`"
        class="lh-highlight__mark"
        :class="props.highlightClass"
        :style="props.highlightStyle"
      >
        <slot
          name="highlight"
          :keyword="segment.keyword"
          :index="segment.index"
          :segment="segment"
        >{{ segment.text }}</slot>
      </mark>
      <template v-else>{{ segment.text }}</template>
    </template>
  </span>
</template>

<script lang="ts">
export default { name: 'LhHighlight' }
</script>

<script lang="ts" setup>
import type { PropType } from 'vue'
import { useLhHighlight } from './index'
import type { LhSxProps } from '@lh-ui/share/core/shared/sx'

/**
 * 2.7 type-only defineProps 不支持跨文件 interface：运行时声明 + PropType（AGENTS.md 红线 #2）
 */
const props = defineProps({
  content: { type: String, required: true },
  keywords: { type: [String, Array] as PropType<string | string[]>, default: undefined },
  caseSensitive: { type: Boolean, default: false },
  highlightClass: { type: String, default: undefined },
  highlightStyle: { type: String, default: undefined },
  maxLength: { type: Number, default: undefined },
  highlightLabel: { type: String, default: undefined },
  sx: { type: [Object, Array, String] as PropType<LhSxProps>, default: undefined },
})

const { segments, rootClasses, sxStyle, ariaLabel } = useLhHighlight(props)
</script>
