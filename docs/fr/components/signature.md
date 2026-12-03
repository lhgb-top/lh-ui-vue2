# Signature

Planche de signature manuscrite en canvas 2d (la chaîne de tracé est dans `@lh-ui/share/core/signature` : lissage par interpolation de Bézier quadratique, anti-rebond des points, annulation par instantané et redessin de l'ensemble), classe racine `lh-signature`, les styles proviennent de share `styles/signature`.

<DemoBlock name="signature" title="Signature (couleur du trait / épaisseur / lignes auxiliaires / gomme / annulation et export)">
<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px; max-width: 480px">
    <LhSignature
      ref="sig"
      :line-width="lineWidth"
      :pen-color="penColor || undefined"
      :background-color="bgColor || undefined"
      :guideline="guideline"
      :disabled="disabled"
      :eraser="eraser"
      :height="height"
      label="Signature de paiement"
      @start="onStart"
      @signing="onSigning"
      @end="onEnd"
    />
    <span class="demo-note">
      Compteur d'événements : start {{ startCount }} / signing {{ signingCount }} / end {{ endCount }} ; état vide : {{ empty }}
    </span>
    <div class="demo-row" style="gap: 8px; flex-wrap: wrap">
      <LhButton size="small" @click="undo">Annuler</LhButton>
      <LhButton size="small" @click="clear">Effacer</LhButton>
      <LhButton size="small" @click="exportData">Exporter le dataURL</LhButton>
      <LhButton size="small" @click="guideline = !guideline">Lignes auxiliaires ({{ guideline }})</LhButton>
      <LhButton size="small" @click="eraser = !eraser">Gomme ({{ eraser }})</LhButton>
      <LhButton size="small" @click="disabled = !disabled">Désactivé ({{ disabled }})</LhButton>
    </div>
    <div class="demo-row" style="gap: 8px; flex-wrap: wrap; align-items: center">
      <LhInput v-model="penColor" style="width: 130px" placeholder="Couleur du trait (ex. #A63D40)" />
      <LhInput v-model="bgColor" style="width: 130px" placeholder="Couleur de fond (ex. #F6F1EA)" />
      <LhInputNumber v-model="lineWidth" :min="1" :max="12" />
      <span class="demo-note">Épaisseur {{ lineWidth }}</span>
      <LhInputNumber v-model="height" :min="80" :max="400" />
      <span class="demo-note">Hauteur {{ height }}</span>
    </div>
    <span v-if="dataUrl" class="demo-note">Longueur du dataURL {{ dataUrl.length }} (image/png)</span>
  </div>
</template>

<script>
export default {
  data: () => ({
    lineWidth: 3,
    penColor: '',
    bgColor: '',
    guideline: false,
    eraser: false,
    disabled: false,
    height: 200,
    startCount: 0,
    signingCount: 0,
    endCount: 0,
    empty: true,
    dataUrl: '',
  }),
  methods: {
    // Le type union de $refs n'inclut pas les méthodes exposées par le composant : appel après ressaisie uniforme
    sigRef() {
      return this.$refs.sig
    },
    onStart() {
      this.startCount++
    },
    onSigning() {
      this.signingCount++
    },
    onEnd() {
      this.endCount++
      this.empty = this.sigRef().isEmpty()
    },
    undo() {
      this.sigRef().undo()
      this.empty = this.sigRef().isEmpty()
    },
    clear() {
      this.sigRef().clear()
      this.empty = this.sigRef().isEmpty()
    },
    exportData() {
      this.dataUrl = this.sigRef().toDataURL('image/png')
    },
  },
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## Tracé et événements

Les événements pointer (souris / toucher unifiés) sont normalisés en points des coordonnées du canevas par `toSignaturePoint` ; pendant le déplacement, `drawSmoothSegment` trace incrémentalement les segments adjacents ; le lever de plume émet `start`, chaque point de déplacement émet `signing` (paramètre `{ x, y, t }`), et le lever final émet `end`. Après relâche, l'ensemble est redessiné à partir des instantanés afin que les segments incrémentaux et l'annulation / le redessin restent cohérents :

```vue
<LhSignature :line-width="3" pen-color="#A63D40" @start="onStart" @end="onEnd" />
```

## Annuler et effacer

Les traits sont stockés sous forme d'instantanés (`pushStroke`) ; `undo()` annule le dernier trait puis redessine à partir des instantanés via `redraw` : effacement → remplissage du fond → lignes auxiliaires → redessin trait par trait ; `clear()` efface tout ; `isEmpty()` teste la vacuité (un texte d'espace réservé est affiché en l'absence de trait) :

```vue
<LhSignature ref="sig" />
<LhButton @click="$refs.sig.undo()">Annuler</LhButton>
<LhButton @click="$refs.sig.clear()">Effacer</LhButton>
<LhButton @click="$refs.sig.toDataURL('image/png')">Exporter</LhButton>
```

## Lignes auxiliaires / couleur de fond / gomme

`guideline` trace une ligne pointillée de référence (aux deux tiers inférieurs du canevas) ; `backgroundColor` remplit le fond du canevas en couleur unie ; `eraser` bascule en mode gomme (les traits se composent en `destination-out`, effaçant le tracé), et la racine reçoit le modificateur `--eraser`.

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| penColor | Couleur du trait (repli sur le jeton `--lh-text-primary` en l'absence) | `string` | — |
| lineWidth | Épaisseur du trait en px | `number` | `3` |
| backgroundColor | Couleur de fond du canevas (transparent en l'absence) | `string` | — |
| disabled | Désactive le tracé (la racine reçoit `--disabled`) | `boolean` | `false` |
| guideline | Ligne auxiliaire de référence | `boolean` | `false` |
| height | Hauteur du canevas en px (hauteur du conteneur racine) | `number` | `200` |
| eraser | Mode gomme (efface le tracé) | `boolean` | `false` |
| label | Nom accessible (texte par défaut « signature » en l'absence) | `string` | — |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| start | Lever de plume (pointerdown) | — |
| signing | Tracé en cours (chaque point de déplacement) | `point: { x, y, t? }` |
| end | Fin du trait (pointerup / cancel) | — |

## Méthodes (appelées via ref)

| Méthode | Description | Paramètres |
| --- | --- | --- |
| toDataURL | Exporte le dataURL de l'image du canevas | `type?: string`, `quality?: number` |
| clear | Efface le canevas (conserve le fond / les lignes auxiliaires) | — |
| undo | Annule le dernier trait | — |
| isEmpty | Indique l'absence de trait | — |

## Accessibilité

Élément racine `role="img"` + `aria-label` (`label` peut remplacer la « signature » par défaut).
En l'absence de trait, le texte d'espace réservé `lh-signature__placeholder` est affiché ;
à l'état désactivé, la racine reçoit le modificateur `lh-signature--disabled`.
