---
'@lh-ui/vue2': minor
---

新增 `LhHighlight` 文本高亮组件（新组件族批次 2）：

- **能力**：关键词高亮（`keywords` 支持字符串与数组，大小写归一匹配、
  重叠词取最长匹配、转义正则元字符）、`caseSensitive` 大小写敏感开关、
  `highlightClass` / `highlightStyle` 透传到 `mark`、`maxLength` 截断追加
  省略号、整段无命中时根加 `--plain` 修饰
- **插槽**：`highlight` 作用域插槽收到 `{ keyword, index, segment }`，
  自定义命中段内部渲染（外层始终保留 `mark` 语义与透传类名 / 样式）
- **无障碍**：`aria-label` 由 `highlightLabel` 提供，未传取内容前 40 字符
  摘要；命中段使用浏览器原生 `<mark>` 语义
- 切分与类名 / 摘要换算消费 `@lh-ui/share/core/highlight` 纯逻辑
  （composable + SFC 胶水）；dev 沙箱 demo、docs 页（九语侧边栏标签）
  同步登记；单测 13 例
