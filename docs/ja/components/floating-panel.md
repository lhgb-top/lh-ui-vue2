# FloatingPanel フローティングパネル

下部に固定されたフローティングパネルで、アンカー位置ごとにスナップします（アンカーの幾何計算 /
スナップ換算は `@lh-ui/share/core/floating-panel` にあります）。ルートクラスは `lh-floating-panel`、
スタイルは share の `styles/floating-panel` から提供されます。

<DemoBlock name="floating-panel" title="フローティングパネル（アンカースナップ / アンカー位置の制御 / コンテンツドラッグ / セーフエリア）">
<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px; max-width: 480px">
    <div class="demo-row" style="gap: 8px; flex-wrap: wrap">
      <LhButton size="small" @click="anchorIndex = 0">最小ステップに折りたたむ</LhButton>
      <LhButton size="small" @click="anchorIndex = 1">中間ステップ</LhButton>
      <LhButton size="small" @click="anchorIndex = 2">最大ステップに展開</LhButton>
      <LhButton size="small" @click="contentDraggable = !contentDraggable">コンテンツのドラッグ（{{ contentDraggable }}）</LhButton>
    </div>
    <div class="demo-row" style="gap: 8px; flex-wrap: wrap">
      <LhButton size="small" @click="safeArea = !safeArea">セーフエリアの余白（{{ safeArea }}）</LhButton>
      <LhButton size="small" @click="disabled = !disabled">無効（{{ disabled }}）</LhButton>
    </div>
    <span class="demo-note">
      アンカー位置：{{ anchorIndex }} / リアルタイム高さ：{{ height }}px（anchors：60px / 40% / 80% ビューポート高）
    </span>
    <LhFloatingPanel
      :anchors="anchors"
      :model-value.sync="anchorIndex"
      :content-draggable="contentDraggable"
      :safe-area-inset-bottom="safeArea"
      :disabled="disabled"
      label="絞り込みパネル"
      @change="onChange"
      @height-change="onHeightChange"
    >
      <div style="padding: 12px; display: flex; flex-direction: column; gap: 12px">
        <p class="demo-note" style="margin: 0">ヘッダーのハンドルまたはコンテンツ領域をドラッグしてパネルの高さを変え、離すと最も近いアンカーにスナップします。</p>
        <p class="demo-note" style="margin: 0">ヘッダーの名前付きスロットでハンドルをカスタマイズできます。contentDraggable=false のときはヘッダーのみドラッグできます。</p>
      </div>
    </LhFloatingPanel>
  </div>
</template>

<script>
export default {
  data: () => ({
    anchors: [60, '40%', '80%'],
    anchorIndex: 1,
    contentDraggable: true,
    safeArea: true,
    disabled: false,
    height: 0,
  }),
  methods: {
    onChange(index) {
      this.anchorIndex = index
    },
    onHeightChange(height) {
      this.height = Math.round(height)
    },
  },
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## アンカーとスナップ

`anchors` は高さの配列：数値 = px、`'40%'` 形式の文字列 = ビューポート高さに対するパーセンテージです。
内部で昇順 px に正規化します（`normalizeAnchors`）。ヘッダーのハンドルをドラッグ中は高さが
`computeDragHeight` で指に追従し（`--dragging` が高さのトランジションを無効化）、離すと
`resolveSnapIndex` で最も近いアンカーにスナップして `change` / `update:modelValue` を発火します：

```vue
<LhFloatingPanel :anchors="[60, '40%', '80%']" @change="onChange" />
```

## アンカー位置の制御

`modelValue` は現在のスナップ位置のインデックス（0 起、アンカーの昇順）です。制御が優先されます ——
外部からの更新が内部のアンカー位置を上書きし、ドラッグの確定時はイベントのみを発火します（`.sync` の書き戻しを裁定）：

```vue
<LhFloatingPanel :anchors="[60, '40%']" :model-value.sync="index" />
```

## ドラッグ領域とセーフエリア

`contentDraggable`（デフォルト `true`）はコンテンツ領域のドラッグを有効にし、`false` のときは
ヘッダーのハンドルのみドラッグできます。`safeAreaInsetBottom`（デフォルト `true`）は底部の
セーフエリアの余白を追加します（`--safe-area` 修飾）。`disabled` はドラッグを無効化します（`--disabled` 修飾）。
ヘッダーの名前付きスロット `header` はデフォルトで `__handle` のハンドルバーをレンダリングし、カスタマイズできます。

## Props

| プロパティ | 説明 | 型 | デフォルト値 |
| --- | --- | --- | --- |
| anchors | スナップ先の高さ配列（数値 px または `'パーセンテージ'` 文字列） | `(number \| string)[]` | `[60, '40%']` |
| modelValue | 現在のスナップ位置のインデックス（制御。未指定時はデフォルトで最大ステップ） | `number` | — |
| contentDraggable | コンテンツ領域のドラッグを許可（false のときはヘッダーのみ） | `boolean` | `true` |
| safeAreaInsetBottom | 底部セーフエリアの余白 | `boolean` | `true` |
| disabled | ドラッグを無効化 | `boolean` | `false` |
| label | アクセシビリティのアクセシブル名（未指定時はデフォルトの「フローティングパネル 第 i/N 段」） | `string` | — |

## Events

| イベント | 説明 | コールバックパラメータ |
| --- | --- | --- |
| update:modelValue | アンカー位置の変化（制御 `.sync`） | `anchorIndex: number` |
| change | スナップ位置の変化 | `anchorIndex: number` |
| heightChange | パネルの高さの変化（ドラッグ中の追従 / スナップの確定） | `height: number` |

## Slots

| スロット | 説明 |
| --- | --- |
| header | ヘッダーのハンドル領域（デフォルトは `lh-floating-panel__handle` のインジケーターバーをレンダリング） |
| default | パネルの内容 |

## アクセシビリティ

ルート要素は `role="region"` + `aria-label`（`getFloatingPanelAria` が
「フローティングパネル 第 i/N 段」を生成、`label` で上書き可能）。
