# Case à cocher

Utilisation seule ou en groupe (`LhCheckboxGroup`). Les membres du groupe sont identifiés par `value` ; les props disabled/size du groupe s'appliquent aux enfants.

<DemoBlock name="checkbox" title="Case à cocher" :height="230">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <div class="demo-row" style="gap: 20px; flex-wrap: wrap">
      <LhCheckbox v-model="single" label="Case seule" name="agree" />
      <LhCheckbox v-model="indeterminate" label="Tout sélectionner" indeterminate />
      <LhCheckbox v-model="disabledSingle" label="Désactivé" disabled />
    </div>
    <div>
      <LhCheckboxGroup v-model="picked" name="themes">
        <LhCheckbox label="Paysage" value="shan" />
        <LhCheckbox label="Fleurs et oiseaux" value="hua" />
        <LhCheckbox label="Personnage" value="ren" disabled />
      </LhCheckboxGroup>
    </div>
    <div>
      <LhCheckboxGroup v-model="picked" disabled>
        <LhCheckbox label="Paysage" value="shan" />
        <LhCheckbox label="Fleurs et oiseaux" value="hua" />
      </LhCheckboxGroup>
      <p class="demo-note">Tout le groupe est désactivé</p>
    </div>
    <div class="demo-row" style="gap: 20px; flex-wrap: wrap; align-items: center">
      <LhCheckboxGroup v-model="picked" size="small">
        <LhCheckbox label="Paysage" value="shan" />
      </LhCheckboxGroup>
      <LhCheckboxGroup v-model="picked" size="large">
        <LhCheckbox label="Paysage" value="shan" />
      </LhCheckboxGroup>
    </div>
    <p class="demo-note">Valeur du groupe : {{ JSON.stringify(picked) }}</p>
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

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| v-model | État coché (model : modelValue/input) | `boolean` | `false` |
| value | Valeur du membre au sein du groupe | `unknown` | — |
| label | Texte (ou slot par défaut) | `string` | — |
| indeterminate | État indéterminé (agit sur le contrôle natif) | `boolean` | `false` |
| disabled / size / name | — | — | — |

## CheckboxGroup Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| v-model | Tableau des valeurs cochées | `unknown[]` | `[]` |
| disabled / size / name | S'appliquent aux enfants | — | — |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| input | Événement v-model | — |
| change | Émis lorsque l'état coché change | `(checked)` |

Les événements homonymes du groupe agrègent les changements des enfants.
