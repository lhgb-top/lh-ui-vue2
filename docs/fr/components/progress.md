# Barre de progression

Visualisation de la progression d'une tâche. Deux formes, linéaire et en anneau ; couleurs par état, fonction de couleur personnalisée et formatage du texte.

<DemoBlock name="progress" title="Barre de progression" :height="520">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col">
    <p class="demo-note">Forme line (linéaire)</p>
    <LhProgress :percentage="30" />
    <LhProgress :percentage="70" status="success" />
    <LhProgress :percentage="45" status="warning" />
    <LhProgress :percentage="20" status="danger" />
    <LhProgress :percentage="60" :stroke-width="20" :format="fmt" />
    <LhProgress :percentage="100" :show-text="false" />
    <p class="demo-note">Forme circle (en anneau) : width contrôle la taille du canevas, strokeWidth l'épaisseur du trait</p>
    <div class="demo-row" style="gap: 32px; flex-wrap: wrap">
      <LhProgress type="circle" :percentage="75" />
      <LhProgress type="circle" :percentage="40" :width="120" :stroke-width="14" status="warning" />
      <LhProgress type="circle" :percentage="100" status="success" :format="fmt" />
    </div>
    <p class="demo-note">color : une chaîne, ou une fonction renvoyant une couleur en fonction du pourcentage</p>
    <LhProgress :percentage="percent" :color="colorFn" />
    <LhButton size="small" @click="bump">{{ percent >= 100 ? 'Réinitialiser' : '+10' }}</LhButton>
  </div>
</template>

<script>
export default {
  data: () => ({
    percent: 30,
  }),
  methods: {
    fmt(p) {
      return `${p} %`
    },
    colorFn(p) {
      if (p < 40) return 'var(--lh-danger-color)'
      if (p < 80) return 'var(--lh-warning-color)'
      return 'var(--lh-success-color)'
    },
    bump() {
      this.percent = this.percent >= 100 ? 0 : this.percent + 10
    },
  },
}
</script>
```
<!-- gen-demo-code:end -->

</DemoBlock>

## Props

| Propriété | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| percentage | Pourcentage de progression, 0-100 (les valeurs hors plage sont automatiquement clampées) | `number` | — |
| type | Type | `'line' \| 'circle'` | `'line'` |
| status | Couleur de l'état | `'default' \| 'success' \| 'warning' \| 'danger'` | `'default'` |
| color | Couleur de la barre : une chaîne, ou une fonction renvoyant une couleur selon le pourcentage | `string \| ((percentage: number) => string)` | — |
| strokeWidth | Épaisseur du trait en px (hauteur pour line, épaisseur du trait pour circle) | `number` | — |
| width | Largeur du canevas en mode circle (px) | `number` | — |
| showText | Affiche le texte de progression | `boolean` | `true` |
| format | Formatage personnalisé du texte | `(percentage: number) => string` | — |
| sx | Raccourci de mise en page sx | — | — |
