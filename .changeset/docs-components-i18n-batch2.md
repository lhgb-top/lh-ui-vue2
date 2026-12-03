---
'@lh-ui/vue2': patch
---

补齐 17 个组件页的九语言译本（文档站九语言内容完整里程碑）：
- docs/{en,zh-TW,ja,ko,es,ar,fr,ru}/components/ 下的
  autocomplete / carousel / circle-progress / countdown / ellipsis /
  floating-panel / highlight / image-preview / index-bar / link / list /
  pull-refresh / qrcode / search / signature / text / watermark
  共 136 页，按 docs/i18n/glossary.md 术语表与既有译本文风翻译；
- 格式串字面量 `DD天HH:mm:ss.S` 及渲染结果保持原样（与 android/harmony/
  uniapp 既有英文译本约定一致，属代码块不译范畴）；
- 至此 79 个组件页在九语言下全部齐备，语言切换不再触发回退/404 兜底。
