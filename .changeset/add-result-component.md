---
'@lh-ui/vue2': minor
---

# 新增 Result 结果页组件

- 状态：success / warning / info / error（默认 info），各配图标与主题配色
- Props：`status` / `title` / `subtitle` / `icon`（自定义图标名覆盖默认）/ `sx`
- 插槽：`icon` / `title` / `subtitle` / `extra`（操作区），插槽优先于同名 prop
- 纯逻辑消费 `@lh-ui/share/core/result`（状态类名、图标映射、合法性守卫），样式来自 share `styles/result`
- 无障碍：根元素 `role="status"`，图标区 `aria-hidden="true"`
