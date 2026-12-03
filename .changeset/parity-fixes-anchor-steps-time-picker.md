---
'@lh-ui/vue2': patch
---

# 契约对齐修复（与 lh-ui-plus 逐组件审计）

- `anchor` 补齐 `click` 事件：点击锚点链接时先对外抛出 `click`（携带原生 MouseEvent 与目标 id），再执行既有滚动（此前 LhAnchorEmits 已声明但未接线）
- `steps` 补齐 `themeVars` prop：组件级主题变量经 `useLhComponentTheme` 落成 `--lh-` 前缀内联样式，优先级同 plus（组件 themeVars > componentTheme.steps > 全局 themeVars > sx）
- `time-picker` 补齐 `start` / `end` props：小时列按范围过滤（`filterTimeColumnByRange`）、范围外选中值与「此刻」收敛（`clampTimeValue`）、键盘滚动回绕（`wrapTimeValueInRange`），默认 0~24 全量程行为不变
