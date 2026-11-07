# ColorPicker

Cliquez sur le déclencheur pour ouvrir le panneau de couleur : une planche saturation/valeur, un curseur de teinte, un curseur d’opacité, une saisie hexadécimale et une palette de couleurs prédéfinies, avec deux formats de sortie hex et rgb.

<DemoBlock name="color-picker" title="Sélecteur de couleur" :height="420">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px;">
    <div class="demo-row" style="gap: 12px; flex-wrap: wrap;">
      <LhColorPicker v-model="color" />
      <LhColorPicker v-model="color" format="rgb" />
      <LhColorPicker v-model="color" size="small" />
      <LhColorPicker v-model="color" size="large" />
    </div>
    <div class="demo-row" style="gap: 12px; flex-wrap: wrap;">
      <LhColorPicker v-model="color" :show-alpha="false" />
      <LhColorPicker v-model="color" disabled />
      <LhColorPicker v-model="empty" />
    </div>
    <LhColorPicker v-model="color" :predefine="predefine" />
    <p class="demo-note">Couleur actuelle : {{ color || '(vide)' }} ; le panneau se ferme automatiquement après avoir choisi une couleur prédéfinie.</p>
  </div>
</template>

<script>
export default {
  data() {
    return {
      color: '#2B4C7C',
      empty: '',
      predefine: ['#3A7D5A', '#A63D40', '#B8860B', '#2C2C2C', '#FAF6F0'],
    }
  },
}
</script>
```
<!-- gen-demo-code:end -->

</DemoBlock>

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| value (v-model) | Valeur de couleur (chaîne hex / `rgb()` / `rgba()`) | `string` | — |
| format | Format de sortie (hex produit un `#rrggbbaa` sur 8 caractères quand a<1) | `'hex' \| 'rgb'` | `'hex'` |
| size | Taille | `'small' \| 'medium' \| 'large'` | `'medium'` |
| disabled | Désactivé | `boolean` | `false` |
| showAlpha | Afficher le curseur d’opacité | `boolean` | `true` |
| predefine | Liste de couleurs prédéfinies | `string[]` | — |
| teleportTarget | Cible de montage du popup (Vue 2 n’a pas de Teleport) | `string \| HTMLElement` | `'body'` |
| sx | Propriétés de mise en page rapides sx | — | — |

## Events

| Event | Description | Arguments |
| --- | --- | --- |
| input | v-model (sémantique Vue 2) | `(value: string)` |
| change | La couleur a changé | `(value: string)` |

## Conventions d’interaction et de précision

- Le glissement de la planche / des curseurs de teinte et d’opacité soumet le v-model en temps réel ; le panneau se ferme automatiquement après un clic sur une couleur prédéfinie
- La saisie hex / rgb et les couleurs prédéfinies sont validées à partir de la valeur analysée ; les chemins par curseurs passent par l’état intermédiaire HSV, avec une perte de quantification de 1 unité sur les canaux (arrondi de la teinte et quantification à deux décimales de s/v — sémantique établie du core)
- Le déclencheur n’affiche que la valeur liée ; une chaîne invalide retombe sur le texte indicatif et est marquée comme vide
- Clavier : Enter / Espace ouvre le panneau, Escape le ferme ; un clic à l’extérieur le ferme

## Accessibilité

Le déclencheur est `role="button"` + `aria-haspopup="dialog"`, le panneau s’ouvre en tant que `dialog`, et les curseurs de teinte / opacité portent `role="slider"` avec `aria-valuenow`.
