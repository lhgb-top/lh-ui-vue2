# Result

Componente de nivel página para retroalimentar el resultado de una operación. Admite cuatro estados — success / warning / info / error —, cada uno con su icono y color temático, además de título, subtítulo y una zona de acción `extra`.

<DemoBlock name="result" title="Resultado" :height="420">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col">
    <div class="demo-row" style="gap: 24px; align-items: flex-start; flex-wrap: wrap;">
      <LhResult status="success" title="Enviado con éxito" subtitle="Se espera la revisión en un plazo de dos horas" />
      <LhResult status="warning" title="Atención" subtitle="Saldo insuficiente, recarga primero" />
      <LhResult status="error" title="Error en el envío" subtitle="Error de red, reinténtalo más tarde">
        <template #extra>
          <LhButton type="primary" @click="retry">Reintentar</LhButton>
        </template>
      </LhResult>
      <LhResult status="info" title="Aviso" subtitle="Puedes solicitar la verificación tras completar tu perfil" />
    </div>
    <p class="demo-note">Cuatro estados (success / warning / info / error) y la zona de acción extra.</p>
  </div>
</template>

<script>
export default {
  methods: {
    retry() {
      alert('Demo: activar reintentar')
    },
  },
}
</script>
```
<!-- gen-demo-code:end -->

</DemoBlock>

## Props

| Prop | Descripción | Tipo | Valor por defecto |
| --- | --- | --- | --- |
| status | Estado del resultado (determina icono y colores) | `'success' \| 'warning' \| 'info' \| 'error'` | `'info'` |
| title | Título | `string` | — |
| subtitle | Subtítulo | `string` | — |
| icon | Nombre de icono personalizado (sustituye al predeterminado del estado, p. ej. `'refresh'`) | `string` | — |
| sx | Propiedades de diseño abreviado sx | — | — |

## Slots

| Slot | Descripción |
| --- | --- |
| icon | Zona visual personalizada (sustituye al icono) |
| title | Contenido del título (prevalece sobre la prop title) |
| subtitle | Contenido del subtítulo (prevalece sobre la prop subtitle) |
| extra | Zona de acción bajo el título (p. ej. botón «Volver») |

## Accesibilidad

El elemento raíz lleva `role="status"` y la zona del icono `aria-hidden="true"`, de modo que los lectores de pantalla anuncian el estado del resultado.
