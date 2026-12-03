# Texto

Texto tipográfico: nivel (h1~h6 / p / caption), color semántico y modificadores booleanos, omisión multilínea y botón de copia. El nivel determina la etiqueta de renderizado (caption se renderiza como span, como texto pequeño en línea).

<DemoBlock name="text" title="Texto" :height="360">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px; max-width: 640px">
    <div class="demo-row" style="gap: 16px; flex-wrap: wrap; align-items: baseline">
      <LhText level="h1">Título 1</LhText>
      <LhText level="h3">Título 3</LhText>
      <LhText level="caption">Texto pequeño de apoyo</LhText>
    </div>
    <div class="demo-row" style="gap: 16px; flex-wrap: wrap; align-items: baseline">
      <LhText type="secondary">Texto secundario</LhText>
      <LhText type="success">Éxito</LhText>
      <LhText type="warning">Advertencia</LhText>
      <LhText type="danger">Peligro</LhText>
    </div>
    <div class="demo-row" style="gap: 16px; flex-wrap: wrap; align-items: baseline">
      <LhText strong>Negrita</LhText>
      <LhText italic>Cursiva</LhText>
      <LhText underline>Subrayado</LhText>
      <LhText mark>Resaltado</LhText>
      <LhText code>code</LhText>
      <LhText disabled>Deshabilitado</LhText>
    </div>
    <div class="demo-row" style="flex-direction: column; gap: 8px; align-items: stretch">
      <LhText :ellipsis="2">
        Omisión multilínea: la pintura a tinta distingue «cinco tonos de tinta»; sobre una hoja de papel de arroz,
        los tonos oscuro, denso, medio, claro y pálido se extienden capa a capa; la montaña tiene estructura,
        el agua tiene ritmo, y el espacio en blanco también es pintura: este párrafo,
        si supera las dos líneas, se corta automáticamente y termina con puntos suspensivos.
      </LhText>
      <LhText copyable>Pulsa el botón de la derecha para copiar este texto</LhText>
    </div>
  </div>
</template>

<script>
export default {
  data: () => ({}),
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## Props

| Propiedad | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| level | Nivel del título y forma del párrafo: h1~h6 títulos, p texto del cuerpo, caption texto pequeño en línea | `'h1' \| 'h2' \| 'h3' \| 'h4' \| 'h5' \| 'h6' \| 'p' \| 'caption'` | `'p'` |
| type | Color semántico: default normal, secondary secundario, el resto, colores de estado | `'default' \| 'secondary' \| 'success' \| 'warning' \| 'danger'` | `'default'` |
| strong / italic / underline / mark / code | Negrita / cursiva / subrayado / resaltado / estilo de código | `boolean` | `false` |
| ellipsis | Omisión: `true`, omisión en una línea; un número corta según el número de líneas (límite 10) | `boolean \| number` | `false` |
| copyable | Añade un botón de copia; al pulsarlo, escribe en el portapapeles y alterna brevemente a «Copiado» | `boolean` | `false` |
| copyLabel | Nombre de accesibilidad del botón de copia (si no se pasa, paquete de idioma text.copy / text.copied) | `string` | — |
| disabled | Deshabilitar: texto atenuado, sin copia | `boolean` | `false` |
| tag | Etiqueta de renderizado personalizada (por defecto, según level) | `string` | — |
| sx | Propiedad de diseño rápido sx | — | — |

## Eventos

| Evento | Descripción | Parámetro de callback |
| --- | --- | --- |
| copy | Se dispara al pulsar el botón de copia | `(text: string)` |

## Slots

| Slot | Descripción |
| --- | --- |
| default | Contenido del texto (al copiar se toma su textContent) |

## Accesibilidad

- Con copyable, se genera `aria-labelledby` que asocia el botón de copia y el texto entra en el nombre accesible
