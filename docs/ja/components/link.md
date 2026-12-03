# Link リンク

テキストリンク：セマンティック色、下線の形態と無効状態を備え、前後にアイコン枠をサポートします。
無効時は `span` としてレンダリングされ遷移しません。スクリーンリーダーは「リンク」と読み上げますが、利用できないことが明確になります。

<DemoBlock name="link" title="リンク" :height="200">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <div class="demo-row" style="gap: 16px; flex-wrap: wrap">
      <LhLink href="https://www.lhgb.top" target="_blank">デフォルトリンク</LhLink>
      <LhLink type="primary" href="https://www.lhgb.top" target="_blank">メインリンク</LhLink>
      <LhLink type="success">成功</LhLink>
      <LhLink type="warning">警告</LhLink>
      <LhLink type="danger" underline="always">常時下線</LhLink>
      <LhLink type="info" underline="none">下線なし</LhLink>
    </div>
    <div class="demo-row" style="gap: 16px; flex-wrap: wrap">
      <LhLink disabled>無効なリンク（クリックに反応しない）</LhLink>
      <LhLink href="https://www.lhgb.top" @click.prevent="onClicked">
        <template #prefix>→</template>
        前後のアイコン枠
        <template #suffix>←</template>
      </LhLink>
    </div>
    <p class="demo-note">
      {{ clicked ? 'デフォルトの遷移をブロックしました。click イベントが発生しました' : '「前後のアイコン枠」をクリックすると click が発生します（デフォルトの遷移はブロック）' }}
    </p>
  </div>
</template>

<script>
export default {
  data: () => ({
    clicked: false,
  }),
  methods: {
    onClicked() {
      this.clicked = true
    },
  },
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## Props

| プロパティ | 説明 | 型 | デフォルト値 |
| --- | --- | --- | --- |
| href | リンクアドレス（disabled のときは href をレンダリングしない） | `string` | — |
| target | ターゲットウィンドウ（`_blank` など） | `string` | — |
| type | セマンティックタイプ | `'default' \| 'primary' \| 'success' \| 'warning' \| 'danger' \| 'info'` | `'default'` |
| underline | 下線の形態：`always` / `hover` / `none` | `'always' \| 'hover' \| 'none'` | `'hover'` |
| disabled | 無効：span としてレンダリングされ遷移しない | `boolean` | `false` |
| current | 現在のページ / 現在位置のマーク（`aria-current` を出力） | `true \| 'page' \| 'location'` | — |
| sx | sx の簡易レイアウト | — | — |

## Events

| イベント | 説明 | コールバックパラメータ |
| --- | --- | --- |
| click | リンクのクリック時に発生（無効時は発生しない） | `(event: MouseEvent)` |

## Slots

| スロット | 説明 |
| --- | --- |
| default | リンクのテキスト |
| prefix | 前置きのアイコン枠 |
| suffix | 後置きのアイコン枠 |

## アクセシビリティ

- 無効時は `aria-disabled="true"` を出力し、`role="link"` を保持
- current に値がある場合は `aria-current` を出力（パンくずリストの現在ページなどのシナリオ）
