import { computed } from 'vue'
import {
  getResultClassNames,
  getResultIconName,
  isValidResultStatus,
} from '@lh-ui/share/core/result'
import { sxToStyle } from '@lh-ui/share/core/shared/sx'
import type { LhResultProps } from './types'

/**
 * Result 组件 Composable（状态类名/图标计算在 @lh-ui/share/core/result）
 */
export function useLhResult(props: LhResultProps) {
  // 运行时不因 validator 收窄非法值（M2 红线 #3）：非法 status 在此收敛回 info
  const status = computed(() =>
    isValidResultStatus(props.status ?? 'info') ? props.status! : 'info',
  )

  const resultClasses = computed(() => getResultClassNames({ status: status.value }))

  const resultStyle = computed(() => sxToStyle(props.sx ?? {}))

  /** 图标名：自定义图标优先，回退状态默认图标 */
  const iconName = computed(() => getResultIconName(status.value, props.icon))

  return { resultClasses, resultStyle, iconName }
}
