<template>
  <div :class="rootClasses" role="img" :aria-label="ariaLabel">
    <svg
      v-if="result"
      class="lh-barcode__svg"
      :viewBox="`0 0 ${modules} 1`"
      preserveAspectRatio="none"
      :width="svgWidth"
      :height="height"
    >
      <rect v-if="props.bgColor" :width="modules" :height="1" :fill="props.bgColor" />
      <path class="lh-barcode__module" :d="path" :fill="barColor" />
    </svg>
    <div v-if="text" class="lh-barcode__text">{{ text }}</div>
  </div>
</template>

<script lang="ts">
// 2.7 无 defineOptions：并列普通 <script> 声明组件名（registry 测试依赖 name 一致）
export default { name: 'LhBarcode' }
</script>

<script lang="ts" setup>
import type { PropType } from 'vue'
import { useLhBarcode } from './index'
import type { LhBarcodeType } from './types'

/**
 * 2.7 type-only defineProps 不支持跨文件 interface：运行时声明 + PropType（AGENTS.md 红线 #2）
 */
const props = defineProps({
  value: { type: String, default: '' },
  type: { type: String as PropType<LhBarcodeType>, default: undefined },
  height: { type: Number, default: undefined },
  margin: { type: Number, default: undefined },
  color: { type: String, default: undefined },
  bgColor: { type: String, default: undefined },
  showText: { type: Boolean, default: undefined },
  label: { type: String, default: undefined },
})

const { result, path, modules, height, svgWidth, barColor, text, rootClasses, ariaLabel } =
  useLhBarcode(props)
</script>
