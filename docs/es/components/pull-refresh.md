# PullRefresh desliza para actualizar

Actualización al deslizar hacia abajo: máquina de estados de gestos pulling → loosing → loading → success; la conversión de amortiguación del desplazamiento
(`dampenPull`) y la detección del tope superior (`canPull`) consumen por completo la lógica pura de
`@lh-ui/share/core/pull-refresh`. Los tres extremos web implementan los gestos touch a mano.

<DemoBlock name="pull-refresh" title="Deslizar para actualizar (disparo al soltar + aviso de éxito)" :height="260">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <div class="pull-demo-scroll">
      <LhPullRefresh v-model="refreshing" :head-height="50" @refresh="onRefresh">
        <div v-for="item in items" :key="item" class="pull-demo-item">Elemento {{ item }}</div>
      </LhPullRefresh>
    </div>
    <p class="demo-note">{{ items.length }} elementos · actualizado {{ times }} veces</p>
  </div>
</template>

<script>
export default {
  data: () => ({
    refreshing: false,
    items: [1, 2, 3],
    times: 0,
  }),
  methods: {
    onRefresh() {
      setTimeout(() => {
        this.times += 1
        this.items = [1, 2, 3].map((i) => i + this.times * 3)
        this.refreshing = false
      }, 800)
    },
  },
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## Cabecera personalizada

El slot con nombre `head` sustituye el aviso de texto predeterminado (parámetro de ámbito `{ state }`):

```vue
<LhPullRefresh v-model="refreshing">
  <template #head="{ state }">
    <span v-if="state === 'loading'">Cargando…</span>
    <span v-else>{{ state === 'loosing' ? 'Suelta para actualizar' : 'Desliza hacia abajo para actualizar' }}</span>
  </template>
  <div>Contenido</div>
</LhPullRefresh>
```

## Deshabilitar

```vue
<LhPullRefresh :model-value="false" disabled />
```

## Props

| Propiedad | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| modelValue | Actualizando (controlado, v-model; el usuario lo pone a false tras pedir los datos) | `boolean` | `false` |
| headHeight | Altura de la cabecera / umbral de disparo en px | `number` | `50` |
| pullingText | Aviso durante el deslizamiento (si no se pasa, paquete de idioma pullRefresh.pulling) | `string` | — |
| loosingText | Aviso al soltar (si no se pasa, paquete de idioma pullRefresh.loosing) | `string` | — |
| loadingText | Aviso durante la actualización (si no se pasa, paquete de idioma pullRefresh.loading) | `string` | — |
| successText | Aviso de éxito (si no se pasa, paquete de idioma pullRefresh.success) | `string` | — |
| disabled | Deshabilitar el deslizamiento | `boolean` | `false` |
| sx | Propiedad de diseño rápido sx | `LhSxProps` | — |

## Eventos

| Evento | Descripción | Payload |
| --- | --- | --- |
| update:modelValue | Cambio del estado de actualización (reescritura al iniciar/terminar la actualización, ruta v-model) | `value: boolean` |
| refresh | Liberación tras superar el umbral en el deslizamiento desde el tope: el usuario debe poner modelValue=false tras pedir los datos | — |

## Slots

| Slot | Descripción |
| --- | --- |
| default | Contenido de la página |
| head | Cabecera personalizada (parámetro de ámbito `{ state }`) |

## Accesibilidad

El elemento raíz refleja la actualización con `aria-busy`.
