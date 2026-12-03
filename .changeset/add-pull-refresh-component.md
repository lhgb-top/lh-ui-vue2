---
'@lh-ui/vue2': minor
---

新增 PullRefresh 下拉刷新组件（新组件族批次 1 第四件）：touch 手势状态机
（pulling → loosing → loading → success），阻尼换算与顶判定全部消费
`@lh-ui/share/core/pull-refresh` 纯逻辑；v-model 回写 + 成功提示自动复位；
head 具名插槽（作用域 { state }）；文案走语言包 pullRefresh.*（十语言包已同步）；
附 dev 沙箱 demo 页、docs 页（八语侧边栏标签）与单测 10 例。
