---
'@lh-ui/vue2': minor
---

新增 ImagePreview 图片预览组件（新组件族批次 2）：全屏遮罩图片浏览，
下标换算 / 缩放钳制 / 拖拽边界消费 `@lh-ui/share/core/image-preview`，
样式来自 share `styles/image-preview`（BEM `lh-image-preview`）。

- **受控下标**：`modelValue`（-1 / 不传 = 关闭），双绑走 `update:modelValue`
  （`.sync` 约定）；越界下标经 `resolveImagePreviewIndex` 归一（loop 取模回绕 /
  非 loop 钳制边界），翻页 / 打开抛 `change`，关闭抛 `close`
- **翻页**：桌面 `__nav--prev/next` 按钮（边界且非循环时隐藏，`getPrevIndex` /
  `getNextIndex` 为 -1 即不渲染）、`loop` 循环模式、`showIndex` 下标指示
  （`getImagePreviewIndexText`「1 / 5」）
- **手势子集**：原尺寸态水平滑动翻页（50px 阈值，右滑上一张 / 左滑下一张）、
  缩放态拖拽平移（`clampPan` 按尺寸度量钳制不露边缘）、滚轮缩放
  （`clampScale` 钳制到 `minZoom` / `maxZoom`，缩回最小档平移归零）
- **键盘**：`←` / `→` 翻页、`Esc` 关闭（visible 时生效，document keydown，
  与 dialog 同口径）
- **方法**：`open(index?)` / `close()` / `prev()` / `next()` 经 ref 暴露
- **无障碍**：根 `role="dialog"` + `aria-modal` + `getImagePreviewAria`
  默认「图片预览 第 i / N 张」标签（`label` 可覆盖），翻页 / 关闭按钮均带
  `aria-label`
- 弹层挂载遵循 2.7 无 Teleport 红线：host 根元素 mounted 时挂到 body
  （dialog 同口径）
- 附 demo（DEMOS 注册表唯一真源）、docs 页与九语言侧边栏条目、组件 spec
  （21 个用例）
