# Input 入力フィールド

テキスト / 複数行の入力です。前後サフィックス、クリア、文字数カウント、maxlength の切り詰め、フォームバリデーションとの連動をサポートします。

<DemoBlock name="input" title="入力フィールドの形状" :height="880">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <div class="demo-row" style="gap: 12px; flex-wrap: wrap">
      <LhInput v-model="text" placeholder="内容を入力してください" clearable name="title" />
      <LhInput v-model="text" prefix-icon="search" suffix-icon="close" placeholder="前後サフィックスアイコン" />
    </div>
    <div class="demo-row" style="gap: 12px; flex-wrap: wrap">
      <LhInput v-model="secret" type="password" placeholder="パスワード" autocomplete="new-password" />
      <LhInput v-model="text" readonly placeholder="読み取り専用" />
      <LhInput v-model="text" disabled placeholder="無効状態" />
    </div>
    <div class="demo-row" style="gap: 12px; flex-wrap: wrap; align-items: center">
      <LhInput v-model="text" size="small" placeholder="small" />
      <LhInput v-model="text" size="medium" placeholder="medium" />
      <LhInput v-model="text" size="large" placeholder="large" />
    </div>
    <div class="demo-row" style="gap: 12px; flex-wrap: wrap">
      <LhInput v-model="poem" type="textarea" :rows="2" placeholder="複数行テキスト（rows=2）" resize="vertical" />
      <LhInput v-model="poem" type="textarea" autosize placeholder="行の高さを自動調整" />
    </div>
    <div class="demo-row" style="gap: 12px; flex-wrap: wrap">
      <LhInput v-model="limited" :maxlength="20" show-word-limit placeholder="文字数カウント" />
      <LhInput v-model="text" label="浮動ラベル" placeholder="placeholder と排他" />
    </div>
    <p class="demo-note">現在の値：{{ text || '（空）' }}</p>
  </div>
</template>

<script>
export default {
  data: () => ({ text: '', secret: '', poem: '', limited: '' }),
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## ラベルとフローティングラベル

`label` でコントロールのラベルを指定し、`labelPosition` でラベルの位置を制御します。5 種類あります（デフォルトは `float`）：

- `float`（デフォルト）：フローティングラベル。ラベルは枠内にプレースホルダーとして表示され（placeholder と排他）、フォーカス時または値があるときに左上の切欠きへ浮動して縮小します。値がある状態でフォーカスを外しても元に戻らず、空のときだけ戻ります
- `top` / `bottom`：ラベルをコントロールの上 / 下に静的に配置します（浮動も縮小もしません）
- `left` / `right`：ラベルをコントロールと同じ行にインライン配置し、コントロールの左 / 右に置きます。`labelWidth` でラベル幅を固定できます（この 2 つの位置でのみ有効、数値は px、文字列はそのまま）

```vue
<template>
  <!-- 浮动标签（默认 float）：聚焦或有值时浮到左上缺口 -->
  <LhInput v-model="value" label="姓名" />
  <!-- 标签在上方 / 下方 -->
  <LhInput v-model="value" label="姓名" label-position="top" />
  <LhInput v-model="value" label="姓名" label-position="bottom" />
  <!-- 标签在控件左 / 右侧；label-width 定宽，仅 left / right 生效 -->
  <LhInput v-model="value" label="姓名" label-position="left" label-width="64px" />
  <LhInput v-model="value" label="姓名" label-position="right" />
</template>
```

## Props

| プロパティ | 説明 | 型 | デフォルト値 |
| --- | --- | --- | --- |
| v-model | バインド値（model: modelValue/input） | `string` | — |
| type | コントロールのタイプ | `'text' \| 'textarea' \| 'password' \| …` | `'text'` |
| size | サイズ | `'small' \| 'medium' \| 'large'` | `'medium'` |
| placeholder | プレースホルダーテキスト。省略時は言語パッケージを使用 | `string` | `t('input.placeholder')` |
| clearable | クリアボタンを表示 | `boolean` | `false` |
| prefixIcon / suffixIcon | 前後サフィックスのアイコン。内蔵の LhIcon 名を指定 | `string` | — |
| maxlength / minlength | ネイティブの長さ制限 | `number` | — |
| showWordLimit | 文字数カウントを表示（maxlength が必要） | `boolean` | `false` |
| autosize | textarea の行の高さを自動調整 | `boolean \| {minRows,maxRows}` | `false` |
| disabled / readonly | 無効 / 読み取り専用 | `boolean` | `false` |
| autofocus | マウント時に自動フォーカス | `boolean` | `false` |
| autocomplete | ネイティブ autocomplete | `string` | `'off'` |
| nativeType | ネイティブ type（type=text のとき有効） | `string` | `'text'` |
| resize | textarea のリサイズハンドルの方向 | `'none' \| 'both' \| 'horizontal' \| 'vertical'` | — |
| name / form | ネイティブの name / form 属性 | `string` | — |
| tabindex | ネイティブ tabindex | `number \| string` | — |
| inputStyle | 入力要素のインラインスタイル | `Record<string, string>` | — |
| label | 浮動ラベル（placeholder と排他） | `string` | — |
| labelPosition | ラベルの位置：`float`（デフォルト、フローティングラベル——フォーカス時/入力済み時に左上の切欠きへ浮動して縮小、値ありのままフォーカスを外しても戻らない）/ `top` / `bottom`（静的に上/下）/ `left` / `right`（同一行にインライン） | `'float' \| 'top' \| 'left' \| 'right' \| 'bottom'` | `'float'` |
| labelWidth | ラベルの固定幅。left / right でのみ有効（数値は px、文字列はそのまま） | `string \| number` | — |
| themeVars / bgPattern / sx | テーマの上書き | — | — |

## Events

| イベント | 説明 | コールバックパラメータ |
| --- | --- | --- |
| input | v-model のイベント | `(val, e)` |
| change | 値が変化したときに発火 | — |
| focus | フォーカスを取得したときに発火 | — |
| blur | フォーカスを失ったときに発火 | — |
| clear | クリアしたときに発火 | — |
| keydown | キーを押したときに発火 | — |

## フォーム連動

`LhFormItem` 内に置かれ、バリデーションに失敗した場合、ネイティブコントロールに自動的に `aria-invalid="true"` が付与されます。
