# PullRefresh 下拉更新

下拉更新：手勢狀態機 pulling → loosing → loading → success，位移阻尼換算
（`dampenPull`）與頂判定（`canPull`）全部消費 `@lh-ui/share/core/pull-refresh`
純邏輯。web 三端手寫 touch 手勢。

<DemoBlock name="pull-refresh" title="下拉更新（鬆手觸發 + 成功提示）" :height="260">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <div class="pull-demo-scroll">
      <LhPullRefresh v-model="refreshing" :head-height="50" @refresh="onRefresh">
        <div v-for="item in items" :key="item" class="pull-demo-item">條目 {{ item }}</div>
      </LhPullRefresh>
    </div>
    <p class="demo-note">{{ items.length }} 條 · 已更新 {{ times }} 次</p>
  </div>
</template>

<script>
export default {
  data: () => ({
    refreshing: false,
    items: [1, 2, 3],
    times: 0,
  }),
  methods: {
    onRefresh() {
      setTimeout(() => {
        this.times += 1
        this.items = [1, 2, 3].map((i) => i + this.times * 3)
        this.refreshing = false
      }, 800)
    },
  },
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## 自訂頭部

`head` 具名插槽替換預設文案提示（作用域參數 `{ state }`）：

```vue
<LhPullRefresh v-model="refreshing">
  <template #head="{ state }">
    <span v-if="state === 'loading'">載入中…</span>
    <span v-else>{{ state === 'loosing' ? '鬆手更新' : '下拉更新' }}</span>
  </template>
  <div>內容</div>
</LhPullRefresh>
```

## 停用

```vue
<LhPullRefresh :model-value="false" disabled />
```

## Props

| 屬性 | 說明 | 類型 | 預設值 |
| --- | --- | --- | --- |
| modelValue | 更新中（受控，v-model；使用方拉完資料置 false） | `boolean` | `false` |
| headHeight | 頭部高度 / 觸發閾值 px | `number` | `50` |
| pullingText | 下拉提示（未傳走語言包 pullRefresh.pulling） | `string` | — |
| loosingText | 釋放提示（未傳走語言包 pullRefresh.loosing） | `string` | — |
| loadingText | 更新中提示（未傳走語言包 pullRefresh.loading） | `string` | — |
| successText | 成功提示（未傳走語言包 pullRefresh.success） | `string` | — |
| disabled | 停用下拉 | `boolean` | `false` |
| sx | sx 快速版面配置屬性 | `LhSxProps` | — |

## Events

| 事件 | 說明 | 載荷 |
| --- | --- | --- |
| update:modelValue | 更新態變化（觸發 / 結束更新回寫，v-model 路徑） | `value: boolean` |
| refresh | 到頂下拉過閾值後釋放：使用方拉資料後置 modelValue=false | — |

## Slots

| 名稱 | 說明 |
| --- | --- |
| default | 頁面內容 |
| head | 自訂頭部（作用域參數 `{ state }`） |

## 無障礙

根元素 `aria-busy` 反映更新中。
