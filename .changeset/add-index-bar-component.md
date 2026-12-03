---
'@lh-ui/vue2': minor
---

新增 `LhIndexBar` 索引栏组件（新组件族批次 1 收尾件，三件套）：

- **组件**：`LhIndexBar`（侧栏 + 内容滚动区）+ `LhIndexBarGroup`（锚点分组，
  prop `index`）+ `LhIndexBarItem`（普通条目，`disabled`）
- **能力**：点击 / 触摸侧栏定位分组（scrollTo）、scroll-spy 激活联动、
  分组头吸顶（`sticky-offset-top` 计入偏移）、激活索引高亮
  （`highlight-color` 经 provide/inject 注入子件）、item 插槽、触摸提示气泡
- scroll-spy 换算（`resolveActiveIndex`）与触摸换算（`hitIndexBar`）消费
  `@lh-ui/share/core/index-bar` 纯逻辑；本端只写 DOM 测量 + scrollTo 胶水
- dev 沙箱 demo、docs 页（八语侧边栏标签）同步登记；单测 11 例
  （VTU v1 WrapperArray 口径 + jsdom 桩 getBoundingClientRect 模拟布局）
