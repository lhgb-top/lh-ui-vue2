# InputTag 標籤輸入

輸入文字後按觸發鍵產生標籤，支持 × 刪除、Backspace 刪除末尾標籤、上限與去重控制。

<DemoBlock name="input-tag" title="標籤輸入" :height="420">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px;">
    <div class="demo-row" style="gap: 12px; flex-wrap: wrap; align-items: flex-start;">
      <div style="width: 320px;">
        <p class="demo-note">預設（Enter 提交）</p>
        <LhInputTag v-model="tags" />
      </div>
      <div style="width: 320px;">
        <p class="demo-note">逗號觸發 + 最多 3 個</p>
        <LhInputTag v-model="tags2" trigger="comma" :max="3" />
      </div>
    </div>
    <div class="demo-row" style="gap: 12px; flex-wrap: wrap; align-items: flex-start;">
      <div style="width: 320px;">
        <p class="demo-note">允許重複</p>
        <LhInputTag v-model="tags3" allow-duplicate placeholder="重複標籤也可提交" />
      </div>
      <div style="width: 320px;">
        <p class="demo-note">禁用 / 唯讀</p>
        <LhInputTag v-model="tags" disabled style="margin-bottom: 8px;" />
        <LhInputTag v-model="tags" readonly />
      </div>
    </div>
    <p class="demo-note">目前標籤：{{ tags.join('、') || '（空）' }}；逗號組：{{ tags2.join('、') || '（空）' }}</p>
  </div>
</template>

<script>
export default {
  data() {
    return { tags: ['水墨', '工筆'], tags2: ['題跋'], tags3: [] }
  },
}
</script>
```
<!-- gen-demo-code:end -->

</DemoBlock>

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| value（v-model） | 標籤列表 | `string[]` | `[]` |
| trigger | 提交標籤的觸發鍵 | `'enter' \| 'space' \| 'comma'` | `'enter'` |
| max | 標籤上限（非正數表示不限制） | `number` | — |
| allowDuplicate | 允許重複標籤 | `boolean` | `false` |
| disabled | 禁用 | `boolean` | `false` |
| readonly | 唯讀（不產生標籤、不回應刪除鍵、不渲染輸入框） | `boolean` | `false` |
| placeholder | 佔位文字 | `string` | 語言包 |
| sx | sx 快速佈局屬性 | — | — |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| input | v-model（Vue2 語義） | `(tags: string[])` |
| change | 標籤集合變化 | `(tags: string[])` |
| insert-reject | 提交被攔截（空字串 / 重複 / 超上限），供 UI 決定是否提示 | `(reason: 'empty' \| 'duplicate' \| 'max')` |

## 互動約定

- Backspace：輸入框為空時刪除最後一個標籤（readonly / disabled 時不回應）
- 提交前對輸入做 trim；trim 後為空不產生標籤
