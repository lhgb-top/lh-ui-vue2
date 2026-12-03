# Watermark водяной знак

Водяной знак: отдельный тайл генерируется на оффскрине canvas в dataURL, затем мостится как фоновое изображение поверх защищаемого содержимого (`pointer-events:none` + защита от выделения). Два режима — текст и изображение; на стороне H5 есть MutationObserver для самовосстановления от подмены. Все вычисления мостинга тайлов и условия отрисовки полностью потребляют чистую логику `@lh-ui/share/core/watermark`.

<DemoBlock name="watermark" title="Текстовый водяной знак" :height="260">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <LhWatermark content="lh-ui семейство" :font-size="16" :gap-x="120">
      <div class="watermark-demo-content">
        <p>Защищаемое содержимое: водяной знак накладывается поверх этой области, не блокируя взаимодействие.</p>
      </div>
    </LhWatermark>
    <LhWatermark :disabled="true" content="Отключено">
      <div class="watermark-demo-content"><p>disabled: слой водяного знака не отрисовывается.</p></div>
    </LhWatermark>
  </div>
</template>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## Изображение в качестве водяного знака и полноэкранный режим

`image` имеет приоритет над `content`; `fullscreen` перекрывает весь viewport (фиксированное позиционирование):

```vue
<LhWatermark image="/logo.png" :opacity="0.2" fullscreen />
```

## Props

| Проп | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| content | Текст водяного знака (несколько строк разделяются `\n`); действует, если image не передан | `string` | — |
| image | Адрес изображения водяного знака; при передаче имеет приоритет над content | `string` | — |
| opacity | Общая непрозрачность (0-1) | `number` | `0.15` |
| rotate | Угол поворота отдельного тайла | `number` | `-22` |
| gapX | Горизонтальный шаг px | `number` | `100` |
| gapY | Вертикальный шаг px (если не передано — gapX) | `number` | — |
| fontSize | Размер шрифта текста px (если не передано — токен watermark.fontSize) | `number` | `14` |
| fontColor | Цвет текста (если не передано — токен color.text.primary) | `string` | — |
| zIndex | Уровень слоя водяного знака (если не передано — zIndex.normal) | `number` | `100` |
| fullscreen | true — полноэкранное перекрытие; false — абсолютное позиционирование относительно ближайшего позиционированного родителя | `boolean` | `false` |
| disabled | Отключить водяной знак (слой не отрисовывается) | `boolean` | `false` |
| sx | Быстрая раскладка через sx | `LhSxProps` | — |

## Slots

| Название | Описание |
| --- | --- |
| default | Защищаемое содержимое (водяной знак накладывается поверх) |

## Доступность

Слой водяного знака `aria-hidden="true"`; корневой узел `aria-label="Водяной знак"`.
