# Cuenta regresiva

Cuenta regresiva en tiempo real: impulsada por la diferencia del reloj de pared (no deriva al cambiar de pestaña en segundo plano), admite dos modos: visualización controlada y cuenta autónoma no controlada,
tokens de formato `DD / HH / mm / ss / S`.

<DemoBlock name="countdown" title="Cuenta regresiva" :height="200">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <div class="demo-row" style="gap: 24px; flex-wrap: wrap; align-items: baseline">
      <LhCountdown :time="2 * 3600 * 1000" />
      <LhCountdown :time="90 * 1000" format="mm:ss" />
      <LhCountdown :time="26 * 3600 * 1000 + 1500" format="DD天HH:mm:ss.S" millisecond />
    </div>
    <div class="demo-row" style="gap: 24px; flex-wrap: wrap; align-items: baseline">
      <LhCountdown v-model="controlled" />
      <LhButton size="small" @click="controlled = Math.max(0, controlled - 1000)">-1s</LhButton>
      <span class="demo-note">Visualización controlada: {{ controlled }}ms (el componente no se autogestiona)</span>
    </div>
  </div>
</template>

<script>
export default {
  data: () => ({
    controlled: 65000,
  }),
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## Props

| Propiedad | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| v-model / modelValue | Milisegundos restantes (visualización controlada: el componente no se autogestiona; en Vue2 se usa la prop `modelValue` + el evento `input`) | `number` | — |
| time | Duración total no controlada en ms (tras el montaje, autoStart inicia la cuenta) | `number` | — |
| format | Cadena de formato (tokens `DD/HH/mm/ss/S`; si no hay DD, HH asume el total de horas) | `string` | `'HH:mm:ss'` |
| autoStart | Comenzar automáticamente tras el montaje en modo no controlado | `boolean` | `true` |
| millisecond | Refrescar fotograma a fotograma (recomendado cuando se muestra la posición de milisegundos) | `boolean` | `false` |
| disabled | Deshabilitar (se atenúa y se pausa la cuenta) | `boolean` | `false` |
| ariaLabel | Nombre de accesibilidad (si no se pasa, se toma del texto con formato) | `string` | — |
| sx | Propiedad de diseño rápido sx | — | — |

## Eventos

| Evento | Descripción | Parámetro de callback |
| --- | --- | --- |
| input | Evento de doble enlace de v-model (visualización controlada) | `(value: number)` |
| change | Cambio en los milisegundos restantes (callback de cada paso en modo no controlado) | `(value: number)` |
| finish | La cuenta regresiva llega a cero | `()` |

## Métodos (ref)

| Método | Descripción |
| --- | --- |
| start() | Iniciar / reanudar (continúa desde el punto de pausa) |
| pause() | Pausar (recordando el tiempo restante) |
| reset() | Reiniciar a la duración total de time (con autoStart, reinicia de inmediato) |

## Accesibilidad

- El elemento raíz usa `role="timer"`; el nombre accesible se toma de `ariaLabel` o del texto con formato
