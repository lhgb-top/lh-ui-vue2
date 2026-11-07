# InputTag 标签输入

输入文本后按触发键生成标签，支持 × 删除、Backspace 删尾、上限与去重控制。

<DemoBlock name="input-tag" title="标签输入" :height="420">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <div class="demo-row" style="gap: 12px; flex-wrap: wrap; align-items: flex-start">
      <div style="width: 320px">
        <p class="demo-note">默认（Enter 提交）</p>
        <LhInputTag v-model="tags" />
      </div>
      <div style="width: 320px">
        <p class="demo-note">逗号触发 + 最多 3 个</p>
        <LhInputTag v-model="tags2" trigger="comma" :max="3" />
      </div>
    </div>
    <div class="demo-row" style="gap: 12px; flex-wrap: wrap; align-items: flex-start">
      <div style="width: 320px">
        <p class="demo-note">允许重复</p>
        <LhInputTag v-model="tags3" allow-duplicate placeholder="重复标签也可提交" />
      </div>
      <div style="width: 320px">
        <p class="demo-note">禁用 / 只读</p>
        <LhInputTag v-model="tags" disabled style="margin-bottom: 8px" />
        <LhInputTag v-model="tags" readonly />
      </div>
    </div>
    <p class="demo-note">当前标签：{{ tags.join('、') || '（空）' }}；逗号组：{{ tags2.join('、') || '（空）' }}</p>
  </div>
</template>

<script>
export default {
  data: () => ({ tags: ['水墨', '工笔'], tags2: ['题跋'], tags3: [] }),
}
</script>
```
<!-- gen-demo-code:end -->

</DemoBlock>

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| value（v-model） | 标签列表 | `string[]` | `[]` |
| trigger | 提交标签的触发键 | `'enter' \| 'space' \| 'comma'` | `'enter'` |
| max | 标签上限（非正数表示不限制） | `number` | — |
| allowDuplicate | 允许重复标签 | `boolean` | `false` |
| disabled | 禁用 | `boolean` | `false` |
| readonly | 只读（不生成标签、不响应删除键、不渲染输入框） | `boolean` | `false` |
| placeholder | 占位文本 | `string` | 语言包 |
| sx | sx 快速布局属性 | — | — |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| input | v-model（Vue2 语义） | `(tags: string[])` |
| change | 标签集合变化 | `(tags: string[])` |
| insert-reject | 提交被拦截（空串 / 重复 / 超上限），供 UI 决定是否提示 | `(reason: 'empty' \| 'duplicate' \| 'max')` |

## 交互约定

- Backspace：输入框为空时删除最后一个标签（readonly / disabled 下不响应）
- 提交前对输入做 trim；trim 后为空不生成标签
