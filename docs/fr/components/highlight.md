# Surlignage

Surlignage de mots-clés : le contenu est découpé en texte ordinaire et segments correspondants selon les mots-clés (`splitByKeywords`, normalisation de la casse, correspondance la plus longue en cas de chevauchement, échappement des métacaractères des expressions régulières) ; les segments correspondants sont rendus en `<mark class="lh-highlight__mark">` ; quand aucun segment ne correspond, la racine reçoit le modificateur `--plain`.

<DemoBlock name="highlight" title="Surlignage (mot-clé unique / mots-clés multiples / sensible à la casse / style personnalisé / troncature)"><!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px; max-width: 480px">
    <LhHighlight :content="content" keywords="lh-ui" />
    <LhHighlight :content="content" :keywords="['deux lignées', 'huit dépôts en parallèle']" />
    <LhHighlight :content="content" keywords="LH-UI" case-sensitive />
    <LhHighlight
      :content="content"
      keywords="famille"
      highlight-class="custom-mark"
      highlight-style="border-bottom: 2px solid var(--lh-warning-color);"
    />
    <LhHighlight :content="content" :max-length="20" keywords="deux lignées" />
  </div>
</template>

<script>
export default {
  data: () => ({
    content: 'lh-ui est une famille de bibliothèques de composants multiplateforme, architecture à deux lignées, huit dépôts lancés en parallèle, dix sites de documentation',
  }),
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## Mots-clés multiples et correspondance la plus longue

`keywords` accepte une chaîne ou un tableau ; le tableau est dédoublonné par longueur décroissante, et lorsque plusieurs mots-clés correspondent à la même position, le plus long l'emporte (si `lh-ui` et `lh` sont fournis ensemble, `lh-ui` est privilégié) :

```vue
<LhHighlight :content="content" :keywords="['lh-ui', 'lh']" />
```

## Style personnalisé des segments correspondants

`highlightClass` est ajouté aux classes du `mark`, et `highlightStyle` est injecté comme chaîne de style inline dans le `mark` (utile pour transmettre une couleur quand la plateforme mini-programme n'analyse pas les chaînes de style) :

```vue
<LhHighlight
  :content="content"
  keywords="famille"
  highlight-class="custom-mark"
  highlight-style="border-bottom: 2px solid var(--lh-warning-color);"
/>
```

## Slot de portée

Le slot `highlight` reçoit `{ keyword, index, segment }` et sert à personnaliser le rendu **interne** du segment correspondant (l'élément extérieur reste un `mark` portant `highlightClass` / `highlightStyle`) :

```vue
<LhHighlight :content="content" keywords="lh-ui">
  <template #highlight="{ keyword, index }">
    <span class="my-mark">Correspondance n° {{ index }} : {{ keyword }}</span>
  </template>
</LhHighlight>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| content | Contenu du texte (requis) | `string` | — |
| keywords | Mots-clés (chaîne ou tableau ; le tableau est dédoublonné par longueur décroissante, correspondance la plus longue à la même position) | `string \| string[]` | — |
| caseSensitive | Sensible à la casse (false par défaut : correspondance normalisée, le texte correspondant est restitué tel quel) | `boolean` | `false` |
| highlightClass | Classe ajoutée au mark | `string` | — |
| highlightStyle | Chaîne de style inline du mark | `string` | — |
| maxLength | Longueur maximale du contenu (> 0 : tronqué à cette longueur et suivi de …, puis découpé) | `number` | — |
| highlightLabel | Nom accessible (en l'absence, résumé des 40 premiers caractères du contenu) | `string` | — |
| sx | Propriété de mise en page rapide via sx | `LhSxProps` | — |

## Slots

| Slot | Description | Paramètres de portée |
| --- | --- | --- |
| highlight | Rendu personnalisé du segment correspondant (par défaut, un `mark` enveloppant le texte correspondant) | `keyword` (mot-clé correspondant), `index` (numéro du mot-clé), `segment` (segment découpé) |

## Accessibilité

L'`aria-label` de l'élément racine est fourni par `highlightLabel` ; en l'absence, résumé des 40 premiers caractères du contenu.
Les segments correspondants utilisent la sémantique native du `<mark>` du navigateur (aucun `mark` rendu en l'absence de correspondance).
