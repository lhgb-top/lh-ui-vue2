import { computed, ref } from 'vue'
import {
  getInputTagClassNames,
  insertInputTag,
  isInputTagTriggerKey,
  isValidInputTagTrigger,
  removeInputTag,
  removeLastInputTag,
} from '@lh-ui/share/core/input-tag'
import { sxToStyle } from '@lh-ui/share/core/shared/sx'
import { t } from '../../../locale'
import type { LhInputTagProps } from './types'

export interface LhInputTagEmits {
  /** v-model（Vue2 语义：value + input） */
  (e: 'input', tags: string[]): void
  (e: 'change', tags: string[]): void
  /** 标签提交失败原因（空串 / 重复 / 超上限），供 UI 层决定是否提示 */
  (e: 'insert-reject', reason: 'empty' | 'duplicate' | 'max'): void
}

/**
 * InputTag 组件 Composable（插入/删除/触发键判定在 @lh-ui/share/core/input-tag）
 */
export function useLhInputTag(props: LhInputTagProps, emit: LhInputTagEmits) {
  const inputValue = ref('')

  const tags = computed(() => props.value ?? [])

  // 运行时不因 validator 收窄非法值（M2 红线 #3）：非法 trigger 收敛回 enter
  const trigger = computed(() =>
    isValidInputTagTrigger(props.trigger ?? 'enter') ? props.trigger! : 'enter',
  )

  const inputTagClasses = computed(() =>
    getInputTagClassNames({ disabled: !!props.disabled, readonly: !!props.readonly }),
  )

  const inputTagStyle = computed(() => sxToStyle(props.sx ?? {}))

  const placeholderText = computed(
    () => props.placeholder || t('inputTag.placeholder', '输入标签后回车'),
  )

  /** 提交当前输入框内容为标签 */
  function commit(): void {
    const result = insertInputTag(tags.value, inputValue.value, {
      max: props.max,
      allowDuplicate: props.allowDuplicate,
    })
    if (result.inserted) {
      emit('input', result.tags)
      emit('change', result.tags)
      inputValue.value = ''
    } else if (result.reason) {
      emit('insert-reject', result.reason)
    }
  }

  /** 删除指定下标的标签 */
  function removeTag(index: number): void {
    if (props.disabled || props.readonly) return
    const next = removeInputTag(tags.value, index)
    if (next !== tags.value) {
      emit('input', next)
      emit('change', next)
    }
  }

  /** 输入框键盘事件：触发键提交 + Backspace 空输入时删尾标签 */
  function onKeydown(event: KeyboardEvent): void {
    if (props.disabled || props.readonly) return
    if (isInputTagTriggerKey(event.key, trigger.value)) {
      event.preventDefault()
      commit()
      return
    }
    if (event.key === 'Backspace' && inputValue.value === '') {
      const next = removeLastInputTag(tags.value)
      if (next !== tags.value) {
        emit('input', next)
        emit('change', next)
      }
    }
  }

  return {
    inputValue,
    tags,
    inputTagClasses,
    inputTagStyle,
    placeholderText,
    commit,
    removeTag,
    onKeydown,
  }
}
