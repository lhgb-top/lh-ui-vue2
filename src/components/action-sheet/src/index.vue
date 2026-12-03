<template>
  <!--
    Vue2 无 Teleport（红线 #4）：host 根元素在 mounted 时挂到 body。
    面板常驻 DOM，显隐由 --visible 类驱动 share styles 的 translateY 过渡
    （core getActionSheetClassNames 的 visible 即为此设计）；遮罩按显隐 v-if。
  -->
  <div ref="rootRef" class="lh-action-sheet__host">
    <div
      v-if="isVisible"
      class="lh-action-sheet__mask"
      :style="maskStyle"
      aria-hidden="true"
      @click="handleMaskClick"
    ></div>
    <div
      :class="rootClasses"
      :aria-hidden="isVisible ? 'false' : 'true'"
      role="dialog"
      aria-modal="true"
      :aria-label="ariaLabel"
    >
      <div v-if="props.title" class="lh-action-sheet__header">{{ props.title }}</div>
      <div
        v-for="(group, gi) in groups"
        :key="gi"
        class="lh-action-sheet__group"
      >
        <button
          v-for="(item, ii) in group"
          :key="gi + '-' + ii"
          type="button"
          :class="itemClasses(item)"
          :style="itemStyle(item)"
          :disabled="item.disabled === true || undefined"
          @click="onItemClick(item, groupOffsets[gi] + ii)"
        >
          <span class="lh-action-sheet__name">{{ item.name }}</span>
          <span v-if="item.subname" class="lh-action-sheet__subname">{{ item.subname }}</span>
        </button>
      </div>
      <button
        v-if="cancelVisible"
        type="button"
        class="lh-action-sheet__cancel"
        :aria-label="cancelLabel"
        @click="onCancelClick"
      >
        {{ cancelLabel }}
      </button>
    </div>
  </div>
</template>

<script lang="ts">
// 2.7 无 defineOptions：并列普通 <script> 声明组件名（registry 测试依赖 name 一致）
// .sync / v-model 双绑：modelValue prop + update:modelValue 事件（AGENTS.md 红线 #3）
export default {
  name: 'LhActionSheet',
  model: { prop: 'modelValue', event: 'update:modelValue' },
}
</script>

<script lang="ts" setup>
import type { PropType } from 'vue'
import { useLhActionSheet } from './index'
import type { LhActionSheetItem } from './types'

/**
 * 2.7 type-only defineProps 不支持跨文件 interface：运行时声明 + PropType（AGENTS.md 红线 #2）
 */
const props = defineProps({
  modelValue: { type: Boolean, default: false },
  items: { type: Array as PropType<LhActionSheetItem[]>, default: undefined },
  title: { type: String, default: undefined },
  cancelText: { type: String, default: undefined },
  closeOnClickMask: { type: Boolean, default: undefined },
  safeAreaInsetBottom: { type: Boolean, default: undefined },
  label: { type: String, default: undefined },
})

const emit = defineEmits(['update:modelValue', 'select', 'cancel'])

const {
  rootRef,
  isVisible,
  groups,
  groupOffsets,
  cancelVisible,
  cancelLabel,
  rootClasses,
  ariaLabel,
  maskStyle,
  itemClasses,
  itemStyle,
  onItemClick,
  onCancelClick,
  handleMaskClick,
} = useLhActionSheet(props, emit)
</script>
