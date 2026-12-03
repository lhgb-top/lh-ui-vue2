# Enlace

Enlace de texto: color semántico, estilo de subrayado y estado deshabilitado, con posiciones para iconos de prefijo y sufijo. Al deshabilitar, se renderiza como `span` y no navega; los lectores de pantalla siguen anunciando «enlace», pero queda claramente como no disponible.

<DemoBlock name="link" title="Enlace" :height="200">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <div class="demo-row" style="gap: 16px; flex-wrap: wrap">
      <LhLink href="https://www.lhgb.top" target="_blank">Enlace predeterminado</LhLink>
      <LhLink type="primary" href="https://www.lhgb.top" target="_blank">Enlace principal</LhLink>
      <LhLink type="success">Éxito</LhLink>
      <LhLink type="warning">Advertencia</LhLink>
      <LhLink type="danger" underline="always">Subrayado permanente</LhLink>
      <LhLink type="info" underline="none">Sin subrayado</LhLink>
    </div>
    <div class="demo-row" style="gap: 16px; flex-wrap: wrap">
      <LhLink disabled>Enlace deshabilitado (no responde a los clics)</LhLink>
      <LhLink href="https://www.lhgb.top" @click.prevent="onClicked">
        <template #prefix>→</template>
        Posiciones de iconos de prefijo y sufijo
        <template #suffix>←</template>
      </LhLink>
    </div>
    <p class="demo-note">
      {{ clicked ? 'Navegación predeterminada interceptada; el evento click se ha disparado' : 'Pulsa «Posiciones de iconos de prefijo y sufijo» para disparar click (navegación predeterminada bloqueada)' }}
    </p>
  </div>
</template>

<script>
export default {
  data: () => ({
    clicked: false,
  }),
  methods: {
    onClicked() {
      this.clicked = true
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
| href | Dirección del enlace (con disabled no se renderiza el href) | `string` | — |
| target | Ventana de destino (por ejemplo, `_blank`) | `string` | — |
| type | Tipo semántico | `'default' \| 'primary' \| 'success' \| 'warning' \| 'danger' \| 'info'` | `'default'` |
| underline | Estilo del subrayado: `always` / `hover` / `none` | `'always' \| 'hover' \| 'none'` | `'hover'` |
| disabled | Deshabilitar: se renderiza como span y no navega | `boolean` | `false` |
| current | Marcador de página actual / posición actual (genera `aria-current`) | `true \| 'page' \| 'location'` | — |
| sx | Propiedad de diseño rápido sx | — | — |

## Eventos

| Evento | Descripción | Parámetro de callback |
| --- | --- | --- |
| click | Se dispara al pulsar el enlace (no se dispara si está deshabilitado) | `(event: MouseEvent)` |

## Slots

| Slot | Descripción |
| --- | --- |
| default | Texto del enlace |
| prefix | Posición del icono de prefijo |
| suffix | Posición del icono de sufijo |

## Accesibilidad

- Al deshabilitar, se genera `aria-disabled="true"` y se conserva `role="link"`
- Si current tiene valor, se genera `aria-current` (escenarios como la página actual en las rutas de migas de pan)
