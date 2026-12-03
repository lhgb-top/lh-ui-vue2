# Текст

Типографический текст: уровень (h1~h6 / p / caption), семантические цвета и булевые модификаторы, многострочное усечение и кнопка копирования. Уровень определяет тег отрисовки (caption рендерится как span, строка мелкого текста).

<DemoBlock name="text" title="Текст" :height="360">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px; max-width: 640px">
    <div class="demo-row" style="gap: 16px; flex-wrap: wrap; align-items: baseline">
      <LhText level="h1">Заголовок 1</LhText>
      <LhText level="h3">Заголовок 3</LhText>
      <LhText level="caption">Вспомогательный мелкий текст</LhText>
    </div>
    <div class="demo-row" style="gap: 16px; flex-wrap: wrap; align-items: baseline">
      <LhText type="secondary">Второстепенный текст</LhText>
      <LhText type="success">Успех</LhText>
      <LhText type="warning">Предупреждение</LhText>
      <LhText type="danger">Опасность</LhText>
    </div>
    <div class="demo-row" style="gap: 16px; flex-wrap: wrap; align-items: baseline">
      <LhText strong>Жирный</LhText>
      <LhText italic>Курсив</LhText>
      <LhText underline>Подчёркнутый</LhText>
      <LhText mark>Отметка-подсветка</LhText>
      <LhText code>code</LhText>
      <LhText disabled>Отключено</LhText>
    </div>
    <div class="demo-row" style="flex-direction: column; gap: 8px; align-items: stretch">
      <LhText :ellipsis="2">
        Многострочное усечение: в тушевой живописи ценится «пять оттенков туши», на листе рисовой бумаги
        тушь растекается слой за слоем, горы имеют характер, вода — ритм, и незакрашенная пустота тоже живопись —
        этот текст при превышении двух строк обрезается и заканчивается многоточием.
      </LhText>
      <LhText copyable>Нажмите кнопку справа, чтобы скопировать этот текст</LhText>
    </div>
  </div>
</template>

<script>
export default {
  data: () => ({}),
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## Props

| Проп | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| level | Уровень заголовка и форма абзаца: h1~h6 заголовки, p основной текст, caption строка мелкого текста | `'h1' \| 'h2' \| 'h3' \| 'h4' \| 'h5' \| 'h6' \| 'p' \| 'caption'` | `'p'` |
| type | Семантический цвет: default обычный, secondary второстепенный, остальные — состояния | `'default' \| 'secondary' \| 'success' \| 'warning' \| 'danger'` | `'default'` |
| strong / italic / underline / mark / code | Жирный / курсив / подчёркивание / отметка-подсветка / кодовый стиль | `boolean` | `false` |
| ellipsis | Усечение: `true` — одна строка, число — обрезка по количеству строк (максимум 10) | `boolean \| number` | `false` |
| copyable | Добавляет кнопку копирования: клик записывает в буфер обмена и кратко показывает «Скопировано» | `boolean` | `false` |
| copyLabel | Имя кнопки копирования для доступности (если не передано — из языкового пакета text.copy / text.copied) | `string` | — |
| disabled | Отключено: текст серый, копирование не выполняется | `boolean` | `false` |
| tag | Пользовательский тег отрисовки (по умолчанию по уровню) | `string` | — |
| sx | Быстрая раскладка через sx | — | — |

## Events

| Событие | Описание | Параметр колбэка |
| --- | --- | --- |
| copy | Срабатывает при клике по кнопке копирования | `(text: string)` |

## Slots

| Название | Описание |
| --- | --- |
| default | Текстовое содержимое (при копировании берётся его textContent) |

## Доступность

- При copyable выводится `aria-labelledby`, связывающий с кнопкой копирования, и текст попадает в доступное имя
