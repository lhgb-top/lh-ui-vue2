# Список

Подгрузка по достижению дна в прокручиваемом списке: определение достижения дна и конечный автомат (idle → loading → finished / error) полностью потребляют `@lh-ui/share/core/list`; прокручиваемый контейнер определяется автоматически (ближайший прокручиваемый родитель, иначе window), проверка выполняется каждый кадр с throttling через rAF. Индикатор loading переиспользует компонент spinner.

<DemoBlock name="list" title="Подгрузка по достижению дна (с повтором при ошибке и пустым состоянием)" :height="320">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <div class="list-demo-scroll">
      <LhList
        :loading="loading"
        :finished="finished"
        :error="error"
        empty-text="Заказов нет"
        @load="onLoad"
        @update:error="error = $event"
      >
        <div v-for="item in items" :key="item" class="list-demo-item">Заказ {{ item }}</div>
      </LhList>
    </div>
    <p class="demo-note">Загружено {{ items.length }} записей (по 8 на странице, всего 20; первый достижение дна имитирует ошибку с возможностью повтора)</p>
  </div>
</template>

<script>
export default {
  data: () => ({
    items: [],
    loading: false,
    finished: false,
    error: false,
    attempts: 0,
  }),
  methods: {
    onLoad() {
      this.attempts += 1
      if (this.attempts === 1) {
        this.error = true
        return
      }
      this.loading = true
      setTimeout(() => {
        for (let i = 0; i < 8; i += 1) this.items.push(this.items.length + 1)
        this.loading = false
        if (this.items.length >= 20) this.finished = true
      }, 600)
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
| loading | Идёт загрузка (ставится true перед запросом данных, false после завершения) | `boolean` | `false` |
| finished | Данных больше нет (внизу рендерится текст из языкового пакета или слот finished) | `boolean` | `false` |
| error | Ошибка загрузки (внизу рендерится entry для повтора) | `boolean` | `false` |
| offset | Упреждающий порог достижения дна px | `number` | `100` |
| immediateCheck | Немедленная проверка достижения дна после монтирования | `boolean` | `true` |
| emptyText | Текст пустого состояния (рендерится при finished и отсутствии содержимого) | `string` | — |
| ariaLabel | Имя для доступности | `string` | — |
| sx | Быстрая раскладка через sx | — | — |

## Events

| Событие | Описание | Параметр колбэка |
| --- | --- | --- |
| load | Достижение дна (после запроса данных стороной использования меняются loading / finished) | `()` |
| update:error | Возврат при клике повтора (сброс контролируемого error) | `(value: boolean)` |

## Slots

| Название | Описание |
| --- | --- |
| default | Содержимое списка |
| loading | Индикатор загрузки (по умолчанию spinner) |
| finished | Текст «данных больше нет» (по умолчанию из языкового пакета `list.finished`) |
| error | Блок ошибки (по умолчанию entry повтора «Ошибка загрузки, нажмите для повтора») |
| empty | Пустое состояние (по умолчанию рендерится emptyText) |

## Доступность

- Корневой элемент `aria-busy` отражает состояние загрузки; доступное имя берётся из `ariaLabel`
