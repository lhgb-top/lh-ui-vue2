# Lien

Lien textuel : couleurs sémantiques, formes de soulignement et état désactivé, avec emplacement d'icône de préfixe / suffixe. À l'état désactivé, le rendu est un `span` sans navigation ; le lecteur d'écran annonce toujours « lien » mais précise qu'il n'est pas utilisable.

<DemoBlock name="link" title="Lien" :height="200">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <div class="demo-row" style="gap: 16px; flex-wrap: wrap">
      <LhLink href="https://www.lhgb.top" target="_blank">Lien par défaut</LhLink>
      <LhLink type="primary" href="https://www.lhgb.top" target="_blank">Lien principal</LhLink>
      <LhLink type="success">Succès</LhLink>
      <LhLink type="warning">Avertissement</LhLink>
      <LhLink type="danger" underline="always">Soulignement permanent</LhLink>
      <LhLink type="info" underline="none">Sans soulignement</LhLink>
    </div>
    <div class="demo-row" style="gap: 16px; flex-wrap: wrap">
      <LhLink disabled>Lien désactivé (ne répond pas au clic)</LhLink>
      <LhLink href="https://www.lhgb.top" @click.prevent="onClicked">
        <template #prefix>→</template>
        Emplacement d'icône préfixe / suffixe
        <template #suffix>←</template>
      </LhLink>
    </div>
    <p class="demo-note">
      {{ clicked ? 'La navigation par défaut a été interceptée, l\'événement click a été déclenché' : 'Cliquez sur « Emplacement d\'icône préfixe / suffixe » pour déclencher click (navigation par défaut bloquée)' }}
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

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| href | Adresse du lien (href non rendu lorsque disabled) | `string` | — |
| target | Fenêtre cible (par ex. `_blank`) | `string` | — |
| type | Type sémantique | `'default' \| 'primary' \| 'success' \| 'warning' \| 'danger' \| 'info'` | `'default'` |
| underline | Forme du soulignement : `always` / `hover` / `none` | `'always' \| 'hover' \| 'none'` | `'hover'` |
| disabled | Désactivé : rendu en span, sans navigation | `boolean` | `false` |
| current | Marqueur de page actuelle / position actuelle (émet `aria-current`) | `true \| 'page' \| 'location'` | — |
| sx | Mise en page rapide via sx | — | — |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| click | Déclenché au clic sur le lien (pas lors d'un désactivé) | `(event: MouseEvent)` |

## Slots

| Slot | Description |
| --- | --- |
| default | Texte du lien |
| prefix | Emplacement de l'icône de préfixe |
| suffix | Emplacement de l'icône de suffixe |

## Accessibilité

- À l'état désactivé, émet `aria-disabled="true"` et conserve `role="link"`
- Lorsque current a une valeur, émet `aria-current` (cas d'usage : page actuelle de fil d'Ariane, etc.)
