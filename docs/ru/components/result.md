# Result

Компонент уровня страницы для обратной связи по результату операции. Поддерживает четыре статуса — success / warning / info / error — каждый со своей иконкой и цветом темы, а также заголовок, подзаголовок и область действий `extra`.

<DemoBlock name="result" title="Результат" :height="420">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col">
    <div class="demo-row" style="gap: 24px; align-items: flex-start; flex-wrap: wrap;">
      <LhResult status="success" title="Отправлено успешно" subtitle="Проверка будет завершена в течение двух часов" />
      <LhResult status="warning" title="Внимание" subtitle="Недостаточно средств, сначала пополните баланс" />
      <LhResult status="error" title="Ошибка отправки" subtitle="Сетевая ошибка, повторите позже">
        <template #extra>
          <LhButton type="primary" @click="retry">Повторить</LhButton>
        </template>
      </LhResult>
      <LhResult status="info" title="Подсказка" subtitle="После заполнения профиля можно подать заявку на верификацию" />
    </div>
    <p class="demo-note">Четыре статуса (success / warning / info / error) и слот extra для действий.</p>
  </div>
</template>

<script>
export default {
  methods: {
    retry() {
      alert('Демо: запустить повтор')
    },
  },
}
</script>
```
<!-- gen-demo-code:end -->

</DemoBlock>

## Props

| Prop | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| status | Статус результата (определяет иконку и цвета) | `'success' \| 'warning' \| 'info' \| 'error'` | `'info'` |
| title | Заголовок | `string` | — |
| subtitle | Подзаголовок | `string` | — |
| icon | Имя пользовательской иконки (переопределяет стандартную, например `'refresh'`) | `string` | — |
| sx | Краткие свойства макета sx | — | — |

## Slots

| Slot | Описание |
| --- | --- |
| icon | Пользовательская визуальная область (заменяет иконку) |
| title | Содержимое заголовка (приоритет над prop title) |
| subtitle | Содержимое подзаголовка (приоритет над prop subtitle) |
| extra | Область действий под заголовком (например, кнопка «Назад») |

## Доступность

Корневой элемент несёт `role="status"`, а область иконки — `aria-hidden="true"`, чтобы программы чтения экрана могли объявить статус результата.
