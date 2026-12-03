# Carrousel

Carrousel horizontal : glisser-déposer tactile (double seuil de déplacement / vitesse), lecture automatique (en pause au survol et pendant le glisser), deux modes (boucle avec rebouclage ou saturation aux extrêmes), indicateur en points (bottom / overlay) et flèches sur desktop. Toute la mathématique de la pagination consomme `@lh-ui/share/core/carousel`.

<DemoBlock name="carousel" title="Carrousel" :height="420">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <div class="demo-row" style="max-width: 420px">
      <LhCarousel :autoplay="3000" :height="160">
        <div class="carousel-page">Encre de Chine</div>
        <div class="carousel-page">Danqing</div>
        <div class="carousel-page">Gongbi</div>
      </LhCarousel>
    </div>
    <div class="demo-row" style="max-width: 420px">
      <LhCarousel v-model="page" :loop="false" :autoplay="0" show-arrow :height="140">
        <div class="carousel-page">Page un</div>
        <div class="carousel-page">Page deux</div>
      </LhCarousel>
    </div>
    <p class="demo-note">Mode non bouclé, page actuelle contrôlée : {{ page }} (les flèches ←/→ permettent aussi de tourner les pages)</p>
  </div>
</template>

<script>
export default {
  data: () => ({
    page: 0,
  }),
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| v-model / modelValue | Index de la page actuelle (contrôlé ; non contrôlé si absent) | `number` | — |
| autoplay | Intervalle de lecture automatique en ms (0 / absent = pas de lecture automatique) | `number` | `0` |
| loop | Rebouclage en boucle | `boolean` | `true` |
| indicator | Forme de l'indicateur | `'dots' \| 'none'` | `'dots'` |
| indicatorPosition | Position de l'indicateur | `'bottom' \| 'overlay'` | `'bottom'` |
| height | Hauteur en px | `number` | `200` |
| showArrow | Affiche les flèches gauche / droite (desktop) | `boolean` | `false` |
| disabled | Désactivé | `boolean` | `false` |
| ariaLabel | Nom accessible (annonce du numéro de page en l'absence) | `string` | — |
| sx | Mise en page rapide via sx | — | — |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| input | Événement de double liaison v-model (réécriture de l'index de page contrôlé) | `(value: number)` |
| change | Changement de page | `(value: number)` |

## Slots

| Slot | Description |
| --- | --- |
| default | Contenu des pages du carrousel (un nœud enfant direct = une page) |
| item | Slot nommé de pagination `{ index }` (au choix avec default) |

## Méthodes (ref)

| Méthode | Description |
| --- | --- |
| prev() / next() | Page précédente / suivante |
| goTo(index) | Aller à la page indiquée |

## Accessibilité

- Élément racine `role="region"` + `aria-roledescription="carousel"`, le nom accessible prend `ariaLabel`
  ou le texte d'annonce du numéro de page ; les flèches ←/→ tournent les pages ; les pages non actives sont `aria-hidden`
