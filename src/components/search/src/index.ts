import { computed, onBeforeUnmount, ref, watch } from 'vue'
import {
  clampSearchValue,
  createSearchThrottle,
  getSearchAria,
  getSearchClassNames,
  isSearchSubmitKey,
  shouldShowSearchCancel,
  shouldShowSearchClear,
} from '@lh-ui/share/core/search'
import { sxToStyle } from '@lh-ui/share/core/shared/sx'
import type { LhSearchProps } from './types'

export interface LhSearchEmits {
  /** 搜索词变化（防抖合并后回调；v-model 回写路径） */
  (e: 'update:modelValue', value: string): void
  /** 提交搜索（Enter 键） */
  (e: 'search', value: string): void
  /** 取消按钮点击 */
  (e: 'cancel'): void
  /** 清除按钮点击（清除后回写空串） */
  (e: 'clear'): void
  /** 聚焦 */
  (e: 'focus'): void
  /** 失焦 */
  (e: 'blur'): void
}

/**
 * Search 组件 Composable（防抖触发 / 搜索键判定 / 类名在 @lh-ui/share/core/search）
 *
 * 本地值镜像立即响应 DOM 输入，外部 modelValue 变化回写同步；update:modelValue
 * 走防抖合并（窗口内多次输入只回写最后一次）。
 */
export function useLhSearch(props: LhSearchProps, emit: LhSearchEmits) {
  const innerValue = ref(props.modelValue ?? '')
  const focused = ref(false)
  const inputRef = ref<HTMLInputElement | null>(null)

  watch(
    () => props.modelValue,
    (val) => {
      if ((val ?? '') !== innerValue.value) innerValue.value = val ?? ''
    },
  )

  /** 防抖触发器：窗口内多次输入合并为一次 update:modelValue */
  const throttle = createSearchThrottle((value: string) => {
    emit('update:modelValue', value)
  })

  onBeforeUnmount(() => {
    throttle.cancel()
  })

  const searchClasses = computed(() =>
    getSearchClassNames({
      shape: props.shape,
      focused: focused.value,
      disabled: props.disabled,
      readonly: props.readonly,
    }),
  )

  const sxStyle = computed(() => sxToStyle(props.sx ?? {}))

  const searchAria = computed(() =>
    getSearchAria({
      label: props.ariaLabel,
      value: innerValue.value,
      placeholder: props.placeholder,
    }),
  )

  const showClear = computed(() =>
    shouldShowSearchClear({
      value: innerValue.value,
      clearable: props.clearable,
      disabled: props.disabled,
      readonly: props.readonly,
    }),
  )

  const showCancel = computed(() => shouldShowSearchCancel(props.cancelText))

  function onInput(event: Event): void {
    const target = event.target as HTMLInputElement
    const next = clampSearchValue(target.value, props.maxLength)
    innerValue.value = next
    throttle.push(next)
  }

  function onKeydown(event: KeyboardEvent): void {
    // IME 组合态不提交（compositionend 之前的 keydown 不响应）
    if (event.isComposing) return
    if (isSearchSubmitKey(event.key)) {
      event.preventDefault()
      throttle.flush()
      emit('search', innerValue.value)
    }
  }

  function onFocus(): void {
    focused.value = true
    emit('focus')
  }

  function onBlur(): void {
    focused.value = false
    throttle.flush()
    emit('blur')
  }

  function onClear(): void {
    throttle.cancel()
    innerValue.value = ''
    emit('update:modelValue', '')
    emit('clear')
    inputRef.value?.focus()
  }

  function onCancel(): void {
    emit('cancel')
  }

  return {
    innerValue,
    focused,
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
  }
}
