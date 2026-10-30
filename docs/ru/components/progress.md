# Индикатор выполнения

Визуализация хода задачи. Две формы — линейная и кольцевая; поддерживаются цветовая индикация по статусу, пользовательская функция цвета и форматирование текста.

<DemoBlock name="progress" title="Индикатор выполнения" :height="520">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col">
    <p class="demo-note">line — линейный</p>
    <LhProgress :percentage="30" />
    <LhProgress :percentage="70" status="success" />
    <LhProgress :percentage="45" status="warning" />
    <LhProgress :percentage="20" status="danger" />
    <LhProgress :percentage="60" :stroke-width="20" :format="fmt" />
    <LhProgress :percentage="100" :show-text="false" />
    <p class="demo-note">circle — кольцевой (width задаёт размер холста, strokeWidth — обводку)</p>
    <div class="demo-row" style="gap: 32px; flex-wrap: wrap">
      <LhProgress type="circle" :percentage="75" />
      <LhProgress type="circle" :percentage="40" :width="120" :stroke-width="14" status="warning" />
      <LhProgress type="circle" :percentage="100" status="success" :format="fmt" />
    </div>
    <p class="demo-note">color — строка или функция, возвращающая цвет по проценту</p>
    <LhProgress :percentage="percent" :color="colorFn" />
    <LhButton size="small" @click="bump">{{ percent >= 100 ? 'Сбросить' : '+10' }}</LhButton>
  </div>
</template>

<script>
export default {
  data: () => ({
    percent: 30,
  }),
  methods: {
    fmt(p) {
      return `${p / 10} из 10`
    },
    colorFn(p) {
      if (p < 40) return 'var(--lh-danger-color)'
      if (p < 80) return 'var(--lh-warning-color)'
      return 'var(--lh-success-color)'
    },
    bump() {
      this.percent = this.percent >= 100 ? 0 : this.percent + 10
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
| percentage | Процент выполнения 0-100 (при выходе за пределы автоматически ограничивается) | `number` | — |
| type | Тип | `'line' \| 'circle'` | `'line'` |
| status | Цветовая индикация по статусу | `'default' \| 'success' \| 'warning' \| 'danger'` | `'default'` |
| color | Цвет индикатора: строка или функция, возвращающая цвет по проценту | `string \| ((percentage: number) => string)` | — |
| strokeWidth | Толщина линии в px (для line — высота, для circle — толщина обводки) | `number` | — |
| width | Ширина холста в круговом режиме, px | `number` | — |
| showText | Показывать ли текст прогресса | `boolean` | `true` |
| format | Пользовательское форматирование текста | `(percentage: number) => string` | — |
| sx | Проп sx для быстрого макета | — | — |
