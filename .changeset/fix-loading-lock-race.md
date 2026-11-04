---
'@lh-ui/vue2': patch
---

# loading 服务滚动锁竞态修复【P1】

同 react 仓：「close → 200ms 内再 show」会把退场动画延迟还原期间残留的 `'hidden'` 当作原始值快照，二次 close 后 body 永久锁死。`closeLoading` 改为同步还原 overflow/inert/position，仅遮罩 `destroy()` 延迟到退场动画后。
