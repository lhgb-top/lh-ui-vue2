---
'@lh-ui/vue2': minor
---

新增 `LhFloatingPanel` 悬浮面板组件（新组件族批次 3）：

- **能力**：fixed 底部悬浮面板，`anchors` 吸附高度数组（数值 px 或
  `'40%'` 视口百分比，默认 `[60, '40%']`，内部升序去重换算）、
  `modelValue` 档位下标受控（未传默认最高档）、`contentDraggable`
  内容区可拖拽（默认 true，false 时仅头部把手）、`safeAreaInsetBottom`
  底部安全区留白（默认 true）、`disabled` 禁用拖拽
- **拖拽吸附**：头部把手（或内容区）pointer 拖拽，`computeDragHeight`
  跟手（`--dragging` 修饰关闭高度过渡），松手 `resolveSnapIndex`
  吸附最近锚点并抛 `change` / `update:modelValue`；受控优先，
  外部 `modelValue` 推进覆盖内部档位
- **事件**：`update:modelValue`（`.sync` 受控）、`change`（吸附档位变化）、
  `heightChange`（高度变化，拖拽跟手实时抛）
- **插槽**：`header` 头部把手区（默认渲染 `__handle` 指示条，可自定义）、
  `default` 面板内容
- **无障碍**：`role="region"` + `aria-label`（`getFloatingPanelAria`
  生成「悬浮面板 第 i/N 档」，`label` 可覆盖）
- **架构**：锚点换算 / 吸附 / 钳制全部消费
  `@lh-ui/share/core/floating-panel` 纯逻辑（composable + SFC 胶水）；
  dev 沙箱 demo、docs 页（九语侧边栏标签）同步登记；单测 11 例
