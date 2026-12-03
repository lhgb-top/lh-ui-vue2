# PullRefresh rafraîchir

Rafraîchissement par tirer-vers-le-bas : machine d'états gestuels pulling → loosing → loading → success, la conversion amortie du déplacement (`dampenPull`) et la détection du point haut (`canPull`) consomment la logique pure de `@lh-ui/share/core/pull-refresh`. Les trois côtés web implémentent les gestes touch à la main.

<DemoBlock name="pull-refresh" title="Rafraîchissement (déclenchement au relâcher + confirmation de succès)" :height="260">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <div class="pull-demo-scroll">
      <LhPullRefresh v-model="refreshing" :head-height="50" @refresh="onRefresh">
        <div v-for="item in items" :key="item" class="pull-demo-item">Élément {{ item }}</div>
      </LhPullRefresh>
    </div>
    <p class="demo-note">{{ items.length }} éléments · rafraîchi {{ times }} fois</p>
  </div>
</template>

<script>
export default {
  data: () => ({
    refreshing: false,
    items: [1, 2, 3],
    times: 0,
  }),
  methods: {
    onRefresh() {
      setTimeout(() => {
        this.times += 1
        this.items = [1, 2, 3].map((i) => i + this.times * 3)
        this.refreshing = false
      }, 800)
    },
  },
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## En-tête personnalisé

Le slot nommé `head` remplace l'indication textuelle par défaut (paramètre de portée `{ state }`) :

```vue
<LhPullRefresh v-model="refreshing">
  <template #head="{ state }">
    <span v-if="state === 'loading'">Chargement…</span>
    <span v-else>{{ state === 'loosing' ? 'Relâcher pour rafraîchir' : 'Tirer pour rafraîchir' }}</span>
  </template>
  <div>Contenu</div>
</LhPullRefresh>
```

## Désactivation

```vue
<LhPullRefresh :model-value="false" disabled />
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| modelValue | Rafraîchissement en cours (contrôlé, v-model ; l'utilisateur le remet à false après avoir tiré les données) | `boolean` | `false` |
| headHeight | Hauteur de l'en-tête / seuil de déclenchement en px | `number` | `50` |
| pullingText | Indication de tirage (paquet de langue pullRefresh.pulling en l'absence) | `string` | — |
| loosingText | Indication de relâcher (paquet de langue pullRefresh.loosing en l'absence) | `string` | — |
| loadingText | Indication de rafraîchissement en cours (paquet de langue pullRefresh.loading en l'absence) | `string` | — |
| successText | Indication de succès (paquet de langue pullRefresh.success en l'absence) | `string` | — |
| disabled | Désactive le tirer-vers-le-bas | `boolean` | `false` |
| sx | Propriété de mise en page rapide via sx | `LhSxProps` | — |

## Events

| Événement | Description | Charge utile |
| --- | --- | --- |
| update:modelValue | Changement d'état du rafraîchissement (réécriture au déclenchement / fin, chemin v-model) | `value: boolean` |
| refresh | Relâcher après un tirage franchissant le seuil au point haut : l'utilisateur remet modelValue=false après avoir tiré les données | — |

## Slots

| Slot | Description |
| --- | --- |
| default | Contenu de la page |
| head | En-tête personnalisé (paramètre de portée `{ state }`) |

## Accessibilité

Élément racine `aria-busy` reflète le rafraîchissement en cours.
