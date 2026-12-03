# FloatingPanel плавающая панель

Фиксированная снизу плавающая панель с прилипанием к якорным ступеням (геометрия якорей и вычисление прилипания — в `@lh-ui/share/core/floating-panel`), корневой класс `lh-floating-panel`, стили — из share `styles/floating-panel`.

<DemoBlock name="floating-panel" title="Плавающая панель (прилипание к якорям / контролируемая ступень / перетаскивание по контенту / безопасная зона)">
<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px; max-width: 480px">
    <div class="demo-row" style="gap: 8px; flex-wrap: wrap">
      <LhButton size="small" @click="anchorIndex = 0">Свернуть в нижнюю ступень</LhButton>
      <LhButton size="small" @click="anchorIndex = 1">Средняя ступень</LhButton>
      <LhButton size="small" @click="anchorIndex = 2">Развернуть в верхнюю ступень</LhButton>
      <LhButton size="small" @click="contentDraggable = !contentDraggable">Перетаскивание по контенту ({{ contentDraggable }})</LhButton>
    </div>
    <div class="demo-row" style="gap: 8px; flex-wrap: wrap">
      <LhButton size="small" @click="safeArea = !safeArea">Отступ безопасной зоны ({{ safeArea }})</LhButton>
      <LhButton size="small" @click="disabled = !disabled">Отключено ({{ disabled }})</LhButton>
    </div>
    <span class="demo-note">
      Ступень: {{ anchorIndex }} / Текущая высота: {{ height }}px (anchors: 60px / 40% / 80% высоты окна)
    </span>
    <LhFloatingPanel
      :anchors="anchors"
      :model-value.sync="anchorIndex"
      :content-draggable="contentDraggable"
      :safe-area-inset-bottom="safeArea"
      :disabled="disabled"
      label="Панель фильтров"
      @change="onChange"
      @height-change="onHeightChange"
    >
      <div style="padding: 12px; display: flex; flex-direction: column; gap: 12px">
        <p class="demo-note" style="margin: 0">Перетаскивайте рукоятку в шапке или область контента, чтобы изменить высоту панели; после отпускания происходит прилипание к ближайшему якорю.</p>
        <p class="demo-note" style="margin: 0">Именованный слот шапки позволяет задать свою рукоятку; при contentDraggable=false перетаскивается только шапка.</p>
      </div>
    </LhFloatingPanel>
  </div>
</template>

<script>
export default {
  data: () => ({
    anchors: [60, '40%', '80%'],
    anchorIndex: 1,
    contentDraggable: true,
    safeArea: true,
    disabled: false,
    height: 0,
  }),
  methods: {
    onChange(index) {
      this.anchorIndex = index
    },
    onHeightChange(height) {
      this.height = Math.round(height)
    },
  },
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## Якоря и прилипание

`anchors` — массив высот: число = px, строка вида `'40%'` — процент от высоты окна; внутри нормализуется в возрастающий массив px (`normalizeAnchors`). При перетаскивании рукоятки в шапке высота следует за пальцем через `computeDragHeight` (с классом `--dragging` переход высоты отключён), после отпускания панели прилипает к ближайшему якорю согласно `resolveSnapIndex` и порождаются события `change` / `update:modelValue`:

```vue
<LhFloatingPanel :anchors="[60, '40%', '80%']" @change="onChange" />
```

## Контролируемая ступень

`modelValue` — индекс текущей ступени прилипания (с 0, по возрастанию якорей); контролирующее значение имеет приоритет — внешнее изменение перекрывает внутреннюю ступень, а перетаскивание лишь порождает события (решение через `.sync`):

```vue
<LhFloatingPanel :anchors="[60, '40%']" :model-value.sync="index" />
```

## Область перетаскивания и безопасная зона

`contentDraggable` (по умолчанию `true`) разрешает перетаскивание за область контента, при `false` перетаскивается только рукоятка в шапке; `safeAreaInsetBottom` (по умолчанию `true`) добавляет нижний отступ безопасной зоны (модификатор `--safe-area`); `disabled` отключает перетаскивание (модификатор `--disabled`). Именованный слот шапки `header` по умолчанию рендерит полосу рукоятки `__handle`, её можно переопределить.

## Props

| Проп | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| anchors | Массив высот прилипания (числа px или строки-проценты) | `(number \| string)[]` | `[60, '40%']` |
| modelValue | Индекс текущей ступени прилипания (контролируемый; если не передан — по умолчанию верхняя ступень) | `number` | — |
| contentDraggable | Перетаскивание за область контента (при false — только шапка) | `boolean` | `true` |
| safeAreaInsetBottom | Нижний отступ безопасной зоны | `boolean` | `true` |
| disabled | Отключить перетаскивание | `boolean` | `false` |
| label | Доступное имя (если не передано — по умолчанию «Плавающая панель, ступень i/N») | `string` | — |

## Events

| Событие | Описание | Параметр колбэка |
| --- | --- | --- |
| update:modelValue | Изменение ступени (контролируемое `.sync`) | `anchorIndex: number` |
| change | Изменение ступени прилипания | `anchorIndex: number` |
| heightChange | Изменение высоты панели (следование за пальцем / фиксация прилипания) | `height: number` |

## Slots

| Слот | Описание |
| --- | --- |
| header | Зона рукоятки в шапке (по умолчанию рендерит индикатор-полосу `lh-floating-panel__handle`) |
| default | Содержимое панели |

## Доступность

Корневой элемент `role="region"` + `aria-label` (генерируется `getFloatingPanelAria`
в виде «Плавающая панель, ступень i/N», `label` может переопределить).
