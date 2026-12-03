# Elipsis

Omisión de texto: se prioriza `line-clamp` de CSS multilínea (el número de líneas se controla con la variable CSS
`--lh-ellipsis-rows`); la omisión central con `middle` usa truncamiento JS (`truncateMiddle`); sirve
para escenarios de «expansible / contraíble, omisión central, action personalizado» (para omisión simple, sigue sirviéndose
del ellipsis del componente Text).

<DemoBlock name="ellipsis" title="Omisión de texto (una línea / varias líneas / middle / expandible)" :height="220">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px; max-width: 360px">
    <LhEllipsis :content="longText" />
    <LhEllipsis :content="longText" :rows="2" />
    <LhEllipsis :content="longText" position="middle" />
    <LhEllipsis :content="longText" :rows="2" expandable />
  </div>
</template>

<script>
export default {
  data: () => ({
    longText: 'lh-ui es una familia de bibliotecas de componentes multiplataforma, con arquitectura de dos linajes, ocho repositorios publicados, diez sitios de documentación completos y, en total, diez repositorios entre la tabla y el exterior.',
  }),
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## Expansión controlada (v-model)

```vue
<LhEllipsis
  v-model:expanded="open"
  :content="longText"
  :rows="2"
  expandable
  @change="onChange"
/>
```

## Props

| Propiedad | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| content | Contenido del texto | `string` | — |
| rows | Número de líneas mostradas en estado contraído (≥1; los valores no válidos se tratan como 1) | `number` | `1` |
| expandable | Si se puede expandir (renderiza el action) | `boolean` | `false` |
| expanded | Estado expandido (controlado; si no se pasa, se gestiona de forma no controlada) | `boolean` | — |
| actionText | Texto del action (si no se pasa, se usa el paquete de idioma ellipsis.expand/collapse) | `string` | — |
| position | Posición de la omisión (`end` / `middle`; middle solo para una línea, con truncamiento JS) | `'end' \| 'middle'` | `'end'` |
| ellipsisLabel | Nombre de accesibilidad (si no se pasa, se toma el resumen de los primeros 40 caracteres del contenido) | `string` | — |
| sx | Propiedad de diseño rápido sx | `LhSxProps` | — |

## Eventos

| Evento | Descripción | Payload |
| --- | --- | --- |
| update:expanded | Cambio del estado expandido (reescritura controlada) | `expanded: boolean` |
| change | Cambio del estado expandido (clic en el action) | `expanded: boolean` |
| clickAction | Se hace clic en el action (al mismo tiempo que change) | — |

## Accesibilidad

El action es un elemento independiente enfocable (`role="button"` + `tabindex="0"`,
se activa con Enter / Space); `aria-expanded` se sincroniza con el estado expandido.
