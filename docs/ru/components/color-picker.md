# ColorPicker

Нажмите на триггер, чтобы открыть панель цвета: доска насыщенности/значения, ползунок тона, ползунок прозрачности, шестнадцатеричный ввод и палитра предустановленных цветов, с двумя форматами вывода hex и rgb.

<DemoBlock name="color-picker" title="Выбор цвета" :height="420">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px;">
    <div class="demo-row" style="gap: 12px; flex-wrap: wrap;">
      <LhColorPicker v-model="color" />
      <LhColorPicker v-model="color" format="rgb" />
      <LhColorPicker v-model="color" size="small" />
      <LhColorPicker v-model="color" size="large" />
    </div>
    <div class="demo-row" style="gap: 12px; flex-wrap: wrap;">
      <LhColorPicker v-model="color" :show-alpha="false" />
      <LhColorPicker v-model="color" disabled />
      <LhColorPicker v-model="empty" />
    </div>
    <LhColorPicker v-model="color" :predefine="predefine" />
    <p class="demo-note">Текущий цвет: {{ color || '(пусто)' }}; панель закрывается автоматически после выбора предустановленного цвета.</p>
  </div>
</template>

<script>
export default {
  data() {
    return {
      color: '#2B4C7C',
      empty: '',
      predefine: ['#3A7D5A', '#A63D40', '#B8860B', '#2C2C2C', '#FAF6F0'],
    }
  },
}
</script>
```
<!-- gen-demo-code:end -->

</DemoBlock>

## Props

| Prop | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| value (v-model) | Значение цвета (строка hex / `rgb()` / `rgba()`) | `string` | — |
| format | Формат вывода (hex выдаёт 8-значный `#rrggbbaa` при a<1) | `'hex' \| 'rgb'` | `'hex'` |
| size | Размер | `'small' \| 'medium' \| 'large'` | `'medium'` |
| disabled | Отключено | `boolean` | `false` |
| showAlpha | Показывать ползунок прозрачности | `boolean` | `true` |
| predefine | Список предустановленных цветов | `string[]` | — |
| teleportTarget | Цель монтирования всплывающего окна (в Vue 2 нет Teleport) | `string \| HTMLElement` | `'body'` |
| sx | Краткие свойства макета sx | — | — |

## Events

| Event | Описание | Аргументы |
| --- | --- | --- |
| input | v-model (семантика Vue 2) | `(value: string)` |
| change | Цвет изменился | `(value: string)` |

## Правила взаимодействия и точности

- Перетаскивание доски / ползунков тона и прозрачности передаёт значение в v-model в реальном времени; панель закрывается автоматически после клика по предустановленному цвету
- Шестнадцатеричный / rgb ввод и предустановленные цвета фиксируются из разобранного значения точно; пути через ползунки проходят промежуточное состояние HSV, где по каналам возможна потеря квантизации в 1 единицу (округление тона и квантизация s/v до двух знаков — установленная семантика core)
- Триггер отображает только связанное значение; недопустимая строка возвращается к тексту-заполнителю и помечается как пустая
- Клавиатура: Enter / Space открывает панель, Escape закрывает; клик вне панели закрывает её

## Доступность

Триггер — `role="button"` + `aria-haspopup="dialog"`, панель всплывает как `dialog`, а ползунки тона / прозрачности несут `role="slider"` с `aria-valuenow`.
