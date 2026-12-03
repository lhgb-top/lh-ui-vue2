# Autocompletado

Campo de entrada con sugerencias filtradas al escribir. El campo asume la semántica de combobox, el desplegable es un listbox y, al seleccionar, el label se rellena; navegación completa por teclado (flechas / Enter / ESC). Por defecto, el desplegable se monta en body (con posicionamiento fixed que sigue al campo).

<DemoBlock name="autocomplete" title="Autocompletado" :height="320">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <div class="demo-row" style="gap: 12px; flex-wrap: wrap">
      <LhAutocomplete
        v-model="value"
        :options="options"
        placeholder="Escribe una palabra clave (por defecto, cualquier coincidencia se muestra)"
        @select="onSelect"
      />
      <LhAutocomplete v-model="value" :options="options" disabled />
    </div>
    <div class="demo-row" style="gap: 12px; flex-wrap: wrap">
      <LhAutocomplete v-model="emptyValue" :options="[]">
        <template #empty>
          <span class="demo-note">Slot empty: no hay temas coincidentes</span>
        </template>
      </LhAutocomplete>
      <LhAutocomplete
        v-model="readonlyValue"
        :options="options"
        :open-on-focus="false"
        placeholder="No se abre al enfocar; filtra solo al escribir"
      />
    </div>
    <p class="demo-note">Valor actual: {{ value || '(sin entrada)' }}{{ selected }}</p>
  </div>
</template>

<script>
export default {
  data: () => ({
    value: '',
    selected: '',
    emptyValue: '',
    readonlyValue: '',
    options: [
      { label: 'Tinta china' },
      { label: 'Papel de arroz' },
      { label: 'Sello' },
      { label: 'Espacio en blanco' },
      { label: 'Pincel fino (deshabilitado)', disabled: true },
    ],
  }),
  methods: {
    onSelect(value) {
      this.selected = `, seleccionado: ${value}`
    },
  },
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## Props

| Propiedad | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| v-model / modelValue | Valor de entrada (doble enlace controlado; en Vue2 se usa la prop `modelValue` + el evento `input`) | `string` | `''` |
| options | Opciones de sugerencia (label es el texto mostrado y rellenado, value es el valor enviado; si se omite, es igual al label) | `LhAutocompleteOption[]` | `[]` |
| caseSensitive | Coincidencia sensible a mayúsculas y minúsculas | `boolean` | `false` |
| trim | Eliminar los espacios en blanco al inicio y al final de la consulta antes de coincidir | `boolean` | `true` |
| placeholder | Marcador de posición | `string` | `''` |
| disabled | Deshabilitar | `boolean` | `false` |
| openOnFocus | Abrir directamente el panel de sugerencias al enfocar | `boolean` | `true` |
| ariaLabel | Nombre de accesibilidad (si no se pasa, se toma del paquete de idioma autocomplete.label) | `string` | — |
| sx | Propiedad de diseño rápido sx | — | — |

## Eventos

| Evento | Descripción | Parámetro de callback |
| --- | --- | --- |
| input | Evento de doble enlace de v-model (se dispara al seleccionar/escribir) | `(value: string)` |
| change | Se dispara cuando cambia el valor | `(value: string)` |
| select | Se dispara al seleccionar una sugerencia | `(value: string \| number, option: LhAutocompleteOption)` |

## Slots

| Slot | Descripción |
| --- | --- |
| empty | Contenido personalizado cuando no hay coincidencias (por defecto, el paquete de idioma autocomplete.noMatch) |

## Métodos (ref)

| Método | Descripción |
| --- | --- |
| open() | Abrir el panel de sugerencias |
| close() | Cerrar el panel |

## Accesibilidad

- El campo usa `role="combobox"` + `aria-expanded` / `aria-controls` / `aria-activedescendant` (patrón combobox de APG, misma estructura que Select)
- Las opciones usan `role="option"` + `aria-selected`; los elementos deshabilitados, `aria-disabled="true"`
