# Panneau flottant

Panneau flottant fixé en bas, avec aimantation par paliers d'ancrage (la géométrie des ancres et les calculs d'aimantation sont dans `@lh-ui/share/core/floating-panel`), classe racine `lh-floating-panel`, les styles proviennent de share `styles/floating-panel`.

<DemoBlock name="floating-panel" title="Panneau flottant (aimantation d'ancrage / palier contrôlé / contenu glissable / zone de sécurité)">
<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px; max-width: 480px">
    <div class="demo-row" style="gap: 8px; flex-wrap: wrap">
      <LhButton size="small" @click="anchorIndex = 0">Ranger au palier le plus bas</LhButton>
      <LhButton size="small" @click="anchorIndex = 1">Palier intermédiaire</LhButton>
      <LhButton size="small" @click="anchorIndex = 2">Déployer au palier le plus haut</LhButton>
      <LhButton size="small" @click="contentDraggable = !contentDraggable">Contenu glissable ({{ contentDraggable }})</LhButton>
    </div>
    <div class="demo-row" style="gap: 8px; flex-wrap: wrap">
      <LhButton size="small" @click="safeArea = !safeArea">Marge de zone de sécurité ({{ safeArea }})</LhButton>
      <LhButton size="small" @click="disabled = !disabled">Désactivé ({{ disabled }})</LhButton>
    </div>
    <span class="demo-note">
      Palier : {{ anchorIndex }} / hauteur en temps réel : {{ height }}px (ancres : 60px / 40% / 80% de la hauteur de la zone d'affichage)
    </span>
    <LhFloatingPanel
      :anchors="anchors"
      :model-value.sync="anchorIndex"
      :content-draggable="contentDraggable"
      :safe-area-inset-bottom="safeArea"
      :disabled="disabled"
      label="Panneau de filtrage"
      @change="onChange"
      @height-change="onHeightChange"
    >
      <div style="padding: 12px; display: flex; flex-direction: column; gap: 12px">
        <p class="demo-note" style="margin: 0">Faites glisser la poignée de l'en-tête ou la zone de contenu pour modifier la hauteur du panneau ; au relâcher, aimantation vers l'ancre la plus proche.</p>
        <p class="demo-note" style="margin: 0">Le slot nommé d'en-tête permet de personnaliser la poignée ; avec contentDraggable=false, seule l'en-tête est glissable.</p>
      </div>
    </LhFloatingPanel>
  </div>
</template>

<script>
export default {
  data: () => ({
    anchors: [60, '40%', '80%'],
    anchorIndex: 1,
    contentDraggable: true,
    safeArea: true,
    disabled: false,
    height: 0,
  }),
  methods: {
    onChange(index) {
      this.anchorIndex = index
    },
    onHeightChange(height) {
      this.height = Math.round(height)
    },
  },
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## Ancres et aimantation

`anchors` est un tableau de hauteurs : une valeur numérique = px, une chaîne de la forme `'40%'` = pourcentage de la hauteur de la zone d'affichage ; normalisé en interne en px croissants (`normalizeAnchors`). Lors du glisser de la poignée d'en-tête, la hauteur suit le doigt via `computeDragHeight` (la transition de hauteur est désactivée par `--dragging`) ; au relâcher, `resolveSnapIndex` aimante vers l'ancre la plus proche et émet `change` / `update:modelValue` :

```vue
<LhFloatingPanel :anchors="[60, '40%', '80%']" @change="onChange" />
```

## Palier contrôlé

`modelValue` est l'index du palier d'aimantation actuel (à partir de 0, par ordre croissant des ancres) ; le mode contrôlé est prioritaire — la progression externe prime sur le palier interne, et le glisser se contente d'émettre l'événement (arbitrage du reflux `.sync`) :

```vue
<LhFloatingPanel :anchors="[60, '40%']" :model-value.sync="index" />
```

## Zone de glisser et zone de sécurité

`contentDraggable` (`true` par défaut) active le glisser de la zone de contenu, `false` ne laisse glissable que la poignée d'en-tête ; `safeAreaInsetBottom` (`true` par défaut) ajoute la marge de la zone de sécurité inférieure (modificateur `--safe-area`) ; `disabled` désactive le glisser (modificateur `--disabled`). Le slot nommé `header` de l'en-tête rend par défaut la barre `__handle`, personnalisable.

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| anchors | Tableau des hauteurs d'aimantation (valeur numérique en px ou chaîne `'pourcentage'`) | `(number \| string)[]` | `[60, '40%']` |
| modelValue | Index du palier d'aimantation actuel (contrôlé ; palier le plus haut par défaut en l'absence) | `number` | — |
| contentDraggable | La zone de contenu est glissable (false : en-tête uniquement) | `boolean` | `true` |
| safeAreaInsetBottom | Marge de la zone de sécurité inférieure | `boolean` | `true` |
| disabled | Désactive le glisser | `boolean` | `false` |
| label | Nom accessible (par défaut « Panneau flottant, palier i/N » en l'absence) | `string` | — |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| update:modelValue | Changement de palier (`.sync` contrôlé) | `anchorIndex: number` |
| change | Changement du palier d'aimantation | `anchorIndex: number` |
| heightChange | Changement de la hauteur du panneau (glisser ou pose sur ancre) | `height: number` |

## Slots

| Slot | Description |
| --- | --- |
| header | Zone de la poignée d'en-tête (rend par défaut la barre indicatrice `lh-floating-panel__handle`) |
| default | Contenu du panneau |

## Accessibilité

Élément racine `role="region"` + `aria-label` (généré par `getFloatingPanelAria`
« Panneau flottant, palier i/N », `label` peut le remplacer).
