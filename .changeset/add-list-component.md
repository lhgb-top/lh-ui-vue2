---
'@lh-ui/vue2': minor
---

新增 List 滚动列表组件（新组件族批次 1 第二件）：触底判定与状态机
（idle → loading → finished / error，error 优先展示）全部消费
`@lh-ui/share/core/list`；web 端自动探测最近可滚动祖先（无则 window），
rAF 节流一帧一查，immediateCheck 默认开；loading 指示复用 spinner；
error 底部重试入口回写 update:error 并重发 load；finished 文案走语言包
`list.finished`（share 十语言同步新增）。附演示页（dev/demos + gen-demo-code）、
docs 页 + 九语言 slug、组件 spec 与 registry 反向登记。

另修 UMD 构建的 share 解析：umd 模式新增 resolveId 插件，家族布局下优先解析
同级 share 仓 es 产物（存在性守卫，CI 单仓 clone 不启用）——已发布 npm 产物
滞后于兄弟仓源码（新 core 模块未随版）时 UMD 全量打入会报 ENOENT，对齐家族
「共享库本地链接」最高约束；esm / cjs 模式 share 保持 external 不受影响。
