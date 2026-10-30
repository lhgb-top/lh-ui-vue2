# Значок

SVG-иконки. Рендеринг по имени или использование отдельных компонентов иконок, дружелюбных к tree-shaking.

<DemoBlock name="icon" title="Базовые иконки">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col">
    <div class="demo-row">
      <LhIcon name="star" size="24" />
      <LhIcon name="search" size="24" color="var(--lh-primary-color)" />
      <LhIcon name="loading" size="24" />
      <LhIcon name="arrow-down" size="24" />
      <LhIcon name="check" size="24" color="var(--lh-success-color)" />
      <LhIcon name="warning" size="24" color="var(--lh-warning-color)" />
    </div>
    <div class="demo-row">
      <LhIcon name="star" size="16" />
      <LhIcon name="star" size="20" />
      <LhIcon name="star" size="28" />
      <LhIcon name="star" size="36" color="var(--lh-danger-color)" />
    </div>
  </div>
</template>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## Props

| Проп | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| name | Имя иконки | `LhIconName` | — |
| size | Размер (px) | `string \| number` | — |
| color | Цвет | `string` | — |
| themeVars / bgPattern | Переопределение темы | — | — |

## Отдельные иконки (tree-shaking)

```ts
import { LhIconStar, LhIconSearch } from '@lh-ui/vue2'
// Каждая иконка — отдельный компонент; в сборку попадают только используемые SVG path
```

Доступные имена см. в `LH_ICON_SVGS_CONST`: star / search / check / close / arrow-up / arrow-down / arrow-left / arrow-right / warning / error / info / loading / plus / minus.

## Проброс атрибутов

`inheritAttrs: false`: необъявленные атрибуты (например, `data-*`, события) через `v-bind="$attrs"` попадают на корневой элемент.
