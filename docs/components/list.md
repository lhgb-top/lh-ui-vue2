# List 滚动列表

滚动列表触底加载：触底判定与状态机（idle → loading → finished / error）全部消费
`@lh-ui/share/core/list`；滚动容器自动探测（最近可滚动祖先，无则 window），
rAF 节流一帧一查。loading 指示复用 spinner 组件。

<DemoBlock name="list" title="触底加载（含失败重试与空态）" :height="320">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <div class="list-demo-scroll">
      <LhList
        :loading="loading"
        :finished="finished"
        :error="error"
        empty-text="暂无订单"
        @load="onLoad"
        @update:error="error = $event"
      >
        <div v-for="item in items" :key="item" class="list-demo-item">订单 {{ item }}</div>
      </LhList>
    </div>
    <p class="demo-note">已加载 {{ items.length }} 条（每页 8 条，共 20 条，第一次触底模拟失败可重试）</p>
  </div>
</template>

<script>
export default {
  data: () => ({
    items: [],
    loading: false,
    finished: false,
    error: false,
    attempts: 0,
  }),
  methods: {
    onLoad() {
      this.attempts += 1
      if (this.attempts === 1) {
        this.error = true
        return
      }
      this.loading = true
      setTimeout(() => {
        for (let i = 0; i < 8; i += 1) this.items.push(this.items.length + 1)
        this.loading = false
        if (this.items.length >= 20) this.finished = true
      }, 600)
    },
  },
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| loading | 加载中（拉数据前置 true，完成后置 false） | `boolean` | `false` |
| finished | 没有更多（底部渲染语言包文案或 finished 插槽） | `boolean` | `false` |
| error | 加载失败（底部渲染重试入口） | `boolean` | `false` |
| offset | 触底提前量 px | `number` | `100` |
| immediateCheck | 挂载后立即执行一次触底检查 | `boolean` | `true` |
| emptyText | 空态文案（finished 且无内容时渲染） | `string` | — |
| ariaLabel | 无障碍名称 | `string` | — |
| sx | sx 快速布局 | — | — |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| load | 触底（使用方拉数据后改 loading / finished） | `()` |
| update:error | 重试点击回写（error 受控清零） | `(value: boolean)` |

## Slots

| 名称 | 说明 |
| --- | --- |
| default | 列表内容 |
| loading | 加载中指示（默认 spinner） |
| finished | 「没有更多了」文案（默认走语言包 `list.finished`） |
| error | 错误区（默认「加载失败，点击重试」重试入口） |
| empty | 空态（默认渲染 emptyText） |

## 无障碍

- 根元素 `aria-busy` 反映加载中；可达名称取 `ariaLabel`
