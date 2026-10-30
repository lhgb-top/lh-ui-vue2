# Avatar

Presentación de avatares. Tres formas — imagen, icono y texto — con degradación por prioridad: si `src` falla, se recurre a `icon` y, después, a la primera letra de `text`.

<DemoBlock name="avatar" title="Avatar" :height="240">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col">
    <div class="demo-row" style="gap: 24px; flex-wrap: wrap">
      <LhAvatar :src="src" alt="Detalle de Viaje por las montañas y los arroyos" />
      <LhAvatar :src="src" shape="square" />
      <LhAvatar text="Fan Kuan" />
      <LhAvatar icon="lh-icon-user" />
      <LhAvatar text="Song del Norte" shape="square" size="large" />
      <LhAvatar text="Guo" size="small" />
      <LhAvatar text="Personalizado" :size="64" fit="cover" />
    </div>
    <p class="demo-note">Si la imagen no carga, degrada a alt / icono / texto</p>
    <div class="demo-row" style="gap: 24px; flex-wrap: wrap">
      <LhAvatar src="https://placeholder.lhgb.top/broken.png" alt="Carga fallida" />
      <LhAvatar src="https://placeholder.lhgb.top/broken.png" icon="lh-icon-user" alt="Icono de respaldo" />
    </div>
  </div>
</template>

<script>
export default {
  data: () => ({
    src: 'data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20width=%2764%27%20height=%2764%27%3E%3Crect%20width=%2764%27%20height=%2764%27%20fill=%27%23e8e2d5%27/%3E%3Cpath%20d=%27M0%2046%20Q16%2032%2032%2046%20T64%2046%20V64%20H0%20Z%27%20fill=%27%23c9c2b2%27/%3E%3Ctext%20x=%2750%%27%20y=%2726%27%20font-size=%2726%27%20fill=%27%232b4c7c%27%20text-anchor=%27middle%27%20font-family=%27serif%27%3E%E5%B1%B1%3C/text%3E%3C/svg%3E',
  }),
}
</script>
```
<!-- gen-demo-code:end -->

</DemoBlock>

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| src | URL de la imagen; si está vacía, degrada sucesivamente a icono y texto | `string` | — |
| alt | Texto alternativo cuando la imagen no carga; también sirve como alt | `string` | — |
| icon | Clase del icono (se muestra si src está vacío o no carga) | `string` | — |
| text | Contenido del avatar de texto (si faltan src e icono, se muestra la primera letra) | `string` | — |
| shape | Forma del avatar | `'circle' \| 'square'` | `'circle'` |
| size | Tamaño del avatar | `'small' \| 'default' \| 'large' \| number` | `'default'` |
| fit | Modo de ajuste de la imagen | `'fill' \| 'contain' \| 'cover' \| 'none' \| 'scale-down'` | `'cover'` |
| sx | Propiedades de layout abreviadas | — | — |
