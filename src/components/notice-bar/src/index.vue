<template>
  <div
    v-if="!closed"
    :class="rootClasses"
    role="alert"
    :aria-label="ariaLabel"
  >
    <LhIcon
      v-if="props.leftIcon"
      class="lh-notice-bar__icon"
      :name="props.leftIcon"
      aria-hidden="true"
    />
    <div ref="viewportRef" class="lh-notice-bar__viewport">
      <!--
        滚动位移由 composable 直接写 inline transform（WAAPI 作用于合成层，
        rAF 兜底逐帧写 style）；此元素不绑 :style，避免每次重渲染覆盖位移
      -->
      <div ref="contentRef" class="lh-notice-bar__content">{{ display }}</div>
    </div>
    <button
      v-if="props.closeable"
      type="button"
      class="lh-notice-bar__close"
      :aria-label="closeLabel"
      @click="handleClose"
    >
      <LhIcon name="close" aria-hidden="true" />
    </button>
  </div>
</template>

<script lang="ts">
// 2.7 无 defineOptions：并列普通 <script> 声明组件名（registry 测试依赖 name 一致）
export default { name: 'LhNoticeBar' }
</script>

<script lang="ts" setup>
import type { PropType } from 'vue'
import LhIcon from '../../icon'
import { useLhNoticeBar } from './index'
import type { LhNoticeBarMode, LhNoticeBarProps } from './types'

/**
 * 2.7 type-only defineProps 不支持跨文件 interface：运行时声明 + PropType（AGENTS.md 红线 #2）
 */
const props = defineProps({
  text: { type: String, default: undefined },
  mode: { type: String as PropType<LhNoticeBarMode>, default: undefined },
  speed: { type: Number, default: undefined },
  delay: { type: Number, default: undefined },
  closeable: { type: Boolean, default: undefined },
  leftIcon: { type: String as PropType<LhNoticeBarProps['leftIcon']>, default: undefined },
  label: { type: String, default: undefined },
})

const emit = defineEmits(['close', 'replay'])

const {
  viewportRef,
  contentRef,
  closed,
  display,
  rootClasses,
  ariaLabel,
  closeLabel,
  rolling,
  duration,
  loopPeriod,
  handleClose,
  replay,
  refresh,
} = useLhNoticeBar(props, emit)

defineExpose({
  /** 重播：重置关闭态与播报行，重测几何并重启滚动，抛 replay 事件 */
  replay,
  /** 手动触发重测（文案 / 容器尺寸外部变化时可用） */
  refresh,
  /** 当前是否处于滚动态（几何测量完成后的派生态） */
  rolling,
  /** 当前播报周期（ms）与循环位移（px），供外部断言 / 联调 */
  duration,
  loopPeriod,
  closed,
})
</script>
