# Recherche

Champ de recherche : enveloppe sémantique de recherche autour d'un input (forme + touche de recherche + annulation). Le déclenchement anti-rebond (plusieurs saisies dans la fenêtre fusionnées en un seul `update:modelValue`), la détection de la touche de recherche (Enter / confirm-type des mini-programmes), les noms de classes et l'affichage de l'effacement consomment la logique pure de `@lh-ui/share/core/search`.

<DemoBlock name="search" title="Champ de recherche (réécriture anti-rebond + soumission Enter + annulation)" :height="180">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <LhSearch v-model="value" placeholder="Saisir un mot-clé" @search="onSearch" @clear="onClear"></LhSearch>
    <LhSearch v-model="value2" shape="square" cancel-text="Annuler" @cancel="onCancel"></LhSearch>
    <p class="demo-note">
      Valeur actuelle : {{ value || value2 ? value + ' / ' + value2 : '(vide)' }}｜Soumis {{ times }} fois : {{ last || 'pas encore soumis' }}
    </p>
  </div>
</template>

<script>
export default {
  data: () => ({
    value: '',
    value2: 'Rouge à lèvres',
    times: 0,
    last: '',
  }),
  methods: {
    onSearch(v) {
      this.times += 1
      this.last = 'Soumis « ' + v + ' »'
    },
    onClear() {
      this.last = 'Effacé'
    },
    onCancel() {
      this.last = 'Annulation cliquée'
    },
  },
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## Désactivation et lecture seule

L'état désactivé n'est pas interactif ; l'état lecture seule est focalisable mais non saisissable (le bouton d'effacement n'apparaît dans aucun des deux états).

```vue
<LhSearch model-value="Mot fixé" disabled />
<LhSearch model-value="Mot en lecture seule" readonly />
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| modelValue | Mot-clé de recherche (contrôlé, v-model) | `string` | `''` |
| placeholder | Texte de l'espace réservé | `string` | `''` |
| shape | Forme | `"round" \| "square"` | `'round'` |
| clearable | Affiche le bouton d'effacement lorsqu'il y a une valeur | `boolean` | `true` |
| disabled | Désactivé | `boolean` | `false` |
| readonly | Lecture seule (focalisable mais non saisissable) | `boolean` | `false` |
| maxLength | Longueur maximale de la saisie | `number` | — |
| cancelText | Texte du bouton d'annulation (absent / chaîne vide = pas de rendu) | `string` | — |
| ariaLabel | Nom accessible (repli sur placeholder / valeur en l'absence) | `string` | — |
| sx | Propriété de mise en page rapide via sx | `LhSxProps` | — |

## Events

| Événement | Description | Charge utile |
| --- | --- | --- |
| update:modelValue | Changement du mot-clé (rappel après fusion anti-rebond ; chemin de réécriture v-model) | `value: string` |
| search | Soumission de la recherche (touche Enter / touche de recherche des mini-programmes) | `value: string` |
| cancel | Clic sur le bouton d'annulation | — |
| clear | Clic sur le bouton d'effacement (réécrit en chaîne vide après effacement) | — |
| focus | Focalisation | — |
| blur | Perte de focalisation (flush de la valeur anti-rebond en attente avant la perte) | — |

## Slots

| Slot | Description |
| --- | --- |
| prefix | Zone de préfixe (icône de recherche ⌕ par défaut) |

## Accessibilité

L'`aria-label` du nœud racine, en l'absence, suit le repli `ariaLabel > placeholder > valeur` ;
le bouton d'effacement porte son propre `aria-label="Effacer"`.

## Différences entre plateformes

- Les trois côtés web : soumission Enter + réécriture anti-rebond ; uniapp / wxapp / alipay mappent
  le `confirm-type="search"` + `bindconfirm` de l'input natif sur l'événement `search`
- Sur les trois mini-programmes, le bouton d'effacement n'apparaît pas non plus à l'état lecture seule / désactivé (dérivation en fonction pure identique)
