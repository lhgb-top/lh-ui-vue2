# Marca de agua

Marca de agua: el tile unitario se genera fuera de pantalla con canvas como dataURL y luego se tesela como imagen de fondo,
cubriendo el contenido protegido (`pointer-events:none` + anti-selección). Dos modos: texto e imagen; en el lado H5,
un MutationObserver aporta autocuración contra la manipulación. El cálculo del teselado del tile y la decisión de renderizado consumen por completo
la lógica pura de `@lh-ui/share/core/watermark`.

<DemoBlock name="watermark" title="Marca de agua de texto" :height="260">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <LhWatermark content="Familia lh-ui" :font-size="16" :gap-x="120">
      <div class="watermark-demo-content">
        <p>Contenido protegido: la marca de agua se superpone a esta zona sin bloquear la interacción.</p>
      </div>
    </LhWatermark>
    <LhWatermark :disabled="true" content="Estado deshabilitado">
      <div class="watermark-demo-content"><p>disabled: no se renderiza la capa de marca de agua.</p></div>
    </LhWatermark>
  </div>
</template>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## Marca de agua de imagen y pantalla completa

`image` tiene prioridad sobre `content`; `fullscreen` cubre la ventanilla (posicionamiento fixed):

```vue
<LhWatermark image="/logo.png" :opacity="0.2" fullscreen />
```

## Props

| Propiedad | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| content | Texto de la marca de agua (varias líneas separadas con `\n`); surte efecto cuando no se pasa image | `string` | — |
| image | Dirección de la imagen de la marca de agua; al pasarla, tiene prioridad sobre content | `string` | — |
| opacity | Opacidad global (0-1) | `number` | `0.15` |
| rotate | Ángulo de rotación del tile unitario | `number` | `-22` |
| gapX | Espaciado horizontal en px | `number` | `100` |
| gapY | Espaciado vertical en px (si no se pasa, toma gapX) | `number` | — |
| fontSize | Tamaño de la fuente del texto en px (si no se pasa, token watermark.fontSize) | `number` | `14` |
| fontColor | Color del texto (si no se pasa, token color.text.primary) | `string` | — |
| zIndex | Nivel de la capa de la marca de agua (si no se pasa, zIndex.normal) | `number` | `100` |
| fullscreen | true cubre toda la pantalla; false, posicionamiento absoluto respecto al padre posicionado más cercano | `boolean` | `false` |
| disabled | Desactiva la marca de agua (no se renderiza la capa) | `boolean` | `false` |
| sx | Propiedad de diseño rápido sx | `LhSxProps` | — |

## Slots

| Slot | Descripción |
| --- | --- |
| default | Contenido protegido (la marca de agua se superpone) |

## Accesibilidad

La capa de marca de agua usa `aria-hidden="true"`; el nodo raíz, `aria-label="Marca de agua"`.
