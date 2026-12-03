# Signature подпись

Панель рукописной подписи на canvas 2d (цепочка отрисовки в `@lh-ui/share/core/signature`: сглаживающая интерполяция квадратичными кривыми Безье, дебаунс точек, откаты по снимкам и полная перерисовка), корневой класс `lh-signature`, стили — из share `styles/signature`.

<DemoBlock name="signature" title="Подпись (цвет пера / толщина линии / направляющие / ластик / откат и экспорт)">
<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px; max-width: 480px">
    <LhSignature
      ref="sig"
      :line-width="lineWidth"
      :pen-color="penColor || undefined"
      :background-color="bgColor || undefined"
      :guideline="guideline"
      :disabled="disabled"
      :eraser="eraser"
      :height="height"
      label="Подпись получателя"
      @start="onStart"
      @signing="onSigning"
      @end="onEnd"
    />
    <span class="demo-note">
      Счётчики событий: start {{ startCount }} / signing {{ signingCount }} / end {{ endCount }}; пусто: {{ empty }}
    </span>
    <div class="demo-row" style="gap: 8px; flex-wrap: wrap">
      <LhButton size="small" @click="undo">Откатить</LhButton>
      <LhButton size="small" @click="clear">Очистить</LhButton>
      <LhButton size="small" @click="exportData">Экспорт dataURL</LhButton>
      <LhButton size="small" @click="guideline = !guideline">Направляющие ({{ guideline }})</LhButton>
      <LhButton size="small" @click="eraser = !eraser">Ластик ({{ eraser }})</LhButton>
      <LhButton size="small" @click="disabled = !disabled">Отключено ({{ disabled }})</LhButton>
    </div>
    <div class="demo-row" style="gap: 8px; flex-wrap: wrap; align-items: center">
      <LhInput v-model="penColor" style="width: 130px" placeholder="Цвет пера (например #A63D40)" />
      <LhInput v-model="bgColor" style="width: 130px" placeholder="Цвет фона (например #F6F1EA)" />
      <LhInputNumber v-model="lineWidth" :min="1" :max="12" />
      <span class="demo-note">Толщина линии {{ lineWidth }}</span>
      <LhInputNumber v-model="height" :min="80" :max="400" />
      <span class="demo-note">Высота {{ height }}</span>
    </div>
    <span v-if="dataUrl" class="demo-note">Длина dataURL {{ dataUrl.length }} (image/png)</span>
  </div>
</template>

<script>
export default {
  data: () => ({
    lineWidth: 3,
    penColor: '',
    bgColor: '',
    guideline: false,
    eraser: false,
    disabled: false,
    height: 200,
    startCount: 0,
    signingCount: 0,
    endCount: 0,
    empty: true,
    dataUrl: '',
  }),
  methods: {
    // объединённый тип $refs не содержит методов компонента — вызываем через суженный интерфейс
    sigRef() {
      return this.$refs.sig
    },
    onStart() {
      this.startCount++
    },
    onSigning() {
      this.signingCount++
    },
    onEnd() {
      this.endCount++
      this.empty = this.sigRef().isEmpty()
    },
    undo() {
      this.sigRef().undo()
      this.empty = this.sigRef().isEmpty()
    },
    clear() {
      this.sigRef().clear()
      this.empty = this.sigRef().isEmpty()
    },
    exportData() {
      this.dataUrl = this.sigRef().toDataURL('image/png')
    },
  },
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## Рисование и события

События pointer (унифицированные мышь / касание) нормализуются `toSignaturePoint` в точки координат полотна, при перемещении `drawSmoothSegment` инкрементально рисует соседние сегменты; начало росчерка порождает `start`, каждая точка перемещения — `signing` (параметр `{ x, y, t }`), окончание росчерка — `end`. После отпускания по снимку выполняется полная перерисовка, что гарантирует единообразие инкрементальных сегментов и отката / перерисовки:

```vue
<LhSignature :line-width="3" pen-color="#A63D40" @start="onStart" @end="onEnd" />
```

## Откат и очистка

Росчерки хранятся снимками (`pushStroke`), `undo()` откатывает последний росчерк и выполняет `redraw` по снимкам: очистка экрана → заливка фона → направляющие → росчерк за росчерком; `clear()` очищает всё; `isEmpty()` проверяет пустоту (при отсутствии росчерков показывается текст-плейсхолдер):

```vue
<LhSignature ref="sig" />
<LhButton @click="$refs.sig.undo()">Откатить</LhButton>
<LhButton @click="$refs.sig.clear()">Очистить</LhButton>
<LhButton @click="$refs.sig.toDataURL('image/png')">Экспорт</LhButton>
```

## Направляющие / цвет фона / ластик

`guideline` рисует базовую пунктирную линию (в нижних 2/3 полотна); `backgroundColor` заливает полотно сплошным цветом в основании; `eraser` переключает в режим стирания (росчерки накладываются через `destination-out`, стирая путь), к корню добавляется модификатор `--eraser`.

## Props

| Проп | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| penColor | Цвет пера (если не передано — токен `--lh-text-primary`) | `string` | — |
| lineWidth | Толщина линии px | `number` | `3` |
| backgroundColor | Цвет фона полотна (если не передано — прозрачный) | `string` | — |
| disabled | Отключить рисование (корень с `--disabled`) | `boolean` | `false` |
| guideline | Базовая направляющая линия | `boolean` | `false` |
| height | Высота полотна px (высота корневого контейнера) | `number` | `200` |
| eraser | Режим ластика (стирает путь) | `boolean` | `false` |
| label | Доступное имя (если не передано — текст по умолчанию «Подпись») | `string` | — |

## Events

| Событие | Описание | Параметр колбэка |
| --- | --- | --- |
| start | Начало росчерка (pointerdown) | — |
| signing | Идёт рисование (каждая точка перемещения) | `point: { x, y, t? }` |
| end | Окончание росчерка (pointerup / cancel) | — |

## Методы (через ref)

| Метод | Описание | Параметры |
| --- | --- | --- |
| toDataURL | Экспорт dataURL изображения полотна | `type?: string`, `quality?: number` |
| clear | Очистить полотно (фон / направляющие сохраняются) | — |
| undo | Откатить последний росчерк | — |
| isEmpty | Проверка отсутствия росчерков | — |

## Доступность

Корневой элемент `role="img"` + `aria-label` (`label` может переопределить значение по умолчанию «Подпись»).
При отсутствии росчерков показывается текст-плейсхолдер `lh-signature__placeholder`, при отключении к корню добавляется
модификатор `lh-signature--disabled`.
