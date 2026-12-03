# Vista previa de imagen

Capa emergente de vista previa de imágenes: superposición a pantalla completa + navegación de imágenes, con indicador de índice, botones de escritorio para pasar de página / cerrar,
pasar de página con las teclas ←/→ y cerrar con Esc, zoom con la rueda del ratón, arrastre para desplazarse y deslizamiento horizontal para pasar de página. El cálculo del índice,
la limitación del zoom y los límites del arrastre se encuentran por completo en la lógica pura de `@lh-ui/share/core/image-preview`;
este componente solo aporta el pegamento reactivo y las plantillas de gestos; los estilos provienen de share `styles/image-preview`.

`modelValue` es el índice actual controlado (`-1` o no pasar = cerrado). El doble enlace usa la convención `.sync`:

```vue
<LhImagePreview :images="images" :model-value.sync="current" />
```

<DemoBlock name="image-preview" title="Vista previa de imagen (apertura controlada / loop / indicador de índice / cierre con la superposición)"><!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px; max-width: 480px">
    <div class="demo-row" style="gap: 8px">
      <LhButton size="small" @click="open(0)">Abrir la 1.ª</LhButton>
      <LhButton size="small" @click="open(2)">Abrir la 3.ª</LhButton>
      <LhButton size="small" @click="open(99)">Normalizar índice fuera de rango</LhButton>
    </div>
    <div class="demo-row" style="gap: 8px">
      <LhButton size="small" @click="loop = !loop">Alternar loop (actual {{ loop }})</LhButton>
      <LhButton size="small" @click="showIndex = !showIndex">Indicador de índice ({{ showIndex }})</LhButton>
      <LhButton size="small" @click="closeOverlay = !closeOverlay">Cerrar al pulsar la superposición ({{ closeOverlay }})</LhButton>
    </div>
    <LhImagePreview
      :images="images"
      :model-value.sync="current"
      :loop="loop"
      :show-index="showIndex"
      :close-on-press-overlay="closeOverlay"
      label="Álbum de pintura a tinta"
    />
    <span class="demo-note">current = {{ current }} (-1 = cerrado); ←/→ pasan de página, Esc cierra, la rueda hace zoom</span>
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

## Índice controlado

`modelValue` es el índice controlado: `-1` (o no pasar) es el estado cerrado; `>= 0`, el estado abierto.
Pasar de página / deslizar / `open()` devuelven todos el índice normalizado mediante `update:modelValue`;
también funciona la modificación directa externa de `modelValue` (los índices fuera de rango se normalizan con
`resolveImagePreviewIndex`: con loop, se envuelve por módulo; sin loop, se limita al borde):

```vue
<LhImagePreview :images="images" :model-value="2" />
```

## Paso de página y bucle

Con `loop` activado (`true` por defecto) el inicio y el final se envuelven; al desactivarlo, los botones de paso de página de escritorio se ocultan en los bordes
(cuando `getPrevIndex` / `getNextIndex` devuelven `-1`, no se renderizan). En el lado móvil (pantalla estrecha),
los botones de paso de página se ocultan automáticamente por estilo y el paso de página se realiza por gestos:

```vue
<LhImagePreview :images="images" :model-value.sync="current" :loop="false" />
```

## Gestos y teclado

- Deslizamiento horizontal (en tamaño original, desplazamiento superior a 50px): deslizar a la derecha, imagen anterior; a la izquierda, imagen siguiente
- Arrastre para desplazarse (en estado de zoom `scale > 1`): `clampPan` limita el movimiento para que no se vean los bordes
- Zoom con la rueda: avanza o retrocede por niveles, limitado a `[minZoom, maxZoom]` (1~3 por defecto)
- Teclado: `←` / `→` pasan de página; `Esc` cierra (efectivo cuando está visible)
- Pulsar la superposición: con `closeOnPressOverlay` (`true` por defecto) se cierra

`swipeDuration` (300 ms por defecto) controla la duración de la transición del paso de página / del rebote.

## Métodos

Se invocan mediante `ref` (expuestos con `defineExpose`):

| Método | Descripción |
| --- | --- |
| open(index?) | Abrir la vista previa (la 0.ª por defecto; el índice se normaliza) |
| close() | Cerrar la vista previa (fija -1 y emite `close`) |
| prev() | Imagen anterior (sin efecto en el borde y sin bucle) |
| next() | Imagen siguiente (sin efecto en el borde y sin bucle) |

```vue
<LhImagePreview ref="preview" :images="images" :model-value.sync="current" />
```

```js
this.$refs.preview.open(1)
```

## Props

| Propiedad | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| images | Lista de direcciones de las imágenes (las url vacías se filtran automáticamente) | `string[]` | `[]` |
| modelValue | Índice actual (controlado; -1 / no pasar = cerrado) | `number` | `-` |
| loop | Paso de página circular | `boolean` | `true` |
| showIndex | Mostrar el indicador de índice (por ejemplo, «1 / 5») | `boolean` | `true` |
| swipeDuration | Duración de la transición de deslizamiento / paso de página en ms | `number` | `300` |
| closeOnPressOverlay | Cerrar al pulsar la superposición | `boolean` | `true` |
| showClose | Mostrar el botón de cierre en escritorio | `boolean` | `true` |
| minZoom | Límite inferior del zoom | `number` | `1` |
| maxZoom | Límite superior del zoom | `number` | `3` |
| label | Nombre accesible (si no se pasa, se usa el texto predeterminado) | `string` | — |

## Eventos

| Evento | Descripción | Parámetro de callback |
| --- | --- | --- |
| update:modelValue | Cambio de índice (reflujo `.sync`, incluido el -1 al cerrar) | `value: number` |
| change | Cambio del índice de la vista previa | `index: number` |
| close | Cierre de la vista previa | — |

## Accesibilidad

El elemento raíz recibe de `getImagePreviewAria` un `aria-label` (el `label` personalizado tiene prioridad;
en caso contrario, se anuncia «Vista previa de imagen, i / N»), y declara `role="dialog"` y
`aria-modal="true"`; los botones de paso de página / cierre llevan `aria-label`.
