# PullRefresh プル更新

プル更新：ジェスチャーのステートマシン pulling → loosing → loading → success、
移動のダンピング換算（`dampenPull`）とプル可能判定（`canPull`）はすべて
`@lh-ui/share/core/pull-refresh` の純粋ロジックを利用します。web の 3 端では
touch ジェスチャーを自前で実装しています。

<DemoBlock name="pull-refresh" title="プル更新（離してトリガー + 成功ヒント）" :height="260">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <div class="pull-demo-scroll">
      <LhPullRefresh v-model="refreshing" :head-height="50" @refresh="onRefresh">
        <div v-for="item in items" :key="item" class="pull-demo-item">項目 {{ item }}</div>
      </LhPullRefresh>
    </div>
    <p class="demo-note">{{ items.length }} 件 · 更新済み {{ times }} 回</p>
  </div>
</template>

<script>
export default {
  data: () => ({
    refreshing: false,
    items: [1, 2, 3],
    times: 0,
  }),
  methods: {
    onRefresh() {
      setTimeout(() => {
        this.times += 1
        this.items = [1, 2, 3].map((i) => i + this.times * 3)
        this.refreshing = false
      }, 800)
    },
  },
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## カスタムヘッダー

`head` 名前付きスロットがデフォルトのテキストヒントを差し替えます（スコープ引数 `{ state }`）：

```vue
<LhPullRefresh v-model="refreshing">
  <template #head="{ state }">
    <span v-if="state === 'loading'">読み込み中…</span>
    <span v-else>{{ state === 'loosing' ? '離して更新' : '引っ張って更新' }}</span>
  </template>
  <div>コンテンツ</div>
</LhPullRefresh>
```

## 無効

```vue
<LhPullRefresh :model-value="false" disabled />
```

## Props

| プロパティ | 説明 | 型 | デフォルト値 |
| --- | --- | --- | --- |
| modelValue | 更新中（制御、v-model。使用側はデータ取得後に false を設定） | `boolean` | `false` |
| headHeight | ヘッダーの高さ / トリガー閾値 px | `number` | `50` |
| pullingText | プル中のヒント（未指定時は言語パック pullRefresh.pulling を使用） | `string` | — |
| loosingText | 解放のヒント（未指定時は言語パック pullRefresh.loosing を使用） | `string` | — |
| loadingText | 更新中のヒント（未指定時は言語パック pullRefresh.loading を使用） | `string` | — |
| successText | 成功のヒント（未指定時は言語パック pullRefresh.success を使用） | `string` | — |
| disabled | プルを無効化 | `boolean` | `false` |
| sx | sx の簡易レイアウトプロパティ | `LhSxProps` | — |

## Events

| イベント | 説明 | コールバックパラメータ |
| --- | --- | --- |
| update:modelValue | 更新状態の変化（更新の開始 / 終了の書き戻し、v-model 経路） | `value: boolean` |
| refresh | 先頭で閾値を超えてプルした後に解放：使用側はデータ取得後に modelValue=false を設定 | — |

## Slots

| スロット | 説明 |
| --- | --- |
| default | ページの内容 |
| head | カスタムヘッダー（スコープ引数 `{ state }`） |

## アクセシビリティ

ルート要素の `aria-busy` が更新中を反映します。
