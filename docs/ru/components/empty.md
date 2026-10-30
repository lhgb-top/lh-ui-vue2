# Пусто

Плейсхолдер для пустых данных. В слот по умолчанию можно поместить кнопку действия, а через адрес изображения — заменить стандартную иллюстрацию.

<DemoBlock name="empty" title="Пустое состояние" :height="420">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col">
    <LhEmpty description="Записи о картинах отсутствуют" />
    <LhEmpty>
      <template #default>
        <LhButton type="primary" @click="reload">Загрузить снова</LhButton>
      </template>
    </LhEmpty>
    <p class="demo-note">Если description не передан, берётся текст по умолчанию из языкового пакета; ниже — пример с пользовательским изображением.</p>
    <LhEmpty
      description="Пользовательский адрес изображения"
      image="data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='160'%20height='120'%3E%3Crect%20width='160'%20height='120'%20fill='%23e8e2d5'/%3E%3Cpath%20d='M0%2086%20Q40%2060%2080%2086%20T160%2086%20V120%20H0%20Z'%20fill='%23c9c2b2'/%3E%3Ctext%20x='50%'%20y='50'%20font-size='16'%20fill='%232b4c7c'%20text-anchor='middle'%20font-family='serif'%3E%E6%B0%B4%E5%A2%A8%E7%95%99%E7%99%BD%3C/text%3E%3C/svg%3E"
    />
  </div>
</template>

<script>
export default {
  methods: {
    reload() {
      alert('Демо: запуск перезагрузки')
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
| description | Текст описания пустого состояния (если не передан — берётся из языкового пакета empty.description) | `string` | — |
| image | URL пользовательского изображения (заменяет стандартную встроенную иллюстрацию) | `string` | — |
| sx | Сокращённая запись разметки через sx | — | — |

## Slots

Слот по умолчанию: область действий под описанием (например, кнопка «Загрузить снова»).
