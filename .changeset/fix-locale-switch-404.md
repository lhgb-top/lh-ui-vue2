---
'@lh-ui/vue2': patch
---

修复文档站「切换语言 404 / 落到中文首页」家族级缺陷（VuePress 1 变体）：
- 语言下拉按「当前页路径 + 目标 locale 前缀」拼链接、零存在性校验，译本
  缺页时切语言会 404（线上再被 nginx try_files 兜底成中文首页）。config
  构建期生成 locale 页面清单 JSON（放 .vuepress/ 根而非 theme/——theme 目录
  的非 .vue 文件会被 v1 主题扫描卷入编译导致子进程崩溃），enhanceApp.js
  的跨语言路由守卫据此把缺译本的目标改写为该语言首页；
- 新增 theme/layouts/NotFound.vue：缺失路径命中 locale 前缀且中文原文存在时，
  提示「本页暂无该语言译本」并给出原文链接与该语言首页链接；
- 侧栏条目级 existsSync 门禁为既有实现。译本补齐后门禁自动失效。
