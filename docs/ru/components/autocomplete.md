# Автозаполнение

Поле ввода с фильтрацией подсказок по мере ввода. Поле ввода несёт семантику combobox, выпадающий список — listbox, после выбора label подставляется обратно; полное клавиатурное управление (стрелки / Enter / ESC). По умолчанию выпадающий список монтируется в body (фиксированное позиционирование следует за полем ввода).

<DemoBlock name="autocomplete" title="Автозаполнение" :height="320">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <div class="demo-row" style="gap: 12px; flex-wrap: wrap">
      <LhAutocomplete
        v-model="value"
        :options="options"
        placeholder="Введите ключевое слово (по умолчанию показываются все совпадения)"
        @select="onSelect"
      />
      <LhAutocomplete v-model="value" :options="options" disabled />
    </div>
    <div class="demo-row" style="gap: 12px; flex-wrap: wrap">
      <LhAutocomplete v-model="emptyValue" :options="[]">
        <template #empty>
          <span class="demo-note">Слот empty: нет совпадающих тем</span>
        </template>
      </LhAutocomplete>
      <LhAutocomplete
        v-model="readonlyValue"
        :options="options"
        :open-on-focus="false"
        placeholder="Не раскрывается при фокусе, фильтрация только после ввода"
      />
    </div>
    <p class="demo-note">Текущее значение: {{ value || '(не введено)' }}{{ selected }}</p>
  </div>
</template>

<script>
export default {
  data: () => ({
    value: '',
    selected: '',
    emptyValue: '',
    readonlyValue: '',
    options: [
      { label: 'Тушь' },
      { label: 'Рисовая бумага' },
      { label: 'Печать' },
      { label: 'Пустота' },
      { label: 'Гунби (отключено)', disabled: true },
    ],
  }),
  methods: {
    onSelect(value) {
      this.selected = `, выбрано: ${value}`
    },
  },
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## Props

| Проп | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| v-model / modelValue | Введённое значение (двусторонняя привязка; в Vue2 используется проп `modelValue` + событие `input`) | `string` | `''` |
| options | Варианты подсказок (label — отображаемый и подставляемый текст, value — отправляемое значение, по умолчанию совпадает с label) | `LhAutocompleteOption[]` | `[]` |
| caseSensitive | Чувствительность к регистру | `boolean` | `false` |
| trim | Удаление пробелов в начале и конце запроса перед сопоставлением | `boolean` | `true` |
| placeholder | Плейсхолдер | `string` | `''` |
| disabled | Отключено | `boolean` | `false` |
| openOnFocus | Раскрывать панель подсказок сразу при фокусе | `boolean` | `true` |
| ariaLabel | Имя для доступности (если не передано — берётся из языкового пакета autocomplete.label) | `string` | — |
| sx | Быстрая раскладка через sx | — | — |

## Events

| Событие | Описание | Параметр колбэка |
| --- | --- | --- |
| input | Событие двусторонней привязки v-model (при выборе / вводе) | `(value: string)` |
| change | Срабатывает при изменении значения | `(value: string)` |
| select | Выбор варианта подсказки | `(value: string \| number, option: LhAutocompleteOption)` |

## Slots

| Название | Описание |
| --- | --- |
| empty | Пользовательский контент при отсутствии совпадений (по умолчанию из языкового пакета autocomplete.noMatch) |

## Методы (ref)

| Метод | Описание |
| --- | --- |
| open() | Раскрыть панель подсказок |
| close() | Свернуть панель |

## Доступность

- Поле ввода `role="combobox"` + `aria-expanded` / `aria-controls` / `aria-activedescendant` (паттерн combobox из APG, идентичен Select)
- Варианты `role="option"` + `aria-selected`, отключённые элементы `aria-disabled="true"`
