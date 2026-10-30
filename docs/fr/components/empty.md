# Vide

Affichage de substitution en l'absence de données. Le slot par défaut peut accueillir des boutons d'action ; une adresse d'image peut remplacer l'illustration par défaut.

<DemoBlock name="empty" title="Vide" :height="420">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col">
    <LhEmpty description="Aucun enregistrement de peinture" />
    <LhEmpty>
      <template #default>
        <LhButton type="primary" @click="reload">Recharger</LhButton>
      </template>
    </LhEmpty>
    <p class="demo-note">En l'absence de description, le texte par défaut du pack de langue est utilisé ; ci-dessous, un exemple d'image personnalisée.</p>
    <LhEmpty
      description="Adresse d'image personnalisée"
      image="data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='160'%20height='120'%3E%3Crect%20width='160'%20height='120'%20fill='%23e8e2d5'/%3E%3Cpath%20d='M0%2086%20Q40%2060%2080%2086%20T160%2086%20V120%20H0%20Z'%20fill='%23c9c2b2'/%3E%3Ctext%20x='50%'%20y='50'%20font-size='16'%20fill='%232b4c7c'%20text-anchor='middle'%20font-family='serif'%3E%E6%B0%B4%E5%A2%A8%E7%95%99%E7%99%BD%3C/text%3E%3C/svg%3E"
    />
  </div>
</template>

<script>
export default {
  methods: {
    reload() {
      alert('Démo : déclenchement du rechargement')
    },
  },
}
</script>
```
<!-- gen-demo-code:end -->

</DemoBlock>

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| description | Texte descriptif de l'état vide (en l'absence de valeur, c'est empty.description du pack de langue qui est utilisé) | `string` | — |
| image | URL d'image personnalisée (remplace l'illustration en ligne par défaut) | `string` | — |
| sx | Raccourci de mise en page sx | — | — |

## Slots

Slot par défaut : zone d'actions sous la description (par exemple le bouton « Recharger »).
