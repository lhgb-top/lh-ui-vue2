<template>
  <div class="lh-index-bar__group">
    <div :class="anchorClasses" :data-lh-index-anchor="index" :style="anchorStyle">{{ index }}</div>
    <div class="lh-index-bar__group-body"><slot></slot></div>
  </div>
</template>

<script lang="ts">
// 2.7 无 defineOptions：并列普通 <script> 声明组件名（registry 测试依赖 name 一致）
export default { name: 'LhIndexBarGroup' }
</script>

<script lang="ts" setup>
import type { PropType } from 'vue'
import { computed, inject, type ComputedRef, type Ref } from 'vue'
import { getIndexBarAnchorClassNames, isActiveIndex } from '@lh-ui/share/core/index-bar'
import { LH_INDEX_BAR_ACTIVE_KEY, LH_INDEX_BAR_HIGHLIGHT_KEY } from './types'
import type { LhSxProps } from '@lh-ui/share/core/shared/sx'

const props = defineProps({
  index: { type: String, required: true },
  sx: { type: [Object, Array, String] as PropType<LhSxProps>, default: undefined },
})

/** 父级 LhIndexBar 注入的激活索引与高亮色（无父级时降级为不亮） */
const activeRef = inject<Ref<string> | null>(LH_INDEX_BAR_ACTIVE_KEY, null)
const highlightColor = inject<ComputedRef<string> | null>(LH_INDEX_BAR_HIGHLIGHT_KEY, null)

const anchorClasses = computed(() =>
  getIndexBarAnchorClassNames(isActiveIndex(activeRef?.value ?? '', props.index)),
)
const anchorStyle = computed<Record<string, string>>(() => {
  if (highlightColor && activeRef && isActiveIndex(activeRef.value, props.index)) {
    const color = highlightColor.value
    if (color) return { color }
  }
  return {}
})
</script>
