# Ссылка

Текстовая ссылка: семантические цвета, формы подчёркивания и отключённое состояние, места под значки-префикс/суффикс. В отключённом состоянии рендерится как `span` без перехода, скринридер по-прежнему озвучивает «ссылка», но явно сообщает о недоступности.

<DemoBlock name="link" title="Ссылка" :height="200">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <div class="demo-row" style="gap: 16px; flex-wrap: wrap">
      <LhLink href="https://www.lhgb.top" target="_blank">Обычная ссылка</LhLink>
      <LhLink type="primary" href="https://www.lhgb.top" target="_blank">Основная ссылка</LhLink>
      <LhLink type="success">Успех</LhLink>
      <LhLink type="warning">Предупреждение</LhLink>
      <LhLink type="danger" underline="always">Постоянное подчёркивание</LhLink>
      <LhLink type="info" underline="none">Без подчёркивания</LhLink>
    </div>
    <div class="demo-row" style="gap: 16px; flex-wrap: wrap">
      <LhLink disabled>Отключённая ссылка (не реагирует на клики)</LhLink>
      <LhLink href="https://www.lhgb.top" @click.prevent="onClicked">
        <template #prefix>→</template>
        Места под значки-префикс/суффикс
        <template #suffix>←</template>
      </LhLink>
    </div>
    <p class="demo-note">
      {{ clicked ? 'Переход по умолчанию перехвачен, событие click вызвано' : 'Кликните «Места под значки-префикс/суффикс», чтобы вызвать click (переход по умолчанию заблокирован)' }}
    </p>
  </div>
</template>

<script>
export default {
  data: () => ({
    clicked: false,
  }),
  methods: {
    onClicked() {
      this.clicked = true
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
| href | Адрес ссылки (при disabled href не рендерится) | `string` | — |
| target | Целевое окно (например `_blank`) | `string` | — |
| type | Семантический тип | `'default' \| 'primary' \| 'success' \| 'warning' \| 'danger' \| 'info'` | `'default'` |
| underline | Форма подчёркивания: `always` / `hover` / `none` | `'always' \| 'hover' \| 'none'` | `'hover'` |
| disabled | Отключено: рендерится как span без перехода | `boolean` | `false` |
| current | Признак текущей страницы / текущего положения (выводит `aria-current`) | `true \| 'page' \| 'location'` | — |
| sx | Быстрая раскладка через sx | — | — |

## Events

| Событие | Описание | Параметр колбэка |
| --- | --- | --- |
| click | Срабатывает при клике по ссылке (при отключении не срабатывает) | `(event: MouseEvent)` |

## Slots

| Название | Описание |
| --- | --- |
| default | Текст ссылки |
| prefix | Место под значок-префикс |
| suffix | Место под значок-суффикс |

## Доступность

- В отключённом состоянии выводится `aria-disabled="true"`, а `role="link"` сохраняется
- При наличии значения у current выводится `aria-current` (например, текущая страница в хлебных крошках)
