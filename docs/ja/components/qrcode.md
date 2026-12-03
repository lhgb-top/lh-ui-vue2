# Qrcode QRコード

自社開発の純 JS QR コードエンコード（`@lh-ui/share/core/qrcode`、ISO/IEC 18004 の全工程：
UTF-8 バイトモード → Reed-Solomon 誤り訂正 → マスクペナルティの最適選択 → フォーマット /
バージョン情報の BCH）。マトリクスは SVG `<path>` としてレンダリングされ、`viewBox` は
クワイエットゾーンを含みます。ルートクラスは `lh-qrcode`、スタイルは
share の `styles/qrcode` から提供されます。

<DemoBlock name="qrcode" title="QR コード（誤り訂正レベル / サイズ / 色 / 空状態のフォールバック）"><!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px; max-width: 480px">
    <div class="demo-row" style="gap: 12px; flex-wrap: wrap; align-items: center">
      <LhInput v-model="text" placeholder="エンコードするテキスト" style="width: 220px" />
      <LhButton size="small" @click="cycleLevel">誤り訂正レベル：{{ level }}</LhButton>
    </div>
    <div class="demo-row" style="gap: 24px; flex-wrap: wrap; align-items: flex-start">
      <div class="demo-col" style="align-items: center; gap: 8px">
        <LhQrcode :value="text" :level="level" label="デフォルトの QR コード" />
        <span class="demo-note">デフォルト（M レベル / size=120）</span>
      </div>
      <div class="demo-col" style="align-items: center; gap: 8px">
        <LhQrcode :value="text" :level="level" :size="160" :margin="2" color="#A63D40" />
        <span class="demo-note">size=160 margin=2 朱砂モジュール</span>
      </div>
      <div class="demo-col" style="align-items: center; gap: 8px">
        <LhQrcode :value="text" :level="level" :version="5" bg-color="#F6F1EA" />
        <span class="demo-note">version=5 固定 + 背景 rect</span>
      </div>
    </div>
    <div class="demo-row" style="gap: 24px; flex-wrap: wrap; align-items: flex-start">
      <div class="demo-col" style="align-items: center; gap: 8px">
        <LhQrcode value="" />
        <span class="demo-note">空 value の空状態</span>
      </div>
      <div class="demo-col" style="align-items: center; gap: 8px">
        <LhQrcode :value="tooLong" />
        <span class="demo-note">容量超過テキストは空状態にフォールバック（console.warn）</span>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data: () => ({
    text: 'lh-ui ファミリー · 水墨丹青',
    level: 'M',
    tooLong: 'lh-ui'.repeat(600),
  }),
  methods: {
    cycleLevel() {
      const order = ['L', 'M', 'Q', 'H']
      this.level = order[(order.indexOf(this.level) + 1) % order.length]
    },
  },
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## 誤り訂正レベルとバージョン

`level` は `L` / `M` / `Q` / `H` の 4 段階（デフォルト `M`）で、レベルが高いほど冗長が大きく
格納できるバイト数は少なくなります。`version` は 1-40（デフォルト `0` = 収容可能な
最小バージョンを自動選択）。`version` を固定した際にテキストがそのバージョンの容量を超えると
エラーになりますが、コンポーネント層が `try/catch` でフォールバックし、空状態に退化させて
`console.warn` を出力します：

```vue
<LhQrcode value="https://lhgb.top" level="H" :version="10" />
```

## サイズとクワイエットゾーン

`size` は svg のレンダリング幅 / 高さを制御します（ルートの CSS 変数 `--lh-qrcode-size` に書き込み、
デフォルト 120）。`margin` はクワイエットゾーンのモジュール数（デフォルト 4、spec の最小値）で、
`viewBox` に含まれています：

```vue
<LhQrcode value="水墨丹青" :size="160" :margin="2" />
```

## 色

`color` がモジュールの色、`bgColor` が背景色（`viewBox` を覆い尽くす `<rect>` としてレンダリング）です。
`color` 未指定時は `--lh-text-primary` トークンのフォールバックに従い、`bgColor` 未指定時は
透明（ルートコンテナの背景が透けて見える）になります：

```vue
<LhQrcode value="朱砂" color="#A63D40" bg-color="#F6F1EA" />
```

## Props

| プロパティ | 説明 | 型 | デフォルト値 |
| --- | --- | --- | --- |
| value | エンコードするテキスト（UTF-8、中国語に対応） | `string` | `''` |
| level | 誤り訂正レベル | `'L' \| 'M' \| 'Q' \| 'H'` | `'M'` |
| version | バージョン 1-40（0 = 収容可能な最小バージョンを自動選択） | `number` | `0` |
| margin | クワイエットゾーンのモジュール数 | `number` | `4` |
| color | 前景色（モジュールの色、未指定時は lh-qrcode のトークンを使用） | `string` | — |
| bgColor | 背景色（未指定時は lh-qrcode のトークンを使用） | `string` | — |
| size | サイズ px（レンダリングキャンバスの大きさ） | `number` | `120` |
| label | アクセシビリティのアクセシブル名（未指定時はデフォルトの「QR コード」テキスト） | `string` | — |

## アクセシビリティ

ルート要素は `role="img"` + `aria-label`（`label` でデフォルトの「QR コード」を上書き可能）。
空 `value` または容量超過でフォールバックしたときは `svg` を出力せず、ルートノードに
`lh-qrcode--empty` 修飾を保持します。
