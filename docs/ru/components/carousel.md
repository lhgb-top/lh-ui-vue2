# Карусель

Горизонтальная карусель: сенсорное перетаскивание (двойной порог по смещению / скорости), автопрокрутка (пауза при наведении и во время перетаскивания), два режима — циклическое зацикливание и ограничение по краям, индикатор-точки (bottom / overlay) и стрелки для десктопа. Математика порядков страниц полностью потребляет `@lh-ui/share/core/carousel`.

<DemoBlock name="carousel" title="Карусель" :height="420">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <div class="demo-row" style="max-width: 420px">
      <LhCarousel :autoplay="3000" :height="160">
        <div class="carousel-page">Тушь</div>
        <div class="carousel-page">Живопись</div>
        <div class="carousel-page">Гунби</div>
      </LhCarousel>
    </div>
    <div class="demo-row" style="max-width: 420px">
      <LhCarousel v-model="page" :loop="false" :autoplay="0" show-arrow :height="140">
        <div class="carousel-page">Страница 1</div>
        <div class="carousel-page">Страница 2</div>
      </LhCarousel>
    </div>
    <p class="demo-note">Некурсовой контролируемый текущий слайд: {{ page }} (стрелки ←/→ также переключают)</p>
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

| Проп | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| v-model / modelValue | Индекс текущего слайда (контролируемый; если не передан — неконтролируемое поведение) | `number` | — |
| autoplay | Интервал автопрокрутки мс (0 / не передано = без автопрокрутки) | `number` | `0` |
| loop | Циклическое зацикливание | `boolean` | `true` |
| indicator | Форма индикатора | `'dots' \| 'none'` | `'dots'` |
| indicatorPosition | Положение индикатора | `'bottom' \| 'overlay'` | `'bottom'` |
| height | Высота px | `number` | `200` |
| showArrow | Показывать стрелки влево/вправо (десктоп) | `boolean` | `false` |
| disabled | Отключено | `boolean` | `false` |
| ariaLabel | Имя для доступности (если не передано — озвучивание номера слайда) | `string` | — |
| sx | Быстрая раскладка через sx | — | — |

## Events

| Событие | Описание | Параметр колбэка |
| --- | --- | --- |
| input | Событие двусторонней привязки v-model (запись контролируемого индекса слайда) | `(value: number)` |
| change | Переключение слайда | `(value: number)` |

## Slots

| Название | Описание |
| --- | --- |
| default | Содержимое карусели (каждый прямой дочерний узел — один слайд) |
| item | Именованный слот постраничного рендеринга `{ index }` (взаимоисключающий с default) |

## Методы (ref)

| Метод | Описание |
| --- | --- |
| prev() / next() | Предыдущий / следующий слайд |
| goTo(index) | Переход к указанному слайду |

## Доступность

- Корневой элемент `role="region"` + `aria-roledescription="carousel"`, доступное имя берётся из `ariaLabel` или текста озвучивания номера слайда; переключение стрелками ←/→; неактивные слайды `aria-hidden`
