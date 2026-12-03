<template>
  <div
    ref="rootRef"
    class="lh-autocomplete"
    :class="{ 'lh-autocomplete--disabled': props.disabled }"
    :style="sxStyle"
  >
    <input
      ref="inputRef"
      :value="innerValue"
      class="lh-autocomplete__inner"
      type="text"
      autocomplete="off"
      role="combobox"
      :placeholder="props.placeholder"
      :disabled="props.disabled"
      :aria-expanded="isOpen ? 'true' : 'false'"
      :aria-controls="listboxId"
      :aria-activedescendant="highlightedId"
      :aria-label="ariaLabelText"
      :aria-invalid="!!formItem?.errorMessage || undefined"
      aria-haspopup="listbox"
      @input="handleInput"
      @focus="handleFocus"
      @keydown="handleKeydown"
    />

    <!--
      Vue2 无 Teleport（红线 #4）：dropdown host 在 mounted 被移到 body，卸载时主动 remove 防泄漏
    -->
    <div ref="dropdownHostRef" class="lh-autocomplete__dropdown-host">
      <transition name="lh-autocomplete-fade">
        <ul
          v-if="isOpen"
          :id="listboxId"
          ref="listboxRef"
          class="lh-autocomplete__dropdown"
          :class="{ 'lh-autocomplete__dropdown--teleported': true }"
          :style="mergedDropdownStyle"
          role="listbox"
        >
          <li
            v-for="(option, index) in suggestions"
            :id="`${listboxId}-option-${index}`"
            :key="index"
            class="lh-autocomplete__option"
            :class="{
              'lh-autocomplete__option--highlighted': highlightedIndex === index,
              'lh-autocomplete__option--disabled': option.disabled,
            }"
            role="option"
            :aria-selected="highlightedIndex === index ? 'true' : 'false'"
            :aria-disabled="option.disabled ? 'true' : 'false'"
            @mouseenter="highlightedIndex = index"
            @click="selectOption(option)"
          >
            {{ option.label }}
          </li>
          <li v-if="suggestions.length === 0" class="lh-autocomplete__empty">
            <slot name="empty">{{ t('autocomplete.noMatch', '无匹配数据') }}</slot>
          </li>
        </ul>
      </transition>
    </div>
  </div>
</template>

<script lang="ts">
// 2.7 自定义 model：modelValue prop + input 事件
export default { name: 'LhAutocomplete', model: { prop: 'modelValue', event: 'input' } }
</script>

<script lang="ts" setup>
import type { PropType } from 'vue'
import { useLhAutocomplete } from './index'
import { t } from '../../../locale'
import type { LhAutocompleteProps } from './types'
import type { LhSxProps } from '@lh-ui/share/core/shared/sx'

/**
 * 2.7 type-only defineProps 不支持跨文件 interface：运行时声明 + PropType（AGENTS.md 红线 #2）
 */
const props = defineProps({
  modelValue: { type: String, default: '' },
  options: { type: Array as PropType<LhAutocompleteProps['options']>, default: () => [] },
  caseSensitive: { type: Boolean, default: false },
  trim: { type: Boolean, default: true },
  placeholder: { type: String, default: '' },
  disabled: { type: Boolean, default: false },
  openOnFocus: { type: Boolean, default: true },
  ariaLabel: { type: String, default: undefined },
  sx: { type: [Object, Array, String] as PropType<LhSxProps>, default: undefined },
})

const emit = defineEmits(['input', 'change', 'select'])

const {
  rootRef,
  inputRef,
  listboxRef,
  dropdownHostRef,
  formItem,
  isOpen,
  highlightedIndex,
  listboxId,
  innerValue,
  sxStyle,
  ariaLabelText,
  suggestions,
  highlightedId,
  mergedDropdownStyle,
  open,
  close,
  selectOption,
  handleInput,
  handleFocus,
  handleKeydown,
} = useLhAutocomplete(props, emit)

defineExpose({ open, close, isOpen })
</script>
