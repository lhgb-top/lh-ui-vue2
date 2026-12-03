---
'@lh-ui/vue2': minor
---

新增 `LhSignature` 签名组件（新组件族批次 3）：

- **能力**：canvas 2d 手写签名板，`penColor` 笔色（未传走 `--lh-text-primary`
  令牌兜底）、`lineWidth` 线宽（默认 3）、`backgroundColor` 背景填充、
  `guideline` 基准辅助线、`height` 画布高度（默认 200）、`eraser`
  橡皮擦模式（`destination-out` 擦除路径，根加 `--eraser` 修饰）、
  `disabled` 禁用绘制（根加 `--disabled` 修饰）
- **绘制**：pointer 事件统一鼠标 / 触摸，经 `toSignaturePoint` 归一画布
  坐标（含位图 / css 比例换算），移动时 `drawSmoothSegment` 二次贝塞尔
  增量平滑；起笔落点圆点反馈，收笔按快照整幅重绘对齐口径
- **事件**：`start`（起笔）/ `signing`（绘制中，参数 `{ x, y, t? }`）/
  `end`（收笔）
- **方法（经 ref 调用）**：`toDataURL(type?, quality?)` 导出、`clear()`
  清空、`undo()` 撤销最后一笔（快照出栈 + 整幅重绘）、`isEmpty()` 判空
  （无笔迹时展示 `__placeholder` 占位文案）
- **无障碍**：`role="img"` + `aria-label`（`label` 可覆盖默认「签名」）
- **架构**：笔迹平滑 / 去抖 / 快照 / 重绘全部消费
  `@lh-ui/share/core/signature` 纯逻辑（composable + SFC 胶水）；
  dev 沙箱 demo、docs 页（九语侧边栏标签）同步登记；单测 13 例
