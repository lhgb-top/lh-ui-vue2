# List 滾動列表

捲動列表觸底載入：觸底判定與狀態機（idle → loading → finished / error）全部消費
`@lh-ui/share/core/list`；捲動容器自動探測（最近可捲動祖先，無則 window），
rAF 節流一幀一查。loading 指示重用 spinner 元件。

<DemoBlock name="list" title="觸底載入（含失敗重試與空態）" :height="320">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <div class="list-demo-scroll">
      <LhList
        :loading="loading"
        :finished="finished"
        :error="error"
        empty-text="暫無訂單"
        @load="onLoad"
        @update:error="error = $event"
      >
        <div v-for="item in items" :key="item" class="list-demo-item">訂單 {{ item }}</div>
      </LhList>
    </div>
    <p class="demo-note">已載入 {{ items.length }} 條（每頁 8 條，共 20 條，第一次觸底模擬失敗可重試）</p>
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

| 屬性 | 說明 | 類型 | 預設值 |
| --- | --- | --- | --- |
| loading | 載入中（拉資料前置 true，完成後置 false） | `boolean` | `false` |
| finished | 沒有更多（底部渲染語言包文案或 finished 插槽） | `boolean` | `false` |
| error | 載入失敗（底部渲染重試入口） | `boolean` | `false` |
| offset | 觸底提前量 px | `number` | `100` |
| immediateCheck | 掛載後立即執行一次觸底檢查 | `boolean` | `true` |
| emptyText | 空態文案（finished 且無內容時渲染） | `string` | — |
| ariaLabel | 無障礙名稱 | `string` | — |
| sx | sx 快速版面配置 | — | — |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| load | 觸底（使用方拉資料後改 loading / finished） | `()` |
| update:error | 重試點選回寫（error 受控清零） | `(value: boolean)` |

## Slots

| 名稱 | 說明 |
| --- | --- |
| default | 列表內容 |
| loading | 載入中指示（預設 spinner） |
| finished | 「沒有更多了」文案（預設走語言包 `list.finished`） |
| error | 錯誤區（預設「載入失敗，點擊重試」重試入口） |
| empty | 空態（預設渲染 emptyText） |

## 無障礙

- 根元素 `aria-busy` 反映載入中；可達名稱取 `ariaLabel`
