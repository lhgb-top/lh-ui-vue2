---
'@lh-ui/vue2': patch
---

修复文档站非默认 locale 页面 SSR 构建全部失败（`ReferenceError: pageMeta is not defined`，9 语言中 8 个 × 63 页共 504 页渲染失败）：

- 根因 1（导航守卫）：2026-10-15 加入的「语言切换不入历史栈」全局守卫在首屏导航时误判「跨段」——from 是 vue-router START 路由（path '/'、matched 为空），按 from.path 取 locale 段得到 ''，与目标 locale 段（'en'、'ko'…）不等，触发 next(false) + router.replace 重入 dance，在 SSR 下把导航卡死，路由停在空状态，GlobalLayout 不渲染，updateMeta 根 mixin 不执行，SSR 模板求值缺 pageMeta 抛 ReferenceError。修正：from.matched 为空（START 路由）时直接放行（START 无历史条目可保，push 与 replace 无差别；浏览器内 SPA 语言切换的改写行为不变）。
- 根因 2（内容门禁路径）：`buildSiteLocales()` 的目录存在性检查 `resolve(__dirname, dir)` 漏了「..」，永远解析到不存在的 `docs/.vuepress/<locale>`，导致除 '/' 外所有 locale 被静默过滤，siteData.locales 只剩根 locale（locale 页 $lang/$siteTitle 等全部回退中文）。修正为 `resolve(__dirname, '..', dir)`。
