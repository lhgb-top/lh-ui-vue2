# Icono

Iconos SVG. Se renderizan por nombre o mediante componentes de icono independientes, compatibles con tree-shaking.

<DemoBlock name="icon" title="Iconos básicos">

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

| Propiedad | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| name | Nombre del icono | `LhIconName` | — |
| size | Tamaño (px) | `string \| number` | — |
| color | Color | `string` | — |
| themeVars / bgPattern | Sobrescritura del tema | — | — |

## Iconos independientes (tree-shaking)

```ts
import { LhIconStar, LhIconSearch } from '@lh-ui/vue2'
// Cada icono es un componente independiente: solo se empaquetan las rutas SVG referenciadas
```

Los nombres disponibles están en `LH_ICON_SVGS_CONST`: star / search / check / close / arrow-up / arrow-down / arrow-left / arrow-right / warning / error / info / loading / plus / minus.

## Reenvío de atributos

Con `inheritAttrs: false`, los atributos no declarados (como `data-*` o los eventos) llegan al elemento raíz a través de `v-bind="$attrs"`.
