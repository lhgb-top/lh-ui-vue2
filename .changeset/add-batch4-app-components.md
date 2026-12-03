---
'@lh-ui/vue2': minor
---

新增批次 4 新组件族五件：Navbar / Tabbar / ActionSheet / NoticeBar / Barcode

- **Navbar 顶部导航栏**：title/leftText+leftIcon/rightText+rightIcon、bordered（默认 true）、
  fixed + placeholder 占位防塌陷（placeholder 默认跟随 fixed）、left/right/title 三具名槽；
  点击左右按钮抛 `left-click` / `right-click`；无障碍 nav role + 纯图标按钮文案兜底
  （`ariaLabels.back`）。存在性判定 / 类名 / 标签全部消费 `@lh-ui/share/core/navbar`
- **Tabbar 底部标签栏**：受控 `modelValue`（`.sync` / `v-model` 双绑）+ `items`
  （text / icon / activeIcon / dot / badge / disabled），角标格式化（`'dot'` / `'99+'` /
  数字 / 不渲染，badge 优先于 dot），激活下标越界钳制，`select` + `update:modelValue`
  双事件、禁用项与重复点击静默；`fixed` / `placeholder` / `safeAreaInsetBottom` 三布局
  开关，占位高度按实测量渲染。纯逻辑消费 `@lh-ui/share/core/tabbar`
- **ActionSheet 动作面板**：受控 `modelValue`，`items`（name / subname / disabled /
  color / group）按相邻 group 分组（组间分隔线）、禁用项不触发、`color: 'danger'` 危险态；
  `title` / `cancelText`（空串隐藏，默认本地化「取消」）、`closeOnClickMask`、
  `safeAreaInsetBottom`；显隐与弹层栈复用本仓 overlay 体系（`useLhOverlayStack` +
   share scroll-lock 引用计数，同 Dialog），Esc 恒可关闭且仅栈顶响应，Vue2 无 Teleport
  host 挂 body。核心纯逻辑消费 `@lh-ui/share/core/action-sheet`
- **NoticeBar 公告栏**：跑马灯播报，滚动几何（`shouldRollNotice` / `noticeRollDurationMs` /
  `noticeLoopText`）全部消费 `@lh-ui/share/core/notice-bar` 纯函数，渲染层 WAAPI（CSS
  animation 等价无缝循环）优先 + rAF 兜底双驱动；`\n` 分隔多行逐条轮播、mode=none 静止、
  speed / delay 透传、closeable 关闭抛 `close`、`replay()` 暴露方法抛 `replay` 并复位
- **Barcode 条形码**：CODE128（A/B/C 子集自动择优 + mod 103 校验位）与 EAN-13（12 位补
  校验位 / 13 位校验，690123456789 → 2），模块位 → SVG path 渲染（与 qrcode 同口径：
  viewBox `0 0 modules 1` + preserveAspectRatio 拉高）、height / margin / color / bgColor /
  showText 透传；非法输入（CODE128 非 ASCII / EAN13 校验失败）`console.warn` 兜底降级空态
- 五件均附 `tests/components/<name>.spec.ts`（合计 70+ 用例）、`dev/demos` 注册表五项与
  5174 沙箱页（`dev/<name>.html`）；`lhComponents` 注册表同步登记
