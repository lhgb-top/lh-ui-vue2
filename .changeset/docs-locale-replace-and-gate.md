---
'@lh-ui/vue2': patch
---

文档站语言切换体验改进：

- 语言切换是「同一页换语言」而非新页面：VuePress 全局路由守卫识别 locale 前缀跨段跳转（`/guide/x` ↔ `/ko/guide/x` 等），`next(false)` + `router.replace(to.fullPath)`，保持 SPA 无刷新、不留历史条目，back 直达切换前页面；`replacing` 标志防 replace 自身重入，初始路由（from 为 VueRouter START）不触发，SSR 与首次进入安全。
- `buildSiteLocales()` 加内容门禁：目标语言内容目录 `docs/<key>/` 尚不存在时跳过该语言（切换器不展示空内容语言，避免点到无翻译的语言），目录出现后守卫自动失效，无需手工撤销。
