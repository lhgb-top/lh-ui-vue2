# Búsqueda

Campo de búsqueda: una envoltura con semántica de búsqueda sobre input (forma + tecla de búsqueda + cancelar). Disparo con antirrebote (varias entradas dentro de la ventana
se combinan en un solo `update:modelValue`), detección de la tecla de búsqueda (Enter / confirm-type en los miniprogramas);
la clase, y la visibilidad del borrado consumen por completo la lógica pura de `@lh-ui/share/core/search`.

<DemoBlock name="search" title="Campo de búsqueda (reescritura con antirrebote + envío con Enter + cancelar)" :height="180">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <LhSearch v-model="value" placeholder="Escribe una palabra clave" @search="onSearch" @clear="onClear"></LhSearch>
    <LhSearch v-model="value2" shape="square" cancel-text="Cancelar" @cancel="onCancel"></LhSearch>
    <p class="demo-note">
      Valor actual: {{ value || value2 ? value + ' / ' + value2 : '(vacío)' }} | Enviado {{ times }} veces: {{ last || 'aún no enviado' }}
    </p>
  </div>
</template>

<script>
export default {
  data: () => ({
    value: '',
    value2: 'Pintalabios',
    times: 0,
    last: '',
  }),
  methods: {
    onSearch(v) {
      this.times += 1
      this.last = 'Se ha enviado «' + v + '»'
    },
    onClear() {
      this.last = 'Borrado'
    },
    onCancel() {
      this.last = 'Se ha pulsado cancelar'
    },
  },
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## Deshabilitar y solo lectura

Deshabilitado no permite interacción; solo lectura se puede enfocar, pero no escribir (el botón de borrado no se muestra en ninguna de las dos formas).

```vue
<LhSearch model-value="Palabra fija" disabled />
<LhSearch model-value="Palabra de solo lectura" readonly />
```

## Props

| Propiedad | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| modelValue | Palabra de búsqueda (controlado, v-model) | `string` | `''` |
| placeholder | Texto del marcador de posición | `string` | `''` |
| shape | Forma | `"round" \| "square"` | `'round'` |
| clearable | Mostrar el botón de borrado cuando hay un valor | `boolean` | `true` |
| disabled | Deshabilitar | `boolean` | `false` |
| readonly | Solo lectura (se puede enfocar, pero no escribir) | `boolean` | `false` |
| maxLength | Longitud máxima de la entrada | `number` | — |
| cancelText | Texto del botón de cancelar (no pasado / cadena vacía = no se renderiza) | `string` | — |
| ariaLabel | Nombre de accesibilidad (si no se pasa, usa el marcador de posición / el valor por defecto) | `string` | — |
| sx | Propiedad de diseño rápido sx | `LhSxProps` | — |

## Eventos

| Evento | Descripción | Payload |
| --- | --- | --- |
| update:modelValue | Cambio de la palabra de búsqueda (callback combinado con antirrebote; ruta de reescritura de v-model) | `value: string` |
| search | Envío de la búsqueda (tecla Enter / tecla de búsqueda del miniprograma) | `value: string` |
| cancel | Clic en el botón de cancelar | — |
| clear | Clic en el botón de borrado (tras borrar, se reescribe la cadena vacía) | — |
| focus | Enfoque | — |
| blur | Pérdida de enfoque (antes de perderlo, se vacía el valor pendiente del antirrebote) | — |

## Slots

| Slot | Descripción |
| --- | --- |
| prefix | Zona de prefijo (icono de búsqueda ⌕ por defecto) |

## Accesibilidad

Si no se pasa `ariaLabel` en el nodo raíz, se aplica la reserva `ariaLabel > placeholder > valor`;
el botón de borrado lleva su propio `aria-label="Borrar"`.

## Diferencias entre plataformas

- web (tres extremos): envío con Enter + reescritura con antirrebote; uniapp / wxapp / alipay usan el `confirm-type="search"`
  + `bindconfirm` del input nativo, mapeado al evento `search`
- en estado solo lectura / deshabilitado, los tres miniprogramas tampoco muestran el botón de borrado (derivación con funciones puras, consistente)
