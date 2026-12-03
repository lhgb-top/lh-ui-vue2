# Autocomplete 自動補全

輸入即過濾的建議輸入框。輸入框承擔 combobox 語義、下拉為 listbox，選取後 label 回填；完整鍵盤導航（方向鍵 / Enter / ESC）。預設下拉掛載到 body（fixed 定位跟隨輸入框）。

<DemoBlock name="autocomplete" title="自動補全" :height="320">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <div class="demo-row" style="gap: 12px; flex-wrap: wrap">
      <LhAutocomplete
        v-model="value"
        :options="options"
        placeholder="輸入關鍵詞（預設含匹配即展示）"
        @select="onSelect"
      />
      <LhAutocomplete v-model="value" :options="options" disabled />
    </div>
    <div class="demo-row" style="gap: 12px; flex-wrap: wrap">
      <LhAutocomplete v-model="emptyValue" :options="[]">
        <template #empty>
          <span class="demo-note">插槽 empty：暫無匹配題材</span>
        </template>
      </LhAutocomplete>
      <LhAutocomplete
        v-model="readonlyValue"
        :options="options"
        :open-on-focus="false"
        placeholder="聚焦不展開，輸入後才過濾"
      />
    </div>
    <p class="demo-note">當前值：{{ value || '（未輸入）' }}{{ selected }}</p>
  </div>
</template>

<script>
export default {
  data: () => ({
    value: '',
    selected: '',
    emptyValue: '',
    readonlyValue: '',
    options: [
      { label: '水墨' },
      { label: '宣紙' },
      { label: '印章' },
      { label: '留白' },
      { label: '工筆（停用）', disabled: true },
    ],
  }),
  methods: {
    onSelect(value) {
      this.selected = `，已選：${value}`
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
| v-model / modelValue | 輸入值（受控雙綁，Vue2 走 `modelValue` prop + `input` 事件） | `string` | `''` |
| options | 建議選項（label 為展示與回填文案，value 為提交值，缺省與 label 相同） | `LhAutocompleteOption[]` | `[]` |
| caseSensitive | 大小寫敏感匹配 | `boolean` | `false` |
| trim | 去除查詢字串首尾空白後再匹配 | `boolean` | `true` |
| placeholder | 佔位提示 | `string` | `''` |
| disabled | 停用 | `boolean` | `false` |
| openOnFocus | 聚焦時直接展開建議面板 | `boolean` | `true` |
| ariaLabel | 無障礙名稱（未傳時取語言包 autocomplete.label） | `string` | — |
| sx | sx 快速版面配置 | — | — |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| input | v-model 雙綁事件（選取/輸入時觸發） | `(value: string)` |
| change | 值變化時觸發 | `(value: string)` |
| select | 選取某個建議項 | `(value: string \| number, option: LhAutocompleteOption)` |

## Slots

| 名稱 | 說明 |
| --- | --- |
| empty | 無匹配資料時的自訂內容（預設走語言包 autocomplete.noMatch） |

## 方法（ref）

| 方法 | 說明 |
| --- | --- |
| open() | 展開建議面板 |
| close() | 收起面板 |

## 無障礙

- 輸入框 `role="combobox"` + `aria-expanded` / `aria-controls` / `aria-activedescendant`（APG combobox pattern，與 Select 同構）
- 選項 `role="option"` + `aria-selected`，停用項 `aria-disabled="true"`
