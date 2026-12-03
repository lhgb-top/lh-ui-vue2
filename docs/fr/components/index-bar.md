# IndexBar barre d'index

Barre d'index type carnet d'adresses : index alphabétique à droite + positionnement par ancres de groupes. Les calculs d'activation du scroll-spy (`resolveActiveIndex`) et les conversions tactiles (`hitIndexBar`) consomment la logique pure de `@lh-ui/share/core/index-bar` ; ce côté n'assure que la colle mesures DOM + scrollTo.

<DemoBlock name="index-bar" title="Barre d'index (positionnement de groupe au clic / au toucher)" :height="320">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <div class="index-demo-scroll">
      <LhIndexBar :index-list="['A', 'B', 'C']" @select="onSelect">
        <LhIndexBarGroup v-for="key in ['A', 'B', 'C']" :key="key" :index="key">
          <LhIndexBarItem v-for="name in groups[key]" :key="name">{{ name }}</LhIndexBarItem>
        </LhIndexBarGroup>
      </LhIndexBar>
    </div>
    <p class="demo-note">Index actuel : {{ current }}</p>
  </div>
</template>

<script>
export default {
  data: () => ({
    current: '',
    groups: {
      A: ['Abai', 'Ahuang'],
      B: ['Bozhou', 'Bohe'],
      C: ['Chunri', 'Chun'],
    },
  }),
  methods: {
    onSelect(index) {
      this.current = index
    },
  },
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## Effet sticky et surbrillance personnalisée

`sticky` active l'effet sticky de l'en-tête de groupe (activé par défaut), `sticky-offset-top` est le décalage de réservation pour la barre de navigation, et `highlight-color` personnalise la couleur de surbrillance de l'index actif.

```vue
<LhIndexBar :index-list="['Jia', 'Yi', 'Bing']" :sticky-offset-top="0" highlight-color="#c0392b">
  <LhIndexBarGroup index="Jia"><LhIndexBarItem>Jia un</LhIndexBarItem></LhIndexBarGroup>
  <LhIndexBarGroup index="Yi"><LhIndexBarItem>Yi un</LhIndexBarItem></LhIndexBarGroup>
  <LhIndexBarGroup index="Bing"><LhIndexBarItem>Bing un</LhIndexBarItem></LhIndexBarGroup>
</LhIndexBar>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| indexList | Tableau des items d'index (A-Z, 26 items, par défaut en l'absence ; un tableau vide masque la barre latérale) | `string[]` | A-Z |
| sticky | Effet sticky de l'en-tête de groupe ancré | `boolean` | `true` |
| stickyOffsetTop | Décalage sticky en px (réservation de la barre de navigation) | `number` | `0` |
| highlightColor | Couleur de surbrillance de l'index actif (jeton indexBar.highlightColor en l'absence) | `string` | — |
| sx | Propriété de mise en page rapide via sx | `LhSxProps` | — |

## Events

| Événement | Description | Charge utile |
| --- | --- | --- |
| select | Clic / toucher d'un item de la barre d'index latérale | `index: string` |

## Slots

| Slot | Description | Charge utile |
| --- | --- | --- |
| default | Contenu des groupes (paires LhIndexBarGroup / LhIndexBarItem) | — |
| item | Rendu personnalisé d'un item d'index | `{ index }` |

## Props de LhIndexBarGroup

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| index | Clé d'index du groupe (alignée sur un item de indexList, requise) | `string` | — |
| sx | Propriété de mise en page rapide via sx | `LhSxProps` | — |

## Props de LhIndexBarItem

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| disabled | Désactivé (contraste réduit) | `boolean` | `false` |
| sx | Propriété de mise en page rapide via sx | `LhSxProps` | — |

## Accessibilité

Élément racine `role="navigation"` + `aria-label="Barre d'index"`.
