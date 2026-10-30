---
'@lh-ui/vue2': patch
---

修复文档站 es 首页 frontmatter：`hero.tagline` 明文标量含「冒号+空格」（`código: un único core`），YAML 解析失败；给值加上双引号。
