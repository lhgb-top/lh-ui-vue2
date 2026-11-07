# InputTag

Escribe texto y pulsa la tecla desencadenadora para crear etiquetas. Admite eliminación con ×, borrado de la última etiqueta con Backspace, y límite máximo y control de duplicados.

<DemoBlock name="input-tag" title="Entrada de etiquetas" :height="420">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px;">
    <div class="demo-row" style="gap: 12px; flex-wrap: wrap; align-items: flex-start;">
      <div style="width: 320px;">
        <p class="demo-note">Por defecto (Enter para enviar)</p>
        <LhInputTag v-model="tags" />
      </div>
      <div style="width: 320px;">
        <p class="demo-note">Disparador por coma, máximo 3</p>
        <LhInputTag v-model="tags2" trigger="comma" :max="3" />
      </div>
    </div>
    <div class="demo-row" style="gap: 12px; flex-wrap: wrap; align-items: flex-start;">
      <div style="width: 320px;">
        <p class="demo-note">Se permiten duplicados</p>
        <LhInputTag v-model="tags3" allow-duplicate placeholder="Las etiquetas duplicadas también se envían" />
      </div>
      <div style="width: 320px;">
        <p class="demo-note">Desactivado / solo lectura</p>
        <LhInputTag v-model="tags" disabled style="margin-bottom: 8px;" />
        <LhInputTag v-model="tags" readonly />
      </div>
    </div>
    <p class="demo-note">Etiquetas actuales: {{ tags.join(', ') || '(vacío)' }}; grupo coma: {{ tags2.join(', ') || '(vacío)' }}</p>
  </div>
</template>

<script>
export default {
  data() {
    return { tags: ['Tinta', 'Gongbi'], tags2: ['Colofón'], tags3: [] }
  },
}
</script>
```
<!-- gen-demo-code:end -->

</DemoBlock>

## Props

| Prop | Descripción | Tipo | Valor por defecto |
| --- | --- | --- | --- |
| value (v-model) | Lista de etiquetas | `string[]` | `[]` |
| trigger | Tecla que envía una etiqueta | `'enter' \| 'space' \| 'comma'` | `'enter'` |
| max | Límite de etiquetas (un número no positivo = ilimitado) | `number` | — |
| allowDuplicate | Permitir etiquetas duplicadas | `boolean` | `false` |
| disabled | Desactivado | `boolean` | `false` |
| readonly | Solo lectura (sin crear etiquetas, sin teclas de borrado, sin renderizar el campo) | `boolean` | `false` |
| placeholder | Texto del marcador de posición | `string` | Mensaje de idioma |
| sx | Propiedades de diseño abreviado sx | — | — |

## Events

| Event | Descripción | Argumentos |
| --- | --- | --- |
| input | v-model (semántica Vue 2) | `(tags: string[])` |
| change | El conjunto de etiquetas cambió | `(tags: string[])` |
| insert-reject | Envío rechazado (vacío / duplicado / máximo alcanzado); permite a la UI decidir si notificar | `(reason: 'empty' \| 'duplicate' \| 'max')` |

## Convenciones de interacción

- Backspace: elimina la última etiqueta cuando el campo está vacío (se ignora en readonly / disabled)
- La entrada se recorta (trim) antes de enviarla; una cadena vacía tras el recorte no crea etiqueta
