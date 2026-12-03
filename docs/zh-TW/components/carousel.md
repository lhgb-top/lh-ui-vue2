# Carousel 輪播

橫向輪播：觸控拖曳（位移 / 速度雙閾值）、自動輪播（hover 與拖曳期間暫停）、
循環回繞與邊界鉗制兩種模式、dots 指示器（bottom / overlay）與桌面箭頭。
頁序數學全部消費 `@lh-ui/share/core/carousel`。

<DemoBlock name="carousel" title="輪播" :height="420">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <div class="demo-row" style="max-width: 420px">
      <LhCarousel :autoplay="3000" :height="160">
        <div class="carousel-page">水墨</div>
        <div class="carousel-page">丹青</div>
        <div class="carousel-page">工筆</div>
      </LhCarousel>
    </div>
    <div class="demo-row" style="max-width: 420px">
      <LhCarousel v-model="page" :loop="false" :autoplay="0" show-arrow :height="140">
        <div class="carousel-page">頁一</div>
        <div class="carousel-page">頁二</div>
      </LhCarousel>
    </div>
    <p class="demo-note">非循環受控當前頁：{{ page }}（方向鍵 ←/→ 也可翻頁）</p>
  </div>
</template>

<script>
export default {
  data: () => ({
    page: 0,
  }),
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## Props

| 屬性 | 說明 | 類型 | 預設值 |
| --- | --- | --- | --- |
| v-model / modelValue | 當前頁序號（受控；不傳非受控自走） | `number` | — |
| autoplay | 自動輪播間隔 ms（0 / 不傳 = 不自動） | `number` | `0` |
| loop | 循環回繞 | `boolean` | `true` |
| indicator | 指示器形態 | `'dots' \| 'none'` | `'dots'` |
| indicatorPosition | 指示器位置 | `'bottom' \| 'overlay'` | `'bottom'` |
| height | 高度 px | `number` | `200` |
| showArrow | 顯示左右箭頭（桌面端） | `boolean` | `false` |
| disabled | 停用 | `boolean` | `false` |
| ariaLabel | 無障礙名稱（未傳取頁碼播報） | `string` | — |
| sx | sx 快速版面配置 | — | — |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| input | v-model 雙綁事件（受控頁序回寫） | `(value: number)` |
| change | 頁面切換 | `(value: number)` |

## Slots

| 名稱 | 說明 |
| --- | --- |
| default | 輪播頁內容（每直接子節點一頁） |
| item | 具名分頁插槽 `{ index }`（與 default 二選一） |

## 方法（ref）

| 方法 | 說明 |
| --- | --- |
| prev() / next() | 上一頁 / 下一頁 |
| goTo(index) | 跳轉到指定頁 |

## 無障礙

- 根元素 `role="region"` + `aria-roledescription="carousel"`，可達名稱取 `ariaLabel`
  或頁碼播報文案；方向鍵 ←/→ 翻頁；非當前頁 `aria-hidden`
