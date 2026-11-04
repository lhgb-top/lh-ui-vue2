---
'@lh-ui/vue2': patch
---

# Input 清理死代码 inputStyle computed

同 plus 仓：`useLhInput` 的 `inputStyle` computed（core `getInputStyle`）从未被模板引用，尺寸由 `.lh-input--<size>` 类的令牌承载。删除死代码与 import（零行为变化）。
