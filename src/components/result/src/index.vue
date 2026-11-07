<template>
  <div
    :class="resultClasses"
    :style="resultStyle"
    role="status"
  >
    <!-- 视觉区：图标插槽 > 状态默认图标 -->
    <div
      class="lh-result__icon"
      aria-hidden="true"
    >
      <slot name="icon">
        <LhIcon :name="iconName" />
      </slot>
    </div>

    <!-- 标题：插槽 > props -->
    <div
      v-if="props.title || $slots.title"
      class="lh-result__title"
    >
      <slot name="title">{{ props.title }}</slot>
    </div>

    <!-- 副标题：插槽 > props -->
    <div
      v-if="props.subtitle || $slots.subtitle"
      class="lh-result__subtitle"
    >
      <slot name="subtitle">{{ props.subtitle }}</slot>
    </div>

    <!-- 操作区 -->
    <div
      v-if="$slots.extra"
      class="lh-result__extra"
    >
      <slot name="extra"></slot>
    </div>
  </div>
</template>

<script lang="ts">
// 2.7 无 defineOptions：并列普通 <script> 声明组件名（registry 测试依赖 name 一致）
export default { name: 'LhResult' }
</script>

<script lang="ts" setup>
import type { PropType } from 'vue'
import LhIcon from '../../icon'
import { LH_RESULT_STATUS_CONST } from '@lh-ui/share/core/result'
import { useLhResult } from './index'
import type { LhResultProps } from './types'

/**
 * 2.7 type-only defineProps 不支持跨文件 interface：运行时声明 + PropType（AGENTS.md 红线 #2）
 */
const props = defineProps({
  status: {
    type: String as PropType<LhResultProps['status']>,
    default: 'info',
    validator: (v: string) => (LH_RESULT_STATUS_CONST as readonly string[]).includes(v),
  },
  title: { type: String, default: undefined },
  subtitle: { type: String, default: undefined },
  icon: { type: String, default: undefined },
  sx: { type: [Object, Array, String] as PropType<LhResultProps['sx']>, default: undefined },
})

const { resultClasses, resultStyle, iconName } = useLhResult(props)
</script>
