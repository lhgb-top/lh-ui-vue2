# Link 連結

文字連結：語義色、下劃線形態與停用態，支援前後綴圖示位。停用時渲染為 `span` 且不跳轉，讀屏仍播報「連結」但明確不可用。

<DemoBlock name="link" title="連結" :height="200">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <div class="demo-row" style="gap: 16px; flex-wrap: wrap">
      <LhLink href="https://www.lhgb.top" target="_blank">預設連結</LhLink>
      <LhLink type="primary" href="https://www.lhgb.top" target="_blank">主要連結</LhLink>
      <LhLink type="success">成功</LhLink>
      <LhLink type="warning">警告</LhLink>
      <LhLink type="danger" underline="always">常駐下劃線</LhLink>
      <LhLink type="info" underline="none">無下劃線</LhLink>
    </div>
    <div class="demo-row" style="gap: 16px; flex-wrap: wrap">
      <LhLink disabled>停用連結（不回應點選）</LhLink>
      <LhLink href="https://www.lhgb.top" @click.prevent="onClicked">
        <template #prefix>→</template>
        前後綴圖示位
        <template #suffix>←</template>
      </LhLink>
    </div>
    <p class="demo-note">
      {{ clicked ? '已攔截預設跳轉，click 事件已觸發' : '點選「前後綴圖示位」觸發 click（已阻止預設跳轉）' }}
    </p>
  </div>
</template>

<script>
export default {
  data: () => ({
    clicked: false,
  }),
  methods: {
    onClicked() {
      this.clicked = true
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
| href | 連結位址（disabled 時不渲染 href） | `string` | — |
| target | 目標視窗（如 `_blank`） | `string` | — |
| type | 語義類型 | `'default' \| 'primary' \| 'success' \| 'warning' \| 'danger' \| 'info'` | `'default'` |
| underline | 下劃線形態：`always` / `hover` / `none` | `'always' \| 'hover' \| 'none'` | `'hover'` |
| disabled | 停用：渲染為 span 且不跳轉 | `boolean` | `false` |
| current | 當前頁 / 當前位置標記（輸出 `aria-current`） | `true \| 'page' \| 'location'` | — |
| sx | sx 快速版面配置 | — | — |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| click | 點選連結時觸發（停用時不觸發） | `(event: MouseEvent)` |

## Slots

| 名稱 | 說明 |
| --- | --- |
| default | 連結文本 |
| prefix | 前綴圖示位 |
| suffix | 後綴圖示位 |

## 無障礙

- 停用時輸出 `aria-disabled="true"` 並保留 `role="link"`
- current 有值時輸出 `aria-current`（麵包屑當前頁等場景）
