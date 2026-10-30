# Barra de progreso

Visualización del progreso de las tareas. Dos formas, lineal y circular; admite la coloración por estado, una función de color personalizada y el formato del texto.

<DemoBlock name="progress" title="Barra de progreso" :height="520">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col">
    <p class="demo-note">line: lineal</p>
    <LhProgress :percentage="30" />
    <LhProgress :percentage="70" status="success" />
    <LhProgress :percentage="45" status="warning" />
    <LhProgress :percentage="20" status="danger" />
    <LhProgress :percentage="60" :stroke-width="20" :format="fmt" />
    <LhProgress :percentage="100" :show-text="false" />
    <p class="demo-note">circle: circular (width controla el tamaño del lienzo; strokeWidth, el grosor del trazo)</p>
    <div class="demo-row" style="gap: 32px; flex-wrap: wrap">
      <LhProgress type="circle" :percentage="75" />
      <LhProgress type="circle" :percentage="40" :width="120" :stroke-width="14" status="warning" />
      <LhProgress type="circle" :percentage="100" status="success" :format="fmt" />
    </div>
    <p class="demo-note">color: cadena o función que devuelve un color según el porcentaje</p>
    <LhProgress :percentage="percent" :color="colorFn" />
    <LhButton size="small" @click="bump">{{ percent >= 100 ? 'Reiniciar' : '+10' }}</LhButton>
  </div>
</template>

<script>
export default {
  data: () => ({
    percent: 30,
  }),
  methods: {
    fmt(p) {
      return `${p}%`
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

| Propiedad | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| percentage | Porcentaje de progreso 0-100 (si se excede, se limita automáticamente) | `number` | — |
| type | Tipo | `'line' \| 'circle'` | `'line'` |
| status | Coloración por estado | `'default' \| 'success' \| 'warning' \| 'danger'` | `'default'` |
| color | Color de la barra: cadena o función que devuelve un color según el porcentaje | `string \| ((percentage: number) => string)` | — |
| strokeWidth | Grosor de la línea en px (en line, la altura; en circle, el grosor del trazo) | `number` | — |
| width | Anchura del lienzo en el modo circular (px) | `number` | — |
| showText | Si se muestra el texto del progreso | `boolean` | `true` |
| format | Formato personalizado del texto | `(percentage: number) => string` | — |
| sx | Propiedad de diseño rápido sx | — | — |
