# Panel flotante

Panel flotante fijo en la parte inferior, con ajuste por niveles de anclaje (la geometría de los anclajes y el cálculo del ajuste se encuentran en
`@lh-ui/share/core/floating-panel`); la clase raíz es `lh-floating-panel`
y los estilos provienen de share `styles/floating-panel`.

<DemoBlock name="floating-panel" title="Panel flotante (ajuste por anclaje / nivel controlado / contenido arrastrable / área segura)">
<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px; max-width: 480px">
    <div class="demo-row" style="gap: 8px; flex-wrap: wrap">
      <LhButton size="small" @click="anchorIndex = 0">Nivel más bajo</LhButton>
      <LhButton size="small" @click="anchorIndex = 1">Nivel medio</LhButton>
      <LhButton size="small" @click="anchorIndex = 2">Nivel más alto</LhButton>
      <LhButton size="small" @click="contentDraggable = !contentDraggable">Contenido arrastrable ({{ contentDraggable }})</LhButton>
    </div>
    <div class="demo-row" style="gap: 8px; flex-wrap: wrap">
      <LhButton size="small" @click="safeArea = !safeArea">Relleno de área segura ({{ safeArea }})</LhButton>
      <LhButton size="small" @click="disabled = !disabled">Deshabilitado ({{ disabled }})</LhButton>
    </div>
    <span class="demo-note">
      Nivel: {{ anchorIndex }} / Altura en tiempo real: {{ height }}px (anchors: 60px / 40% / 80% de la altura de la ventanilla)
    </span>
    <LhFloatingPanel
      :anchors="anchors"
      :model-value.sync="anchorIndex"
      :content-draggable="contentDraggable"
      :safe-area-inset-bottom="safeArea"
      :disabled="disabled"
      label="Panel de filtros"
      @change="onChange"
      @height-change="onHeightChange"
    >
      <div style="padding: 12px; display: flex; flex-direction: column; gap: 12px">
        <p class="demo-note" style="margin: 0">Arrastra la manija de la cabecera o el área de contenido para cambiar la altura del panel; al soltar, se ajusta al anclaje más cercano.</p>
        <p class="demo-note" style="margin: 0">El slot con nombre de cabecera permite personalizar la manija; con contentDraggable=false, solo se puede arrastrar la cabecera.</p>
      </div>
    </LhFloatingPanel>
  </div>
</template>

<script>
export default {
  data: () => ({
    anchors: [60, '40%', '80%'],
    anchorIndex: 1,
    contentDraggable: true,
    safeArea: true,
    disabled: false,
    height: 0,
  }),
  methods: {
    onChange(index) {
      this.anchorIndex = index
    },
    onHeightChange(height) {
      this.height = Math.round(height)
    },
  },
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## Anclajes y ajuste

`anchors` es un arreglo de alturas: un valor numérico = px; una cadena de la forma `'40%'` = porcentaje de la altura de la ventanilla;
internamente se normalizan a px ascendentes (`normalizeAnchors`). Al arrastrar la manija de la cabecera, la altura
sigue la mano con `computeDragHeight` (con `--dragging` se desactiva la transición de altura); al soltar,
`resolveSnapIndex` ajusta al anclaje más cercano y emite `change` / `update:modelValue`:

```vue
<LhFloatingPanel :anchors="[60, '40%', '80%']" @change="onChange" />
```

## Nivel controlado

`modelValue` es el índice del nivel de ajuste actual (desde 0, en orden ascendente de anclajes); lo controlado tiene prioridad:
el avance externo sobrescribe el nivel interno y la confirmación del arrastre solo emite el evento (veredicto de reflujo `.sync`):

```vue
<LhFloatingPanel :anchors="[60, '40%']" :model-value.sync="index" />
```

## Zona de arrastre y área segura

`contentDraggable` (`true` por defecto) habilita el arrastre del área de contenido; con `false`, solo se puede arrastrar
la manija de la cabecera; `safeAreaInsetBottom` (`true` por defecto) añade un relleno inferior de área segura
(modificador `--safe-area`); `disabled` deshabilita el arrastre (modificador `--disabled`).
El slot con nombre de cabecera `header` renderiza por defecto la barra manija `__handle` y se puede personalizar.

## Props

| Propiedad | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| anchors | Arreglo de alturas de ajuste (valores numéricos en px o cadenas de `'porcentaje'`) | `(number \| string)[]` | `[60, '40%']` |
| modelValue | Índice del nivel de ajuste actual (controlado; si no se pasa, el nivel más alto por defecto) | `number` | — |
| contentDraggable | El área de contenido se puede arrastrar (con false, solo la cabecera) | `boolean` | `true` |
| safeAreaInsetBottom | Relleno del área segura inferior | `boolean` | `true` |
| disabled | Deshabilitar el arrastre | `boolean` | `false` |
| label | Nombre accesible (si no se pasa, se usa el predeterminado «Panel flotante, nivel i/N») | `string` | — |

## Eventos

| Evento | Descripción | Parámetro de callback |
| --- | --- | --- |
| update:modelValue | Cambio de nivel (`.sync` controlado) | `anchorIndex: number` |
| change | Cambio del nivel de ajuste | `anchorIndex: number` |
| heightChange | Cambio de la altura del panel (arrastre con la mano / acoplamiento del ajuste) | `height: number` |

## Slots

| Slot | Descripción |
| --- | --- |
| header | Zona de la manija de la cabecera (renderiza por defecto la barra indicadora `lh-floating-panel__handle`) |
| default | Contenido del panel |

## Accesibilidad

El elemento raíz usa `role="region"` + `aria-label` (`getFloatingPanelAria` genera
«Panel flotante, nivel i/N»; `label` puede sobrescribirlo).
