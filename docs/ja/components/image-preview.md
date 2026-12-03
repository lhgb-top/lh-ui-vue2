# ImagePreview 画像プレビュー

画像プレビューのオーバーレイ：全画面マスク + 画像の閲覧で、インデックス表示、デスクトップ向けの
ページ送り / クローズボタン、キーボード ←/→ でのページ送りと Esc でのクローズ、ホイールズーム、
ドラッグ平移と水平スワイプでのページ送りをサポートします。インデックス換算、
ズームのクランプ、ドラッグの境界判定はすべて `@lh-ui/share/core/image-preview` の純粋ロジックにあり、
本コンポーネントはリアクティブな糊付けとジェスチャーのテンプレートのみを行います。スタイルは
share の `styles/image-preview` から提供されます。

`modelValue` は制御された現在インデックスです（`-1` または未指定 = クローズ）。双方向バインディングは `.sync` 約定です：

```vue
<LhImagePreview :images="images" :model-value.sync="current" />
```

<DemoBlock name="image-preview" title="画像プレビュー（制御して開く / loop / インデックス表示 / マスクで閉じる）"><!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px; max-width: 480px">
    <div class="demo-row" style="gap: 8px">
      <LhButton size="small" @click="open(0)">1 枚目を開く</LhButton>
      <LhButton size="small" @click="open(2)">3 枚目を開く</LhButton>
      <LhButton size="small" @click="open(99)">範囲外インデックスを正規化</LhButton>
    </div>
    <div class="demo-row" style="gap: 8px">
      <LhButton size="small" @click="loop = !loop">loop 切り替え（現在 {{ loop }}）</LhButton>
      <LhButton size="small" @click="showIndex = !showIndex">インデックス表示（{{ showIndex }}）</LhButton>
      <LhButton size="small" @click="closeOverlay = !closeOverlay">マスククリックで閉じる（{{ closeOverlay }}）</LhButton>
    </div>
    <LhImagePreview
      :images="images"
      :model-value.sync="current"
      :loop="loop"
      :show-index="showIndex"
      :close-on-press-overlay="closeOverlay"
      label="水墨画集"
    />
    <span class="demo-note">current = {{ current }}（-1 = クローズ）；←/→ でページ送り、Esc で閉じる、ホイールでズーム</span>
  </div>
</template>

<script>
export default {
  data: () => ({
    current: -1,
    loop: true,
    showIndex: true,
    closeOverlay: true,
    images: [
      'data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20width=%27640%27%20height=%27420%27%3E%3Crect%20width=%27640%27%20height=%27420%27%20fill=%27%23e8e2d5%27/%3E%3Ctext%20x=%2750%%27%20y=%2750%%27%20font-size=%2740%27%20fill=%27%232b4c7c%27%20text-anchor=%27middle%27%20font-family=%27serif%27%3E%E6%BA%AA%E5%B1%B1%3C/text%3E%3C/svg%3E',
      'data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20width=%27640%27%20height=%27420%27%3E%3Crect%20width=%27640%27%20height=%27420%27%20fill=%27%23d8d0bd%27/%3E%3Ctext%20x=%2750%%27%20y=%2750%%27%20font-size=%2740%27%20fill=%27%23a63d40%27%20text-anchor=%27middle%27%20font-family=%27serif%27%3E%E6%99%B4%E5%B2%9A%3C/text%3E%3C/svg%3E',
      'data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20width=%27640%27%20height=%27420%27%3E%3Crect%20width=%27640%27%20height=%27420%27%20fill=%27%23cfc6b0%27/%3E%3Ctext%20x=%2750%%27%20y=%2750%%27%20font-size=%2740%27%20fill=%27%233a7d5a%27%20text-anchor=%27middle%27%20font-family=%27serif%27%3E%E6%9D%BE%E9%A3%8E%3C/text%3E%3C/svg%3E',
    ],
  }),
  methods: {
    open(index) {
      this.current = index
    },
  },
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## インデックスの制御

`modelValue` は制御されたインデックスです：`-1`（または未指定）がクローズ状態、`>= 0` がオープン状態です。
ページ送り / スワイプ / `open()` はいずれも `update:modelValue` で正規化後のインデックスを書き戻し、
外部から `modelValue` を直接変更しても同様に有効です（範囲外のインデックスは
`resolveImagePreviewIndex` で正規化：loop の場合は剰余で巻き戻り、非 loop の場合は境界にクランプ）：

```vue
<LhImagePreview :images="images" :model-value="2" />
```

## ページ送りとループ

`loop`（デフォルト `true`）を有効にすると先頭と末尾が巻き戻ります。無効にすると境界で
デスクトップのページ送りボタンが非表示になります（`getPrevIndex` / `getNextIndex` が
`-1` を返した場合はレンダリングしません）。モバイル端（狭画面）ではページ送りボタンは
スタイルによって自動的に非表示になり、ジェスチャーでのページ送りが引き継ぎます：

```vue
<LhImagePreview :images="images" :model-value.sync="current" :loop="false" />
```

## ジェスチャーとキーボード

- 水平スワイプ（原寸状態で、移動量が 50px を超過）：右スワイプで前の画像、左スワイプで次の画像
- ドラッグ平移（ズーム状態 `scale > 1`）：`clampPan` が端を露出しないようにクランプ
- ホイールズーム：段階ごとに拡大 / 縮小し、`[minZoom, maxZoom]`（デフォルト 1~3）にクランプ
- キーボード：`←` / `→` でページ送り、`Esc` で閉じる（表示中に有効）
- マスククリック：`closeOnPressOverlay`（デフォルト `true`）のとき閉じる

`swipeDuration`（デフォルト 300ms）がページ送り / バウンスバックのトランジション時間を制御します。

## メソッド

`ref` 経由で呼び出します（`defineExpose` で公開）：

| メソッド | 説明 |
| --- | --- |
| open(index?) | プレビューを開く（デフォルトは 0 枚目。インデックスは正規化される） |
| close() | プレビューを閉じる（-1 に設定し `close` を発火） |
| prev() | 前の画像（境界かつ非ループのときは何もしない） |
| next() | 次の画像（境界かつ非ループのときは何もしない） |

```vue
<LhImagePreview ref="preview" :images="images" :model-value.sync="current" />
```

```js
this.$refs.preview.open(1)
```

## Props

| プロパティ | 説明 | 型 | デフォルト値 |
| --- | --- | --- | --- |
| images | 画像アドレスのリスト（空 url は自動的にフィルタ） | `string[]` | `[]` |
| modelValue | 現在のインデックス（制御。-1 / 未指定 = クローズ） | `number` | `-` |
| loop | ループするページ送り | `boolean` | `true` |
| showIndex | インデックスを表示（「1 / 5」など） | `boolean` | `true` |
| swipeDuration | スワイプ / ページ送りのトランジション時間 ms | `number` | `300` |
| closeOnPressOverlay | マスクのクリックで閉じる | `boolean` | `true` |
| showClose | デスクトップ端でクローズボタンを表示 | `boolean` | `true` |
| minZoom | ズームの下限 | `number` | `1` |
| maxZoom | ズームの上限 | `number` | `3` |
| label | アクセシビリティのアクセシブル名（未指定時はデフォルトのテキスト） | `string` | — |

## Events

| イベント | 説明 | コールバックパラメータ |
| --- | --- | --- |
| update:modelValue | インデックスの変化（`.sync` の書き戻し。クローズ時の -1 を含む） | `value: number` |
| change | プレビューのインデックスの切り替え | `index: number` |
| close | プレビューのクローズ | — |

## アクセシビリティ

ルート要素に `getImagePreviewAria` が `aria-label` を注入し（カスタム `label` が優先、
それ以外は「画像プレビュー 第 i / N 枚」と読み上げ）、`role="dialog"`、
`aria-modal="true"` を宣言します。ページ送り / クローズボタンにはいずれも `aria-label` が付きます。
