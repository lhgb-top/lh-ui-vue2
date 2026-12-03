# Watermark ウォーターマーク

ウォーターマーク：単位タイルを canvas のオフスクリーンで dataURL として生成し、
背景画像としてタイル状に敷き詰め、保護対象のコンテンツの上に重ねます
（`pointer-events:none` + 選択防止）。テキストと画像の 2 つのモードがあります。
H5 端では MutationObserver による改ざん防止と自己修復を備えます。タイルの敷き詰め換算と
レンダリング判定はすべて `@lh-ui/share/core/watermark` の純粋ロジックを利用します。

<DemoBlock name="watermark" title="テキストウォーターマーク" :height="260">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <LhWatermark content="lh-ui ファミリー" :font-size="16" :gap-x="120">
      <div class="watermark-demo-content">
        <p>保護対象のコンテンツ：ウォーターマークがこの領域に重なりますが、操作はブロックされません。</p>
      </div>
    </LhWatermark>
    <LhWatermark :disabled="true" content="無効状態">
      <div class="watermark-demo-content"><p>disabled：ウォーターマーク層はレンダリングされません。</p></div>
    </LhWatermark>
  </div>
</template>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## 画像ウォーターマークと全画面

`image` は `content` より優先されます。`fullscreen` はビューポートを覆います（fixed 配置）：

```vue
<LhWatermark image="/logo.png" :opacity="0.2" fullscreen />
```

## Props

| プロパティ | 説明 | 型 | デフォルト値 |
| --- | --- | --- | --- |
| content | ウォーターマークのテキスト（複数行は `\n` で区切り）。image 未指定時に有効 | `string` | — |
| image | ウォーターマークの画像アドレス。指定時は content より優先 | `string` | — |
| opacity | 全体の不透明度（0-1） | `number` | `0.15` |
| rotate | 単位タイルの回転角度 | `number` | `-22` |
| gapX | 水平方向の間隔 px | `number` | `100` |
| gapY | 垂直方向の間隔 px（未指定時は gapX を使用） | `number` | — |
| fontSize | テキストの文字サイズ px（未指定時は watermark.fontSize トークンを使用） | `number` | `14` |
| fontColor | テキストの色（未指定時は color.text.primary トークンを使用） | `string` | — |
| zIndex | ウォーターマーク層の重なり順（未指定時は zIndex.normal を使用） | `number` | `100` |
| fullscreen | true は全画面を覆い、false は最も近くの positioned な親に絶対配置 | `boolean` | `false` |
| disabled | ウォーターマークをオフにする（ウォーターマーク層をレンダリングしない） | `boolean` | `false` |
| sx | sx の簡易レイアウトプロパティ | `LhSxProps` | — |

## Slots

| スロット | 説明 |
| --- | --- |
| default | 保護対象のコンテンツ（ウォーターマークがその上に重なる） |

## アクセシビリティ

ウォーターマーク層は `aria-hidden="true"`。ルートノードは `aria-label="ウォーターマーク"`。
