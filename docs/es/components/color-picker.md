# ColorPicker

Haz clic en el desencadenador para abrir el panel de color: una placa de saturación/valor, un control de tono, un control de opacidad, una entrada hexadecimal y una paleta de colores predefinidos, con dos formatos de salida hex y rgb.

<DemoBlock name="color-picker" title="Selector de color" :height="420">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px;">
    <div class="demo-row" style="gap: 12px; flex-wrap: wrap;">
      <LhColorPicker v-model="color" />
      <LhColorPicker v-model="color" format="rgb" />
      <LhColorPicker v-model="color" size="small" />
      <LhColorPicker v-model="color" size="large" />
    </div>
    <div class="demo-row" style="gap: 12px; flex-wrap: wrap;">
      <LhColorPicker v-model="color" :show-alpha="false" />
      <LhColorPicker v-model="color" disabled />
      <LhColorPicker v-model="empty" />
    </div>
    <LhColorPicker v-model="color" :predefine="predefine" />
    <p class="demo-note">Color actual: {{ color || '(vacío)' }}; el panel se cierra automáticamente tras elegir un color predefinido.</p>
  </div>
</template>

<script>
export default {
  data() {
    return {
      color: '#2B4C7C',
      empty: '',
      predefine: ['#3A7D5A', '#A63D40', '#B8860B', '#2C2C2C', '#FAF6F0'],
    }
  },
}
</script>
```
<!-- gen-demo-code:end -->

</DemoBlock>

## Props

| Prop | Descripción | Tipo | Valor por defecto |
| --- | --- | --- | --- |
| value (v-model) | Valor del color (cadena hex / `rgb()` / `rgba()`) | `string` | — |
| format | Formato de salida (hex produce `#rrggbbaa` de 8 dígitos cuando a<1) | `'hex' \| 'rgb'` | `'hex'` |
| size | Tamaño | `'small' \| 'medium' \| 'large'` | `'medium'` |
| disabled | Desactivado | `boolean` | `false` |
| showAlpha | Mostrar el control de opacidad | `boolean` | `true` |
| predefine | Lista de colores predefinidos | `string[]` | — |
| teleportTarget | Destino de montaje del popup (Vue 2 no tiene Teleport) | `string \| HTMLElement` | `'body'` |
| sx | Propiedades de diseño abreviado sx | — | — |

## Events

| Event | Descripción | Argumentos |
| --- | --- | --- |
| input | v-model (semántica Vue 2) | `(value: string)` |
| change | El color cambió | `(value: string)` |

## Convenciones de interacción y precisión

- Arrastrar la placa / los controles de tono y opacidad envía el v-model en tiempo real; el panel se cierra automáticamente tras hacer clic en un color predefinido
- La entrada hex / rgb y los colores predefinidos se confirman a partir del valor analizado; las rutas por controles pasan por el estado intermedio HSV, con una pérdida de cuantización de 1 unidad en los canales (redondeo del tono y cuantización a dos decimales de s/v — semántica establecida del core)
- El desencadenador solo refleja el valor enlazado; una cadena no válida cae al texto provisional y se marca como vacía
- Teclado: Enter / Espacio abre el panel, Escape lo cierra; hacer clic fuera lo cierra

## Accesibilidad

El desencadenador es `role="button"` + `aria-haspopup="dialog"`, el panel aparece como `dialog`, y los controles de tono / opacidad llevan `role="slider"` con `aria-valuenow`.
