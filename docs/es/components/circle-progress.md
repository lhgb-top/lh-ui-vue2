# Anillo de progreso

Indicador de progreso circular: expresa el porcentaje con dos circle de svg (pista + arco de progreso), puramente controlado, sin estado interno ni eventos.
La conversión geométrica (radio / circunferencia / dasharray / ángulo de rotación inicial) y la normalización de colores se encuentran por completo
en la lógica pura de `@lh-ui/share/core/circle-progress`; este componente solo aporta el pegamento reactivo y la plantilla.

`modelValue` es el porcentaje controlado de 0 a 100; los valores fuera de rango se limitan mediante share core (`clampPercent`);
`startAngle` toma las 12 en punto como 0 grados y crece en sentido horario (como las agujas del reloj); cuando `clockwise=false`,
el svg añade `scaleX(-1)` para invertir el sentido del barrido.

<DemoBlock name="circle-progress" title="Anillo de progreso (tamaño / color sólido y degradado / dirección y ángulo inicial / texto)"><!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px; flex-wrap: wrap; flex-direction: row; align-items: flex-start">
    <div class="demo-col" style="align-items: center; gap: 8px">
      <LhCircleProgress :model-value="percent" />
      <span class="demo-note">Predeterminado (percent controlado = {{ percent }})</span>
    </div>
    <div class="demo-col" style="align-items: center; gap: 8px">
      <LhCircleProgress :model-value="percent" :size="80" :stroke-width="4" />
      <span class="demo-note">size=80 strokeWidth=4</span>
    </div>
    <div class="demo-col" style="align-items: center; gap: 8px">
      <LhCircleProgress :model-value="percent" color="#A63D40" track-color="#EDE8E0" />
      <span class="demo-note">Color sólido + trackColor</span>
    </div>
    <div class="demo-col" style="align-items: center; gap: 8px">
      <LhCircleProgress :model-value="percent" :color="['#2B4C7C', '#3A7D5A']" />
      <span class="demo-note">Degradado de dos colores</span>
    </div>
    <div class="demo-col" style="align-items: center; gap: 8px">
      <LhCircleProgress :model-value="percent" :clockwise="false" :start-angle="90" />
      <span class="demo-note">Sentido antihorario + inicio a las 3 en punto</span>
    </div>
    <div class="demo-col" style="align-items: center; gap: 8px">
      <LhCircleProgress :model-value="percent" :show-text="false" linecap="butt" />
      <span class="demo-note">Sin texto + linecap=butt</span>
    </div>
    <div class="demo-col" style="align-items: center; gap: 8px">
      <LhCircleProgress :model-value="percent" :format="format" label="Progreso digitalizado" />
      <span class="demo-note">Texto personalizado con format</span>
    </div>
    <div class="demo-col" style="align-items: center; gap: 8px">
      <LhCircleProgress :model-value="percent" label="Progreso de captura">
        <span style="font-size: 12px">{{ percent }}/100</span>
      </LhCircleProgress>
      <span class="demo-note">Slot predeterminado que sobrescribe el texto</span>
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
      return `${v} /100`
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

## Tamaño y grosor

`size` es el diámetro del anillo (px) y `strokeWidth`, el grosor del trazo (px); el radio se calcula como
`(size - strokeWidth) / 2`, de modo que el trazo no sale de la ventanilla (viewport):

```vue
<LhCircleProgress :model-value="70" :size="80" :stroke-width="4" />
```

## Color

`color` admite una cadena de color sólido o un arreglo de colores de degradado (cuando el arreglo tiene ≥2 elementos, se renderiza un `defs > linearGradient`
con los puntos extremos distribuidos a partes iguales); `trackColor` sobrescribe el color de la pista. Si no se pasa ninguno,
se aplica el valor por defecto de los tokens de `lh-circle-progress` (`--lh-primary-color` / gris de pista):

```vue
<LhCircleProgress :model-value="70" color="#A63D40" track-color="#EDE8E0" />
<LhCircleProgress :model-value="70" :color="['#2B4C7C', '#3A7D5A']" />
```

## Dirección y ángulo inicial

`startAngle` (grados, 0 = 12 en punto, positivo en sentido horario) determina la posición inicial y se convierte internamente en una transformación
`rotate` de svg (el circle de SVG empieza por defecto a las 3 en punto); `clockwise=false` añade
`scaleX(-1)` para invertir el conjunto:

```vue
<LhCircleProgress :model-value="70" :clockwise="false" :start-angle="90" />
```

## Forma de los extremos y texto

`linecap` toma `butt` / `round` / `square` (`round` por defecto). Con `showText=false`
la raíz añade el modificador `--no-text` y oculta el texto dentro del anillo; `format` personaliza el texto predeterminado
(recibe el porcentaje ya limitado); el slot predeterminado sobrescribe todo el texto:

```vue
<LhCircleProgress :model-value="70" :format="(v) => `${v} /100`" />
<LhCircleProgress :model-value="70" label="Progreso de captura">
  <span style="font-size: 12px;">70/100</span>
</LhCircleProgress>
```

## Props

| Propiedad | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| modelValue | Porcentaje de progreso 0-100 (controlado; los valores fuera de rango se limitan) | `number` | `0` |
| size | Tamaño del anillo en px (diámetro) | `number` | `120` |
| strokeWidth | Grosor del trazo en px | `number` | `6` |
| color | Color de progreso: cadena de color sólido o arreglo de colores de degradado (arreglos con ≥2 elementos forman los extremos del linearGradient) | `string \| string[]` | — |
| trackColor | Color de la pista (si no se pasa, se aplica el valor por defecto del token) | `string` | — |
| clockwise | Sentido horario (con false, el svg añade scaleX(-1)) | `boolean` | `true` |
| startAngle | Ángulo inicial (grados, 0 = las 12 en punto, positivo en sentido horario) | `number` | `0` |
| showText | Mostrar el texto predeterminado del porcentaje | `boolean` | `true` |
| format | Formato del texto (recibe el porcentaje ya limitado; por defecto, el porcentaje entero con el signo %) | `(percentage: number) => string` | — |
| linecap | Forma de los extremos del trazo | `'butt' \| 'round' \| 'square'` | `'round'` |
| label | Nombre accesible (aria-label) | `string` | — |
| sx | Propiedad de diseño rápido sx | `LhSxProps` | — |

## Slots

| Slot | Descripción | Parámetros de ámbito |
| --- | --- | --- |
| default | Sobrescribe el texto predeterminado dentro del anillo (por defecto, renderiza el resultado de `formatCircleText`) | — |

## Accesibilidad

El elemento raíz recibe de `getCircleProgressAria` `role="progressbar"`,
`aria-valuemin="0"`, `aria-valuemax="100"` y `aria-valuenow` (el porcentaje ya limitado);
`label` proporciona el nombre accesible (obligatorio si no hay texto visible).
