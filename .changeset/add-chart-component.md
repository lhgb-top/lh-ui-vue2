---
'@lh-ui/vue2': minor
---

# 新增 Chart 统计图组件

零三方依赖的纯 SVG 统计图（`type: 'bar' | 'line' | 'area' | 'pie' | 'donut'`），
几何与命中检测消费 `@lh-ui/share/core/chart`，样式来自 share `styles/chart`：

- **柱状图**：多系列分组并排（`stack` 切类目单柱堆叠），正负值锚 0 基线，nice 刻度
- **折线图**：`smooth` 单调三次贝塞尔防过冲；多系列叠加，数据点聚焦可达
- **面积图**：填充带向 0 基线闭合（`stack` 逐层堆叠），顶线复用折线渲染
- **饼图 / 环形图**：donut 内半径 0.6；单扇区 100% 退化为整圆路径
- **悬浮提示**：pointermove 命中检测 + 键盘 focus 双通道，画布顶部自动翻转
- **图例**：点击隐藏系列（调色板位置不漂移）；pie / donut 的图例为扇区静态色板
- **性能**：固定逻辑画布 + viewBox 矢量缩放，零 ResizeObserver / resize 监听；
  几何全 computed，仅 props / 图例态变化重算；入场动画纯 CSS 关键帧
- **主题**：调色板 / 网格 / 坐标轴 / 提示层全走 `--lh-chart-*` 令牌，暗色零适配
- **无障碍**：`role="img"` + 可达名称、视觉隐藏原始数据表、图例 `button` +
  `aria-pressed`、`prefers-reduced-motion` 兜底
- **兜底**：空数据空态占位（`empty` 插槽 / `emptyText` / 十语言文案）；
  `labels` 缺失按序号兜底；非法 `type` 收敛回 `bar`
