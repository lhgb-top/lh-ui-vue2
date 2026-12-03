---
'@lh-ui/vue2': minor
---

新增 Search 搜索框组件（新组件族批次 1 第三件）：input 的搜索语义壳
（形状 + 搜索键 + 取消），防抖触发 / 搜索键判定 / 类名与清除显隐全部消费
`@lh-ui/share/core/search` 纯逻辑；附 docs 页（八语侧边栏标签）、dev
沙箱 demo 页与单测。

- **Props**：modelValue（v-model）/ placeholder / shape（round 默认、square）/
  clearable（默认 true）/ disabled / readonly / maxLength / cancelText /
  ariaLabel / sx
- **Events**：update:modelValue（防抖合并回写）/ search（Enter 提交）/ cancel /
  clear / focus / blur
- **Slots**：prefix（前缀区，默认搜索图标）
