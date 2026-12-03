# Liste

Chargement à plat de liste défilante : la détection de franchissement du bas et la machine d'états (idle → loading → finished / error) consomment `@lh-ui/share/core/list` ; le conteneur de défilement est détecté automatiquement (le plus ancêtre scrollable, sinon window), avec un throttling rAF vérifié image par image. L'indicateur de chargement réutilise le composant spinner.

<DemoBlock name="list" title="Chargement à plat (avec rétry en cas d'échec et état vide)" :height="320">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <div class="list-demo-scroll">
      <LhList
        :loading="loading"
        :finished="finished"
        :error="error"
        empty-text="Aucune commande"
        @load="onLoad"
        @update:error="error = $event"
      >
        <div v-for="item in items" :key="item" class="list-demo-item">Commande {{ item }}</div>
      </LhList>
    </div>
    <p class="demo-note">{{ items.length }} éléments chargés (8 par page, 20 au total ; le premier franchissement du bas simule un échec réessayable)</p>
  </div>
</template>

<script>
export default {
  data: () => ({
    items: [],
    loading: false,
    finished: false,
    error: false,
    attempts: 0,
  }),
  methods: {
    onLoad() {
      this.attempts += 1
      if (this.attempts === 1) {
        this.error = true
        return
      }
      this.loading = true
      setTimeout(() => {
        for (let i = 0; i < 8; i += 1) this.items.push(this.items.length + 1)
        this.loading = false
        if (this.items.length >= 20) this.finished = true
      }, 600)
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
| loading | Chargement en cours (mis à true avant de tirer les données, remis à false une fois terminé) | `boolean` | `false` |
| finished | Plus rien à charger (le bas rend le texte du paquet de langue ou le slot finished) | `boolean` | `false` |
| error | Échec du chargement (le bas rend une entrée de réessai) | `boolean` | `false` |
| offset | Avance de franchissement du bas en px | `number` | `100` |
| immediateCheck | Exécute une vérification de franchissement du bas dès le montage | `boolean` | `true` |
| emptyText | Texte de l'état vide (rendu lorsque finished sans contenu) | `string` | — |
| ariaLabel | Nom accessible | `string` | — |
| sx | Mise en page rapide via sx | — | — |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| load | Franchissement du bas (l'utilisateur modifie loading / finished après avoir tiré les données) | `()` |
| update:error | Réécriture lors du clic de réessai (error contrôlé remis à zéro) | `(value: boolean)` |

## Slots

| Slot | Description |
| --- | --- |
| default | Contenu de la liste |
| loading | Indicateur de chargement (spinner par défaut) |
| finished | Texte « plus rien à charger » (paquet de langue `list.finished` par défaut) |
| error | Zone d'erreur (entrée de réessai « échec du chargement, cliquer pour réessayer » par défaut) |
| empty | État vide (rend emptyText par défaut) |

## Accessibilité

- Élément racine `aria-busy` reflète le chargement ; le nom accessible prend `ariaLabel`
