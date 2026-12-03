<template>
  <div :class="barClasses" :style="sxStyle" v-bind="barAria">
    <div ref="contentRef" class="lh-index-bar__content" @scroll.passive="onScroll">
      <slot></slot>
    </div>

    <div
      v-if="list.length"
      ref="sidebarRef"
      class="lh-index-bar__sidebar"
      @touchstart.passive="onTouchStart"
      @touchmove.passive="onTouchMove"
      @touchend.passive="onTouchEnd"
      @touchcancel.passive="onTouchEnd"
    >
      <div
        v-for="key in list"
        :key="key"
        :class="getItemClasses(key)"
        :style="getItemStyle(key)"
        @click="onSelect(key)"
      >
        <slot name="item" :index="key">{{ key }}</slot>
      </div>
    </div>

    <div v-if="toastVisible" class="lh-index-bar__toast">{{ toastIndex }}</div>
  </div>
</template>

<script lang="ts">
export default { name: 'LhIndexBar' }
</script>

<script lang="ts" setup>
import type { PropType } from 'vue'
import { computed, provide, ref } from 'vue'
import { useLhIndexBar } from './index'
import { LH_INDEX_BAR_ACTIVE_KEY, LH_INDEX_BAR_HIGHLIGHT_KEY } from './types'
import type { LhSxProps } from '@lh-ui/share/core/shared/sx'

/**
 * 2.7 type-only defineProps 不支持跨文件 interface：运行时声明 + PropType（AGENTS.md 红线 #2）
 */
const props = defineProps({
  indexList: { type: Array as PropType<string[]>, default: undefined },
  sticky: { type: Boolean, default: true },
  stickyOffsetTop: { type: Number, default: 0 },
  highlightColor: { type: String, default: undefined },
  sx: { type: [Object, Array, String] as PropType<LhSxProps>, default: undefined },
})

const emit = defineEmits(['select'])

const contentRef = ref<HTMLDivElement | null>(null)
const sidebarRef = ref<HTMLDivElement | null>(null)

const {
  active,
  list,
  barClasses,
  sxStyle,
  barAria,
  toastVisible,
  toastIndex,
  getItemClasses,
  getItemStyle,
  onScroll,
  onSelect,
  onTouchStart,
  onTouchMove,
  onTouchEnd,
} = useLhIndexBar(props, emit, { contentRef, sidebarRef })

provide(LH_INDEX_BAR_ACTIVE_KEY, active)
provide(LH_INDEX_BAR_HIGHLIGHT_KEY, computed(() => props.highlightColor ?? ''))
</script>
