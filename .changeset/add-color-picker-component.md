---
'@lh-ui/vue2': minor
---

# 新增 ColorPicker 颜色选择组件

- 面板：饱和度 / 明度板（水平 s、垂直 v）、色相滑杆、透明度滑杆（`showAlpha` 可关）、hex / rgb 输入、预设色板（`predefine`，点击后自动关闭）
- Props：`v-model` / `format`（hex 或 rgb，hex 下 a<1 输出 8 位）/ `size` / `disabled` / `showAlpha` / `predefine` / `teleportTarget` / `sx`
- Events：`input` / `change`（面板拖动实时提交）
- 纯颜色数学（解析 / HSV↔RGB / 格式化 / 钳制）消费 `@lh-ui/share/core/color-picker`，样式来自 share `styles/color-picker`
- 精度约定：hex 输入与预设色按解析值精确提交；滑杆路径经 HSV 中间态存在 1 位量化损耗（core 语义）
- 无障碍：触发器 `role="button"` + `aria-haspopup="dialog"`，面板 `role="dialog"`，滑杆 `role="slider"`；Enter / 空格打开，Escape 关闭
