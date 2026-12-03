# Autocomplete 自動補完

入力に応じて候補を絞り込むサジェスト入力ボックスです。入力ボックスは combobox のセマンティクスを担い、ドロップダウンは listbox となり、選択後に label が入力欄に書き戻されます。完全なキーボードナビゲーション（方向キー / Enter / ESC）を備えます。デフォルトではドロップダウンは body にマウントされます（fixed 配置で入力欄に追従）。

<DemoBlock name="autocomplete" title="自動補完" :height="320">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <div class="demo-row" style="gap: 12px; flex-wrap: wrap">
      <LhAutocomplete
        v-model="value"
        :options="options"
        placeholder="キーワードを入力（デフォルトは部分一致で表示）"
        @select="onSelect"
      />
      <LhAutocomplete v-model="value" :options="options" disabled />
    </div>
    <div class="demo-row" style="gap: 12px; flex-wrap: wrap">
      <LhAutocomplete v-model="emptyValue" :options="[]">
        <template #empty>
          <span class="demo-note">スロット empty：一致する候補はありません</span>
        </template>
      </LhAutocomplete>
      <LhAutocomplete
        v-model="readonlyValue"
        :options="options"
        :open-on-focus="false"
        placeholder="フォーカスで展開せず、入力後に絞り込む"
      />
    </div>
    <p class="demo-note">現在の値：{{ value || '（未入力）' }}{{ selected }}</p>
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
      { label: '宣纸' },
      { label: '印章' },
      { label: '留白' },
      { label: '工笔（無効）', disabled: true },
    ],
  }),
  methods: {
    onSelect(value) {
      this.selected = `、選択済み：${value}`
    },
  },
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## Props

| プロパティ | 説明 | 型 | デフォルト値 |
| --- | --- | --- | --- |
| v-model / modelValue | 入力値（制御された双方向バインディング。Vue2 では `modelValue` prop + `input` イベント） | `string` | `''` |
| options | サジェスト候補（label は表示および書き戻し用テキスト、value は送信値。省略時は label と同じ） | `LhAutocompleteOption[]` | `[]` |
| caseSensitive | 大文字小文字を区別して一致 | `boolean` | `false` |
| trim | クエリ文字列の前後の空白を除去してから一致判定 | `boolean` | `true` |
| placeholder | プレースホルダーのヒント | `string` | `''` |
| disabled | 無効 | `boolean` | `false` |
| openOnFocus | フォーカス時にサジェストパネルを即座に展開 | `boolean` | `true` |
| ariaLabel | アクセシビリティ名（未指定時は言語パック autocomplete.label を使用） | `string` | — |
| sx | sx の簡易レイアウト | — | — |

## Events

| イベント | 説明 | コールバックパラメータ |
| --- | --- | --- |
| input | v-model 双方向バインディングイベント（選択 / 入力時に発生） | `(value: string)` |
| change | 値が変化したときに発生 | `(value: string)` |
| select | サジェスト候補を選択 | `(value: string \| number, option: LhAutocompleteOption)` |

## Slots

| スロット | 説明 |
| --- | --- |
| empty | 一致するデータがないときのカスタム内容（デフォルトは言語パック autocomplete.noMatch を使用） |

## メソッド（ref）

| メソッド | 説明 |
| --- | --- |
| open() | サジェストパネルを展開 |
| close() | パネルを閉じる |

## アクセシビリティ

- 入力ボックスに `role="combobox"` + `aria-expanded` / `aria-controls` / `aria-activedescendant`（APG combobox pattern、Select と同一構成）
- 選択肢に `role="option"` + `aria-selected`、無効な項目には `aria-disabled="true"`
