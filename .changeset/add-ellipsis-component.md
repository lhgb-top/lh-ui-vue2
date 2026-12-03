---
'@lh-ui/vue2': minor
---

新增 `LhEllipsis` 文本省略组件（新组件族批次 2）：

- **能力**：多行 CSS `line-clamp`（行数经 `--lh-ellipsis-rows` CSS
  变量驱动）、`middle` 中间省略走 JS 截断（首尾 8 字符 + 中段省略号）、
  `expandable` 展开 / 收起 action（受控 v-model 与非受控双形态）、
  自定义 actionText、Enter / Space 键盘操作、`aria-expanded` 同步
- 截断换算与展开态判定消费 `@lh-ui/share/core/ellipsis` 纯逻辑
  （composable + SFC 胶水）；dev 沙箱 demo、docs 页（八语侧边栏标签）
  同步登记；单测 9 例
