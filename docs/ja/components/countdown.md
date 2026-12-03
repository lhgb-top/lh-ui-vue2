# Countdown カウントダウン

リアルタイムカウントダウン：壁時計の時刻差で駆動（バックグラウンド切り替えでズレない）、
制御された直接表示と非制御の自動更新の 2 つのモードをサポートします。
フォーマットトークンは `DD / HH / mm / ss / S` です。

<DemoBlock name="countdown" title="カウントダウン" :height="200">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <div class="demo-row" style="gap: 24px; flex-wrap: wrap; align-items: baseline">
      <LhCountdown :time="2 * 3600 * 1000" />
      <LhCountdown :time="90 * 1000" format="mm:ss" />
      <LhCountdown :time="26 * 3600 * 1000 + 1500" format="DD天HH:mm:ss.S" millisecond />
    </div>
    <div class="demo-row" style="gap: 24px; flex-wrap: wrap; align-items: baseline">
      <LhCountdown v-model="controlled" />
      <LhButton size="small" @click="controlled = Math.max(0, controlled - 1000)">-1s</LhButton>
      <span class="demo-note">制御された直接表示：{{ controlled }}ms（コンポーネントは自動駆動しません）</span>
    </div>
  </div>
</template>

<script>
export default {
  data: () => ({
    controlled: 65000,
  }),
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## Props

| プロパティ | 説明 | 型 | デフォルト値 |
| --- | --- | --- | --- |
| v-model / modelValue | 残りミリ秒（制御された直接表示：コンポーネントは自動駆動しません。Vue2 では `modelValue` prop + `input` イベント） | `number` | — |
| time | 非制御の総時間 ms（マウント後に autoStart で自動更新） | `number` | — |
| format | フォーマット文字列（トークン `DD/HH/mm/ss/S`。DD がないとき HH が総時間数を担う） | `string` | `'HH:mm:ss'` |
| autoStart | 非制御モードでマウント後に自動開始 | `boolean` | `true` |
| millisecond | フレームごとに更新（ミリ秒桁を表示するときに推奨） | `boolean` | `false` |
| disabled | 無効（グレーアウトしタイマーを一時停止） | `boolean` | `false` |
| ariaLabel | アクセシビリティ名（未指定時はフォーマット済みテキスト） | `string` | — |
| sx | sx の簡易レイアウト | — | — |

## Events

| イベント | 説明 | コールバックパラメータ |
| --- | --- | --- |
| input | v-model 双方向バインディングイベント（制御された直接表示） | `(value: number)` |
| change | 残りミリ秒の変化（非制御モードのステップごとのコールバック） | `(value: number)` |
| finish | カウントダウンがゼロに到達 | `()` |

## メソッド（ref）

| メソッド | 説明 |
| --- | --- |
| start() | 開始 / 再開（一時停止した位置から再走） |
| pause() | 一時停止（残り時間を保持） |
| reset() | time の総時間にリセット（autoStart の場合は即座に再開） |

## アクセシビリティ

- ルート要素は `role="timer"`、アクセシブル名は `ariaLabel` またはフォーマット済みテキスト
