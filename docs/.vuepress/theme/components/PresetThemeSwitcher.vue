<script lang="ts">
/**
 * 预设主题切换器（VuePress 1.x / Vue 2.7 版）
 *
 * 与 VitePress 站的同名组件功能一致：色点按钮 + 下拉五预设色板，
 * localStorage 持久化（键 lh-docs-preset），首屏防闪烁由 config.ts head
 * 里的 PRESET_FOUC_SCRIPT 负责（同键读写）。
 *
 * 挂载方式与 DarkToggle 相同（Layout.vue 的 page-bottom 插槽 + position: fixed），
 * 位于暗色切换按钮上方（bottom 偏移避开 DarkToggle 的 40px + 间距）。
 * VuePress 1 默认主题无导航栏插槽，浮动入口是已确立的范式。
 */
import Vue from 'vue'
import {
  PRESETS,
  applyPreset,
  readStoredPreset,
  storePreset,
} from '../composables/useDocsPresetTheme'

// 悬停提示九语言（与 VitePress 站同组件的 SWITCHER_TITLE 一致）
const SWITCHER_TITLE: Record<string, string> = {
  'zh-CN': '主题预设',
  'zh-TW': '主題預設',
  'en-US': 'Theme preset',
  'ja-JP': 'テーマプリセット',
  'ko-KR': '테마 사전 설정',
  es: 'Tema predefinido',
  ar: 'السمة المعدة مسبقًا',
  'fr-FR': 'Thème préréglé',
  ru: 'Предустановленная тема',
}

export default Vue.extend({
  name: 'PresetThemeSwitcher',
  data() {
    return { open: false, preset: PRESETS[0].name }
  },
  computed: {
    // 预设名是意境词品牌名：中文站显中文真源，其余语言显英文对照名
    isZh(): boolean {
      return (this.$lang ?? 'zh-CN').startsWith('zh')
    },
    switcherTitle(): string {
      return SWITCHER_TITLE[this.$lang] ?? SWITCHER_TITLE['zh-CN']
    },
    currentLabel(): string {
      const found = PRESETS.find((p) => p.name === this.preset) ?? PRESETS[0]
      return this.isZh ? found.label : found.labelEn
    },
  },
  mounted() {
    this.preset = readStoredPreset()
    applyPreset(this.preset)
    document.addEventListener('click', this.onDocumentClick)
  },
  beforeDestroy() {
    document.removeEventListener('click', this.onDocumentClick)
  },
  methods: {
    toggle() {
      this.open = !this.open
    },
    choose(name: string) {
      this.preset = name
      applyPreset(name)
      storePreset(name)
      this.open = false
    },
    labelOf(p: { label: string; labelEn: string }): string {
      return this.isZh ? p.label : p.labelEn
    },
    // 点按组件外部收起下拉
    onDocumentClick(e: MouseEvent) {
      const root = this.$el as HTMLElement
      if (root && root.contains(e.target as Node)) return
      this.open = false
    },
  },
})
</script>

<template>
  <div class="lh-preset-switcher">
    <button
      class="lh-preset-switcher__btn"
      :title="switcherTitle"
      :aria-expanded="open"
      @click="toggle"
    >
      <span
        class="lh-preset-switcher__dot"
        :style="{ backgroundColor: 'var(--lh-primary-color)' }"
      />
      <span class="lh-preset-switcher__text">{{ currentLabel }}</span>
      <span class="lh-preset-switcher__arrow">{{ open ? '▴' : '▾' }}</span>
    </button>

    <div
      v-if="open"
      class="lh-preset-switcher__menu"
      role="listbox"
    >
      <button
        v-for="p in PRESETS"
        :key="p.name"
        class="lh-preset-switcher__item"
        :class="{ active: p.name === preset }"
        role="option"
        :aria-selected="p.name === preset"
        @click="choose(p.name)"
      >
        <span
          class="lh-preset-switcher__swatch"
          :style="{ backgroundColor: p.vars['--lh-primary-color'] }"
        />
        <span class="lh-preset-switcher__label">{{ labelOf(p) }}</span>
        <span
          v-if="p.name === preset"
          class="lh-preset-switcher__check"
        >✓</span>
      </button>
    </div>
  </div>
</template>

<style>
/* 与 DarkToggle 同批次的浮动入口：位于暗色按钮正上方 */
.lh-preset-switcher {
  position: fixed;
  right: 20px;
  bottom: 72px; /* DarkToggle 高 40px + 间距 12px */
  z-index: 30; /* v1 navbar z-index 20，需压过导航栏 */
}

.lh-preset-switcher__btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border: 1px solid var(--lh-border-color-light, #e5e0d8);
  border-radius: 8px;
  background: var(--lh-bg-color, #faf6f0);
  color: var(--lh-text-regular, #666);
  font-size: 13px;
  line-height: 1.4;
  cursor: pointer;
  box-shadow: 0 4px 16px rgba(42, 38, 34, 0.14);
  transition:
    transform 0.35s cubic-bezier(0.34, 1.3, 0.64, 1),
    box-shadow 0.3s ease;
}

.lh-preset-switcher__btn:hover {
  color: var(--lh-primary-color);
  border-color: var(--lh-primary-color);
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(42, 38, 34, 0.2);
}

.lh-preset-switcher__dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  flex: none;
  border: 1px solid rgba(0, 0, 0, 0.15);
}

.lh-preset-switcher__arrow {
  font-size: 10px;
  opacity: 0.6;
}

.lh-preset-switcher__menu {
  position: absolute;
  bottom: calc(100% + 6px);
  right: 0;
  z-index: 100;
  min-width: 168px;
  padding: 4px;
  border: 1px solid var(--lh-border-color-light, #e5e0d8);
  border-radius: 10px;
  background-color: var(--lh-bg-color, #faf6f0);
  box-shadow: 0 4px 16px rgba(42, 38, 34, 0.16);
}

.lh-preset-switcher__item {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 6px 8px;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: var(--lh-text-primary, #333);
  font-size: 13px;
  text-align: left;
  cursor: pointer;
}

.lh-preset-switcher__item:hover {
  background-color: var(--lh-hover-bg-color, #f5f2eb);
}

.lh-preset-switcher__item.active {
  background: var(--lh-primary-color-bg);
  color: var(--lh-selected-color, var(--lh-primary-color));
  font-weight: 600;
}

.lh-preset-switcher__swatch {
  width: 14px;
  height: 14px;
  border-radius: 4px;
  flex: none;
  border: 1px solid rgba(0, 0, 0, 0.15);
}

.lh-preset-switcher__label {
  flex: 1;
}

.lh-preset-switcher__check {
  font-size: 12px;
}

/* 暗色：跟随 [data-theme='dark'] 令牌翻转 */
[data-theme='dark'] .lh-preset-switcher__btn {
  border-color: var(--lh-border-color-light, #4a5568);
  color: var(--lh-text-secondary, #a0aec0);
  background: var(--lh-bg-color, #1a1a2e);
}

[data-theme='dark'] .lh-preset-switcher__menu {
  background-color: var(--lh-bg-color, #1a1a2e);
  border-color: var(--lh-border-color-light, #4a5568);
}

[data-theme='dark'] .lh-preset-switcher__dot,
[data-theme='dark'] .lh-preset-switcher__swatch {
  border-color: rgba(255, 255, 255, 0.25);
}
</style>
