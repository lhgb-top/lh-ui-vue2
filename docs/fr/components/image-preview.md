# Aperçu d'image

Boîte de dialogue d'aperçu d'image : masque plein écran + navigation d'images, avec indicateur d'index, boutons de navigation / fermeture sur desktop, navigation au clavier ←/→ et fermeture par Esc, zoom à la molette, déplacement par glisser et changement d'image par balayage horizontal. Les conversions d'index, le clamping du zoom et les limites du glisser se trouvent dans la logique pure de `@lh-ui/share/core/image-preview` ; ce composant n'assure que la colle réactive et le template des gestes ; les styles proviennent de share `styles/image-preview`.

`modelValue` est l'index actuel contrôlé (`-1` ou absent = fermé). La double liaison utilise la convention `.sync` :

```vue
<LhImagePreview :images="images" :model-value.sync="current" />
```

<DemoBlock name="image-preview" title="Aperçu d'image (ouverture contrôlée / loop / indicateur d'index / fermeture par le masque)"><!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px; max-width: 480px">
    <div class="demo-row" style="gap: 8px">
      <LhButton size="small" @click="open(0)">Ouvrir la 1re image</LhButton>
      <LhButton size="small" @click="open(2)">Ouvrir la 3e image</LhButton>
      <LhButton size="small" @click="open(99)">Index hors plage normalisé</LhButton>
    </div>
    <div class="demo-row" style="gap: 8px">
      <LhButton size="small" @click="loop = !loop">Basculer loop (actuel {{ loop }})</LhButton>
      <LhButton size="small" @click="showIndex = !showIndex">Indicateur d'index ({{ showIndex }})</LhButton>
      <LhButton size="small" @click="closeOverlay = !closeOverlay">Fermeture au clic sur le masque ({{ closeOverlay }})</LhButton>
    </div>
    <LhImagePreview
      :images="images"
      :model-value.sync="current"
      :loop="loop"
      :show-index="showIndex"
      :close-on-press-overlay="closeOverlay"
      label="Album d'encre de Chine"
    />
    <span class="demo-note">current = {{ current }} (-1 = fermé) ; ←/→ pour naviguer, Esc pour fermer, molette pour zoomer</span>
  </div>
</template>

<script>
export default {
  data: () => ({
    current: -1,
    loop: true,
    showIndex: true,
    closeOverlay: true,
    images: [
      'data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20width=%27640%27%20height=%27420%27%3E%3Crect%20width=%27640%27%20height=%27420%27%20fill=%27%23e8e2d5%27/%3E%3Ctext%20x=%2750%%27%20y=%2750%%27%20font-size=%2740%27%20fill=%27%232b4c7c%27%20text-anchor=%27middle%27%20font-family=%27serif%27%3ERuisseau%3C/text%3E%3C/svg%3E',
      'data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20width=%27640%27%20height=%27420%27%3E%3Crect%20width=%27640%27%20height=%27420%27%20fill=%27%23d8d0bd%27/%3E%3Ctext%20x=%2750%%27%20y=%2750%%27%20font-size=%2740%27%20fill=%27%23a63d40%27%20text-anchor=%27middle%27%20font-family=%27serif%27%3EBrume%3C/text%3E%3C/svg%3E',
      'data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20width=%27640%27%20height=%27420%27%3E%3Crect%20width=%27640%27%20height=%27420%27%20fill=%27%23cfc6b0%27/%3E%3Ctext%20x=%2750%%27%20y=%2750%%27%20font-size=%2740%27%20fill=%27%233a7d5a%27%20text-anchor=%27middle%27%20font-family=%27serif%27%3EPin%3C/text%3E%3C/svg%3E',
    ],
  }),
  methods: {
    open(index) {
      this.current = index
    },
  },
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## Index contrôlé

`modelValue` est l'index contrôlé : `-1` (ou absent) correspond à l'état fermé, `>= 0` à l'état ouvert.
La navigation, le balayage et `open()` renvoient tous l'index normalisé via `update:modelValue` ;
une modification externe directe de `modelValue` fonctionne aussi (les index hors plage sont normalisés
par `resolveImagePreviewIndex` : rebouclage par modulo en mode loop, clampé aux extrêmes sinon) :

```vue
<LhImagePreview :images="images" :model-value="2" />
```

## Navigation et boucle

`loop` (`true` par défaut) permet le rebouclage entre le début et la fin ; à l'extrémité et en l'absence
de boucle, les boutons de navigation desktop sont masqués (`getPrevIndex` / `getNextIndex` renvoient `-1`,
donc pas de rendu). Sur mobile (écran étroit), les boutons de navigation sont automatiquement masqués
par les styles et le balayage prend le relais :

```vue
<LhImagePreview :images="images" :model-value.sync="current" :loop="false" />
```

## Gestes et clavier

- Balayage horizontal (à la taille d'origine, déplacement supérieur à 50px) : balayage à droite = image précédente, à gauche = image suivante
- Déplacement par glisser (en mode zoomé `scale > 1`) : `clampPan` limite le déplacement pour ne pas découvrir les bords
- Zoom à la molette : avance par paliers, clampé à `[minZoom, maxZoom]` (1 à 3 par défaut)
- Clavier : `←` / `→` pour naviguer, `Esc` pour fermer (actif lorsque l'aperçu est visible)
- Clic sur le masque : ferme lorsque `closeOnPressOverlay` (`true` par défaut)

`swipeDuration` (300 ms par défaut) contrôle la durée de la transition de navigation / rebond.

## Méthodes

Appelées via `ref` (exposées par `defineExpose`) :

| Méthode | Description |
| --- | --- |
| open(index?) | Ouvre l'aperçu (image 0 par défaut ; l'index est normalisé) |
| close() | Ferme l'aperçu (passe à -1 et émet `close`) |
| prev() | Image précédente (sans action à l'extrémité en l'absence de boucle) |
| next() | Image suivante (sans action à l'extrémité en l'absence de boucle) |

```vue
<LhImagePreview ref="preview" :images="images" :model-value.sync="current" />
```

```js
this.$refs.preview.open(1)
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| images | Liste des adresses des images (les url vides sont filtrées) | `string[]` | `[]` |
| modelValue | Index actuel (contrôlé ; -1 / absent = fermé) | `number` | `-` |
| loop | Navigation en boucle | `boolean` | `true` |
| showIndex | Affiche l'indicateur d'index (par ex. « 1 / 5 ») | `boolean` | `true` |
| swipeDuration | Durée de la transition de balayage / navigation en ms | `number` | `300` |
| closeOnPressOverlay | Fermeture au clic sur le masque | `boolean` | `true` |
| showClose | Bouton de fermeture sur desktop | `boolean` | `true` |
| minZoom | Zoom minimal | `number` | `1` |
| maxZoom | Zoom maximal | `number` | `3` |
| label | Nom accessible (texte par défaut en l'absence) | `string` | — |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| update:modelValue | Changement d'index (reflux `.sync`, y compris -1 à la fermeture) | `value: number` |
| change | Changement de l'index de l'aperçu | `index: number` |
| close | Fermeture de l'aperçu | — |

## Accessibilité

L'élément racine reçoit de `getImagePreviewAria` un `aria-label` (le `label` personnalisé est prioritaire,
sinon annonce « Aperçu d'image, i / N ») et déclare `role="dialog"`,
`aria-modal="true"` ; les boutons de navigation / fermeture portent tous un `aria-label`.
