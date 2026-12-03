import { computed, ref } from 'vue'
import {
  getEllipsisStyle,
  getTextAria,
  getTextClassNames,
  getTextTag,
} from '@lh-ui/share/core/text'
import { sxToStyle } from '@lh-ui/share/core/shared/sx'
import { generateId } from '@lh-ui/share/utils'
import { t } from '../../../locale'
import type { LhTextProps } from './types'

export interface LhTextEmits {
  /** 复制按钮点击，参数为实际写入的文本（插槽渲染内容） */
  (e: 'copy', text: string): void
}

/**
 * Text 组件 Composable（纯逻辑在 @lh-ui/share/core/text）
 */
export function useLhText(props: LhTextProps, emit: LhTextEmits) {
  const contentRef = ref<HTMLElement | null>(null)
  const copied = ref(false)
  let copyTimer: ReturnType<typeof setTimeout> | undefined

  const copyButtonId = generateId('lh-text-copy')

  const sxStyle = computed(() => sxToStyle(props.sx ?? {}))

  // 自定义 tag 优先于级别默认（getTextTag 只认 level，tag 覆盖是 UI 层职责）
  const renderTag = computed(() => props.tag || getTextTag(props.level))

  const textClasses = computed(() =>
    getTextClassNames({
      level: props.level ?? 'p',
      type: props.type ?? 'default',
      strong: !!props.strong,
      italic: !!props.italic,
      underline: !!props.underline,
      mark: !!props.mark,
      code: !!props.code,
      ellipsis: props.ellipsis ?? false,
      disabled: !!props.disabled,
    }),
  )

  const ellipsisStyle = computed(() => getEllipsisStyle(props.ellipsis ?? false))

  const textAria = computed(() =>
    getTextAria({ copyButtonId: props.copyable ? copyButtonId : undefined }),
  )

  const copyButtonLabel = computed(() =>
    props.copyLabel ?? (copied.value ? t('text.copied', '已复制') : t('text.copy', '复制')),
  )

  async function handleCopy() {
    if (props.disabled) return
    const text = contentRef.value?.textContent ?? ''
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(text)
      }
    } catch {
      // 剪贴板不可用（非 https / 无权限）时静默降级：仍切到「已复制」并抛事件，
      // 业务层可依 copy 事件自行兜底
    }
    copied.value = true
    emit('copy', text)
    if (copyTimer) clearTimeout(copyTimer)
    copyTimer = setTimeout(() => {
      copied.value = false
    }, 2000)
  }

  return {
    contentRef,
    copied,
    copyButtonId,
    sxStyle,
    renderTag,
    textClasses,
    ellipsisStyle,
    textAria,
    copyButtonLabel,
    handleCopy,
  }
}
