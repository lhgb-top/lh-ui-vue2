# Spinner (indicador giratorio)

Icono giratorio ligero de carga. `size` ofrece tres tamaños predefinidos o un número personalizado; si no se pasa `color`, hereda `currentColor`.

<DemoBlock name="spinner" title="Indicador giratorio" :height="200">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col">
    <div class="demo-row" style="gap: 48px; flex-wrap: wrap">
      <div class="demo-col" style="align-items: center; gap: 8px">
        <LhSpinner size="small" />
        <span class="demo-note">small</span>
      </div>
      <div class="demo-col" style="align-items: center; gap: 8px">
        <LhSpinner />
        <span class="demo-note">default</span>
      </div>
      <div class="demo-col" style="align-items: center; gap: 8px">
        <LhSpinner size="large" />
        <span class="demo-note">large</span>
      </div>
      <div class="demo-col" style="align-items: center; gap: 8px">
        <LhSpinner :size="56" color="var(--lh-primary-color)" />
        <span class="demo-note">size=56 personalizado + color</span>
      </div>
    </div>
  </div>
</template>
```
<!-- gen-demo-code:end -->

</DemoBlock>

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| size | Tamaño | `'small' \| 'default' \| 'large' \| number` | `'default'` |
| color | Color de rotación (valor CSS color; si no se pasa, hereda currentColor) | `string` | — |
| sx | Prop abreviada de maquetación | — | — |
