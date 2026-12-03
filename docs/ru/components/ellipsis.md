# Ellipsis усечение

Усечение текста: приоритет у многострочного CSS `line-clamp` (количество строк управляется CSS-переменной `--lh-ellipsis-rows`), усечение посередине в режиме `middle` выполняется через JS-обрезку (`truncateMiddle`); обслуживает сценарии «развернуть / свернуть, усечение посередине, пользовательское действие» (для простого усечения продолжайте использовать ellipsis компонента Text).

<DemoBlock name="ellipsis" title="Усечение текста (одна строка / несколько строк / middle / разворачиваемое)" :height="220">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px; max-width: 360px">
    <LhEllipsis :content="longText" />
    <LhEllipsis :content="longText" :rows="2" />
    <LhEllipsis :content="longText" position="middle" />
    <LhEllipsis :content="longText" :rows="2" expandable />
  </div>
</template>

<script>
export default {
  data: () => ({
    longText: 'lh-ui — это семейство кроссплатформенных библиотек компонентов с двухнаправленной архитектурой, восемью репозиториями и десятью сайтами документации.',
  }),
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## Контролируемое разворачивание (v-model)

```vue
<LhEllipsis
  v-model:expanded="open"
  :content="longText"
  :rows="2"
  expandable
  @change="onChange"
/>
```

## Props

| Проп | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| content | Текстовое содержимое | `string` | — |
| rows | Количество отображаемых строк в свёрнутом состоянии (≥1, некорректные значения приравниваются к 1) | `number` | `1` |
| expandable | Разворачиваемое (рендерит action) | `boolean` | `false` |
| expanded | Развёрнутое состояние (контролируемое; если не передано — управляется внутри) | `boolean` | — |
| actionText | Текст action (если не передано — из языкового пакета ellipsis.expand/collapse) | `string` | — |
| position | Место усечения (`end` / `middle`; middle работает только для одной строки, через JS-обрезку) | `'end' \| 'middle'` | `'end'` |
| ellipsisLabel | Имя для доступности (если не передано — сводка из первых 40 символов содержимого) | `string` | — |
| sx | Быстрая раскладка через sx | `LhSxProps` | — |

## Events

| Событие | Описание | Данные |
| --- | --- | --- |
| update:expanded | Изменение развёрнутого состояния (контролируемая запись) | `expanded: boolean` |
| change | Изменение развёрнутого состояния (клик по action) | `expanded: boolean` |
| clickAction | Клик по action (одновременно с change) | — |

## Доступность

action — самостоятельный фокусируемый элемент (`role="button"` + `tabindex="0"`,
срабатывает по Enter / Space), `aria-expanded` синхронизируется с развёрнутым состоянием.
