# Highlight подсветка

Подсветка ключевых слов: содержимое разбивается по ключевым словам на обычный текст и совпавшие сегменты (`splitByKeywords`, нормализация регистра, для перекрывающихся слов выбирается самое длинное совпадение, экранирование метасимволов регулярных выражений), совпавшие сегменты рендерятся как `<mark class="lh-highlight__mark">`; при отсутствии совпадений во всём тексте к корню добавляется модификатор `--plain`.

<DemoBlock name="highlight" title="Подсветка текста (одно ключевое слово / несколько / чувствительность к регистру / пользовательские стили / усечение)"><!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px; max-width: 480px">
    <LhHighlight :content="content" keywords="lh-ui" />
    <LhHighlight :content="content" :keywords="['двухнаправленная', 'восемь репозиториев']" />
    <LhHighlight :content="content" keywords="LH-UI" case-sensitive />
    <LhHighlight
      :content="content"
      keywords="семейство"
      highlight-class="custom-mark"
      highlight-style="border-bottom: 2px solid var(--lh-warning-color);"
    />
    <LhHighlight :content="content" :max-length="20" keywords="двухнаправленная" />
  </div>
</template>

<script>
export default {
  data: () => ({
    content: 'lh-ui — это семейство кроссплатформенных библиотек компонентов, двухнаправленная архитектура, восемь репозиториев, десять сайтов документации',
  }),
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## Несколько ключевых слов и самое длинное совпадение

`keywords` принимает строку и массив; массив сортируется по длине без дубликатов, при совпадении нескольких ключевых слов в одной позиции выбирается самое длинное (при одновременной передаче `lh-ui` и `lh` приоритет у `lh-ui`):

```vue
<LhHighlight :content="content" :keywords="['lh-ui', 'lh']" />
```

## Пользовательские стили совпавшего сегмента

`highlightClass` добавляется к классу `mark`, а `highlightStyle` внедряется в `mark` как строка инлайновых стилей (удобно для платформ без разбора строк стилей, например в мини-программах):

```vue
<LhHighlight
  :content="content"
  keywords="семейство"
  highlight-class="custom-mark"
  highlight-style="border-bottom: 2px solid var(--lh-warning-color);"
/>
```

## Слот области видимости

Слот `highlight` принимает `{ keyword, index, segment }` и используется для пользовательского **внутреннего рендеринга** совпавшего сегмента (внешним элементом всегда остаётся `mark` с `highlightClass` / `highlightStyle`):

```vue
<LhHighlight :content="content" keywords="lh-ui">
  <template #highlight="{ keyword, index }">
    <span class="my-mark">Совпадение {{ index }}: {{ keyword }}</span>
  </template>
</LhHighlight>
```

## Props

| Проп | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| content | Текстовое содержимое (обязательно) | `string` | — |
| keywords | Ключевые слова (строка или массив; массив сортируется по длине без дубликатов, в одной позиции берётся самое длинное совпадение) | `string \| string[]` | — |
| caseSensitive | Чувствительность к регистру (по умолчанию false: совпадение с нормализацией регистра, найденный текст выводится как есть) | `boolean` | `false` |
| highlightClass | Класс, добавляемый к mark | `string` | — |
| highlightStyle | Строка инлайновых стилей mark | `string` | — |
| maxLength | Максимальная длина содержимого (при >0 усекается до этой длины с добавлением …, затем разбивается) | `number` | — |
| highlightLabel | Имя для доступности (если не передано — сводка из первых 40 символов содержимого) | `string` | — |
| sx | Быстрая раскладка через sx | `LhSxProps` | — |

## Slots

| Слот | Описание | Область видимости |
| --- | --- | --- |
| highlight | Пользовательский рендеринг совпавшего сегмента (по умолчанию найденный текст оборачивается в `mark`) | `keyword` (совпавшее ключевое слово), `index` (порядковый номер ключевого слова), `segment` (сегмент разбиения) |

## Доступность

`aria-label` корневого элемента предоставляется `highlightLabel`, при отсутствии — сводка из первых 40 символов содержимого.
Совпавшие сегменты используют нативную семантику `<mark>` (при отсутствии совпадений `mark` не выводится).
