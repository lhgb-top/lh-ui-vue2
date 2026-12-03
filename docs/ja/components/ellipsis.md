# Ellipsis テキスト省略

テキストの省略：複数行では CSS `line-clamp` を優先（行数は `--lh-ellipsis-rows` CSS
変数で駆動）、`middle` の中央省略は JS による切り詰め（`truncateMiddle`）で行います。
「展開 / 収縮、中央省略、カスタム action」のシナリオに対応します（単純な省略は引き続き
Text コンポーネントの ellipsis をご利用ください）。

<DemoBlock name="ellipsis" title="テキスト省略（1 行 / 複数行 / middle / 展開可能）" :height="220">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px; max-width: 360px">
    <LhEllipsis :content="longText" />
    <LhEllipsis :content="longText" :rows="2" />
    <LhEllipsis :content="longText" position="middle" />
    <LhEllipsis :content="longText" :rows="2" expandable />
  </div>
</template>

<script>
export default {
  data: () => ({
    longText: 'lh-ui はクロスプラットフォームのコンポーネントライブラリファミリーです。二つの血脈アーキテクチャを採用し、八つのリポジトリを同時展開、ドキュメントサイト十サイトを完備しています。',
  }),
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## v-model による展開の制御

```vue
<LhEllipsis
  v-model:expanded="open"
  :content="longText"
  :rows="2"
  expandable
  @change="onChange"
/>
```

## Props

| プロパティ | 説明 | 型 | デフォルト値 |
| --- | --- | --- | --- |
| content | テキスト内容 | `string` | — |
| rows | 折りたたみ状態の表示行数（≥1、不正な値は 1 として扱う） | `number` | `1` |
| expandable | 展開可能かどうか（action をレンダリング） | `boolean` | `false` |
| expanded | 展開状態（制御。指定しない場合は非制御で自己管理） | `boolean` | — |
| actionText | action のテキスト（未指定時は言語パック ellipsis.expand/collapse を使用） | `string` | — |
| position | 省略位置（`end` / `middle`。middle は 1 行のみで JS による切り詰め） | `'end' \| 'middle'` | `'end'` |
| ellipsisLabel | アクセシビリティ名（未指定時は内容の先頭 40 文字の要約） | `string` | — |
| sx | sx の簡易レイアウトプロパティ | `LhSxProps` | — |

## Events

| イベント | 説明 | コールバックパラメータ |
| --- | --- | --- |
| update:expanded | 展開状態の変化（制御の書き戻し） | `expanded: boolean` |
| change | 展開状態の変化（action のクリック） | `expanded: boolean` |
| clickAction | action がクリックされた（change と同時に発生） | — |

## アクセシビリティ

action は独立したフォーカス可能要素（`role="button"` + `tabindex="0"`、
Enter / Space でトリガー）で、`aria-expanded` が展開状態と同期します。
