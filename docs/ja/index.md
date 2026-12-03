---
layout: LhHome
sidebar: false

hero:
  name: lh-ui-vue2
  text: エンタープライズ向け Vue 2.7 中華風コンポーネントライブラリ
  tagline: 中華風の美しさで、コードの基盤を築く —— 一つの core（@lh-ui/share）があり、各フレームワークは UI 層に過ぎない
  image:
    src: /logo-banner.png
    alt: lh-ui-vue2 品牌横幅
    width: 640
    height: 213
  actions:
    - theme: brand
      text: クイックスタート
      link: /ja/guide/quickstart
    - theme: alt
      text: コンポーネント一覧
      link: /ja/components/button
    - theme: alt
      text: Vue3 版
      link: https://www.lhgb.top/lhui/vue3/

features:
  - icon: 🖌️
    title: 水墨画の中華風デザイン
    details: CSS 変数のテーマシステム + プリセット + ダークモード。すべてのトークンは @lh-ui/share の唯一のソースから供給され、コンポーネントライブラリ内にスタイルの重複はありません。
    link: /ja/guide/theme
    linkText: テーマシステムを見る
  - icon: 🔗
    title: 三つのチェーンが貫通
    details: テーマチェーン（ConfigProvider）、フォームチェーン（バリデーション + aria-invalid 連動）、オーバーレイチェーン（Dialog / Tooltip / Select のドロップダウンが位置決めと z-index エンジンを共有）。
    link: /ja/components/config-provider
    linkText: ConfigProvider を見る
  - icon: 🧩
    title: 61 個のコンポーネント、五要素構成
    details: 各コンポーネント = SFC + composable のつなぎ込み + 型 + インストーラー + デモ。純粋なロジックはすべて share の core に集約され、Vue2 はリアクティブな接続のみを記述します。
    link: /ja/guide/install
    linkText: インストールと読み込み
  - icon: ⚡
    title: 既存の Vue2 プロジェクト向け
    details: Vue 2.7（最終バージョン）と &lt;script setup&gt; を基盤とし、v-model と .sync のセマンティクスは既存の Vue2 プロジェクトの慣習と完全に一致します。
    link: /ja/guide/quickstart
    linkText: クイックスタート
  - icon: ♿
    title: アクセシビリティ優先
    details: すべてのコンポーネントが ARIA 属性とキーボード操作を備え、フォーカス管理、aria-invalid 連動、ダークモードのコントラストは WCAG に照らして実装されています。
    link: /ja/components/dialog
    linkText: アクセシビリティの実践を見る
  - icon: 🧭
    title: 一つの core、マルチプラットフォームの UI 層
    details: lh-ui ファミリーは同一の core 純粋関数とスタイルソースを共有し、Vue2 / Vue3 / React の各端末で一貫した表現を提供します。移行コストはほぼゼロです。
    link: https://www.lhgb.top/lhui/vue3/
    linkText: Vue3 版にアクセス

footer:
  message: lh-ui ファミリー · 一つの core（@lh-ui/share）、各フレームワークは UI 層に過ぎない
---
