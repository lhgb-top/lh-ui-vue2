<template>
  <!--
    Vue2 单根约束（M2 红线 #1）：fixed + placeholder 时占位元素是栏体的兄弟，
    用 display: contents 的中性容器承接双根，不影响布局与透传。
  -->
  <div class="lh-tabbar__host" style="display: contents">
    <div
      ref="rootRef"
      :class="rootClasses"
      role="tablist"
      :aria-label="ariaLabel"
      v-bind="$attrs"
      v-on="$listeners"
    >
      <button
        v-for="(item, index) in normalized"
        :key="index"
        type="button"
        :class="itemClasses[index]"
        role="tab"
        :aria-selected="index === activeIndex ? 'true' : 'false'"
        :aria-label="itemAria[index]"
        :disabled="item.disabled === true || undefined"
        @click="onItemClick(index)"
      >
        <span class="lh-tabbar__icon">
          <LhIcon
            v-if="itemIcons[index]"
            :name="itemIcons[index]"
            aria-hidden="true"
          />
          <!-- 角标与圆点（badge 优先于 dot；都不设不渲染） -->
          <span
            v-if="itemBadges[index] === 'dot'"
            class="lh-tabbar__dot"
            aria-hidden="true"
          ></span>
          <span
            v-else-if="itemBadges[index]"
            class="lh-tabbar__badge"
            aria-hidden="true"
          >{{ itemBadges[index] }}</span>
        </span>
        <span class="lh-tabbar__text">{{ item.text }}</span>
      </button>
    </div>
    <div
      v-if="showPlaceholder"
      class="lh-tabbar__placeholder"
      :style="placeholderHeight > 0 ? { height: `${placeholderHeight}px` } : undefined"
      aria-hidden="true"
    ></div>
  </div>
</template>

<script lang="ts">
// 2.7 无 defineOptions：并列普通 <script> 声明组件名（registry 测试依赖 name 一致）
// .sync 双绑：modelValue prop + update:modelValue 事件（AGENTS.md 红线 #3）
export default { name: 'LhTabbar', model: { prop: 'modelValue', event: 'update:modelValue' } }
</script>

<script lang="ts" setup>
import type { PropType } from 'vue'
import LhIcon from '../../icon'
import { useLhTabbar } from './index'
import type { LhTabbarItem } from './types'

/**
 * 2.7 type-only defineProps 不支持跨文件 interface：运行时声明 + PropType（AGENTS.md 红线 #2）
 */
const props = defineProps({
  modelValue: { type: Number, default: undefined },
  items: { type: Array as PropType<LhTabbarItem[]>, default: undefined },
  fixed: { type: Boolean, default: undefined },
  placeholder: { type: Boolean, default: undefined },
  safeAreaInsetBottom: { type: Boolean, default: undefined },
  label: { type: String, default: undefined },
})

const emit = defineEmits(['update:modelValue', 'select'])

const {
  rootRef,
  normalized,
  activeIndex,
  itemClasses,
  itemAria,
  itemBadges,
  itemIcons,
  rootClasses,
  ariaLabel,
  placeholderHeight,
  showPlaceholder,
  onItemClick,
} = useLhTabbar(props, emit)
</script>
