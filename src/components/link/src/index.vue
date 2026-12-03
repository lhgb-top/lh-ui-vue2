<template>
  <component
    :is="rootTag"
    :class="linkClasses"
    :style="sxStyle"
    v-bind="linkBind"
    v-on="on"
  >
    <slot name="prefix"></slot>
    <span class="lh-link__text"><slot></slot></span>
    <slot name="suffix"></slot>
  </component>
</template>

<script lang="ts">
export default { name: 'LhLink' }
</script>

<script lang="ts" setup>
import type { PropType } from 'vue'
import { useLhLink } from './index'
import type { LhLinkProps, LhLinkType, LhLinkUnderline } from './types'
import type { LhSxProps } from '@lh-ui/share/core/shared/sx'

/**
 * 2.7 type-only defineProps 不支持跨文件 interface：运行时声明 + PropType（AGENTS.md 红线 #2）
 */
const props = defineProps({
  href: { type: String, default: undefined },
  target: { type: String, default: undefined },
  type: { type: String as PropType<LhLinkType>, default: undefined },
  underline: { type: String as PropType<LhLinkUnderline>, default: 'hover' },
  disabled: { type: Boolean, default: false },
  current: {
    type: [Boolean, String] as PropType<LhLinkProps['current']>,
    default: undefined,
  },
  sx: { type: [Object, Array, String] as PropType<LhSxProps>, default: undefined },
})

const emit = defineEmits(['click'])

const { rootTag, sxStyle, linkClasses, linkBind, on } = useLhLink(props, emit)
</script>
