---
'@lh-ui/vue2': minor
---

新增 Qrcode 二维码组件（新组件族批次 2 末件）：自研纯 JS 编码渲染 SVG，
矩阵 / path 派生消费 `@lh-ui/share/core/qrcode`，样式来自 share
`styles/qrcode`（BEM `lh-qrcode`）。

- **编码链路**：`encodeQrcode(value, { level, version, margin })` → 矩阵 →
  `qrcodeToSvgPath` 合并 path（每深色模块一个 1×1 矩形，含静默区偏移）；
  UTF-8 字节模式、Reed-Solomon 纠错、掩码惩罚择优、格式 / 版本信息 BCH
  全部在 share 纯逻辑里（版本 1-40 全支持）
- **Props**：`value`（默认 ''）、`level`（L/M/Q/H，默认 M）、`version`
  （0 = 自动选最小可容纳版本）、`margin`（默认 4）、`color` / `bgColor`、
  `size`（默认 120）
- **视图**：根类 `lh-qrcode` + `role="img"` + `aria-label`（`label` 可覆盖
  默认「二维码」）；`<svg :viewBox="0 0 total total">`（total = size +
  2*margin），`bgColor` 渲染铺满 viewBox 的背景 rect，`width` / `height`
  = size px；矩阵与 path 由 computed 派生，无事件无插槽
- **空态守卫**：空 value 或超容量 / 固定版本装不下（encodeQrcode 抛错）
  时 try/catch 降级为不渲染 svg，根加 `--empty` 修饰并 `console.warn`
  兜底（布局与无障碍语义保留）
- **尺寸令牌联动**：size 写入根 CSS 变量 `--lh-qrcode-size` 供 share
  样式消费；`color` 未传走 `--lh-text-primary` 令牌兜底
- 附 demo（DEMOS 注册表唯一真源）、docs 页与九语言侧边栏条目、组件 spec
  （16 个用例）
