---
'@lh-ui/vue2': minor
---

新增 `LhCircleProgress` 进度环组件（新组件族批次 2）：

- **能力**：`modelValue`（0-100 受控，越界由 share core 钳制）、`size` /
  `strokeWidth` 尺寸换算、`color` 单色或渐变色数组（≥2 项渲染
  `defs > linearGradient`，同页多实例 id 唯一）、`trackColor` 轨道色、
  `clockwise=false` svg 追加 `scaleX(-1)` 翻转扫描方向、`startAngle`
  （0 = 12 点钟、顺时针为正）经 `getCircleRotation` 换算为 svg rotate、
  `linecap` 端点形状、`showText=false` 根加 `--no-text` 修饰
- **文案**：默认取整百分号（`formatCircleText`），`format` 自定义
  （入参为钳制后的百分比），默认插槽覆盖整段文案
- **无障碍**：`getCircleProgressAria` 注入 `role="progressbar"` +
  `aria-valuemin/max/now`（已钳制）+ `label` 可达名称
- **架构**：纯受控、无内部态、无事件；环几何 / 颜色 / 文案换算全部消费
  `@lh-ui/share/core/circle-progress` 纯逻辑（composable + SFC 胶水）；
  dev 沙箱 demo、docs 页（九语侧边栏标签）同步登记；单测 16 例
