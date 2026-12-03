# Text テキスト

タイポグラフィのテキスト：レベル（h1~h6 / p / caption）、セマンティック色と真偽値の修飾、
複数行の省略とコピーボタンを備えます。レベルがレンダリングするタグを決めます
（caption は span としてレンダリングされ、インラインの小さな文字になります）。

<DemoBlock name="text" title="テキスト" :height="360">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px; max-width: 640px">
    <div class="demo-row" style="gap: 16px; flex-wrap: wrap; align-items: baseline">
      <LhText level="h1">見出し 1</LhText>
      <LhText level="h3">見出し 3</LhText>
      <LhText level="caption">補助説明の小さな文字</LhText>
    </div>
    <div class="demo-row" style="gap: 16px; flex-wrap: wrap; align-items: baseline">
      <LhText type="secondary">セカンダリテキスト</LhText>
      <LhText type="success">成功</LhText>
      <LhText type="warning">警告</LhText>
      <LhText type="danger">危険</LhText>
    </div>
    <div class="demo-row" style="gap: 16px; flex-wrap: wrap; align-items: baseline">
      <LhText strong>太字</LhText>
      <LhText italic>斜体</LhText>
      <LhText underline>下線</LhText>
      <LhText mark>マークハイライト</LhText>
      <LhText code>code</LhText>
      <LhText disabled>無効</LhText>
    </div>
    <div class="demo-row" style="flex-direction: column; gap: 8px; align-items: stretch">
      <LhText :ellipsis="2">
        複数行の省略：水墨画では「墨は五色に分かれる」と言われ、一枚の宣紙の上で焦・濃・重・淡・清が層になってにじみ、山には骨があり、水には趣があり、余白もまた絵となります——このテキストは 2 行を超えると自動的に切り詰められ、省略記号で終わります。
      </LhText>
      <LhText copyable>右側のボタンをクリックしてこのテキストをコピー</LhText>
    </div>
  </div>
</template>

<script>
export default {
  data: () => ({}),
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## Props

| プロパティ | 説明 | 型 | デフォルト値 |
| --- | --- | --- | --- |
| level | 見出しレベルと段落の形態：h1~h6 は見出し、p は本文、caption はインラインの小さな文字 | `'h1' \| 'h2' \| 'h3' \| 'h4' \| 'h5' \| 'h6' \| 'p' \| 'caption'` | `'p'` |
| type | セマンティック色：default は通常、secondary はセカンダリ、それ以外はステータス色 | `'default' \| 'secondary' \| 'success' \| 'warning' \| 'danger'` | `'default'` |
| strong / italic / underline / mark / code | 太字 / 斜体 / 下線 / マークハイライト / コードスタイル | `boolean` | `false` |
| ellipsis | 省略：`true` で 1 行省略、数値で行数を指定して切り詰め（上限 10） | `boolean \| number` | `false` |
| copyable | コピーボタンを追加し、クリックでクリップボードに書き込み「コピー済み」に一時的に切り替え | `boolean` | `false` |
| copyLabel | コピーボタンのアクセシビリティ名（未指定時は言語パック text.copy / text.copied を使用） | `string` | — |
| disabled | 無効：テキストをグレーアウトし、コピーしない | `boolean` | `false` |
| tag | レンダリングするタグをカスタマイズ（デフォルトは level に基づく） | `string` | — |
| sx | sx の簡易レイアウト | — | — |

## Events

| イベント | 説明 | コールバックパラメータ |
| --- | --- | --- |
| copy | コピーボタンのクリック時に発生 | `(text: string)` |

## Slots

| スロット | 説明 |
| --- | --- |
| default | テキストの内容（コピー時はその textContent を取得） |

## アクセシビリティ

- copyable のとき `aria-labelledby` でコピーボタンに関連付け、テキストがアクセシブル名に入る
