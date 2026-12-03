# Anneau de progression

Indicateur de progression circulaire : deux éléments svg circle (piste + arc de progression) expriment le pourcentage, entièrement contrôlé, sans état interne ni événement. Les conversions géométriques (rayon / circonférence / dasharray / angle de départ de la rotation) et la normalisation des couleurs se trouvent dans la logique pure de `@lh-ui/share/core/circle-progress` ; ce composant n'assure que la colle réactive et le template.

`modelValue` est le pourcentage contrôlé de 0 à 100, les valeurs hors plage sont clamped par share core (`clampPercent`) ; `startAngle` prend la direction 12 heures pour 0 degré, les valeurs positives dans le sens horaire (comme les aiguilles d'une montre), et lorsque `clockwise=false` le svg reçoit un `scaleX(-1)` qui inverse le sens du balayage.

<DemoBlock name="circle-progress" title="Anneau de progression (taille / monochrome et dégradé / direction et angle de départ / texte)"><!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px; flex-wrap: wrap; flex-direction: row; align-items: flex-start">
    <div class="demo-col" style="align-items: center; gap: 8px">
      <LhCircleProgress :model-value="percent" />
      <span class="demo-note">Par défaut (percent contrôlé = {{ percent }})</span>
    </div>
    <div class="demo-col" style="align-items: center; gap: 8px">
      <LhCircleProgress :model-value="percent" :size="80" :stroke-width="4" />
      <span class="demo-note">size=80 strokeWidth=4</span>
    </div>
    <div class="demo-col" style="align-items: center; gap: 8px">
      <LhCircleProgress :model-value="percent" color="#A63D40" track-color="#EDE8E0" />
      <span class="demo-note">Monochrome + trackColor</span>
    </div>
    <div class="demo-col" style="align-items: center; gap: 8px">
      <LhCircleProgress :model-value="percent" :color="['#2B4C7C', '#3A7D5A']" />
      <span class="demo-note">Dégradé bicolore</span>
    </div>
    <div class="demo-col" style="align-items: center; gap: 8px">
      <LhCircleProgress :model-value="percent" :clockwise="false" :start-angle="90" />
      <span class="demo-note">Sens anti-horaire + départ à 3 heures</span>
    </div>
    <div class="demo-col" style="align-items: center; gap: 8px">
      <LhCircleProgress :model-value="percent" :show-text="false" linecap="butt" />
      <span class="demo-note">Sans texte + linecap=butt</span>
    </div>
    <div class="demo-col" style="align-items: center; gap: 8px">
      <LhCircleProgress :model-value="percent" :format="format" label="Progression numérique" />
      <span class="demo-note">Texte personnalisé via format</span>
    </div>
    <div class="demo-col" style="align-items: center; gap: 8px">
      <LhCircleProgress :model-value="percent" label="Progression de la collecte">
        <span style="font-size: 12px">{{ percent }}/100</span>
      </LhCircleProgress>
      <span class="demo-note">Slot par défaut remplaçant le texte</span>
    </div>
    <div class="demo-row" style="gap: 12px; align-items: center">
      <LhButton size="small" @click="dec">-10</LhButton>
      <LhButton size="small" @click="inc">+10</LhButton>
    </div>
  </div>
</template>

<script>
export default {
  data: () => ({
    percent: 65,
  }),
  methods: {
    format(v) {
      return `${v} 成`
    },
    inc() {
      this.percent = Math.min(this.percent + 10, 130)
    },
    dec() {
      this.percent = Math.max(this.percent - 10, -20)
    },
  },
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## Taille et épaisseur du trait

`size` est le diamètre de l'anneau (px), `strokeWidth` l'épaisseur du trait (px) ; le rayon vaut
`(size - strokeWidth) / 2`, le trait ne dépasse jamais de la zone d'affichage :

```vue
<LhCircleProgress :model-value="70" :size="80" :stroke-width="4" />
```

## Couleur

`color` accepte une chaîne monochrome ou un tableau de couleurs en dégradé (un tableau de ≥2 éléments
rend un `defs > linearGradient` dont les extrémités sont réparties à intervalles égaux) ; `trackColor`
remplace la couleur de la piste. En l'absence de ces deux props, repli sur les jetons de
`lh-circle-progress` (`--lh-primary-color` / gris de piste) :

```vue
<LhCircleProgress :model-value="70" color="#A63D40" track-color="#EDE8E0" />
<LhCircleProgress :model-value="70" :color="['#2B4C7C', '#3A7D5A']" />
```

## Direction et angle de départ

`startAngle` (degrés, 0 = 12 heures, positif dans le sens horaire) fixe la position de départ, convertie
en interne en transformation svg `rotate` (un svg circle commence par défaut à 3 heures) ; `clockwise=false`
ajoute un `scaleX(-1)` qui retourne l'ensemble :

```vue
<LhCircleProgress :model-value="70" :clockwise="false" :start-angle="90" />
```

## Forme des extrémités et texte

`linecap` prend `butt` / `round` / `square` (`round` par défaut). Avec `showText=false`
la racine reçoit le modificateur `--no-text` et le texte au centre de l'anneau est masqué ; `format`
personnalise le texte par défaut (le paramètre est le pourcentage après clamp) ; le slot par défaut
remplace l'ensemble du texte :

```vue
<LhCircleProgress :model-value="70" :format="(v) => `${v} 成`" />
<LhCircleProgress :model-value="70" label="Progression de la collecte">
  <span style="font-size: 12px;">70/100</span>
</LhCircleProgress>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| modelValue | Pourcentage de progression 0-100 (contrôlé ; hors plage clampé) | `number` | `0` |
| size | Taille de l'anneau en px (diamètre) | `number` | `120` |
| strokeWidth | Épaisseur du trait en px | `number` | `6` |
| color | Couleur de progression : chaîne monochrome ou tableau en dégradé (tableau de ≥2 items comme extrémités du linearGradient) | `string \| string[]` | — |
| trackColor | Couleur de la piste (repli sur les jetons en l'absence) | `string` | — |
| clockwise | Sens horaire (false ajoute scaleX(-1) au svg) | `boolean` | `true` |
| startAngle | Angle de départ (degrés, 0 = direction 12 heures, positif dans le sens horaire) | `number` | `0` |
| showText | Affiche le texte du pourcentage par défaut | `boolean` | `true` |
| format | Formatage du texte (paramètre = pourcentage après clamp, par défaut pourcentage entier) | `(percentage: number) => string` | — |
| linecap | Forme des extrémités du trait | `'butt' \| 'round' \| 'square'` | `'round'` |
| label | Nom accessible (aria-label) | `string` | — |
| sx | Propriété de mise en page rapide via sx | `LhSxProps` | — |

## Slots

| Slot | Description | Paramètres de portée |
| --- | --- | --- |
| default | Remplace le texte par défaut au centre de l'anneau (rend par défaut le résultat de `formatCircleText`) | — |

## Accessibilité

L'élément racine reçoit de `getCircleProgressAria` un `role="progressbar"`,
`aria-valuemin="0"`, `aria-valuemax="100"`, `aria-valuenow` (pourcentage après clamp) ;
`label` fournit le nom accessible (indispensable en l'absence de texte visible).
