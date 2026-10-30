# Contenedor de diseño

Esqueleto de diseño de página: las cinco piezas `LhLayout` / `LhHeader` / `LhAside` / `LhMain` / `LhFooter`; cuando se incluye un Aside, la disposición pasa automáticamente a vertical.

<DemoBlock name="layout" title="Diseño" :height="260">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div style="height: 200px; border: 1px solid var(--lh-border-color); border-radius: 6px; overflow: hidden">
    <LhLayout>
      <LhLayoutHeader style="background: var(--lh-primary-color); color: #fff; padding: 0 16px; line-height: 56px">
        Header
      </LhLayoutHeader>
      <LhLayout direction="horizontal">
        <LhLayoutAside
          :width="160"
          aria-label="Navegación lateral"
          style="background: var(--lh-fill-color, #f0ebe2); padding: 16px"
        >
          Aside
        </LhLayoutAside>
        <LhLayoutMain style="background: var(--lh-bg-color); padding: 16px">Main</LhLayoutMain>
      </LhLayout>
      <LhLayoutFooter style="background: var(--lh-fill-color, #f0ebe2); padding: 0 16px; line-height: 48px">
        Footer
      </LhLayoutFooter>
    </LhLayout>
  </div>
</template>
```
<!-- gen-demo-code:end -->

</DemoBlock>

## Layout Props

| Propiedad | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| direction | Dirección de la disposición (vertical automático cuando incluye un Aside) | `'horizontal' \| 'vertical'` | `'horizontal'` |
| sx | Propiedad de diseño rápido sx | — | — |

## LayoutAside Props

| Propiedad | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| width | Ancho de la barra lateral | `number \| string` | `200` |
| ariaLabel | Nombre de accesibilidad (denominación del landmark) | `string` | — |
| sx | Propiedad de diseño rápido sx | — | — |

::: tip
Header / Main / Footer solo asumen la semántica y la disposición; aparte de sx no tienen props adicionales.
:::
