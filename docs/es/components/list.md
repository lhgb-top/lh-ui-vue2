# Lista

Lista con carga infinita al llegar al fondo: la detección de fin de lista y la máquina de estados (idle → loading → finished / error) consumen por completo
`@lh-ui/share/core/list`; el contenedor de desplazamiento se detecta automáticamente (el ancestro desplazable más cercano; si no lo hay, window),
con limitación (throttle) mediante rAF comprobando fotograma a fotograma. El indicador de loading reutiliza el componente spinner.

<DemoBlock name="list" title="Carga al llegar al fondo (con reintentos tras fallo y estado vacío)" :height="320">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <div class="list-demo-scroll">
      <LhList
        :loading="loading"
        :finished="finished"
        :error="error"
        empty-text="No hay pedidos"
        @load="onLoad"
        @update:error="error = $event"
      >
        <div v-for="item in items" :key="item" class="list-demo-item">Pedido {{ item }}</div>
      </LhList>
    </div>
    <p class="demo-note">Cargados {{ items.length }} elementos (8 por página, 20 en total; la primera vez que se llega al fondo se simula un fallo y se puede reintentar)</p>
  </div>
</template>

<script>
export default {
  data: () => ({
    items: [],
    loading: false,
    finished: false,
    error: false,
    attempts: 0,
  }),
  methods: {
    onLoad() {
      this.attempts += 1
      if (this.attempts === 1) {
        this.error = true
        return
      }
      this.loading = true
      setTimeout(() => {
        for (let i = 0; i < 8; i += 1) this.items.push(this.items.length + 1)
        this.loading = false
        if (this.items.length >= 20) this.finished = true
      }, 600)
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
| loading | Cargando (se pondrá a true antes de pedir los datos y a false al terminar) | `boolean` | `false` |
| finished | No hay más elementos (en el pie se renderiza el texto del paquete de idioma o el slot finished) | `boolean` | `false` |
| error | Fallo de carga (en el pie se renderiza la entrada de reintento) | `boolean` | `false` |
| offset | Anticipación del toque en el fondo en px | `number` | `100` |
| immediateCheck | Ejecutar una comprobación de fin de lista justo después del montaje | `boolean` | `true` |
| emptyText | Texto del estado vacío (se renderiza cuando está finished y no hay contenido) | `string` | — |
| ariaLabel | Nombre de accesibilidad | `string` | — |
| sx | Propiedad de diseño rápido sx | — | — |

## Eventos

| Evento | Descripción | Parámetro de callback |
| --- | --- | --- |
| load | Fin de lista alcanzado (el usuario debe modificar loading / finished tras pedir los datos) | `()` |
| update:error | Reescritura al pulsar reintento (error controlado se pone a false) | `(value: boolean)` |

## Slots

| Slot | Descripción |
| --- | --- |
| default | Contenido de la lista |
| loading | Indicador de carga (spinner por defecto) |
| finished | Texto de «no hay más elementos» (por defecto, el paquete de idioma `list.finished`) |
| error | Zona de error (por defecto, la entrada de reintento «Carga fallida, pulsa para reintentar») |
| empty | Estado vacío (por defecto, renderiza emptyText) |

## Accesibilidad

- El elemento raíz refleja la carga con `aria-busy`; el nombre accesible se toma de `ariaLabel`
