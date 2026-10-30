# Флажок

Флажок используется отдельно или в группе (`LhCheckboxGroup`). Члены группы идентифицируются через `value`; `disabled`/`size` группы применяются к дочерним элементам.

<DemoBlock name="checkbox" title="Флажок" :height="230">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <div class="demo-row" style="gap: 20px; flex-wrap: wrap">
      <LhCheckbox v-model="single" label="Отдельный флажок" name="agree" />
      <LhCheckbox v-model="indeterminate" label="Выбрать все" indeterminate />
      <LhCheckbox v-model="disabledSingle" label="Отключён" disabled />
    </div>
    <div>
      <LhCheckboxGroup v-model="picked" name="themes">
        <LhCheckbox label="Пейзаж" value="shan" />
        <LhCheckbox label="Цветы и птицы" value="hua" />
        <LhCheckbox label="Фигуры" value="ren" disabled />
      </LhCheckboxGroup>
    </div>
    <div>
      <LhCheckboxGroup v-model="picked" disabled>
        <LhCheckbox label="Пейзаж" value="shan" />
        <LhCheckbox label="Цветы и птицы" value="hua" />
      </LhCheckboxGroup>
      <p class="demo-note">Вся группа disabled</p>
    </div>
    <div class="demo-row" style="gap: 20px; flex-wrap: wrap; align-items: center">
      <LhCheckboxGroup v-model="picked" size="small">
        <LhCheckbox label="Пейзаж" value="shan" />
      </LhCheckboxGroup>
      <LhCheckboxGroup v-model="picked" size="large">
        <LhCheckbox label="Пейзаж" value="shan" />
      </LhCheckboxGroup>
    </div>
    <p class="demo-note">Значение группы: {{ JSON.stringify(picked) }}</p>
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

| Проп | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| v-model | Состояние выбора (model: modelValue/input) | `boolean` | `false` |
| value | Значение члена в группе | `unknown` | — |
| label | Текст (или слот по умолчанию) | `string` | — |
| indeterminate | Неопределённое состояние (применяется к нативному элементу) | `boolean` | `false` |
| disabled / size / name | — | — | — |

## CheckboxGroup Props

| Проп | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| v-model | Массив выбранных значений | `unknown[]` | `[]` |
| disabled / size / name | Применяются к дочерним элементам | — | — |

## Events

| Событие | Описание | Параметр колбэка |
| --- | --- | --- |
| input | Событие v-model | — |
| change | Срабатывает при изменении состояния выбора | `(checked)` |

Одноимённые события group агрегируют изменения дочерних элементов.
