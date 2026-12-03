---
'@lh-ui/vue2': minor
---

新增 Carousel 轮播组件（新组件族批次 1）：触摸拖拽（位移 / 速度双阈值）、自动轮播
（hover 与拖拽期间暂停）、循环回绕与边界钳制两种模式、dots 指示器（bottom / overlay）
与桌面箭头；方向键 ←/→ 翻页。页序数学在 `@lh-ui/share/core/carousel`；箭头文案键
`carousel.prev / carousel.next` 已随 share 十语言包补齐。模板遵守 2.7 红线
（动态组件单根、aria 字符串化）。
