# Filigrane

Filigrane : un motif unitaire est généré hors écran en canvas sous forme de dataURL, puis répété en image de fond et posé sur le contenu protégé (`pointer-events:none` + anti-sélection). Deux modes : texte et image ; le côté H5 embarque une auto-cicatrisation anti-altération par MutationObserver. Les conversions de répétition du motif et les décisions de rendu consomment la logique pure de `@lh-ui/share/core/watermark`.

<DemoBlock name="watermark" title="Filigrane de texte" :height="260">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <LhWatermark content="Famille lh-ui" :font-size="16" :gap-x="120">
      <div class="watermark-demo-content">
        <p>Contenu protégé : le filigrane se superpose à cette zone sans bloquer l'interaction.</p>
      </div>
    </LhWatermark>
    <LhWatermark :disabled="true" content="État désactivé">
      <div class="watermark-demo-content"><p>disabled : aucune couche de filigrane n'est rendue.</p></div>
    </LhWatermark>
  </div>
</template>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## Filigrane d'image et plein écran

`image` est prioritaire sur `content` ; `fullscreen` couvre la zone d'affichage (positionnement fixed) :

```vue
<LhWatermark image="/logo.png" :opacity="0.2" fullscreen />
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| content | Texte du filigrane (plusieurs lignes séparées par `\n`) ; actif en l'absence d'image | `string` | — |
| image | Adresse de l'image du filigrane ; prioritaire sur content lorsqu'il est fourni | `string` | — |
| opacity | Opacité globale (0-1) | `number` | `0.15` |
| rotate | Angle de rotation du motif unitaire | `number` | `-22` |
| gapX | Espacement horizontal en px | `number` | `100` |
| gapY | Espacement vertical en px (prend gapX en l'absence) | `number` | — |
| fontSize | Taille de police du texte en px (jeton watermark.fontSize en l'absence) | `number` | `14` |
| fontColor | Couleur du texte (jeton color.text.primary en l'absence) | `string` | — |
| zIndex | Échelon z de la couche de filigrane (zIndex.normal en l'absence) | `number` | `100` |
| fullscreen | true couvre tout l'écran ; false se positionne en absolu dans le plus ancêtre positionné | `boolean` | `false` |
| disabled | Désactive le filigrane (aucune couche rendue) | `boolean` | `false` |
| sx | Propriété de mise en page rapide via sx | `LhSxProps` | — |

## Slots

| Slot | Description |
| --- | --- |
| default | Contenu protégé (le filigrane se superpose) |

## Accessibilité

Couche de filigrane `aria-hidden="true"` ; nœud racine `aria-label="Filigrane"`.
