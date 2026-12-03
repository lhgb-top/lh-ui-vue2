<template>
  <div :class="rootClasses" :style="rootStyle" role="img" :aria-label="ariaLabel">
    <svg
      v-if="matrix"
      class="lh-qrcode__svg"
      :viewBox="`0 0 ${total} ${total}`"
      :width="size"
      :height="size"
    >
      <rect v-if="bgColor" :width="total" :height="total" :fill="bgColor" />
      <path class="lh-qrcode__module" :d="path" :fill="moduleColor" />
    </svg>
  </div>
</template>

<script lang="ts">
// 2.7 无 defineOptions：并列普通 <script> 声明组件名（registry 测试依赖 name 一致）
export default { name: 'LhQrcode' }
</script>

<script lang="ts" setup>
import type { PropType } from 'vue'
import { useLhQrcode } from './index'
import type { LhQrcodeEccLevel } from '@lh-ui/share/core/qrcode'

/**
 * 2.7 type-only defineProps 不支持跨文件 interface：运行时声明 + PropType（AGENTS.md 红线 #2）
 */
const props = defineProps({
  value: { type: String, default: '' },
  level: { type: String as PropType<LhQrcodeEccLevel>, default: 'M' },
  version: { type: Number, default: 0 },
  margin: { type: Number, default: 4 },
  color: { type: String, default: undefined },
  bgColor: { type: String, default: undefined },
  size: { type: Number, default: 120 },
  label: { type: String, default: undefined },
})

const { matrix, total, path, moduleColor, size, rootClasses, rootStyle, ariaLabel } = useLhQrcode(
  props,
)
</script>
