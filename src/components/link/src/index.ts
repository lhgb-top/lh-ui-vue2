import { computed } from 'vue'
import { getLinkAria, getLinkClassNames } from '@lh-ui/share/core/link'
import { sxToStyle } from '@lh-ui/share/core/shared/sx'
import type { LhLinkProps } from './types'

export interface LhLinkEmits {
  (e: 'click', event: MouseEvent): void
}

/**
 * Link 组件 Composable（纯逻辑在 @lh-ui/share/core/link）
 */
export function useLhLink(props: LhLinkProps, emit: LhLinkEmits) {
  // Vue2 模板单根（红线 #1）：a/span 双形态收进动态根元素，禁用时不再承载链接语义
  const rootTag = computed(() => (props.disabled ? 'span' : 'a'))

  const sxStyle = computed(() => sxToStyle(props.sx ?? {}))

  const linkClasses = computed(() =>
    getLinkClassNames({
      type: props.type ?? 'default',
      underline: props.underline ?? 'hover',
      disabled: !!props.disabled,
    }),
  )

  const linkAria = computed(() =>
    getLinkAria({ disabled: !!props.disabled, current: props.current }),
  )

  // 禁用时 href/target 不能透给 span：既误导读屏，也会让原生元素保留跳转语义
  const linkBind = computed(() =>
    props.disabled
      ? { ...linkAria.value }
      : { ...linkAria.value, href: props.href, target: props.target },
  )

  // 动态组件的监听单独走 v-on（红线 #9）：禁用时干脆不挂 click
  const on = computed(() => (props.disabled ? {} : { click: handleClick }))

  function handleClick(event: MouseEvent) {
    if (props.disabled) return
    emit('click', event)
  }

  return { rootTag, sxStyle, linkClasses, linkBind, on, handleClick }
}
