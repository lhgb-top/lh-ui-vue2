# Vacío

Marcador de posición para cuando no hay datos. El slot por defecto puede contener botones de acción y se puede pasar una URL de imagen que reemplace la ilustración predeterminada.

<DemoBlock name="empty" title="Estado vacío" :height="420">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col">
    <LhEmpty description="Todavía no hay registros de obras" />
    <LhEmpty>
      <template #default>
        <LhButton type="primary" @click="reload">Recargar</LhButton>
      </template>
    </LhEmpty>
    <p class="demo-note">Si no se pasa description, se toma el texto predeterminado del paquete de idioma; más abajo, un ejemplo con imagen personalizada.</p>
    <LhEmpty
      description="URL de imagen personalizada"
      image="data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='160'%20height='120'%3E%3Crect%20width='160'%20height='120'%20fill='%23e8e2d5'/%3E%3Cpath%20d='M0%2086%20Q40%2060%2080%2086%20T160%2086%20V120%20H0%20Z'%20fill='%23c9c2b2'/%3E%3Ctext%20x='50%'%20y='50'%20font-size='16'%20fill='%232b4c7c'%20text-anchor='middle'%20font-family='serif'%3E%E6%B0%B4%E5%A2%A8%E7%95%99%E7%99%BD%3C/text%3E%3C/svg%3E"
    />
  </div>
</template>

<script>
export default {
  methods: {
    reload() {
      alert('Demo: se dispara la recarga')
    },
  },
}
</script>
```
<!-- gen-demo-code:end -->

</DemoBlock>

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| description | Texto descriptivo del estado vacío (si no se pasa, toma empty.description del paquete de idioma) | `string` | — |
| image | URL de la imagen personalizada (sustituye a la ilustración inline predeterminada) | `string` | — |
| sx | Propiedades de layout abreviadas | — | — |

## Slots

Slot por defecto: área de acciones debajo de la descripción (por ejemplo, un botón de "Recargar").
