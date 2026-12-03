# Ellipsis 文本省略

文本省略：多行 CSS `line-clamp` 优先（行数经 `--lh-ellipsis-rows` CSS
变量驱动）、`middle` 中间省略走 JS 截断（`truncateMiddle`）；服务
「可展开 / 收起、中间省略、自定义 action」场景（纯省略继续用 Text 组件
的 ellipsis）。

<DemoBlock name="ellipsis" title="文本省略（单行 / 多行 / middle / 可展开）" :height="220">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px; max-width: 360px">
    <LhEllipsis :content="longText" />
    <LhEllipsis :content="longText" :rows="2" />
    <LhEllipsis :content="longText" position="middle" />
    <LhEllipsis :content="longText" :rows="2" expandable />
  </div>
</template>

<script>
export default {
  data: () => ({
    longText: 'lh-ui 是一个跨端组件库家族，双血缘架构，八仓齐发，文档站十站齐备，中表里外共十仓。',
  }),
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## 受控展开（v-model）

```vue
<LhEllipsis
  v-model:expanded="open"
  :content="longText"
  :rows="2"
  expandable
  @change="onChange"
/>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| content | 文本内容 | `string` | — |
| rows | 折叠态展示行数（≥1，非法值按 1） | `number` | `1` |
| expandable | 是否可展开（渲染 action） | `boolean` | `false` |
| expanded | 展开态（受控；不传则非受控自管） | `boolean` | — |
| actionText | action 文案（未传走语言包 ellipsis.expand/collapse） | `string` | — |
| position | 省略位置（`end` / `middle`；middle 仅单行，走 JS 截断） | `'end' \| 'middle'` | `'end'` |
| ellipsisLabel | 无障碍名称（未传取内容前 40 字符摘要） | `string` | — |
| sx | sx 快速布局属性 | `LhSxProps` | — |

## Events

| 事件 | 说明 | 载荷 |
| --- | --- | --- |
| update:expanded | 展开态变化（受控回写） | `expanded: boolean` |
| change | 展开态变化（action 点击） | `expanded: boolean` |
| clickAction | action 被点击（与 change 同时） | — |

## 无障碍

action 为独立可聚焦元素（`role="button"` + `tabindex="0"`，
Enter / Space 触发），`aria-expanded` 随展开态同步。
