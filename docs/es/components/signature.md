# Firma

Lienzo de firma manuscrita con canvas 2d (la cadena de dibujo está en `@lh-ui/share/core/signature`: interpolación suave con
curvas de Bézier cuadráticas, filtrado de puntos, instantáneas para deshacer y redibujado completo); la clase raíz es `lh-signature`
y los estilos provienen de share `styles/signature`.

<DemoBlock name="signature" title="Firma (color del trazo / grosor de línea / guía / goma de borrar / deshacer y exportar)">
<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px; max-width: 480px">
    <LhSignature
      ref="sig"
      :line-width="lineWidth"
      :pen-color="penColor || undefined"
      :background-color="bgColor || undefined"
      :guideline="guideline"
      :disabled="disabled"
      :eraser="eraser"
      :height="height"
      label="Firma de cobro"
      @start="onStart"
      @signing="onSigning"
      @end="onEnd"
    />
    <span class="demo-note">
      Conteo de eventos: start {{ startCount }} / signing {{ signingCount }} / end {{ endCount }}; vacío: {{ empty }}
    </span>
    <div class="demo-row" style="gap: 8px; flex-wrap: wrap">
      <LhButton size="small" @click="undo">Deshacer</LhButton>
      <LhButton size="small" @click="clear">Limpiar</LhButton>
      <LhButton size="small" @click="exportData">Exportar dataURL</LhButton>
      <LhButton size="small" @click="guideline = !guideline">Línea guía ({{ guideline }})</LhButton>
      <LhButton size="small" @click="eraser = !eraser">Goma de borrar ({{ eraser }})</LhButton>
      <LhButton size="small" @click="disabled = !disabled">Deshabilitado ({{ disabled }})</LhButton>
    </div>
    <div class="demo-row" style="gap: 8px; flex-wrap: wrap; align-items: center">
      <LhInput v-model="penColor" style="width: 130px" placeholder="Color del trazo (por ejemplo, #A63D40)" />
      <LhInput v-model="bgColor" style="width: 130px" placeholder="Color de fondo (por ejemplo, #F6F1EA)" />
      <LhInputNumber v-model="lineWidth" :min="1" :max="12" />
      <span class="demo-note">Grosor de línea {{ lineWidth }}</span>
      <LhInputNumber v-model="height" :min="80" :max="400" />
      <span class="demo-note">Altura {{ height }}</span>
    </div>
    <span v-if="dataUrl" class="demo-note">Longitud de dataURL {{ dataUrl.length }} (image/png)</span>
  </div>
</template>

<script>
export default {
  data: () => ({
    lineWidth: 3,
    penColor: '',
    bgColor: '',
    guideline: false,
    eraser: false,
    disabled: false,
    height: 200,
    startCount: 0,
    signingCount: 0,
    endCount: 0,
    empty: true,
    dataUrl: '',
  }),
  methods: {
    // El tipo union de $refs no incluye los métodos expuestos por el componente; se estrecha uniformemente antes de la invocación
    sigRef() {
      return this.$refs.sig
    },
    onStart() {
      this.startCount++
    },
    onSigning() {
      this.signingCount++
    },
    onEnd() {
      this.endCount++
      this.empty = this.sigRef().isEmpty()
    },
    undo() {
      this.sigRef().undo()
      this.empty = this.sigRef().isEmpty()
    },
    clear() {
      this.sigRef().clear()
      this.empty = this.sigRef().isEmpty()
    },
    exportData() {
      this.dataUrl = this.sigRef().toDataURL('image/png')
    },
  },
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## Dibujo y eventos

Los eventos pointer (que unifican ratón y táctil) se normalizan a puntos de coordenadas de lienzo con `toSignaturePoint`;
al moverse, `drawSmoothSegment` dibuja de forma incremental los segmentos adyacentes; al iniciar el trazo se emite `start`,
en cada punto del movimiento se emite `signing` (parámetro `{ x, y, t }`) y al levantar el trazo, `end`. Al soltar,
se redibuja el lienzo completo por instantáneas, de modo que los segmentos incrementales concuerdan con los de deshacer / redibujar:

```vue
<LhSignature :line-width="3" pen-color="#A63D40" @start="onStart" @end="onEnd" />
```

## Deshacer y limpiar

Los trazos se almacenan como instantáneas (`pushStroke`); tras `undo()` del último trazo, `redraw`
redibuja según la instantánea: limpiar la pantalla → rellenar el fondo → la línea guía → redibujar trazo a trazo; `clear()` vacía todo;
`isEmpty()` comprueba si está vacío (cuando no hay trazos, se muestra el texto del marcador de posición):

```vue
<LhSignature ref="sig" />
<LhButton @click="$refs.sig.undo()">Deshacer</LhButton>
<LhButton @click="$refs.sig.clear()">Limpiar</LhButton>
<LhButton @click="$refs.sig.toDataURL('image/png')">Exportar</LhButton>
```

## Línea guía / color de fondo / goma de borrar

`guideline` dibuja una línea discontinua de referencia (en los dos tercios inferiores del lienzo); `backgroundColor` rellena
la capa inferior del lienzo con un color sólido; `eraser` cambia al modo de borrado (los trazos se componen con `destination-out`,
borrando el trazado) y la raíz recibe el modificador `--eraser`.

## Props

| Propiedad | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| penColor | Color del trazo (si no se pasa, se aplica el token `--lh-text-primary`) | `string` | — |
| lineWidth | Grosor de línea en px | `number` | `3` |
| backgroundColor | Color de fondo del lienzo (si no se pasa, transparente) | `string` | — |
| disabled | Deshabilitar el dibujo (la raíz recibe `--disabled`) | `boolean` | `false` |
| guideline | Línea guía de referencia | `boolean` | `false` |
| height | Altura del lienzo en px (altura del contenedor raíz) | `number` | `200` |
| eraser | Modo goma de borrar (borra el trazado) | `boolean` | `false` |
| label | Nombre accesible (si no se pasa, se usa el texto predeterminado «Firma») | `string` | — |

## Eventos

| Evento | Descripción | Parámetro de callback |
| --- | --- | --- |
| start | Inicio del trazo (pointerdown) | — |
| signing | Dibujando (en cada punto del movimiento) | `point: { x, y, t? }` |
| end | Fin del trazo (pointerup / cancel) | — |

## Métodos (invocados con ref)

| Método | Descripción | Parámetros |
| --- | --- | --- |
| toDataURL | Exporta el dataURL de la imagen del lienzo | `type?: string`, `quality?: number` |
| clear | Vacía el lienzo (conserva el fondo / la línea guía) | — |
| undo | Deshace el último trazo | — |
| isEmpty | Si no hay trazos | — |

## Accesibilidad

El elemento raíz usa `role="img"` + `aria-label` (`label` puede sobrescribir el «Firma» predeterminado).
Cuando no hay trazos, se muestra el texto del marcador de posición `lh-signature__placeholder`; al deshabilitar, la raíz recibe
el modificador `lh-signature--disabled`.
