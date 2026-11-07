# InputTag タグ入力

テキストを入力しトリガーキーでタグを生成します。× による削除、Backspace での末尾タグ削除、上限と重複制御をサポートします。

<DemoBlock name="input-tag" title="タグ入力" :height="420">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px;">
    <div class="demo-row" style="gap: 12px; flex-wrap: wrap; align-items: flex-start;">
      <div style="width: 320px;">
        <p class="demo-note">デフォルト（Enter で送信）</p>
        <LhInputTag v-model="tags" />
      </div>
      <div style="width: 320px;">
        <p class="demo-note">カンマトリガー + 最大3件</p>
        <LhInputTag v-model="tags2" trigger="comma" :max="3" />
      </div>
    </div>
    <div class="demo-row" style="gap: 12px; flex-wrap: wrap; align-items: flex-start;">
      <div style="width: 320px;">
        <p class="demo-note">重複を許可</p>
        <LhInputTag v-model="tags3" allow-duplicate placeholder="重複タグも送信可能" />
      </div>
      <div style="width: 320px;">
        <p class="demo-note">無効 / 読み取り専用</p>
        <LhInputTag v-model="tags" disabled style="margin-bottom: 8px;" />
        <LhInputTag v-model="tags" readonly />
      </div>
    </div>
    <p class="demo-note">現在のタグ：{{ tags.join('、') || '（空）' }}；カンマグループ：{{ tags2.join('、') || '（空）' }}</p>
  </div>
</template>

<script>
export default {
  data() {
    return { tags: ['水墨', '工筆'], tags2: ['題跋'], tags3: [] }
  },
}
</script>
```
<!-- gen-demo-code:end -->

</DemoBlock>

## Props

| Prop | 説明 | 型 | 初期値 |
| --- | --- | --- | --- |
| value（v-model） | タグリスト | `string[]` | `[]` |
| trigger | タグを送信するトリガーキー | `'enter' \| 'space' \| 'comma'` | `'enter'` |
| max | タグ上限（0以下は無制限） | `number` | — |
| allowDuplicate | 重複タグを許可 | `boolean` | `false` |
| disabled | 無効 | `boolean` | `false` |
| readonly | 読み取り専用（タグ生成・削除キー・入力欄なし） | `boolean` | `false` |
| placeholder | プレースホルダー | `string` | 言語パック |
| sx | sx 簡易レイアウトプロパティ | — | — |

## Events

| Event | 説明 | コールバック引数 |
| --- | --- | --- |
| input | v-model（Vue2 セマンティクス） | `(tags: string[])` |
| change | タグセットの変化 | `(tags: string[])` |
| insert-reject | 送信が拒否された（空 / 重複 / 上限超過）。UI が通知の要否を判断する | `(reason: 'empty' \| 'duplicate' \| 'max')` |

## インタラクション規約

- Backspace：入力欄が空のとき最後のタグを削除（readonly / disabled では動作しない）
- 送信前に入力を trim し、trim 後が空ならタグを生成しない
