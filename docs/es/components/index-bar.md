# Barra de índice

Barra de índice estilo libreta de contactos: índice de letras a la derecha + posicionamiento por anclaje de grupos.
El cálculo de la activación por scroll-spy
(`resolveActiveIndex`) y el cálculo táctil (`hitIndexBar`) consumen por completo
la lógica pura de `@lh-ui/share/core/index-bar`; este extremo aporta la medición DOM + el pegamento de scrollTo.

<DemoBlock name="index-bar" title="Barra de índice (posicionamiento de grupos por clic / toque)" :height="320">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <div class="index-demo-scroll">
      <LhIndexBar :index-list="['A', 'B', 'C']" @select="onSelect">
        <LhIndexBarGroup v-for="key in ['A', 'B', 'C']" :key="key" :index="key">
          <LhIndexBarItem v-for="name in groups[key]" :key="name">{{ name }}</LhIndexBarItem>
        </LhIndexBarGroup>
      </LhIndexBar>
    </div>
    <p class="demo-note">Índice actual: {{ current }}</p>
  </div>
</template>

<script>
export default {
  data: () => ({
    current: '',
    groups: {
      A: ['Abai', 'Ahuang'],
      B: ['Bozhou', 'Menta'],
      C: ['Día de primavera', 'Camelia'],
    },
  }),
  methods: {
    onSelect(index) {
      this.current = index
    },
  },
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## Encabezado fijo (sticky) y resaltado personalizado

`sticky` activa el fijado del encabezado de grupo (activado por defecto); `sticky-offset-top` es el desplazamiento de reserva para la barra de navegación y
`highlight-color` personaliza el color de resaltado del índice activo.

```vue
<LhIndexBar :index-list="['X', 'Y', 'Z']" :sticky-offset-top="0" highlight-color="#c0392b">
  <LhIndexBarGroup index="X"><LhIndexBarItem>X-1</LhIndexBarItem></LhIndexBarGroup>
  <LhIndexBarGroup index="Y"><LhIndexBarItem>Y-1</LhIndexBarItem></LhIndexBarGroup>
  <LhIndexBarGroup index="Z"><LhIndexBarItem>Z-1</LhIndexBarItem></LhIndexBarGroup>
</LhIndexBar>
```

## Props

| Propiedad | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| indexList | Arreglo de elementos del índice (si no se pasa, A-Z, 26 elementos, por defecto; con un arreglo vacío no se renderiza la barra lateral) | `string[]` | A-Z |
| sticky | Fijar el encabezado del grupo de anclaje | `boolean` | `true` |
| stickyOffsetTop | Desplazamiento de fijado en px (para reservar el espacio de la barra de navegación) | `number` | `0` |
| highlightColor | Color de resaltado del índice activo (si no se pasa, se toma el token indexBar.highlightColor) | `string` | — |
| sx | Propiedad de diseño rápido sx | `LhSxProps` | — |

## Eventos

| Evento | Descripción | Payload |
| --- | --- | --- |
| select | Clic / toque en un elemento del índice de la barra lateral | `index: string` |

## Slots

| Slot | Descripción | Payload |
| --- | --- | --- |
| default | Contenido de los grupos (pares LhIndexBarGroup / LhIndexBarItem) | — |
| item | Renderizado personalizado de un elemento del índice | `{ index }` |

## LhIndexBarGroup Props

| Propiedad | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| index | Clave del índice de grupo (alineada con los elementos de indexList, obligatorio) | `string` | — |
| sx | Propiedad de diseño rápido sx | `LhSxProps` | — |

## LhIndexBarItem Props

| Propiedad | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| disabled | Deshabilitar (reduce el contraste) | `boolean` | `false` |
| sx | Propiedad de diseño rápido sx | `LhSxProps` | — |

## Accesibilidad

El elemento raíz usa `role="navigation"` + `aria-label="Barra de índice"`.
