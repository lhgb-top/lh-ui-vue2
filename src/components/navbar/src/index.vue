<template>
  <!--
    Vue2 单根约束（M2 红线 #1）：fixed + placeholder 时占位元素是 nav 的兄弟，
    用 display: contents 的中性容器承接双根，不影响布局与透传。
  -->
  <div class="lh-navbar__host" style="display: contents">
    <nav
      :class="rootClasses"
      role="navigation"
      :aria-label="ariaLabel"
      v-bind="$attrs"
      v-on="$listeners"
    >
      <div v-if="hasLeft || $slots.left" class="lh-navbar__left">
        <slot name="left">
          <button
            v-if="hasLeft"
            type="button"
            class="lh-navbar__btn"
            :aria-label="leftBtnLabel"
            @click="handleLeftClick"
          >
            <LhIcon
              v-if="props.leftIcon"
              class="lh-navbar__icon"
              :name="props.leftIcon"
              aria-hidden="true"
            />
            <span v-if="props.leftText">{{ props.leftText }}</span>
          </button>
        </slot>
      </div>
      <div class="lh-navbar__title">
        <slot name="title">{{ props.title }}</slot>
      </div>
      <div v-if="hasRight || $slots.right" class="lh-navbar__right">
        <slot name="right">
          <button
            v-if="hasRight"
            type="button"
            class="lh-navbar__btn"
            :aria-label="rightBtnLabel"
            @click="handleRightClick"
          >
            <LhIcon
              v-if="props.rightIcon"
              class="lh-navbar__icon"
              :name="props.rightIcon"
              aria-hidden="true"
            />
            <span v-if="props.rightText">{{ props.rightText }}</span>
          </button>
        </slot>
      </div>
    </nav>
    <div
      v-if="showPlaceholder"
      class="lh-navbar__placeholder"
      aria-hidden="true"
    ></div>
  </div>
</template>

<script lang="ts">
// 2.7 无 defineOptions：并列普通 <script> 声明组件名（registry 测试依赖 name 一致）
// inheritAttrs: false 让 $attrs 显式落到 nav 元素（红线 #8）
export default { name: 'LhNavbar', inheritAttrs: false }
</script>

<script lang="ts" setup>
import type { PropType } from 'vue'
import LhIcon from '../../icon'
import { useLhNavbar } from './index'
import type { LhNavbarProps } from './types'

/**
 * 2.7 type-only defineProps 不支持跨文件 interface：运行时声明 + PropType（AGENTS.md 红线 #2）
 */
const props = defineProps({
  title: { type: String, default: undefined },
  leftText: { type: String, default: undefined },
  leftIcon: { type: String as PropType<LhNavbarProps['leftIcon']>, default: undefined },
  rightText: { type: String, default: undefined },
  rightIcon: { type: String as PropType<LhNavbarProps['rightIcon']>, default: undefined },
  bordered: { type: Boolean, default: undefined },
  fixed: { type: Boolean, default: undefined },
  placeholder: { type: Boolean, default: undefined },
  label: { type: String, default: undefined },
})

const emit = defineEmits(['left-click', 'right-click'])

const {
  hasLeft,
  hasRight,
  rootClasses,
  showPlaceholder,
  ariaLabel,
  leftBtnLabel,
  rightBtnLabel,
  handleLeftClick,
  handleRightClick,
} = useLhNavbar(props, emit)
</script>
