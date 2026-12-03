# Search 検索

検索ボックス：input の検索セマンティクスのシェル（形状 + 検索キー + キャンセル）です。
デバウンス付きのトリガー（ウィンドウ内の複数回入力を 1 回の `update:modelValue` にまとめる）、
検索キーの判定（Enter / 小程序の confirm-type）、クラス名とクリア表示の制御は
すべて `@lh-ui/share/core/search` の純粋ロジックを利用します。

<DemoBlock name="search" title="検索ボックス（デバウンス書き戻し + Enter 送信 + キャンセル）" :height="180">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <LhSearch v-model="value" placeholder="キーワードを入力" @search="onSearch" @clear="onClear"></LhSearch>
    <LhSearch v-model="value2" shape="square" cancel-text="キャンセル" @cancel="onCancel"></LhSearch>
    <p class="demo-note">
      現在の値：{{ value || value2 ? value + ' / ' + value2 : '（空）' }}｜送信済み {{ times }} 回：{{ last || 'まだ送信されていません' }}
    </p>
  </div>
</template>

<script>
export default {
  data: () => ({
    value: '',
    value2: '口紅',
    times: 0,
    last: '',
  }),
  methods: {
    onSearch(v) {
      this.times += 1
      this.last = '「' + v + '」を送信しました'
    },
    onClear() {
      this.last = 'クリアしました'
    },
    onCancel() {
      this.last = 'キャンセルをクリックしました'
    },
  },
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## 無効と読み取り専用

無効状態は操作できません。読み取り専用はフォーカスできますが入力できません
（クリアボタンはいずれの状態でも表示されません）。

```vue
<LhSearch model-value="固定値" disabled />
<LhSearch model-value="読み取り専用の値" readonly />
```

## Props

| プロパティ | 説明 | 型 | デフォルト値 |
| --- | --- | --- | --- |
| modelValue | 検索ワード（制御、v-model） | `string` | `''` |
| placeholder | プレースホルダーのテキスト | `string` | `''` |
| shape | 形状 | `"round" \| "square"` | `'round'` |
| clearable | 値があるときにクリアボタンを表示 | `boolean` | `true` |
| disabled | 無効 | `boolean` | `false` |
| readonly | 読み取り専用（フォーカス可能だが入力不可） | `boolean` | `false` |
| maxLength | 最大入力長 | `number` | — |
| cancelText | キャンセルボタンのテキスト（未指定 / 空文字列 = レンダリングしない） | `string` | — |
| ariaLabel | アクセシビリティ名（未指定時は placeholder / 値のフォールバック） | `string` | — |
| sx | sx の簡易レイアウトプロパティ | `LhSxProps` | — |

## Events

| イベント | 説明 | コールバックパラメータ |
| --- | --- | --- |
| update:modelValue | 検索ワードの変化（デバウンスでまとめた後にコールバック。v-model の書き戻し経路） | `value: string` |
| search | 検索を送信（Enter キー / 小程序の検索キー） | `value: string` |
| cancel | キャンセルボタンのクリック | — |
| clear | クリアボタンのクリック（クリア後に空文字列を書き戻し） | — |
| focus | フォーカス | — |
| blur | フォーカス喪失（喪失前にデバウンス保留値をフラッシュ） | — |

## Slots

| スロット | 説明 |
| --- | --- |
| prefix | 前置き領域（デフォルトは検索アイコン ⌕） |

## アクセシビリティ

ルートノードの `aria-label` は未指定時、`ariaLabel > placeholder > 値` の順でフォールバックします。
クリアボタンには独立した `aria-label="クリア"` が付きます。

## クロスプラットフォームの違い

- web の 3 端：Enter で送信 + デバウンス書き戻し。uniapp / wxapp / alipay は
  ネイティブ input の `confirm-type="search"` + `bindconfirm` を `search` イベントにマッピング
- 読み取り専用 / 無効状態では 3 つの小程序端でも同様にクリアボタンを表示しない（純粋関数による導出で一致）
