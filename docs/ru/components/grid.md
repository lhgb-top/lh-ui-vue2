# Сетка

Сетка из 24 колонок. `LhRow` отвечает за расположение и интервалы, `LhCol` — за ширину, смещение и адаптивные брейкпоинты.

<DemoBlock name="grid" title="Сетка" :height="420">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div>
    <p class="demo-note">Базовая сетка (24 колонки) + интервал gutter</p>
    <LhRow :gutter="16">
      <LhCol :span="8"><div class="grid-cell">span=8</div></LhCol>
      <LhCol :span="8"><div class="grid-cell">span=8</div></LhCol>
      <LhCol :span="8"><div class="grid-cell">span=8</div></LhCol>
    </LhRow>
    <p class="demo-note">offset / push / pull</p>
    <LhRow :gutter="12">
      <LhCol :span="6" :offset="6"><div class="grid-cell">offset=6</div></LhCol>
      <LhCol :span="6" :push="6"><div class="grid-cell">push=6</div></LhCol>
    </LhRow>
    <p class="demo-note">Выравнивание: justify / align</p>
    <LhRow
      justify="center"
      align="middle"
      style="height: 60px; background: var(--lh-bg-color-page, #f6f1ea); border-radius: 6px"
    >
      <LhCol :span="6"><div class="grid-cell">По центру</div></LhCol>
    </LhRow>
    <p class="demo-note">Адаптивные брейкпоинты: :sizes=&#123; xs: 24, sm: 12, md: 8 &#125;</p>
    <LhRow :gutter="12">
      <LhCol v-for="i in 6" :key="i" :sizes="{ xs: 24, sm: 12, md: 8 }">
        <div class="grid-cell">Колонка {{ i }}</div>
      </LhCol>
    </LhRow>
  </div>
</template>
```
<!-- gen-demo-code:end -->

</DemoBlock>

::: tip
Класс `.grid-cell` в demo — это лишь пример стилизации (серый фон, скруглённые углы); сама библиотека его не предоставляет.
:::

## Row Props

| Проп | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| justify | Расположение по главной оси | `'start' \| 'end' \| 'center' \| 'space-between' \| 'space-around'` | `'start'` |
| align | Выравнивание по поперечной оси | `'top' \| 'middle' \| 'bottom'` | `'top'` |
| gutter | Интервал между колонками (px или [по горизонтали, по вертикали]) | `number \| [number, number]` | `0` |
| wrap | Разрешить перенос строк | `boolean` | `true` |
| sx | Проп sx для быстрого макета | — | — |

## Col Props

| Проп | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| span | Количество занимаемых колонок (24-колоночная сетка) | `number` | — |
| offset | Смещение слева в колонках | `number` | `0` |
| push | Сдвиг вправо в колонках | `number` | `0` |
| pull | Сдвиг влево в колонках | `number` | `0` |
| xs / sm / md / lg / xl | Ширина на брейкпоинтах: <640 / ≥640 / ≥768 / ≥1024 / ≥1280px | `number` | — |
| sizes | Массовое объявление по брейкпоинтам (эквивалент xs~xl) | `{ xs?, sm?, md?, lg?, xl? }` | — |
| sx | Проп sx для быстрого макета | — | — |
