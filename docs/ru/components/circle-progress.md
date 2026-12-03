# CircleProgress кольцо прогресса

Кольцевой индикатор прогресса: процент выражается через два svg circle (дорожка + дуга прогресса), полностью контролируемый, без внутреннего состояния и событий. Геометрические вычисления (радиус / длина окружности / dasharray / угол начальной точки) и нормализация цветов целиком лежат в чистой логике `@lh-ui/share/core/circle-progress`, сам компонент — лишь реактивный клей и шаблон.

`modelValue` — контролируемый процент 0-100, выход за границы ограничивается клампом в share core (`clampPercent`); `startAngle` отсчитывается от положения «12 часов», положительное направление — по часовой стрелке (как у часовой стрелки), при `clockwise=false` svg дополняется `scaleX(-1)` для разворота направления обхода.

<DemoBlock name="circle-progress" title="Кольцо прогресса (размер / одноцветный и градиент / направление и угол / текст)"><!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px; flex-wrap: wrap; flex-direction: row; align-items: flex-start">
    <div class="demo-col" style="align-items: center; gap: 8px">
      <LhCircleProgress :model-value="percent" />
      <span class="demo-note">По умолчанию (контролируемый percent={{ percent }})</span>
    </div>
    <div class="demo-col" style="align-items: center; gap: 8px">
      <LhCircleProgress :model-value="percent" :size="80" :stroke-width="4" />
      <span class="demo-note">size=80 strokeWidth=4</span>
    </div>
    <div class="demo-col" style="align-items: center; gap: 8px">
      <LhCircleProgress :model-value="percent" color="#A63D40" track-color="#EDE8E0" />
      <span class="demo-note">Одноцветный + trackColor</span>
    </div>
    <div class="demo-col" style="align-items: center; gap: 8px">
      <LhCircleProgress :model-value="percent" :color="['#2B4C7C', '#3A7D5A']" />
      <span class="demo-note">Двухцветный градиент</span>
    </div>
    <div class="demo-col" style="align-items: center; gap: 8px">
      <LhCircleProgress :model-value="percent" :clockwise="false" :start-angle="90" />
      <span class="demo-note">Против часовой + старт от 3 часов</span>
    </div>
    <div class="demo-col" style="align-items: center; gap: 8px">
      <LhCircleProgress :model-value="percent" :show-text="false" linecap="butt" />
      <span class="demo-note">Без текста + linecap=butt</span>
    </div>
    <div class="demo-col" style="align-items: center; gap: 8px">
      <LhCircleProgress :model-value="percent" :format="format" label="Цифровой прогресс" />
      <span class="demo-note">Пользовательский текст через format</span>
    </div>
    <div class="demo-col" style="align-items: center; gap: 8px">
      <LhCircleProgress :model-value="percent" label="Прогресс сбора">
        <span style="font-size: 12px">{{ percent }}/100</span>
      </LhCircleProgress>
      <span class="demo-note">Слот default переопределяет текст</span>
    </div>
    <div class="demo-row" style="gap: 12px; align-items: center">
      <LhButton size="small" @click="dec">-10</LhButton>
      <LhButton size="small" @click="inc">+10</LhButton>
    </div>
  </div>
</template>

<script>
export default {
  data: () => ({
    percent: 65,
  }),
  methods: {
    format(v) {
      return `${v}%`
    },
    inc() {
      this.percent = Math.min(this.percent + 10, 130)
    },
    dec() {
      this.percent = Math.max(this.percent - 10, -20)
    },
  },
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## Размер и толщина обводки

`size` — диаметр кольца (px), `strokeWidth` — толщина обводки (px); радиус равен
`(size - strokeWidth) / 2`, обводка не выходит за пределы области просмотра:

```vue
<LhCircleProgress :model-value="70" :size="80" :stroke-width="4" />
```

## Цвет

`color` поддерживает одноцветную строку и массив цветов градиента (при массиве из ≥2 элементов рендерится `defs > linearGradient` с равномерно распределёнными опорными точками); `trackColor` переопределяет цвет дорожки. Если оба не переданы, используются токены `lh-circle-progress` по умолчанию (`--lh-primary-color` / серый для дорожки):

```vue
<LhCircleProgress :model-value="70" color="#A63D40" track-color="#EDE8E0" />
<LhCircleProgress :model-value="70" :color="['#2B4C7C', '#3A7D5A']" />
```

## Направление и угол начальной точки

`startAngle` (градусы, 0 = 12 часов, положительное направление — по часовой стрелке) задаёт начальную точку, внутри преобразуется в svg-трансформацию `rotate` (svg circle по умолчанию начинает от 3 часов); `clockwise=false` добавляет `scaleX(-1)` для полного разворота:

```vue
<LhCircleProgress :model-value="70" :clockwise="false" :start-angle="90" />
```

## Форма концов и текст

`linecap` принимает `butt` / `round` / `square` (по умолчанию `round`). При `showText=false` к корню добавляется модификатор `--no-text` и текст внутри кольца скрывается; `format` задаёт пользовательский текст (аргумент — ограниченный клампом процент); слот default переопределяет весь текст:

```vue
<LhCircleProgress :model-value="70" :format="(v) => `${v}%`" />
<LhCircleProgress :model-value="70" label="Прогресс сбора">
  <span style="font-size: 12px;">70/100</span>
</LhCircleProgress>
```

## Props

| Проп | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| modelValue | Процент прогресса 0-100 (контролируемый; выход за границы ограничивается клампом) | `number` | `0` |
| size | Размер кольца px (диаметр) | `number` | `120` |
| strokeWidth | Толщина обводки px | `number` | `6` |
| color | Цвет прогресса: одноцветная строка или массив цветов градиента (массив из ≥2 элементов используется как опорные точки linearGradient) | `string \| string[]` | — |
| trackColor | Цвет дорожки (если не передано — токен по умолчанию) | `string` | — |
| clockwise | По часовой стрелке (при false svg добавляет scaleX(-1)) | `boolean` | `true` |
| startAngle | Начальный угол (градусы, 0 = положение 12 часов, положительное направление — по часовой стрелке) | `number` | `0` |
| showText | Показывать текст процента по умолчанию | `boolean` | `true` |
| format | Форматирование текста (аргумент — ограниченный клампом процент, по умолчанию целое число со знаком процента) | `(percentage: number) => string` | — |
| linecap | Форма концов обводки | `'butt' \| 'round' \| 'square'` | `'round'` |
| label | Доступное имя (aria-label) | `string` | — |
| sx | Быстрая раскладка через sx | `LhSxProps` | — |

## Slots

| Слот | Описание | Область видимости |
| --- | --- | --- |
| default | Переопределяет текст внутри кольца (по умолчанию рендерится результат `formatCircleText`) | — |

## Доступность

В корневой элемент `getCircleProgressAria` внедряет `role="progressbar"`,
`aria-valuemin="0"`, `aria-valuemax="100"`, `aria-valuenow` (ограниченный клампом процент);
`label` предоставляет доступное имя (обязательно при отсутствии видимого текста).
