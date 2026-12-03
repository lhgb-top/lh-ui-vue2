import { computed, inject, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import {
  filterSuggestions,
  getAutocompleteOptionId,
  getAutocompleteOptionValue,
} from '@lh-ui/share/core/autocomplete'
import type { LhAutocompleteOption } from '@lh-ui/share/core/autocomplete'
import { isEscapeKey, LH_KEYS } from '@lh-ui/share/core/shared/keyboard'
import { sxToStyle } from '@lh-ui/share/core/shared/sx'
import { generateId } from '@lh-ui/share/utils'
import { t } from '../../../locale'
import { useLhPopper } from '../../../composables/overlay'
import { useLhZIndex } from '../../../composables'
import { LH_FORM_ITEM_CONTEXT_KEY } from '../../form/src/types'
import type { LhAutocompleteProps } from './types'

export interface LhAutocompleteEmits {
  /** 2.7 自定义 model：modelValue prop + input 事件 */
  (e: 'input', value: string): void
  (e: 'change', value: string): void
  /** 选中某个建议项，参数为提交值与原选项 */
  (e: 'select', value: string | number, option: LhAutocompleteOption): void
}

/**
 * Autocomplete Composable（纯逻辑在 @lh-ui/share/core/autocomplete）
 *
 * 过滤 / id 拼接 / aria 语义全部调 share；定位走 useLhPopper（与 select 同款，
 * flip/shift/滚动重定位一致），下拉宽度始终匹配输入框。
 */
export function useLhAutocomplete(props: LhAutocompleteProps, emit: LhAutocompleteEmits) {
  const rootRef = ref<HTMLElement | null>(null)
  const inputRef = ref<HTMLInputElement | null>(null)
  const listboxRef = ref<HTMLElement | null>(null)
  // 2.7 无 Teleport（红线 #4）：host 在 mounted 移到 body，卸载时移除防泄漏
  const dropdownHostRef = ref<HTMLElement | null>(null)

  const formItem = inject(LH_FORM_ITEM_CONTEXT_KEY, null)
  const { nextZIndex } = useLhZIndex()

  const isOpen = ref(false)
  const highlightedIndex = ref(-1)
  const dropdownZIndex = ref<number | undefined>(undefined)
  const listboxId = generateId('lh-autocomplete-listbox')

  // 内部值 + watch 回写：受控与非受控双模式。直接 :value 绑定 modelValue 时，
  // 父级未回写（非受控用法）会在重渲染时把输入框刷回旧值；内部 ref 保持
  // DOM 稳定，modelValue 变化时再同步回来
  const innerValue = ref(props.modelValue ?? '')
  watch(
    () => props.modelValue,
    (value) => {
      if ((value ?? '') !== innerValue.value) innerValue.value = value ?? ''
    },
  )

  const sxStyle = computed(() => sxToStyle(props.sx ?? {}))

  const ariaLabelText = computed(() => props.ariaLabel ?? t('autocomplete.label', '自动补全'))

  const suggestions = computed(() =>
    filterSuggestions(props.options ?? [], innerValue.value, {
      caseSensitive: !!props.caseSensitive,
      trim: props.trim !== false,
    }),
  )

  const highlightedId = computed(() =>
    getAutocompleteOptionId(listboxId, highlightedIndex.value),
  )

  // 定位统一走 useLhPopper（flip/shift/滚动重定位与弹层族一致）
  const { popperStyle } = useLhPopper({
    triggerRef: inputRef,
    popperRef: listboxRef,
    visible: isOpen,
    placement: 'bottom-start',
    gap: 4,
  })

  const mergedDropdownStyle = computed<Record<string, string>>(() => {
    const input = inputRef.value
    const width = input ? `${input.offsetWidth}px` : undefined
    return {
      ...popperStyle.value,
      ...(width ? { width } : {}),
      ...(dropdownZIndex.value != null ? { zIndex: String(dropdownZIndex.value) } : {}),
    }
  })

  function open() {
    if (props.disabled || isOpen.value) return
    // 每次打开领取一个新的层级（高于普通内容、低于后打开的弹层）
    dropdownZIndex.value = nextZIndex()
    isOpen.value = true
    highlightedIndex.value = -1
  }

  function close() {
    isOpen.value = false
    highlightedIndex.value = -1
  }

  function selectOption(option: LhAutocompleteOption) {
    if (option.disabled) return
    const value = getAutocompleteOptionValue(option)
    innerValue.value = String(value)
    emit('input', String(value))
    emit('change', String(value))
    emit('select', value, option)
    close()
  }

  /** 高亮在可用项间循环（跳过禁用项，整圈无可选项时不移动） */
  function nextHighlight(direction: 1 | -1) {
    const list = suggestions.value
    if (list.length === 0) return
    let index = highlightedIndex.value
    for (let step = 0; step < list.length; step += 1) {
      index = (index + direction + list.length) % list.length
      if (!list[index].disabled) {
        highlightedIndex.value = index
        return
      }
    }
  }

  function handleInput(event: Event) {
    innerValue.value = (event.target as HTMLInputElement).value
    emit('input', innerValue.value)
    emit('change', innerValue.value)
    open()
  }

  function handleFocus() {
    if (props.openOnFocus) open()
  }

  function handleKeydown(event: KeyboardEvent) {
    if (props.disabled) return
    if (event.key === LH_KEYS.ArrowDown || event.key === LH_KEYS.ArrowUp) {
      event.preventDefault()
      if (!isOpen.value) open()
      else nextHighlight(event.key === LH_KEYS.ArrowDown ? 1 : -1)
      return
    }
    if (event.key === LH_KEYS.Enter && isOpen.value && highlightedIndex.value >= 0) {
      event.preventDefault()
      const option = suggestions.value[highlightedIndex.value]
      if (option) selectOption(option)
      return
    }
    if (isEscapeKey(event)) close()
  }

  // mousedown 在 click 处理器之前触发，点选项的 click 冒泡不会先收起面板（与弹层族约定一致）
  function handleDocumentMousedown(event: MouseEvent) {
    const listbox = listboxRef.value
    if (rootRef.value && !rootRef.value.contains(event.target as Node)) {
      // teleported 的下拉同样视为内部（host 也在 root 外）
      if (!listbox || !listbox.contains(event.target as Node)) close()
    }
  }

  onMounted(() => {
    document.addEventListener('mousedown', handleDocumentMousedown)
    // Vue2 无 Teleport：dropdown host 移到 body（SSR 下容器创建只能发生在 mounted）
    const host = dropdownHostRef.value
    if (host && host.parentElement !== document.body) {
      document.body.appendChild(host)
    }
  })

  onBeforeUnmount(() => {
    document.removeEventListener('mousedown', handleDocumentMousedown)
    // host 被移出 $el 子树，卸载时主动移除防泄漏
    dropdownHostRef.value?.remove()
  })

  return {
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
  }
}
