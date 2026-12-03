# Signature サイン

canvas 2d の手書きサインパッド（描画の処理は `@lh-ui/share/core/signature` にあります：
二次ベジェによる平滑補間、ポイントのデバウンス、スナップショットによる取り消しと
全体の再描画）。ルートクラスは `lh-signature`、スタイルは share の `styles/signature` から
提供されます。

<DemoBlock name="signature" title="サイン（ペンの色 / 線幅 / ガイドライン / 消しゴム / 取り消しとエクスポート）">
<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px; max-width: 480px">
    <LhSignature
      ref="sig"
      :line-width="lineWidth"
      :pen-color="penColor || undefined"
      :background-color="bgColor || undefined"
      :guideline="guideline"
      :disabled="disabled"
      :eraser="eraser"
      :height="height"
      label="受領サイン"
      @start="onStart"
      @signing="onSigning"
      @end="onEnd"
    />
    <span class="demo-note">
      イベントカウント：start {{ startCount }} / signing {{ signingCount }} / end {{ endCount }}；空状態：{{ empty }}
    </span>
    <div class="demo-row" style="gap: 8px; flex-wrap: wrap">
      <LhButton size="small" @click="undo">元に戻す</LhButton>
      <LhButton size="small" @click="clear">クリア</LhButton>
      <LhButton size="small" @click="exportData">dataURL をエクスポート</LhButton>
      <LhButton size="small" @click="guideline = !guideline">ガイドライン（{{ guideline }}）</LhButton>
      <LhButton size="small" @click="eraser = !eraser">消しゴム（{{ eraser }}）</LhButton>
      <LhButton size="small" @click="disabled = !disabled">無効（{{ disabled }}）</LhButton>
    </div>
    <div class="demo-row" style="gap: 8px; flex-wrap: wrap; align-items: center">
      <LhInput v-model="penColor" style="width: 130px" placeholder="ペンの色（例：#A63D40）" />
      <LhInput v-model="bgColor" style="width: 130px" placeholder="背景色（例：#F6F1EA）" />
      <LhInputNumber v-model="lineWidth" :min="1" :max="12" />
      <span class="demo-note">線幅 {{ lineWidth }}</span>
      <LhInputNumber v-model="height" :min="80" :max="400" />
      <span class="demo-note">高さ {{ height }}</span>
    </div>
    <span v-if="dataUrl" class="demo-note">dataURL の長さ {{ dataUrl.length }}（image/png）</span>
  </div>
</template>

<script>
export default {
  data: () => ({
    lineWidth: 3,
    penColor: '',
    bgColor: '',
    guideline: false,
    eraser: false,
    disabled: false,
    height: 200,
    startCount: 0,
    signingCount: 0,
    endCount: 0,
    empty: true,
    dataUrl: '',
  }),
  methods: {
    // $refs のユニオン型にはコンポーネントの公開メソッドが含まれないため、統一して型を絞ってから呼び出す
    sigRef() {
      return this.$refs.sig
    },
    onStart() {
      this.startCount++
    },
    onSigning() {
      this.signingCount++
    },
    onEnd() {
      this.endCount++
      this.empty = this.sigRef().isEmpty()
    },
    undo() {
      this.sigRef().undo()
      this.empty = this.sigRef().isEmpty()
    },
    clear() {
      this.sigRef().clear()
      this.empty = this.sigRef().isEmpty()
    },
    exportData() {
      this.dataUrl = this.sigRef().toDataURL('image/png')
    },
  },
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## 描画とイベント

pointer イベント（マウス / タッチを統一）は `toSignaturePoint` でキャンバス座標の点に
正規化され、移動時に `drawSmoothSegment` が隣接する区間を差分描画します。書き始めに `start`、
各移動点に `signing`（引数は `{ x, y, t }`）、書き終わりに `end` を発火します。離した後に
スナップショットに基づいて全体を再描画し、差分区間と取り消し / 再描画の口径を一致させます：

```vue
<LhSignature :line-width="3" pen-color="#A63D40" @start="onStart" @end="onEnd" />
```

## 元に戻すとクリア

筆跡はスナップショットで保存され（`pushStroke`）、`undo()` は最後の一筆を取り消した後に
スナップショットに基づいて `redraw` します：消去 → 背景の塗りつぶし → ガイドライン →
一筆ごとの再描画。`clear()` はすべて消去し、`isEmpty()` が空判定を行います
（筆跡がないときはプレースホルダーのテキストを表示）：

```vue
<LhSignature ref="sig" />
<LhButton @click="$refs.sig.undo()">元に戻す</LhButton>
<LhButton @click="$refs.sig.clear()">クリア</LhButton>
<LhButton @click="$refs.sig.toDataURL('image/png')">エクスポート</LhButton>
```

## ガイドライン / 背景色 / 消しゴム

`guideline` は基準となる破線を描画します（キャンバスの下から 2/3 の位置）。`backgroundColor` は
キャンバスの最下層に単色を塗りつぶします。`eraser` は消去モードに切り替え
（筆跡を `destination-out` で合成してパスを消去）、ルートに `--eraser` 修飾が付きます。

## Props

| プロパティ | 説明 | 型 | デフォルト値 |
| --- | --- | --- | --- |
| penColor | ペンの色（未指定時は `--lh-text-primary` トークンのフォールバック） | `string` | — |
| lineWidth | 線幅 px | `number` | `3` |
| backgroundColor | キャンバスの背景色（未指定時は透明） | `string` | — |
| disabled | 描画を無効化（ルートに `--disabled` を追加） | `boolean` | `false` |
| guideline | 基準のガイドライン | `boolean` | `false` |
| height | キャンバスの高さ px（ルートコンテナの高さ） | `number` | `200` |
| eraser | 消しゴムモード（パスを消去） | `boolean` | `false` |
| label | アクセシビリティのアクセシブル名（未指定時はデフォルトの「サイン」テキスト） | `string` | — |

## Events

| イベント | 説明 | コールバックパラメータ |
| --- | --- | --- |
| start | 書き始め（pointerdown） | — |
| signing | 描画中（各移動点） | `point: { x, y, t? }` |
| end | 書き終わり（pointerup / cancel） | — |

## メソッド（ref 経由で呼び出し）

| メソッド | 説明 | 引数 |
| --- | --- | --- |
| toDataURL | キャンバス画像の dataURL をエクスポート | `type?: string`、`quality?: number` |
| clear | キャンバスをクリア（背景 / ガイドラインは保持） | — |
| undo | 最後の一筆を取り消す | — |
| isEmpty | 筆跡がないかどうか | — |

## アクセシビリティ

ルート要素は `role="img"` + `aria-label`（`label` でデフォルトの「サイン」を上書き可能）。
筆跡がないときは `lh-signature__placeholder` のプレースホルダーテキストを表示し、
無効時はルートに `lh-signature--disabled` 修飾が付きます。
