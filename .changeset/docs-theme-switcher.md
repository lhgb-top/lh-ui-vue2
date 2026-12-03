---
'@lh-ui/vue2': patch
---

文档站新增国风预设色板切换器（VuePress 1 / Vue 2.7 版）：
- theme/components/PresetThemeSwitcher.vue 浮动切换器（Options API），色点按钮
  + 五预设下拉，localStorage 键 lh-docs-preset；
- theme/composables/useDocsPresetTheme.ts 直接消费 share 根入口聚合导出
  （webpack 4 无 exports 字段解析，客户端走 local-share-alias-webpack），
  预设变量写 `<style id="lh-preset-theme">` 样式表节点（不写内联 style，
  避免压过暗色变量表）；
- config.ts head 加 PRESET_FOUC_SCRIPT 防闪烁；styles/index.styl 把默认主题
  $accentColor 落点改引 `var(--lh-primary-color)`，切换预设时外壳整体换色；
- Layout.vue page-bottom 插槽同时挂载预设切换器与既有暗色切换器；
- 顺带修复构建阻塞：buildSidebar 加条目级内容门禁（译本目录缺该组件页时
  隐藏侧栏条目），消除扩编新增 17 个组件页在各译本下缺失导致的
  SidebarLinks 渲染崩溃（TypeError: reading 'match' of undefined）。
