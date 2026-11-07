<template>
  <div
    :class="inputTagClasses"
    :style="inputTagStyle"
  >
    <span
      v-for="(tag, index) in tags"
      :key="`${tag}-${index}`"
      class="lh-input-tag__tag"
    >
      {{ tag }}
      <button
        v-if="!readonly && !disabled"
        type="button"
        class="lh-input-tag__tag-close"
        :aria-label="t('inputTag.removeTag', '删除标签')"
        @click="removeTag(index)"
      >×</button>
    </span>
    <input
      v-if="!readonly"
      v-model="inputValue"
      class="lh-input-tag__input"
      :placeholder="placeholderText"
      :disabled="disabled"
      :aria-label="t('inputTag.label', '标签输入')"
      @keydown="onKeydown"
    />
  </div>
</template>

<script lang="ts">
// 2.7 无 defineOptions：并列普通 <script> 声明组件名（registry 测试依赖 name 一致）
export default { name: 'LhInputTag' }
</script>

<script lang="ts" setup>
import type { PropType } from 'vue'
import { useLhInputTag } from './index'
import { t } from '../../../locale'
import type { LhInputTagProps } from './types'
import type { LhInputTagTrigger } from '@lh-ui/share/core/input-tag'

/**
 * 2.7 type-only defineProps 不支持跨文件 interface：运行时声明 + PropType（AGENTS.md 红线 #2）
 */
const props = defineProps({
  value: { type: Array as PropType<string[]>, default: () => [] },
  trigger: {
    type: String as PropType<LhInputTagTrigger>,
    default: 'enter',
    validator: (v: string) => ['enter', 'space', 'comma'].includes(v),
  },
  max: { type: Number, default: undefined },
  allowDuplicate: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  readonly: { type: Boolean, default: false },
  placeholder: { type: String, default: undefined },
  sx: { type: [Object, Array, String] as PropType<LhInputTagProps['sx']>, default: undefined },
})

const emit = defineEmits(['input', 'change', 'insert-reject'])

const {
  inputValue,
  tags,
  inputTagClasses,
  inputTagStyle,
  placeholderText,
  removeTag,
  onKeydown,
} = useLhInputTag(props, emit)
</script>
