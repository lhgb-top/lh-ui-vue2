# Ellipse

Troncature de texte : `line-clamp` CSS multiligne en priorité (le nombre de lignes est piloté par la variable CSS `--lh-ellipsis-rows`), la troncature `middle` passe par une coupure JS (`truncateMiddle`) ; sert les cas d'usage « dépliable / repliable, troncature au milieu, action personnalisée » (pour une troncature simple, continuez à utiliser l'ellipsis du composant Text).

<DemoBlock name="ellipsis" title="Ellipse (une ligne / multiligne / middle / dépliable)" :height="220">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px; max-width: 360px">
    <LhEllipsis :content="longText" />
    <LhEllipsis :content="longText" :rows="2" />
    <LhEllipsis :content="longText" position="middle" />
    <LhEllipsis :content="longText" :rows="2" expandable />
  </div>
</template>

<script>
export default {
  data: () => ({
    longText: 'lh-ui est une famille de bibliothèques de composants multiplateforme, architecture à deux lignées, huit dépôts lancés en parallèle, dix sites de documentation, dix dépôts au total.',
  }),
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## Déploiement contrôlé (v-model)

```vue
<LhEllipsis
  v-model:expanded="open"
  :content="longText"
  :rows="2"
  expandable
  @change="onChange"
/>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| content | Contenu du texte | `string` | — |
| rows | Nombre de lignes affichées à l'état replié (≥1, les valeurs illégales valent 1) | `number` | `1` |
| expandable | Dépliable (rend une action) | `boolean` | `false` |
| expanded | État déployé (contrôlé ; géré de manière non contrôlée en l'absence) | `boolean` | — |
| actionText | Texte de l'action (utilise ellipsis.expand/collapse du paquet de langue en l'absence) | `string` | — |
| position | Position de la troncature (`end` / `middle` ; middle uniquement sur une ligne, via une coupure JS) | `'end' \| 'middle'` | `'end'` |
| ellipsisLabel | Nom accessible (en l'absence, résumé des 40 premiers caractères du contenu) | `string` | — |
| sx | Propriété de mise en page rapide via sx | `LhSxProps` | — |

## Events

| Événement | Description | Charge utile |
| --- | --- | --- |
| update:expanded | Changement d'état déployé (réécriture contrôlée) | `expanded: boolean` |
| change | Changement d'état déployé (clic sur l'action) | `expanded: boolean` |
| clickAction | L'action est cliquée (simultanément avec change) | — |

## Accessibilité

L'action est un élément focusable indépendant (`role="button"` + `tabindex="0"`,
déclenchée par Enter / Space), `aria-expanded` suit l'état déployé.
