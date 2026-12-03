<template>
  <div
    :class="carouselClasses"
    :style="rootStyle"
    v-bind="carouselAria"
    @pointerdown="onPointerDown"
    @pointermove="onPointerMove"
    @pointerup="onPointerUp"
    @pointercancel="onPointerUp"
    @keydown="onKeydown"
    @mouseenter="pauseAutoplay"
    @mouseleave="resumeAutoplay"
  >
    <div
      class="lh-carousel__track"
      :class="trackClass"
      :style="trackStyle"
    >
      <div
        v-for="(item, index) in count"
        :key="index"
        class="lh-carousel__page"
        :aria-hidden="index !== current ? 'true' : 'false'"
      >
        <slot
          name="item"
          :index="index"
        >
          <slot></slot>
        </slot>
      </div>
    </div>

    <button
      v-if="props.showArrow && !props.disabled && count > 1"
      type="button"
      class="lh-carousel__arrow lh-carousel__arrow--prev"
      :aria-label="prevLabel"
      @click="go(-1)"
    >
      ‹
    </button>
    <button
      v-if="props.showArrow && !props.disabled && count > 1"
      type="button"
      class="lh-carousel__arrow lh-carousel__arrow--next"
      :aria-label="nextLabel"
      @click="go(1)"
    >
      ›
    </button>

    <div
      v-if="props.indicator !== 'none' && count > 0"
      class="lh-carousel__indicator"
      role="tablist"
    >
      <button
        v-for="index in count"
        :key="index"
        type="button"
        :class="getCarouselDotClassNames(index - 1 === current)"
        :aria-label="`${index} / ${count}`"
        @click="goTo(index - 1)"
      ></button>
    </div>
  </div>
</template>

<script lang="ts">
// 2.7 自定义 model：modelValue prop + input 事件（受控直显）
export default { name: 'LhCarousel', model: { prop: 'modelValue', event: 'input' } }
</script>

<script lang="ts" setup>
import type { PropType } from 'vue'
import { useSlots } from 'vue'
import { useLhCarousel } from './index'
import { getCarouselDotClassNames } from '@lh-ui/share/core/carousel'
import type { LhCarouselProps } from './types'
import type { LhSxProps } from '@lh-ui/share/core/shared/sx'

/**
 * 2.7 type-only defineProps 不支持跨文件 interface：运行时声明 + PropType（AGENTS.md 红线 #2）
 */
const props = defineProps({
  modelValue: { type: Number, default: undefined },
  autoplay: { type: Number, default: 0 },
  loop: { type: Boolean, default: true },
  indicator: { type: String as PropType<LhCarouselProps['indicator']>, default: 'dots' },
  indicatorPosition: {
    type: String as PropType<LhCarouselProps['indicatorPosition']>,
    default: 'bottom',
  },
  height: { type: Number, default: 200 },
  showArrow: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  ariaLabel: { type: String, default: undefined },
  sx: { type: [Object, Array, String] as PropType<LhSxProps>, default: undefined },
})

const emit = defineEmits(['input', 'change'])

const slots = useSlots() as {
  item?: (ctx: { index: number }) => unknown[]
  default?: () => unknown[]
}

const {
  count,
  current,
  carouselClasses,
  rootStyle,
  carouselAria,
  trackClass,
  trackStyle,
  prevLabel,
  nextLabel,
  goTo,
  go,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onKeydown,
  pauseAutoplay,
  resumeAutoplay,
} = useLhCarousel(props, emit, slots)

defineExpose({ prev: () => go(-1), next: () => go(1), goTo })
</script>
