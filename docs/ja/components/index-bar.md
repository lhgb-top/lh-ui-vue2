# IndexBar インデックスバー

アドレス帳スタイルのインデックスバー：右側のアルファベットインデックス + グループアンカーの
位置決め。scroll-spy のアクティブ換算（`resolveActiveIndex`）とタッチ換算（`hitIndexBar`）は
すべて `@lh-ui/share/core/index-bar` の純粋ロジックを利用します。本端は DOM 測定 +
scrollTo の糊付けです。

<DemoBlock name="index-bar" title="インデックスバー（クリック / タッチでグループを定位）" :height="320">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <div class="index-demo-scroll">
      <LhIndexBar :index-list="['A', 'B', 'C']" @select="onSelect">
        <LhIndexBarGroup v-for="key in ['A', 'B', 'C']" :key="key" :index="key">
          <LhIndexBarItem v-for="name in groups[key]" :key="name">{{ name }}</LhIndexBarItem>
        </LhIndexBarGroup>
      </LhIndexBar>
    </div>
    <p class="demo-note">現在のインデックス：{{ current }}</p>
  </div>
</template>

<script>
export default {
  data: () => ({
    current: '',
    groups: {
      A: ['阿白', '阿黄'],
      B: ['柏舟', '薄荷'],
      C: ['春日', '椿'],
    },
  }),
  methods: {
    onSelect(index) {
      this.current = index
    },
  },
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## スティッキーとカスタムハイライト

`sticky` を有効にするとグループヘッダーがスティッキーします（デフォルトで有効）。
`sticky-offset-top` はナビゲーションバーの確保分のオフセット、`highlight-color` は
アクティブなインデックスのハイライト色をカスタマイズします。

```vue
<LhIndexBar :index-list="['甲', '乙', '丙']" :sticky-offset-top="0" highlight-color="#c0392b">
  <LhIndexBarGroup index="甲"><LhIndexBarItem>甲一</LhIndexBarItem></LhIndexBarGroup>
  <LhIndexBarGroup index="乙"><LhIndexBarItem>乙一</LhIndexBarItem></LhIndexBarGroup>
  <LhIndexBarGroup index="丙"><LhIndexBarItem>丙一</LhIndexBarItem></LhIndexBarGroup>
</LhIndexBar>
```

## Props

| プロパティ | 説明 | 型 | デフォルト値 |
| --- | --- | --- | --- |
| indexList | インデックス項目の配列（未指定時はデフォルトの A-Z 26 項。空配列はサイドバーなしでレンダリング） | `string[]` | A-Z |
| sticky | アンカーグループヘッダーのスティッキー | `boolean` | `true` |
| stickyOffsetTop | スティッキーのオフセット px（ナビゲーションバーの確保用） | `number` | `0` |
| highlightColor | アクティブなインデックスのハイライト色（未指定時は indexBar.highlightColor トークンを使用） | `string` | — |
| sx | sx の簡易レイアウトプロパティ | `LhSxProps` | — |

## Events

| イベント | 説明 | コールバックパラメータ |
| --- | --- | --- |
| select | サイドバーのインデックス項目をクリック / タッチ | `index: string` |

## Slots

| スロット | 説明 | スコープ引数 |
| --- | --- | --- |
| default | グループの内容（LhIndexBarGroup / LhIndexBarItem のペア） | — |
| item | インデックス項目のレンダリングをカスタマイズ | `{ index }` |

## LhIndexBarGroup Props

| プロパティ | 説明 | 型 | デフォルト値 |
| --- | --- | --- | --- |
| index | グループのインデックスキー（indexList の項目と整合、必須） | `string` | — |
| sx | sx の簡易レイアウトプロパティ | `LhSxProps` | — |

## LhIndexBarItem Props

| プロパティ | 説明 | 型 | デフォルト値 |
| --- | --- | --- | --- |
| disabled | 無効（コントラストを下げる） | `boolean` | `false` |
| sx | sx の簡易レイアウトプロパティ | `LhSxProps` | — |

## アクセシビリティ

ルート要素は `role="navigation"` + `aria-label="インデックスバー"`。
