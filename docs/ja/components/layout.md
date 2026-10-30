# Layout レイアウトコンテナ

ページ全体のレイアウト骨格です：`LhLayout` / `LhHeader` / `LhAside` / `LhMain` / `LhFooter` の五要素で構成され、Aside を含む場合は自動的に縦並びに切り替わります。

<DemoBlock name="layout" title="レイアウト" :height="260">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div style="height: 200px; border: 1px solid var(--lh-border-color); border-radius: 6px; overflow: hidden">
    <LhLayout>
      <LhLayoutHeader style="background: var(--lh-primary-color); color: #fff; padding: 0 16px; line-height: 56px">
        Header
      </LhLayoutHeader>
      <LhLayout direction="horizontal">
        <LhLayoutAside
          :width="160"
          aria-label="サイドナビゲーション"
          style="background: var(--lh-fill-color, #f0ebe2); padding: 16px"
        >
          Aside
        </LhLayoutAside>
        <LhLayoutMain style="background: var(--lh-bg-color); padding: 16px">Main</LhLayoutMain>
      </LhLayout>
      <LhLayoutFooter style="background: var(--lh-fill-color, #f0ebe2); padding: 0 16px; line-height: 48px">
        Footer
      </LhLayoutFooter>
    </LhLayout>
  </div>
</template>
```
<!-- gen-demo-code:end -->

</DemoBlock>

## Layout Props

| プロパティ | 説明 | 型 | デフォルト値 |
| --- | --- | --- | --- |
| direction | 並べる方向（Aside を含む場合は自動的に vertical） | `'horizontal' \| 'vertical'` | `'horizontal'` |
| sx | sx によるレイアウト省略記法 | — | — |

## LayoutAside Props

| プロパティ | 説明 | 型 | デフォルト値 |
| --- | --- | --- | --- |
| width | サイドバーの幅 | `number \| string` | `200` |
| ariaLabel | アクセシビリティ名（landmark の命名） | `string` | — |
| sx | sx によるレイアウト省略記法 | — | — |

::: tip
Header / Main / Footer はセマンティクスとレイアウトのみを担い、sx 以外の props はありません。
:::
