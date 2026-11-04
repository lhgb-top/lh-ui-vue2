# Champ de saisie

Saisie de texte sur une ou plusieurs lignes. Prend en charge préfixe/suffixe, effacement, compteur de caractères, troncation par maxlength et la liaison avec la validation de formulaire.

<DemoBlock name="input" title="Variantes du champ de saisie" :height="880">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <div class="demo-row" style="gap: 12px; flex-wrap: wrap">
      <LhInput v-model="text" placeholder="Saisissez du contenu" clearable name="title" />
      <LhInput v-model="text" prefix-icon="search" suffix-icon="close" placeholder="Icônes préfixe/suffixe" />
    </div>
    <div class="demo-row" style="gap: 12px; flex-wrap: wrap">
      <LhInput v-model="secret" type="password" placeholder="Mot de passe" autocomplete="new-password" />
      <LhInput v-model="text" readonly placeholder="Lecture seule" />
      <LhInput v-model="text" disabled placeholder="État désactivé" />
    </div>
    <div class="demo-row" style="gap: 12px; flex-wrap: wrap; align-items: center">
      <LhInput v-model="text" size="small" placeholder="small" />
      <LhInput v-model="text" size="medium" placeholder="medium" />
      <LhInput v-model="text" size="large" placeholder="large" />
    </div>
    <div class="demo-row" style="gap: 12px; flex-wrap: wrap">
      <LhInput v-model="poem" type="textarea" :rows="2" placeholder="Texte multiligne (rows=2)" resize="vertical" />
      <LhInput v-model="poem" type="textarea" autosize placeholder="Hauteur de ligne automatique" />
    </div>
    <div class="demo-row" style="gap: 12px; flex-wrap: wrap">
      <LhInput v-model="limited" :maxlength="20" show-word-limit placeholder="Compteur de caractères" />
      <LhInput v-model="text" label="Étiquette flottante" placeholder="Exclusive avec placeholder" />
    </div>
    <p class="demo-note">Valeur actuelle : {{ text || '(vide)' }}</p>
  </div>
</template>

<script>
export default {
  data: () => ({ text: '', secret: '', poem: '', limited: '' }),
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## Étiquette et étiquette flottante

`label` fournit l'étiquette du contrôle et `labelPosition` définit sa position, avec cinq options (`float` par défaut) :

- `float` (défaut) : étiquette flottante. L'étiquette sert de placeholder dans le champ (exclusive avec `placeholder`) ; au focus ou dès qu'une valeur est présente, elle flotte vers l'encoche en haut à gauche du champ et se réduit. Avec une valeur, elle ne redescend pas à la perte du focus ; elle ne redescend que si la valeur est vide
- `top` / `bottom` : l'étiquette est placée statiquement au-dessus / en dessous du contrôle (sans flotter ni se réduire)
- `left` / `right` : l'étiquette est sur la même ligne que le contrôle, à sa gauche / droite. `labelWidth` fixe la largeur de l'étiquette (effet uniquement pour ces deux positions ; les nombres sont interprétés en px, les chaînes utilisées telles quelles)

```vue
<template>
  <!-- 浮动标签（默认 float）：聚焦或有值时浮到左上缺口 -->
  <LhInput v-model="value" label="姓名" />
  <!-- 标签在上方 / 下方 -->
  <LhInput v-model="value" label="姓名" label-position="top" />
  <LhInput v-model="value" label="姓名" label-position="bottom" />
  <!-- 标签在控件左 / 右侧；label-width 定宽，仅 left / right 生效 -->
  <LhInput v-model="value" label="姓名" label-position="left" label-width="64px" />
  <LhInput v-model="value" label="姓名" label-position="right" />
</template>
```

## Props

| Propriété | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| v-model | Valeur liée (model : modelValue/input) | `string` | — |
| type | Type de contrôle | `'text' \| 'textarea' \| 'password' \| …` | `'text'` |
| size | Taille | `'small' \| 'medium' \| 'large'` | `'medium'` |
| placeholder | Texte du placeholder, pack de langue par défaut | `string` | `t('input.placeholder')` |
| clearable | Affiche le bouton d'effacement | `boolean` | `false` |
| prefixIcon / suffixIcon | Icônes de préfixe/suffixe, noms des icônes LhIcon intégrées | `string` | — |
| maxlength / minlength | Limites de longueur natives | `number` | — |
| showWordLimit | Affiche le compteur de caractères (requiert maxlength) | `boolean` | `false` |
| autosize | Hauteur de ligne automatique du textarea | `boolean \| {minRows,maxRows}` | `false` |
| disabled / readonly | Désactivé / lecture seule | `boolean` | `false` |
| autofocus | Focus automatique au montage | `boolean` | `false` |
| autocomplete | Attribut autocomplete natif | `string` | `'off'` |
| nativeType | Attribut type natif (actif lorsque type=text) | `string` | `'text'` |
| resize | Direction de la poignée de redimensionnement du textarea | `'none' \| 'both' \| 'horizontal' \| 'vertical'` | — |
| name / form | Attributs name / form natifs | `string` | — |
| tabindex | Attribut tabindex natif | `number \| string` | — |
| inputStyle | Style en ligne de l'élément de saisie | `Record<string, string>` | — |
| label | Étiquette flottante (exclusive avec placeholder) | `string` | — |
| labelPosition | Position de l'étiquette : `float` (défaut, étiquette flottante——au focus ou avec une valeur, flotte vers l'encoche en haut à gauche et se réduit ; avec une valeur, ne redescend pas à la perte du focus) / `top` / `bottom` (statique au-dessus / en dessous) / `left` / `right` (en ligne sur la même rangée) | `'float' \| 'top' \| 'left' \| 'right' \| 'bottom'` | `'float'` |
| labelWidth | Largeur fixe de l'étiquette, effective uniquement pour left / right (les nombres sont interprétés en px, les chaînes utilisées telles quelles) | `string \| number` | — |
| themeVars / bgPattern / sx | Surcharge du thème | — | — |

## Events

| Événement | Description | Paramètres de rappel |
| --- | --- | --- |
| input | Événement v-model | `(val, e)` |
| change | Déclenché lorsque la valeur change | — |
| focus | Déclenché à l'obtention du focus | — |
| blur | Déclenché à la perte de focus | — |
| clear | Déclenché lors de l'effacement | — |
| keydown | Déclenché à l'appui sur une touche | — |

## Intégration aux formulaires

Placé dans un `LhFormItem`, le contrôle natif reçoit automatiquement `aria-invalid="true"` en cas d'échec de validation.
