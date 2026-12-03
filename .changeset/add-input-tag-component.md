---
'@lh-ui/vue2': minor
---

# 新增 InputTag 标签输入组件

- 输入文本按触发键（`enter` / `space` / `comma`）生成标签，支持 × 删除与 Backspace 删尾
- Props：`v-model`（`value` + `input` 语义）/ `trigger` / `max` / `allowDuplicate` / `disabled` / `readonly` / `placeholder` / `sx`
- Events：`input` / `change` / `insert-reject`（空串 / 重复 / 超上限的拦截原因，供 UI 层决定是否提示）
- 纯逻辑消费 `@lh-ui/share/core/input-tag`（插入 / 删除 / 触发键判定 / 拦截原因），样式来自 share `styles/input-tag`
