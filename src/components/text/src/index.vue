<template>
  <component
    :is="renderTag"
    :class="textClasses"
    :style="[ellipsisStyle, sxStyle]"
    v-bind="textAria"
  >
    <span
      ref="contentRef"
      class="lh-text__content"
    ><slot></slot></span>
    <button
      v-if="props.copyable && !props.disabled"
      :id="copyButtonId"
      type="button"
      class="lh-text__copy"
      :class="{ 'lh-text__copy--copied': copied }"
      :aria-label="copyButtonLabel"
      @click="handleCopy"
    >
      {{ copyButtonLabel }}
    </button>
  </component>
</template>

<script lang="ts">
export default { name: 'LhText' }
</script>

<script lang="ts" setup>
import type { PropType } from 'vue'
import { useLhText } from './index'
import type { LhTextProps, LhTextLevel, LhTextType } from './types'
import type { LhSxProps } from '@lh-ui/share/core/shared/sx'

/**
 * 2.7 type-only defineProps 不支持跨文件 interface：运行时声明 + PropType（AGENTS.md 红线 #2）
 */
const props = defineProps({
  level: { type: String as PropType<LhTextLevel>, default: undefined },
  type: { type: String as PropType<LhTextType>, default: undefined },
  strong: { type: Boolean, default: false },
  italic: { type: Boolean, default: false },
  underline: { type: Boolean, default: false },
  mark: { type: Boolean, default: false },
  code: { type: Boolean, default: false },
  ellipsis: {
    type: [Boolean, Number] as PropType<LhTextProps['ellipsis']>,
    default: false,
  },
  copyable: { type: Boolean, default: false },
  copyLabel: { type: String, default: undefined },
  disabled: { type: Boolean, default: false },
  tag: { type: String, default: undefined },
  sx: { type: [Object, Array, String] as PropType<LhSxProps>, default: undefined },
})

const emit = defineEmits(['copy'])

const {
  contentRef,
  copied,
  copyButtonId,
  sxStyle,
  renderTag,
  textClasses,
  ellipsisStyle,
  textAria,
  copyButtonLabel,
  handleCopy,
} = useLhText(props, emit)
</script>
