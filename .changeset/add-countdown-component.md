---
'@lh-ui/vue2': minor
---

新增 Countdown 倒计时组件（新组件族批次 3 打样）：墙钟差值驱动（后台切换不漂移），
受控直显（`modelValue` prop + `input` 事件，Vue2 自定义 model）与非受控自走
（time + autoStart）双模式；格式化令牌 `DD/HH/mm/ss/S`；pause/start/reset 句柄；
纯逻辑在 `@lh-ui/share/core/countdown`，样式来自 share `styles/countdown`。
模板逐段渲染遵守 2.7 红线（`<template v-for>` 不挂 key，key 落真实子元素）。
