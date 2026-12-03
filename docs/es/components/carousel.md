# Carrusel

Carrusel horizontal: arrastre táctil (umbral doble de desplazamiento / velocidad), reproducción automática (se pausa al pasar el cursor y al arrastrar), dos modos de bucle circular y limitación en los bordes, indicadores dots (bottom / overlay) y flechas de escritorio.
Toda la matemática de paginación consume `@lh-ui/share/core/carousel`.

<DemoBlock name="carousel" title="Carrusel" :height="420">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <div class="demo-row" style="max-width: 420px">
      <LhCarousel :autoplay="3000" :height="160">
        <div class="carousel-page">Tinta china</div>
        <div class="carousel-page">Pintura trad.</div>
        <div class="carousel-page">Pincel fino</div>
      </LhCarousel>
    </div>
    <div class="demo-row" style="max-width: 420px">
      <LhCarousel v-model="page" :loop="false" :autoplay="0" show-arrow :height="140">
        <div class="carousel-page">Página 1</div>
        <div class="carousel-page">Página 2</div>
      </LhCarousel>
    </div>
    <p class="demo-note">Página actual controlada sin bucle: {{ page }} (las flechas ←/→ también cambian de página)</p>
  </div>
</template>

<script>
export default {
  data: () => ({
    page: 0,
  }),
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## Props

| Propiedad | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| v-model / modelValue | Índice de la página actual (controlado; si no se pasa, funciona de forma no controlada) | `number` | — |
| autoplay | Intervalo de reproducción automática en ms (0 / no pasar = sin reproducción) | `number` | `0` |
| loop | Bucle circular | `boolean` | `true` |
| indicator | Estilo del indicador | `'dots' \| 'none'` | `'dots'` |
| indicatorPosition | Posición del indicador | `'bottom' \| 'overlay'` | `'bottom'` |
| height | Altura en px | `number` | `200` |
| showArrow | Mostrar las flechas izquierda/derecha (escritorio) | `boolean` | `false` |
| disabled | Deshabilitar | `boolean` | `false` |
| ariaLabel | Nombre de accesibilidad (si no se pasa, se toma el aviso del número de página) | `string` | — |
| sx | Propiedad de diseño rápido sx | — | — |

## Eventos

| Evento | Descripción | Parámetro de callback |
| --- | --- | --- |
| input | Evento de doble enlace de v-model (reescritura del índice de página controlado) | `(value: number)` |
| change | Cambio de página | `(value: number)` |

## Slots

| Slot | Descripción |
| --- | --- |
| default | Contenido de las páginas del carrusel (cada nodo hijo directo es una página) |
| item | Slot con nombre por página `{ index }` (alternativo a default) |

## Métodos (ref)

| Método | Descripción |
| --- | --- |
| prev() / next() | Página anterior / siguiente |
| goTo(index) | Saltar a una página específica |

## Accesibilidad

- El elemento raíz usa `role="region"` + `aria-roledescription="carousel"`; el nombre accesible se toma de `ariaLabel`
  o del texto del aviso del número de página; las flechas ←/→ cambian de página; las páginas no actuales usan `aria-hidden`
