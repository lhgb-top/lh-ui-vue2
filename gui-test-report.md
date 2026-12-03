# lh-ui-vue2 GUI 黑盒回归报告

> 浏览器（IAB + node_repl MCP 驱动）黑盒回归，断言以 `playwright.domSnapshot()` /
> `evaluate()` / 交互事件为准。截图落盘于会话 artifacts，视觉核验留用户（本模型不支持图像输入）。

## 第一轮：统一补齐工程收尾 —— 新组件族 10 页逐页回归（2026-11-16，AI 代跑用户授权）

承接「统一新增并完善」工程 Phase 4；同轮全家族报告见根目录
`browser-regression/2026-11-16/report.md`，缺陷台账见 `docs/bugfix-log.md` §十五。

### 环境

- `node scripts/dev-all.mjs --sandbox-only`，vue2 沙箱 5174，demo 页路径为
  `http://localhost:5174/<name>.html`（直接位于站点根，非 `/dev/<name>.html`——
  早期误报「回落首页」即因路径写错）。
- vue2 沙箱无 `window.__errs` 收集机制（该机制为 react regression 页专有）；通过判据为
  页面渲染 + 交互正常 + 无运行时异常特征。

### 逐页结果（10/10 PASS）

| demo 页 | 关键断言 | 结果 |
| --- | --- | --- |
| qrcode | 5 个 SVG 矩阵渲染（默认 M 级 size=120 / size=160 margin=2 朱砂模块 / version=5 固定+背景 rect / 空值空态 / 超容量文本降级空态）；输入框 fill 后 path 长度 5906→4541 等实时重编码 | PASS |
| signature | canvas 就位；辅助线 / 橡皮擦 / 禁用开关三态翻转（label 随点击翻转）；撤销 / 清空安全；空态指示 true | PASS |
| circle-progress | 8 SVG（track+arc 各 16 circle）；-10/+10 受控联动：65%→95%→0%（钳底）→20%，dasharray 与文案同步 | PASS |
| highlight | 5 个 mark 关键词命中（lh-ui / 双血缘 / 八仓齐发 / 家族） | PASS |
| ellipsis | 4 容器；truncateMiddle 形态「lh-ui 是一…中表里外共十仓。」可见 | PASS |
| image-preview | 「打开第 1 张」→ `--visible` 类 + `1 / 3` 下标 + 导航 ‹ ›；ESC 关闭（`--visible` 摘除、img 摘除）；「越界下标归一」→ 3/3 | PASS |
| watermark | 5 个水印层平铺；受保护内容文案与 disabled 形态正常 | PASS |
| floating-panel | 三锚点按钮档位联动（0/1/2 文案正确）；内联 style height 即时落位（60/288/576px），boundingRect 延后为 CSS 过渡（**非 bug**，一度误判）；`--disabled` 修饰生效 | PASS |
| carousel | dot[4] → translateX(-300%)；含箭头实例 › → -100%、‹ → 0%（首实例为无箭头 autoplay 形态） | PASS |
| countdown | 计时走秒：01:59:59 → 01:59:57（2.1s 实测 2s） | PASS |

### 探索性判读教训（留档）

1. **Vue 异步更新**：`b.click()` 后立即读 `textContent` 拿到的是旧值，需 `nextTick`/延时后重读
   （signature 开关闭读数曾因此误判「未生效」）。
2. **CSS 过渡 vs 状态**：floating-panel 内联 height 即时正确、rect 为过渡中间值；判定以
   内联样式 / Vue 响应式状态为准，不以 boundingRect 中间态为失败依据。
3. **evaluate 点击 vs playwright locator**：本沙箱中 `button:has-text("...")` 定位器间歇超时，
   回退 `evaluate` 内 `b.click()` 的方式稳定可靠，后续轮次沿用。

### 门禁（统一验证轮，2026-11-22）

`pnpm test` exit 0（832 例基线上）、`pnpm typecheck` exit 0、`pnpm lint` exit 0。
