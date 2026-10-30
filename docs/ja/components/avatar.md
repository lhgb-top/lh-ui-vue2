# Avatar アバター

アバター表示です。画像、アイコン、文字の三つの形状を優先順位に従ってフォールバックします：`src` が失敗した場合は順に `icon`、`text` の一文字目を使用します。

<DemoBlock name="avatar" title="アバター" :height="240">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col">
    <div class="demo-row" style="gap: 24px; flex-wrap: wrap">
      <LhAvatar :src="src" alt="溪山行旅図の一部" />
      <LhAvatar :src="src" shape="square" />
      <LhAvatar text="範寛" />
      <LhAvatar icon="lh-icon-user" />
      <LhAvatar text="北宋" shape="square" size="large" />
      <LhAvatar text="郭" size="small" />
      <LhAvatar text="カスタム" :size="64" fit="cover" />
    </div>
    <p class="demo-note">画像の読み込みに失敗した場合は alt / アイコン / 文字にフォールバック</p>
    <div class="demo-row" style="gap: 24px; flex-wrap: wrap">
      <LhAvatar src="https://placeholder.lhgb.top/broken.png" alt="読み込み失敗" />
      <LhAvatar src="https://placeholder.lhgb.top/broken.png" icon="lh-icon-user" alt="フォールバックアイコン" />
    </div>
  </div>
</template>

<script>
export default {
  data: () => ({
    src: 'data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20width=%2764%27%20height=%2764%27%3E%3Crect%20width=%2764%27%20height=%2764%27%20fill=%27%23e8e2d5%27/%3E%3Cpath%20d=%27M0%2046%20Q16%2032%2032%2046%20T64%2046%20V64%20H0%20Z%27%20fill=%27%23c9c2b2%27/%3E%3Ctext%20x=%2750%%27%20y=%2726%27%20font-size=%2726%27%20fill=%27%232b4c7c%27%20text-anchor=%27middle%27%20font-family=%27serif%27%3E%E5%B1%B1%3C/text%3E%3C/svg%3E',
  }),
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## Props

| プロパティ | 説明 | 型 | デフォルト値 |
| --- | --- | --- | --- |
| src | 画像のアドレス。空の場合は順にアイコン、文字にフォールバック | `string` | — |
| alt | 画像の読み込みに失敗したときの代替テキスト。同時に alt となる | `string` | — |
| icon | アイコンのクラス名（src が空または読み込み失敗のときに表示） | `string` | — |
| text | 文字アバターの内容（src と icon がいずれも省略されたときに一文字目を表示） | `string` | — |
| shape | アバターの形状 | `'circle' \| 'square'` | `'circle'` |
| size | アバターの大きさ | `'small' \| 'default' \| 'large' \| number` | `'default'` |
| fit | 画像の読み込みモード | `'fill' \| 'contain' \| 'cover' \| 'none' \| 'scale-down'` | `'cover'` |
| sx | sx によるレイアウト省略記法 | — | — |
