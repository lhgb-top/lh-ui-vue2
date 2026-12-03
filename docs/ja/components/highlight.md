# Highlight テキストハイライト

キーワードのハイライト：キーワードに従って内容を通常テキストと一致部分に切り分け（`splitByKeywords`、
大文字小文字の正規化、重複キーワードは最長一致、正規表現のメタ文字をエスケープ）、一致部分は
`<mark class="lh-highlight__mark">` としてレンダリングされます。内容全体に一致がない場合は
ルートに `--plain` 修飾が付きます。

<DemoBlock name="highlight" title="テキストハイライト（単一キーワード / 複数キーワード / 大文字小文字の区別 / カスタムスタイル / 切り詰め）"><!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px; max-width: 480px">
    <LhHighlight :content="content" keywords="lh-ui" />
    <LhHighlight :content="content" :keywords="['二つの血脈', '八リポジトリ同時展開']" />
    <LhHighlight :content="content" keywords="LH-UI" case-sensitive />
    <LhHighlight
      :content="content"
      keywords="ファミリー"
      highlight-class="custom-mark"
      highlight-style="border-bottom: 2px solid var(--lh-warning-color);"
    />
    <LhHighlight :content="content" :max-length="20" keywords="二つの血脈" />
  </div>
</template>

<script>
export default {
  data: () => ({
    content: 'lh-ui はクロスプラットフォームのコンポーネントライブラリファミリーで、二つの血脈アーキテクチャ、八リポジトリ同時展開、ドキュメントサイト十サイトを完備',
  }),
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## 複数キーワードと最長一致

`keywords` は文字列と配列の双方の形式をサポートします。配列は長さの降順で重複を取り除き、
同一位置で複数のキーワードが一致したときは最長のものを採用して切り分けます
（`lh-ui` と `lh` を同時に渡した場合は `lh-ui` が優先的に一致します）：

```vue
<LhHighlight :content="content" :keywords="['lh-ui', 'lh']" />
```

## 一致部分のカスタムスタイル

`highlightClass` は `mark` のクラス名に追加され、`highlightStyle` はインラインスタイル文字列として
`mark` に注入されます（小程序端のように style 文字列の解析能力がない場面で色を渡せます）：

```vue
<LhHighlight
  :content="content"
  keywords="ファミリー"
  highlight-class="custom-mark"
  highlight-style="border-bottom: 2px solid var(--lh-warning-color);"
/>
```

## スコープ付きスロット

`highlight` スロットは `{ keyword, index, segment }` を受け取り、一致部分の**内部の
レンダリング**をカスタマイズします（外側は常に `highlightClass` / `highlightStyle` を持つ `mark` です）：

```vue
<LhHighlight :content="content" keywords="lh-ui">
  <template #highlight="{ keyword, index }">
    <span class="my-mark">第 {{ index }} 件目の一致：{{ keyword }}</span>
  </template>
</LhHighlight>
```

## Props

| プロパティ | 説明 | 型 | デフォルト値 |
| --- | --- | --- | --- |
| content | テキスト内容（必須） | `string` | — |
| keywords | キーワード（文字列または配列。配列は長さの降順で重複を除去し、同一位置は最長一致） | `string \| string[]` | — |
| caseSensitive | 大文字小文字を区別（デフォルト false：大文字小文字を正規化して一致させ、一致したテキストはそのまま出力） | `boolean` | `false` |
| highlightClass | mark に追加するクラス名 | `string` | — |
| highlightStyle | mark のインラインスタイル文字列 | `string` | — |
| maxLength | 内容の最大長（>0 のときその長さまで切り詰め … を追加してから分割） | `number` | — |
| highlightLabel | アクセシビリティ名（未指定時は内容の先頭 40 文字の要約） | `string` | — |
| sx | sx の簡易レイアウトプロパティ | `LhSxProps` | — |

## Slots

| スロット | 説明 | スコープ引数 |
| --- | --- | --- |
| highlight | 一致部分のレンダリングをカスタマイズ（デフォルトは一致テキストを `mark` で包む） | `keyword`（一致したキーワード）、`index`（キーワードの連番）、`segment`（切り出された断片） |

## アクセシビリティ

ルート要素の `aria-label` は `highlightLabel` から提供され、未指定時は内容の先頭 40 文字の要約を使用します。
一致部分はブラウザネイティブの `<mark>` セマンティクスを使用します（一致がない場合は `mark` を一切出力しません）。
