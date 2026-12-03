# Código QR

Codificación de código QR propia y puramente JS (`@lh-ui/share/core/qrcode`, ISO/IEC 18004 en toda la cadena:
modo de bytes UTF-8 → corrección de errores Reed-Solomon → selección óptima de la máscara por penalización →
información de formato / versión con BCH); la matriz se renderiza como `<path>` de SVG y el `viewBox` incluye la zona de silenced; la clase raíz es `lh-qrcode`
y los estilos provienen de share `styles/qrcode`.

<DemoBlock name="qrcode" title="Código QR (nivel de corrección / tamaño / color / degradación en estado vacío)"><!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px; max-width: 480px">
    <div class="demo-row" style="gap: 12px; flex-wrap: wrap; align-items: center">
      <LhInput v-model="text" placeholder="Texto a codificar" style="width: 220px" />
      <LhButton size="small" @click="cycleLevel">Nivel de corrección: {{ level }}</LhButton>
    </div>
    <div class="demo-row" style="gap: 24px; flex-wrap: wrap; align-items: flex-start">
      <div class="demo-col" style="align-items: center; gap: 8px">
        <LhQrcode :value="text" :level="level" label="Código QR predeterminado" />
        <span class="demo-note">Predeterminado (nivel M / size=120)</span>
      </div>
      <div class="demo-col" style="align-items: center; gap: 8px">
        <LhQrcode :value="text" :level="level" :size="160" :margin="2" color="#A63D40" />
        <span class="demo-note">size=160 margin=2, módulos cinabrio</span>
      </div>
      <div class="demo-col" style="align-items: center; gap: 8px">
        <LhQrcode :value="text" :level="level" :version="5" bg-color="#F6F1EA" />
        <span class="demo-note">version=5 fijo + rect de fondo</span>
      </div>
    </div>
    <div class="demo-row" style="gap: 24px; flex-wrap: wrap; align-items: flex-start">
      <div class="demo-col" style="align-items: center; gap: 8px">
        <LhQrcode value="" />
        <span class="demo-note">Estado vacío con value vacío</span>
      </div>
      <div class="demo-col" style="align-items: center; gap: 8px">
        <LhQrcode :value="tooLong" />
        <span class="demo-note">Texto por encima de la capacidad degradado a estado vacío (console.warn)</span>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data: () => ({
    text: 'Familia lh-ui · pintura a tinta',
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

## Nivel de corrección y versión

`level` tiene cuatro niveles `L` / `M` / `Q` / `H` (`M` por defecto); cuanto más alto es el nivel, mayor es la redundancia y menor la capacidad en bytes;
`version` va de 1 a 40 (`0` por defecto = se elige automáticamente la versión más pequeña que pueda contenerlo). Con un `version` fijo,
si el texto supera la capacidad de esa versión se lanza un error; el componente lo protege con `try/catch`, degradando a estado vacío y emitiendo `console.warn`:

```vue
<LhQrcode value="https://lhgb.top" level="H" :version="10" />
```

## Tamaño y zona de silencio

`size` controla la anchura y la altura del svg renderizado (se escribe en la variable CSS raíz `--lh-qrcode-size`, 120 por defecto);
`margin` es el número de módulos de la zona de silencio (4 por defecto, el mínimo del spec) y ya está incluido en el `viewBox`:

```vue
<LhQrcode value="Tinta y pintura tradicional" :size="160" :margin="2" />
```

## Color

`color` es el color de los módulos y `bgColor`, el color de fondo (se renderiza como un `<rect>` que cubre el `viewBox`);
si no se pasa `color`, se aplica el token `--lh-text-primary` por defecto; si no se pasa `bgColor`, es transparente (deja ver
el fondo del contenedor raíz):

```vue
<LhQrcode value="Cinabrio" color="#A63D40" bg-color="#F6F1EA" />
```

## Props

| Propiedad | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| value | Texto a codificar (UTF-8, admite chino) | `string` | `''` |
| level | Nivel de corrección de errores | `'L' \| 'M' \| 'Q' \| 'H'` | `'M'` |
| version | Versión 1-40 (0 = selección automática de la versión más pequeña con capacidad suficiente) | `number` | `0` |
| margin | Número de módulos de la zona de silencio | `number` | `4` |
| color | Color de primer plano (de los módulos; si no se pasa, token de lh-qrcode) | `string` | — |
| bgColor | Color de fondo (si no se pasa, token de lh-qrcode) | `string` | — |
| size | Tamaño en px (del lienzo de renderizado) | `number` | `120` |
| label | Nombre accesible (si no se pasa, texto predeterminado «Código QR») | `string` | — |

## Accesibilidad

El elemento raíz usa `role="img"` + `aria-label` (`label` puede sobrescribir el «Código QR» predeterminado).
Con `value` vacío o una degradación por exceso de capacidad, no se genera el `svg`; el nodo raíz conserva el modificador `lh-qrcode--empty`.
