# Qrcode code QR

Encodage QR code en JS pur développé en interne (`@lh-ui/share/core/qrcode`, ISO/IEC 18004 sur toute la chaîne : mode octet UTF-8 → correction Reed-Solomon → choix optimal du masque par pénalité → BCH des informations de format / version), la matrice est rendue en `<path>` SVG, le `viewBox` inclut la zone de silence ; classe racine `lh-qrcode`, les styles proviennent de share `styles/qrcode`.

<DemoBlock name="qrcode" title="Code QR (niveau de correction / taille / couleurs / dégradation sur état vide)"><!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px; max-width: 480px">
    <div class="demo-row" style="gap: 12px; flex-wrap: wrap; align-items: center">
      <LhInput v-model="text" placeholder="Texte à encoder" style="width: 220px" />
      <LhButton size="small" @click="cycleLevel">Niveau de correction : {{ level }}</LhButton>
    </div>
    <div class="demo-row" style="gap: 24px; flex-wrap: wrap; align-items: flex-start">
      <div class="demo-col" style="align-items: center; gap: 8px">
        <LhQrcode :value="text" :level="level" label="Code QR par défaut" />
        <span class="demo-note">Par défaut (niveau M / size=120)</span>
      </div>
      <div class="demo-col" style="align-items: center; gap: 8px">
        <LhQrcode :value="text" :level="level" :size="160" :margin="2" color="#A63D40" />
        <span class="demo-note">size=160 margin=2 modules cinabre</span>
      </div>
      <div class="demo-col" style="align-items: center; gap: 8px">
        <LhQrcode :value="text" :level="level" :version="5" bg-color="#F6F1EA" />
        <span class="demo-note">version=5 fixe + rect de fond</span>
      </div>
    </div>
    <div class="demo-row" style="gap: 24px; flex-wrap: wrap; align-items: flex-start">
      <div class="demo-col" style="align-items: center; gap: 8px">
        <LhQrcode value="" />
        <span class="demo-note">value vide = état vide</span>
      </div>
      <div class="demo-col" style="align-items: center; gap: 8px">
        <LhQrcode :value="tooLong" />
        <span class="demo-note">Texte surcapacité dégradé en état vide (console.warn)</span>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data: () => ({
    text: 'Famille lh-ui · encre de Chine',
    level: 'M',
    tooLong: 'lh-ui'.repeat(600),
  }),
  methods: {
    cycleLevel() {
      const order = ['L', 'M', 'Q', 'H']
      this.level = order[(order.indexOf(this.level) + 1) % order.length]
    },
  },
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## Niveau de correction et version

`level` prend les quatre paliers `L` / `M` / `Q` / `H` (`M` par défaut) ; plus le niveau est élevé, plus la redondance est grande et moins d'octets peuvent être stockés ; `version` va de 1 à 40 (`0` par défaut = choix automatique de la plus petite version capable de contenir le texte). Avec une `version` fixée, un texte dépassant la capacité de cette version lève une erreur, que le composateur protège via un `try/catch` pour dégrader en état vide avec un `console.warn` :

```vue
<LhQrcode value="https://lhgb.top" level="H" :version="10" />
```

## Taille et zone de silence

`size` contrôle la largeur / hauteur de rendu du svg (écrit dans la variable CSS racine `--lh-qrcode-size`, 120 par défaut) ; `margin` est le nombre de modules de la zone de silence (4 par défaut, valeur minimale de la spec), déjà inclus dans le `viewBox` :

```vue
<LhQrcode value="Encre de Chine" :size="160" :margin="2" />
```

## Couleurs

`color` est la couleur des modules, `bgColor` la couleur de fond (rendue en un `<rect>` remplissant le `viewBox`) ; en l'absence de `color`, repli sur le jeton `--lh-text-primary`, et en l'absence de `bgColor`, transparence (le fond du conteneur racine apparaît) :

```vue
<LhQrcode value="Cinabre" color="#A63D40" bg-color="#F6F1EA" />
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| value | Texte à encoder (UTF-8, chinois pris en charge) | `string` | `''` |
| level | Niveau de correction d'erreur | `'L' \| 'M' \| 'Q' \| 'H'` | `'M'` |
| version | Version 1-40 (0 = choix automatique de la plus petite version capable de contenir le texte) | `number` | `0` |
| margin | Nombre de modules de la zone de silence | `number` | `4` |
| color | Couleur de premier plan (couleur des modules, repli sur les jetons lh-qrcode en l'absence) | `string` | — |
| bgColor | Couleur de fond (repli sur les jetons lh-qrcode en l'absence) | `string` | — |
| size | Taille en px (taille du canevas de rendu) | `number` | `120` |
| label | Nom accessible (texte par défaut « code QR » en l'absence) | `string` | — |

## Accessibilité

Élément racine `role="img"` + `aria-label` (`label` peut remplacer le « code QR » par défaut).
En cas de `value` vide ou de dégradation surcapacité, aucun `svg` n'est rendu et le nœud racine conserve le modificateur `lh-qrcode--empty`.
