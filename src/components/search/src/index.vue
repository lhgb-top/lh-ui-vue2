<template>
  <div
    :class="searchClasses"
    :style="sxStyle"
    v-bind="searchAria"
  >
    <slot name="prefix">
      <span class="lh-search__prefix" aria-hidden="true">⌕</span>
    </slot>

    <input
      ref="inputRef"
      class="lh-search__input"
      type="text"
      :value="innerValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :readonly="readonly"
      :maxlength="maxLength"
      @input="onInput"
      @keydown="onKeydown"
      @focus="onFocus"
      @blur="onBlur"
    />

    <button
      v-if="showClear"
      type="button"
      class="lh-search__clear"
      aria-label="清除"
      @click="onClear"
    >✕</button>

    <button
      v-if="showCancel"
      type="button"
      class="lh-search__action"
      @click="onCancel"
    >{{ cancelText }}</button>
  </div>
</template>

<script lang="ts">
export default { name: 'LhSearch' }
</script>

<script lang="ts" setup>
import type { PropType } from 'vue'
import { useLhSearch } from './index'
import type { LhSxProps } from '@lh-ui/share/core/shared/sx'
import type { LhSearchShape } from '@lh-ui/share/core/search'

/**
 * 2.7 type-only defineProps 不支持跨文件 interface：运行时声明 + PropType（AGENTS.md 红线 #2）
 */
const props = defineProps({
  modelValue: { type: String, default: '' },
  placeholder: { type: String, default: '' },
  shape: { type: String as PropType<LhSearchShape>, default: 'round' },
  clearable: { type: Boolean, default: true },
  disabled: { type: Boolean, default: false },
  readonly: { type: Boolean, default: false },
  maxLength: { type: Number, default: undefined },
  cancelText: { type: String, default: undefined },
  ariaLabel: { type: String, default: undefined },
  sx: { type: [Object, Array, String] as PropType<LhSxProps>, default: undefined },
})

const emit = defineEmits([
  'update:modelValue',
  'search',
  'cancel',
  'clear',
  'focus',
  'blur',
])

const {
  innerValue,
  inputRef,
  searchClasses,
  sxStyle,
  searchAria,
  showClear,
  showCancel,
  onInput,
  onKeydown,
  onFocus,
  onBlur,
  onClear,
  onCancel,
} = useLhSearch(props, emit)
</script>
