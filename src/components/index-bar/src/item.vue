<template>
  <div :class="itemClasses" :style="sxStyle"><slot></slot></div>
</template>

<script lang="ts">
// 2.7 无 defineOptions：并列普通 <script> 声明组件名（registry 测试依赖 name 一致）
export default { name: 'LhIndexBarItem' }
</script>

<script lang="ts" setup>
import type { PropType } from 'vue'
import { computed } from 'vue'
import { sxToStyle } from '@lh-ui/share/core/shared/sx'
import type { LhSxProps } from '@lh-ui/share/core/shared/sx'

const props = defineProps({
  disabled: { type: Boolean, default: false },
  sx: { type: [Object, Array, String] as PropType<LhSxProps>, default: undefined },
})

const itemClasses = computed(() => [
  'lh-index-bar__item',
  ...(props.disabled ? ['lh-index-bar__item--disabled'] : []),
])
const sxStyle = computed(() => sxToStyle(props.sx ?? {}))
</script>
