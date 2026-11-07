# Result 結果

操作結果をフィードバックするページレベルのコンポーネントです。success / warning / info / error の 4 ステータスをサポートし、それぞれにアイコンとテーマ配色、タイトル・サブタイトル・`extra` 操作領域を設定できます。

<DemoBlock name="result" title="結果" :height="420">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col">
    <div class="demo-row" style="gap: 24px; align-items: flex-start; flex-wrap: wrap;">
      <LhResult status="success" title="送信成功" subtitle="2時間以内に審査が完了する予定です" />
      <LhResult status="warning" title="注意" subtitle="残高が不足しています。先にチャージしてください" />
      <LhResult status="error" title="送信失敗" subtitle="ネットワークエラーです。後でもう一度お試しください">
        <template #extra>
          <LhButton type="primary" @click="retry">再試行</LhButton>
        </template>
      </LhResult>
      <LhResult status="info" title="ヒント" subtitle="プロフィールを完了すると認証を申請できます" />
    </div>
    <p class="demo-note">4 ステータス（success / warning / info / error）と extra 操作スロット。</p>
  </div>
</template>

<script>
export default {
  methods: {
    retry() {
      alert('デモ：再試行をトリガー')
    },
  },
}
</script>
```
<!-- gen-demo-code:end -->

</DemoBlock>

## Props

| Prop | 説明 | 型 | 初期値 |
| --- | --- | --- | --- |
| status | 結果ステータス（アイコンと配色を決定） | `'success' \| 'warning' \| 'info' \| 'error'` | `'info'` |
| title | タイトル | `string` | — |
| subtitle | サブタイトル | `string` | — |
| icon | カスタムアイコン名（ステータスの既定を上書き、例：`'refresh'`） | `string` | — |
| sx | sx 簡易レイアウトプロパティ | — | — |

## Slots

| Slot | 説明 |
| --- | --- |
| icon | カスタム表示領域（アイコンを置き換え） |
| title | タイトル内容（title prop より優先） |
| subtitle | サブタイトル内容（subtitle prop より優先） |
| extra | タイトル下の操作領域（例：「戻る」ボタン） |

## アクセシビリティ

ルート要素に `role="status"`、アイコン領域に `aria-hidden="true"` を設定し、スクリーンリーダーが結果ステータスを通知できます。
