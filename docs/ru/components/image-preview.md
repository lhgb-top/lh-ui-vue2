# ImagePreview просмотр изображений

Слой предпросмотра изображений: полноэкранный полупрозрачный фон + просмотр изображений, индикатор индекса, кнопки перелистывания / закрытия для десктопа, перелистывание клавишами ←/→ и закрытие по Esc, масштабирование колесом мыши, перетаскивание и перелистывание горизонтальным свайпом. Вычисление индекса, кламп масштаба и границы перетаскивания целиком лежат в чистой логике `@lh-ui/share/core/image-preview`, сам компонент — лишь реактивный клей и шаблон жестов; стили — из share `styles/image-preview`.

`modelValue` — контролируемый текущий индекс (`-1` или не передано = закрыто). Двусторонняя привязка по соглашению `.sync`:

```vue
<LhImagePreview :images="images" :model-value.sync="current" />
```

<DemoBlock name="image-preview" title="Просмотр изображений (контролируемое открытие / loop / индикатор индекса / закрытие по фону)"><!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px; max-width: 480px">
    <div class="demo-row" style="gap: 8px">
      <LhButton size="small" @click="open(0)">Открыть 1-е</LhButton>
      <LhButton size="small" @click="open(2)">Открыть 3-е</LhButton>
      <LhButton size="small" @click="open(99)">Выход индекса за границу нормализуется</LhButton>
    </div>
    <div class="demo-row" style="gap: 8px">
      <LhButton size="small" @click="loop = !loop">Переключить loop (сейчас {{ loop }})</LhButton>
      <LhButton size="small" @click="showIndex = !showIndex">Индикатор индекса ({{ showIndex }})</LhButton>
      <LhButton size="small" @click="closeOverlay = !closeOverlay">Закрытие по клику на фон ({{ closeOverlay }})</LhButton>
    </div>
    <LhImagePreview
      :images="images"
      :model-value.sync="current"
      :loop="loop"
      :show-index="showIndex"
      :close-on-press-overlay="closeOverlay"
      label="Альбом тушевой живописи"
    />
    <span class="demo-note">current = {{ current }} (-1 = закрыто); ←/→ перелистывание, Esc закрытие, масштабирование колесом мыши</span>
  </div>
</template>

<script>
export default {
  data: () => ({
    current: -1,
    loop: true,
    showIndex: true,
    closeOverlay: true,
    images: [
      'data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20width=%27640%27%20height=%27420%27%3E%3Crect%20width=%27640%27%20height=%27420%27%20fill=%27%23e8e2d5%27/%3E%3Ctext%20x=%2750%%27%20y=%2750%%27%20font-size=%2740%27%20fill=%27%232b4c7c%27%20text-anchor=%27middle%27%20font-family=%27serif%27%3E%E6%BA%AA%E5%B1%B1%3C/text%3E%3C/svg%3E',
      'data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20width=%27640%27%20height=%27420%27%3E%3Crect%20width=%27640%27%20height=%27420%27%20fill=%27%23d8d0bd%27/%3E%3Ctext%20x=%2750%%27%20y=%2750%%27%20font-size=%2740%27%20fill=%27%23a63d40%27%20text-anchor=%27middle%27%20font-family=%27serif%27%3E%E6%99%B4%E5%B2%9A%3C/text%3E%3C/svg%3E',
      'data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20width=%27640%27%20height=%27420%27%3E%3Crect%20width=%27640%27%20height=%27420%27%20fill=%27%23cfc6b0%27/%3E%3Ctext%20x=%2750%%27%20y=%2750%%27%20font-size=%2740%27%20fill=%27%233a7d5a%27%20text-anchor=%27middle%27%20font-family=%27serif%27%3E%E6%9D%BE%E9%A3%8E%3C/text%3E%3C/svg%3E',
    ],
  }),
  methods: {
    open(index) {
      this.current = index
    },
  },
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## Контролируемый индекс

`modelValue` — контролируемый индекс: `-1` (или не передано) означает закрытое состояние, `>= 0` — открытое. Перелистывание / свайп / `open()` возвращают нормализованный индекс через `update:modelValue`, прямое внешнее изменение `modelValue` также работает (выход индекса за границу нормализуется `resolveImagePreviewIndex`: при loop — по модулю с зацикливанием, без loop — кламп к границе):

```vue
<LhImagePreview :images="images" :model-value="2" />
```

## Перелистывание и зацикливание

`loop` (по умолчанию `true`) включает зацикливание от первого к последнему; при выключении на границах скрываются десктопные кнопки перелистывания (`getPrevIndex` / `getNextIndex` возвращают `-1`, то есть не рендерятся). На мобильных (узкий экран) кнопки перелистывания скрываются стилями автоматически, перелистывание жестами берёт на себя:

```vue
<LhImagePreview :images="images" :model-value.sync="current" :loop="false" />
```

## Жесты и клавиатура

- Горизонтальный свайп (в исходном масштабе, смещение более 50px): свайп вправо — предыдущее, влево — следующее
- Перетаскивание (при масштабе `scale > 1`): `clampPan` не даёт показать края
- Масштабирование колесом мыши: шаги по ступеням, кламп в `[minZoom, maxZoom]` (по умолчанию 1~3)
- Клавиатура: `←` / `→` перелистывание, `Esc` закрытие (пока слой виден)
- Клик по фону: закрытие при `closeOnPressOverlay` (по умолчанию `true`)

`swipeDuration` (по умолчанию 300мс) управляет длительностью переходов перелистывания / возврата.

## Методы

Вызываются через `ref` (экспортировано через `defineExpose`):

| Метод | Описание |
| --- | --- |
| open(index?) | Открыть предпросмотр (по умолчанию 0-е; индекс нормализуется) |
| close() | Закрыть предпросмотр (устанавливает -1 и порождает `close`) |
| prev() | Предыдущее (нет действия на границе при отсутствии зацикливания) |
| next() | Следующее (нет действия на границе при отсутствии зацикливания) |

```vue
<LhImagePreview ref="preview" :images="images" :model-value.sync="current" />
```

```js
this.$refs.preview.open(1)
```

## Props

| Проп | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| images | Список адресов изображений (пустые url отфильтровываются) | `string[]` | `[]` |
| modelValue | Текущий индекс (контролируемый; -1 / не передано = закрыто) | `number` | `-` |
| loop | Зацикливание перелистывания | `boolean` | `true` |
| showIndex | Показывать индикатор индекса (например «1 / 5») | `boolean` | `true` |
| swipeDuration | Длительность перехода свайпа / перелистывания мс | `number` | `300` |
| closeOnPressOverlay | Закрытие по клику на фон | `boolean` | `true` |
| showClose | Кнопка закрытия для десктопа | `boolean` | `true` |
| minZoom | Нижний предел масштаба | `number` | `1` |
| maxZoom | Верхний предел масштаба | `number` | `3` |
| label | Доступное имя (если не передано — текст по умолчанию) | `string` | — |

## Events

| Событие | Описание | Параметр колбэка |
| --- | --- | --- |
| update:modelValue | Изменение индекса (возврат через `.sync`, включая -1 при закрытии) | `value: number` |
| change | Переключение индекса предпросмотра | `index: number` |
| close | Закрытие предпросмотра | — |

## Доступность

В корневой элемент `getImagePreviewAria` внедряет `aria-label` (пользовательский `label` в приоритете,
иначе озвучивается «Просмотр изображений, i / N»), а также объявляются `role="dialog"` и
`aria-modal="true"`; кнопки перелистывания / закрытия снабжены `aria-label`.
