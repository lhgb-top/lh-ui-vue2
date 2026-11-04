---
'@lh-ui/vue2': patch
---

# 弹层族修复批次：time-picker 回显、滚动锁引用计数、message 单条 offset

- **TimePicker 触发器回显未提交态【P1】**：`formatDisplay` 改为对绑定值 `extractTime` 后格式化；`open()` 补 `syncColumnsFromModel` 打开即重置内部列（与 plus / react 同款修复）
- **滚动锁引用计数**：Dialog / Drawer / Loading 改用 share 新模块 `lockScrollTarget` / `unlockScrollTarget`（与 plus 同款，loading 服务的 close→show 竞态同步解）
- **Message 单条 offset 生效**：host 去掉容器 `paddingTop`，单条 `offset` 走 `LhMessageItem` 的 `margin-top`（对齐 react / uniapp 与 share 样式契约）
- docs `message.md` Props 表补 `offset` 行（demo-code-sync 门禁）
