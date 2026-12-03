<script lang="ts">
import Vue from 'vue'

/**
 * 站点级布局外壳（VuePress 1.x）
 *
 * 作用：在默认主题布局之上注入站点专有元素（暗色切换器 DarkToggle、
 * 预设主题切换器 PresetThemeSwitcher）。本主题 extends @vuepress/theme-default，
 * 但 v1 的主题继承不会把「每个页面都要渲染的悬浮元素」自动加进来——默认主题的
 * Layout.vue 只渲染 navbar / sidebar / 页面内容。我们把父主题布局包一层，
 * 通过 page-bottom 插槽挂入两个浮动切换器（按钮自身 position: fixed，
 * 插槽位置不影响视觉）。
 *
 * 父主题布局通过 @parent-theme 别名引用（v1 主题继承约定：@theme 指向当前主题，
 * @parent-theme 指向被 extend 的主题）。本文件同时接管 Layout 这个布局名，
 * 使其成为站点的默认布局。
 */
import ParentLayout from '@parent-theme/layouts/Layout.vue'
import DarkToggle from '../components/DarkToggle.vue'
import PresetThemeSwitcher from '../components/PresetThemeSwitcher.vue'
import { beianCopyright } from '../beian'

export default Vue.extend({
  name: 'LhLayout',
  components: { ParentLayout, DarkToggle, PresetThemeSwitcher },
  // VuePress 1 无原生 locale.dir：按当前页面语言（$lang 由 ClientComputedMixin
  // 提供，值取自 config.locales 的 lang 键）注入 <html lang> / dir，ar 走 RTL。
  // 仅在客户端执行——SSR HTML 不含 dir，首屏会有极短 LTR 闪烁，代价小于改写 v1 的
  // html 模板；watch 让语言切换时同步刷新方向。
  computed: {
    // 备案/版权行：语言取当前页 $lang，图标路径拼站点 base（v-html 渲染）
    beianHtml(): string {
      return beianCopyright(this.$lang, (this.$site as unknown as { base?: string }).base || '/')
    },
  },
  mounted() {
    this.applyLangDir()
  },
  watch: {
    $lang() {
      this.applyLangDir()
    },
  },
  methods: {
    applyLangDir() {
      if (typeof document === 'undefined') return
      const el = document.documentElement
      el.lang = this.$lang
      el.dir = this.$lang === 'ar' ? 'rtl' : 'ltr'
    },
  },
})
</script>

<template>
  <ParentLayout>
    <template #page-bottom>
      <p
        class="lh-beian"
        v-html="beianHtml"
      />
      <PresetThemeSwitcher />
      <DarkToggle />
    </template>
  </ParentLayout>
</template>
