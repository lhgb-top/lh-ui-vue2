# Conteneur de mise en page

Squelette de mise en page de page : l'ensemble `LhLayout` / `LhHeader` / `LhAside` / `LhMain` / `LhFooter` ; en présence d'un Aside, la disposition bascule automatiquement en vertical.

<DemoBlock name="layout" title="Mise en page" :height="260">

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
          aria-label="Navigation latérale"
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

| Propriété | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| direction | Direction de l'arrangement (vertical automatique en présence d'un Aside) | `'horizontal' \| 'vertical'` | `'horizontal'` |
| sx | Raccourci de mise en page sx | — | — |

## LayoutAside Props

| Propriété | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| width | Largeur de la barre latérale | `number \| string` | `200` |
| ariaLabel | Nom accessible (rôle landmark) | `string` | — |
| sx | Raccourci de mise en page sx | — | — |

::: tip
Header / Main / Footer n'assument que la sémantique et la mise en page : ils n'ont pas d'autres props que sx.
:::
