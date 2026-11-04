---
'@lh-ui/vue2': minor
---

# Input 新增 labelPosition / labelWidth，Form labelPosition 支持 bottom

- Input 新增 `labelPosition`（默认 `'float'`）：`float` 浮动标签（聚焦或有值时浮到控件左上缺口缩小，有值失焦不回落）、`top` / `bottom` 静态上下、`left` / `right` 与控件同行内联（label 在控件左 / 右侧）
- Input 新增 `labelWidth`（`string | number`），仅为 `left` / `right` 位置的标签定宽（数字按 px，字符串原样）
- Form 的 `labelPosition` 扩为 `'left' | 'right' | 'top' | 'bottom'`：`left` / `right` 沿 Element Plus 口径为控件左侧标签的文字对齐方向而非标签位置，新增 `bottom` 表示标签在控件下方
- 文档（input / form）补五档标签位置说明与示例，九语言同步
