# Casilla de verificación

Se usa marcada individualmente o en grupo (`LhCheckboxGroup`). Dentro del grupo, los miembros se identifican mediante `value`; las props disabled/size del group se aplican a los elementos secundarios.

<DemoBlock name="checkbox" title="Casilla de verificación" :height="230">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <div class="demo-row" style="gap: 20px; flex-wrap: wrap">
      <LhCheckbox v-model="single" label="Marcado individual" name="agree" />
      <LhCheckbox v-model="indeterminate" label="Seleccionar todo" indeterminate />
      <LhCheckbox v-model="disabledSingle" label="Deshabilitada" disabled />
    </div>
    <div>
      <LhCheckboxGroup v-model="picked" name="themes">
        <LhCheckbox label="Paisaje" value="shan" />
        <LhCheckbox label="Flores y pájaros" value="hua" />
        <LhCheckbox label="Figuras" value="ren" disabled />
      </LhCheckboxGroup>
    </div>
    <div>
      <LhCheckboxGroup v-model="picked" disabled>
        <LhCheckbox label="Paisaje" value="shan" />
        <LhCheckbox label="Flores y pájaros" value="hua" />
      </LhCheckboxGroup>
      <p class="demo-note">Todo el grupo deshabilitado</p>
    </div>
    <div class="demo-row" style="gap: 20px; flex-wrap: wrap; align-items: center">
      <LhCheckboxGroup v-model="picked" size="small">
        <LhCheckbox label="Paisaje" value="shan" />
      </LhCheckboxGroup>
      <LhCheckboxGroup v-model="picked" size="large">
        <LhCheckbox label="Paisaje" value="shan" />
      </LhCheckboxGroup>
    </div>
    <p class="demo-note">Valor del grupo: {{ JSON.stringify(picked) }}</p>
  </div>
</template>

<script>
export default {
  data: () => ({
    single: true,
    indeterminate: true,
    disabledSingle: false,
    picked: ['shan'],
  }),
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## Checkbox Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| v-model | Estado de marcado (model: modelValue/input) | `boolean` | `false` |
| value | Valor del miembro dentro del grupo | `unknown` | — |
| label | Texto (o el slot por defecto) | `string` | — |
| indeterminate | Estado indeterminado (actúa sobre el control nativo) | `boolean` | `false` |
| disabled / size / name | — | — | — |

## CheckboxGroup Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| v-model | Arreglo de valores marcados | `unknown[]` | `[]` |
| disabled / size / name | Se aplica a los elementos secundarios | — | — |

## Events

| Evento | Descripción | Parámetro del callback |
| --- | --- | --- |
| input | Evento de v-model | — |
| change | Se emite al cambiar el estado de marcado | `(checked)` |

El grupo emite esos mismos eventos cuando cambian sus elementos secundarios.
