# CircleProgress プログレスリング

リング型の進捗インジケータ：svg の 2 つの circle（トラック + 進捗アーク）でパーセンテージを表します。
完全に制御駆動で、内部状態やイベントはありません。幾何計算（半径 / 周長 / dasharray / 開始角の回転）と
色の正規化はすべて `@lh-ui/share/core/circle-progress` の純粋ロジックにあり、本コンポーネントは
リアクティブな糊付けとテンプレートのみを行います。

`modelValue` は 0-100 の制御されたパーセンテージで、範囲外は share core がクランプします（`clampPercent`）。
`startAngle` は 12 時方向を 0 度、時計回りを正とし（時針と一致）、`clockwise=false` の場合は
svg に `scaleX(-1)` を追加して走査方向を反転します。

<DemoBlock name="circle-progress" title="プログレスリング（サイズ / 単色とグラデーション / 方向と開始角 / テキスト）"><!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px; flex-wrap: wrap; flex-direction: row; align-items: flex-start">
    <div class="demo-col" style="align-items: center; gap: 8px">
      <LhCircleProgress :model-value="percent" />
      <span class="demo-note">デフォルト（制御された percent={{ percent }}）</span>
    </div>
    <div class="demo-col" style="align-items: center; gap: 8px">
      <LhCircleProgress :model-value="percent" :size="80" :stroke-width="4" />
      <span class="demo-note">size=80 strokeWidth=4</span>
    </div>
    <div class="demo-col" style="align-items: center; gap: 8px">
      <LhCircleProgress :model-value="percent" color="#A63D40" track-color="#EDE8E0" />
      <span class="demo-note">単色 + trackColor</span>
    </div>
    <div class="demo-col" style="align-items: center; gap: 8px">
      <LhCircleProgress :model-value="percent" :color="['#2B4C7C', '#3A7D5A']" />
      <span class="demo-note">2 色グラデーション</span>
    </div>
    <div class="demo-col" style="align-items: center; gap: 8px">
      <LhCircleProgress :model-value="percent" :clockwise="false" :start-angle="90" />
      <span class="demo-note">反時計回り + 開始 3 時方向</span>
    </div>
    <div class="demo-col" style="align-items: center; gap: 8px">
      <LhCircleProgress :model-value="percent" :show-text="false" linecap="butt" />
      <span class="demo-note">テキストなし + linecap=butt</span>
    </div>
    <div class="demo-col" style="align-items: center; gap: 8px">
      <LhCircleProgress :model-value="percent" :format="format" label="デジタル化の進捗" />
      <span class="demo-note">format のカスタムテキスト</span>
    </div>
    <div class="demo-col" style="align-items: center; gap: 8px">
      <LhCircleProgress :model-value="percent" label="収集の進捗">
        <span style="font-size: 12px">{{ percent }}/100</span>
      </LhCircleProgress>
      <span class="demo-note">デフォルトスロットでテキストを上書き</span>
    </div>
    <div class="demo-row" style="gap: 12px; align-items: center">
      <LhButton size="small" @click="dec">-10</LhButton>
      <LhButton size="small" @click="inc">+10</LhButton>
    </div>
  </div>
</template>

<script>
export default {
  data: () => ({
    percent: 65,
  }),
  methods: {
    format(v) {
      return `${v} 割`
    },
    inc() {
      this.percent = Math.min(this.percent + 10, 130)
    },
    dec() {
      this.percent = Math.max(this.percent - 10, -20)
    },
  },
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## サイズとボーダー

`size` はリングの直径（px）、`strokeWidth` はボーダーの太さ（px）です。半径は
`(size - strokeWidth) / 2` となり、ボーダーがビューポートをはみ出すことはありません：

```vue
<LhCircleProgress :model-value="70" :size="80" :stroke-width="4" />
```

## 色

`color` は単色文字列とグラデーション配列をサポートします（配列が 2 項以上のとき `defs > linearGradient` を
レンダリングし、等分割のオフセットで端点を配置します）。`trackColor` はトラックの色を上書きします。
いずれも未指定時は `lh-circle-progress` のトークンフォールバック（`--lh-primary-color` / トラックグレー）に従います：

```vue
<LhCircleProgress :model-value="70" color="#A63D40" track-color="#EDE8E0" />
<LhCircleProgress :model-value="70" :color="['#2B4C7C', '#3A7D5A']" />
```

## 方向と開始角

`startAngle`（度、0 = 12 時方向、時計回りが正）が開始位置を決め、内部で svg の `rotate`
変換に換算されます（SVG circle はデフォルトで 3 時方向から描画開始）。`clockwise=false` は
`scaleX(-1)` で全体を反転します：

```vue
<LhCircleProgress :model-value="70" :clockwise="false" :start-angle="90" />
```

## 線端の形状とテキスト

`linecap` は `butt` / `round` / `square`（デフォルト `round`）です。`showText=false` のとき
ルートに `--no-text` 修飾が付き、リング内のテキストを非表示にします。`format` はデフォルトの
テキストをカスタマイズします（引数はクランプ後のパーセンテージ）。デフォルトスロットでテキスト全体を上書きできます：

```vue
<LhCircleProgress :model-value="70" :format="(v) => `${v} 割`" />
<LhCircleProgress :model-value="70" label="収集の進捗">
  <span style="font-size: 12px;">70/100</span>
</LhCircleProgress>
```

## Props

| プロパティ | 説明 | 型 | デフォルト値 |
| --- | --- | --- | --- |
| modelValue | 進捗パーセンテージ 0-100（制御。範囲外はクランプ） | `number` | `0` |
| size | リングのサイズ px（直径） | `number` | `120` |
| strokeWidth | ボーダーの太さ px | `number` | `6` |
| color | 進捗色：単色文字列またはグラデーション配列（配列が 2 項以上で linearGradient の端点） | `string \| string[]` | — |
| trackColor | トラック色（未指定時はトークンフォールバック） | `string` | — |
| clockwise | 時計回り（false のとき svg に scaleX(-1) を追加） | `boolean` | `true` |
| startAngle | 開始角度（度、0 = 12 時方向、時計回りが正） | `number` | `0` |
| showText | デフォルトのパーセンテージテキストを表示 | `boolean` | `true` |
| format | テキストのフォーマット（引数はクランプ後のパーセンテージ、デフォルトは整数のパーセント表記） | `(percentage: number) => string` | — |
| linecap | ボーダーの線端の形状 | `'butt' \| 'round' \| 'square'` | `'round'` |
| label | アクセシビリティのアクセシブル名（aria-label） | `string` | — |
| sx | sx の簡易レイアウトプロパティ | `LhSxProps` | — |

## Slots

| スロット | 説明 | スコープ引数 |
| --- | --- | --- |
| default | リング内のデフォルトテキストを上書き（デフォルトは `formatCircleText` の結果をレンダリング） | — |

## アクセシビリティ

ルート要素に `getCircleProgressAria` が `role="progressbar"`、
`aria-valuemin="0"`、`aria-valuemax="100"`、`aria-valuenow`（クランプ後のパーセンテージ）を注入します。
`label` がアクセシブル名を提供します（可視テキストがない場合は必須です）。
