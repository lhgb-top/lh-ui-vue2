<template>
  <div
    ref="pickerRef"
    :class="pickerClasses"
    :style="pickerStyle"
    role="button"
    tabindex="0"
    :aria-expanded="internalVisible ? 'true' : 'false'"
    :aria-controls="panelId"
    aria-haspopup="dialog"
    :aria-label="triggerAriaLabel"
    @click="onTriggerClick"
    @keydown="onTriggerKeydown"
  >
    <span
      class="lh-color-picker__swatch"
      :style="{ backgroundColor: swatchColor }"
      aria-hidden="true"
    ></span>
    <span class="lh-color-picker__value">{{ displayValue }}</span>

    <!-- 面板 host：Vue2 无 Teleport，mounted 时移到 teleportTarget（默认 body） -->
    <div ref="panelHostRef">
      <div
        v-show="internalVisible"
        :id="panelId"
        ref="panelRef"
        class="lh-color-picker__panel"
        role="dialog"
        :aria-label="triggerAriaLabel"
        :style="panelStyle"
      >
        <!-- 饱和度 / 明度板（水平 s、垂直 v） -->
        <div
          ref="saturationRef"
          class="lh-color-picker__saturation"
          :style="saturationStyle"
          @pointerdown="onSaturationPointerdown"
        >
          <span
            class="lh-color-picker__saturation-pointer"
            :style="saturationPointerStyle"
          ></span>
        </div>

        <!-- 色相滑杆 -->
        <div
          ref="hueRef"
          class="lh-color-picker__slider lh-color-picker__hue"
          role="slider"
          aria-label="色相"
          :aria-valuenow="hueAriaValue"
          aria-valuemin="0"
          aria-valuemax="360"
          @pointerdown="onHuePointerdown"
        >
          <span
            class="lh-color-picker__slider-thumb"
            :style="hueThumbStyle"
          ></span>
        </div>

        <!-- 透明度滑杆 -->
        <div
          v-if="props.showAlpha"
          ref="alphaRef"
          class="lh-color-picker__slider lh-color-picker__alpha"
          role="slider"
          aria-label="透明度"
          :aria-valuenow="alphaAriaValue"
          aria-valuemin="0"
          aria-valuemax="100"
          @pointerdown="onAlphaPointerdown"
        >
          <span
            class="lh-color-picker__slider-thumb"
            :style="alphaThumbStyle"
          ></span>
        </div>

        <!-- 十六进制 / rgb 输入 -->
        <input
          v-model="inputText"
          class="lh-color-picker__input"
          :placeholder="inputPlaceholder"
          :aria-label="t('colorPicker.inputLabel', '颜色值')"
          @change="onInputChange"
          @keydown.enter.prevent="onInputChange"
        />

        <!-- 预设色板 -->
        <ul
          v-if="props.predefine && props.predefine.length"
          class="lh-color-picker__predefine"
        >
          <li
            v-for="(color, index) in props.predefine"
            :key="index"
            class="lh-color-picker__predefine-item"
            :style="{ backgroundColor: color }"
            :title="color"
            tabindex="0"
            @click="onPredefineClick(color)"
            @keydown.enter.prevent="onPredefineClick(color)"
          ></li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
// 2.7 无 defineOptions：并列普通 <script> 声明组件名（registry 测试依赖 name 一致）
export default { name: 'LhColorPicker' }
</script>

<script lang="ts" setup>
import type { PropType } from 'vue'
import { useLhColorPicker } from './index'
import { t } from '../../../locale'
import type { LhColorPickerProps } from './types'
import type { LhComponentSize } from '@lh-ui/share/core/shared/types'
import type { LhColorFormat } from '@lh-ui/share/core/color-picker'
import { isValidElementOrSelector } from '../../../utils/element-prop'

/**
 * 2.7 type-only defineProps 不支持跨文件 interface：运行时声明 + PropType（AGENTS.md 红线 #2）
 */
const props = defineProps({
  value: { type: String, default: undefined },
  format: {
    type: String as PropType<LhColorFormat>,
    default: 'hex',
    validator: (v: string) => ['hex', 'rgb'].includes(v),
  },
  size: {
    type: String as PropType<LhComponentSize>,
    default: 'medium',
    validator: (v: string) => ['small', 'medium', 'large'].includes(v),
  },
  disabled: { type: Boolean, default: false },
  showAlpha: { type: Boolean, default: true },
  predefine: { type: Array as PropType<string[]>, default: undefined },
  teleportTarget: {
    validator: isValidElementOrSelector,
    default: 'body',
  } as PropType<LhColorPickerProps['teleportTarget']>,
  sx: { type: [Object, Array, String] as PropType<LhColorPickerProps['sx']>, default: undefined },
})

const emit = defineEmits(['input', 'change'])

const {
  pickerRef,
  panelRef,
  panelHostRef,
  saturationRef,
  hueRef,
  alphaRef,
  panelId,
  internalVisible,
  pickerClasses,
  pickerStyle,
  displayValue,
  swatchColor,
  panelStyle,
  saturationStyle,
  saturationPointerStyle,
  hueThumbStyle,
  alphaThumbStyle,
  inputText,
  inputPlaceholder,
  triggerAriaLabel,
  hueAriaValue,
  alphaAriaValue,
  onTriggerClick,
  onTriggerKeydown,
  onSaturationPointerdown,
  onHuePointerdown,
  onAlphaPointerdown,
  onInputChange,
  onPredefineClick,
} = useLhColorPicker(props, emit)
</script>
