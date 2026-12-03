# Saisie semi-automatique

Champ de saisie avec filtrage des suggestions à mesure de la frappe. Le champ assume la sémantique combobox, la liste déroulante est une listbox, et la sélection ramène le label dans le champ ; navigation complète au clavier (flèches / Enter / ESC). La liste déroulante est montée sur body par défaut (positionnement fixed qui suit le champ).

<DemoBlock name="autocomplete" title="Saisie semi-automatique" :height="320">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <div class="demo-row" style="gap: 12px; flex-wrap: wrap">
      <LhAutocomplete
        v-model="value"
        :options="options"
        placeholder="Saisir un mot-clé (correspondance affichée par défaut)"
        @select="onSelect"
      />
      <LhAutocomplete v-model="value" :options="options" disabled />
    </div>
    <div class="demo-row" style="gap: 12px; flex-wrap: wrap">
      <LhAutocomplete v-model="emptyValue" :options="[]">
        <template #empty>
          <span class="demo-note">Slot empty : aucun sujet correspondant</span>
        </template>
      </LhAutocomplete>
      <LhAutocomplete
        v-model="readonlyValue"
        :options="options"
        :open-on-focus="false"
        placeholder="Pas de liste à la focalisation, filtrage dès la frappe"
      />
    </div>
    <p class="demo-note">Valeur actuelle : {{ value || '(vide)' }}{{ selected }}</p>
  </div>
</template>

<script>
export default {
  data: () => ({
    value: '',
    selected: '',
    emptyValue: '',
    readonlyValue: '',
    options: [
      { label: 'Encre de Chine' },
      { label: 'Papier de riz' },
      { label: 'Sceau' },
      { label: 'Laisser-blanc' },
      { label: 'Gongbi (désactivé)', disabled: true },
    ],
  }),
  methods: {
    onSelect(value) {
      this.selected = `, sélectionné : ${value}`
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
| v-model / modelValue | Valeur saisie (double liaison contrôlée ; en Vue2 via la prop `modelValue` + l'événement `input`) | `string` | `''` |
| options | Suggestions (label = texte affiché et ramené dans le champ, value = valeur soumise, identique au label si absente) | `LhAutocompleteOption[]` | `[]` |
| caseSensitive | Correspondance sensible à la casse | `boolean` | `false` |
| trim | Retire les espaces en début et fin de requête avant correspondance | `boolean` | `true` |
| placeholder | Espace réservé | `string` | `''` |
| disabled | Désactivé | `boolean` | `false` |
| openOnFocus | Déploie le panneau de suggestions dès la focalisation | `boolean` | `true` |
| ariaLabel | Nom accessible (utilise autocomplete.label du paquet de langue en l'absence) | `string` | — |
| sx | Mise en page rapide via sx | — | — |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| input | Événement de double liaison v-model (déclenché à la saisie / sélection) | `(value: string)` |
| change | Déclenché lors d'un changement de valeur | `(value: string)` |
| select | Sélection d'une suggestion | `(value: string \| number, option: LhAutocompleteOption)` |

## Slots

| Slot | Description |
| --- | --- |
| empty | Contenu personnalisé en l'absence de correspondance (par défaut autocomplete.noMatch du paquet de langue) |

## Méthodes (ref)

| Méthode | Description |
| --- | --- |
| open() | Déploie le panneau de suggestions |
| close() | Referme le panneau |

## Accessibilité

- Le champ `role="combobox"` + `aria-expanded` / `aria-controls` / `aria-activedescendant` (APG combobox pattern, même structure que Select)
- Les options `role="option"` + `aria-selected`, les éléments désactivés `aria-disabled="true"`
