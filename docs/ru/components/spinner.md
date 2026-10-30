# Spinner (вращающийся индикатор)

Лёгкий вращающийся индикатор загрузки. `size` — три предустановленных значения или число; если `color` не передан, наследует `currentColor`.

<DemoBlock name="spinner" title="Вращающийся индикатор" :height="200">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col">
    <div class="demo-row" style="gap: 48px; flex-wrap: wrap">
      <div class="demo-col" style="align-items: center; gap: 8px">
        <LhSpinner size="small" />
        <span class="demo-note">small</span>
      </div>
      <div class="demo-col" style="align-items: center; gap: 8px">
        <LhSpinner />
        <span class="demo-note">default</span>
      </div>
      <div class="demo-col" style="align-items: center; gap: 8px">
        <LhSpinner size="large" />
        <span class="demo-note">large</span>
      </div>
      <div class="demo-col" style="align-items: center; gap: 8px">
        <LhSpinner :size="56" color="var(--lh-primary-color)" />
        <span class="demo-note">Пользовательский size=56 + color</span>
      </div>
    </div>
  </div>
</template>
```
<!-- gen-demo-code:end -->

</DemoBlock>

## Props

| Проп | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| size | Размер | `'small' \| 'default' \| 'large' \| number` | `'default'` |
| color | Цвет вращения (значение CSS color; если не передан, наследует currentColor) | `string` | — |
| sx | Компактная раскладка через sx | — | — |
