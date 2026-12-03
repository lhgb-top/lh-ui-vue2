# PullRefresh потяните

Pull-to-refresh: автомат состояний жестов pulling → loosing → loading → success, демпфирование смещения (`dampenPull`) и определение «тянут ли» (`canPull`) полностью потребляют чистую логику `@lh-ui/share/core/pull-refresh`. На всех трёх web-платформах жесты touch написаны вручную.

<DemoBlock name="pull-refresh" title="Pull-to-refresh (срабатывание при отпускании + уведомление об успехе)" :height="260">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <div class="pull-demo-scroll">
      <LhPullRefresh v-model="refreshing" :head-height="50" @refresh="onRefresh">
        <div v-for="item in items" :key="item" class="pull-demo-item">Запись {{ item }}</div>
      </LhPullRefresh>
    </div>
    <p class="demo-note">{{ items.length }} записей · обновлено {{ times }} раз</p>
  </div>
</template>

<script>
export default {
  data: () => ({
    refreshing: false,
    items: [1, 2, 3],
    times: 0,
  }),
  methods: {
    onRefresh() {
      setTimeout(() => {
        this.times += 1
        this.items = [1, 2, 3].map((i) => i + this.times * 3)
        this.refreshing = false
      }, 800)
    },
  },
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## Пользовательская шапка

Именованный слот `head` заменяет текстовую подсказку по умолчанию (параметр области видимости `{ state }`):

```vue
<LhPullRefresh v-model="refreshing">
  <template #head="{ state }">
    <span v-if="state === 'loading'">Загрузка…</span>
    <span v-else>{{ state === 'loosing' ? 'Отпустите для обновления' : 'Потяните вниз' }}</span>
  </template>
  <div>Содержимое</div>
</LhPullRefresh>
```

## Отключение

```vue
<LhPullRefresh :model-value="false" disabled />
```

## Props

| Проп | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| modelValue | Идёт обновление (контролируемое, v-model; сторона использования сбрасывает в false после запроса данных) | `boolean` | `false` |
| headHeight | Высота шапки / порог срабатывания px | `number` | `50` |
| pullingText | Подсказка при оттягивании (если не передано — из языкового пакета pullRefresh.pulling) | `string` | — |
| loosingText | Подсказка при отпускании (если не передано — из языкового пакета pullRefresh.loosing) | `string` | — |
| loadingText | Подсказка во время обновления (если не передано — из языкового пакета pullRefresh.loading) | `string` | — |
| successText | Уведомление об успехе (если не передано — из языкового пакета pullRefresh.success) | `string` | — |
| disabled | Отключить pull-to-refresh | `boolean` | `false` |
| sx | Быстрая раскладка через sx | `LhSxProps` | — |

## Events

| Событие | Описание | Данные |
| --- | --- | --- |
| update:modelValue | Изменение состояния обновления (возврат при старте / завершении, путь v-model) | `value: boolean` |
| refresh | Отпускание после превышения порога: сторона использования сбрасывает modelValue=false после запроса данных | — |

## Slots

| Название | Описание |
| --- | --- |
| default | Содержимое страницы |
| head | Пользовательская шапка (параметр области видимости `{ state }`) |

## Доступность

Корневой элемент `aria-busy` отражает состояние обновления.
