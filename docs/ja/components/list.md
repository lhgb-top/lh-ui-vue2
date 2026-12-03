# List リスト

スクロールリストの底到達ローディング：底到達の判定とステートマシン（idle → loading → finished / error）は
すべて `@lh-ui/share/core/list` を利用します。スクロールコンテナは自動的に検出され
（最も近いスクロール可能な祖先、なければ window）、rAF でスロットリングしながら毎フレーム確認します。
loading のインジケーターは spinner コンポーネントを再利用します。

<DemoBlock name="list" title="底到達ローディング（失敗時の再試行と空状態を含む）" :height="320">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <div class="list-demo-scroll">
      <LhList
        :loading="loading"
        :finished="finished"
        :error="error"
        empty-text="注文はありません"
        @load="onLoad"
        @update:error="error = $event"
      >
        <div v-for="item in items" :key="item" class="list-demo-item">注文 {{ item }}</div>
      </LhList>
    </div>
    <p class="demo-note">読み込み済み {{ items.length }} 件（1 ページあたり 8 件、合計 20 件、最初の底到達は失敗をシミュレートし再試行できます）</p>
  </div>
</template>

<script>
export default {
  data: () => ({
    items: [],
    loading: false,
    finished: false,
    error: false,
    attempts: 0,
  }),
  methods: {
    onLoad() {
      this.attempts += 1
      if (this.attempts === 1) {
        this.error = true
        return
      }
      this.loading = true
      setTimeout(() => {
        for (let i = 0; i < 8; i += 1) this.items.push(this.items.length + 1)
        this.loading = false
        if (this.items.length >= 20) this.finished = true
      }, 600)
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
| loading | 読み込み中（データ取得前に true にし、完了後に false にする） | `boolean` | `false` |
| finished | これ以上ない（底部に言語パックのテキストまたは finished スロットをレンダリング） | `boolean` | `false` |
| error | 読み込み失敗（底部に再試行の入り口をレンダリング） | `boolean` | `false` |
| offset | 底到達の余裕量 px | `number` | `100` |
| immediateCheck | マウント後に直ちに底到達チェックを 1 回実行 | `boolean` | `true` |
| emptyText | 空状態のテキスト（finished かつ内容がないときにレンダリング） | `string` | — |
| ariaLabel | アクセシビリティ名 | `string` | — |
| sx | sx の簡易レイアウト | — | — |

## Events

| イベント | 説明 | コールバックパラメータ |
| --- | --- | --- |
| load | 底到達（使用側がデータ取得後に loading / finished を変更） | `()` |
| update:error | 再試行クリックの書き戻し（error を制御付きで false に） | `(value: boolean)` |

## Slots

| スロット | 説明 |
| --- | --- |
| default | リストの内容 |
| loading | 読み込み中のインジケーター（デフォルトは spinner） |
| finished | 「これ以上ありません」のテキスト（デフォルトは言語パック `list.finished` を使用） |
| error | エラー領域（デフォルトは「読み込みに失敗しました。クリックして再試行」の再試行の入り口） |
| empty | 空状態（デフォルトは emptyText をレンダリング） |

## アクセシビリティ

- ルート要素の `aria-busy` が読み込み中を反映。アクセシブル名は `ariaLabel`
