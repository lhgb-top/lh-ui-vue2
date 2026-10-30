# Контейнер макета

Каркас страницы в целом: набор из `LhLayout` / `LhHeader` / `LhAside` / `LhMain` / `LhFooter`; при наличии Aside направление автоматически становится вертикальным.

<DemoBlock name="layout" title="Макет" :height="260">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div style="height: 200px; border: 1px solid var(--lh-border-color); border-radius: 6px; overflow: hidden">
    <LhLayout>
      <LhLayoutHeader style="background: var(--lh-primary-color); color: #fff; padding: 0 16px; line-height: 56px">
        Header
      </LhLayoutHeader>
      <LhLayout direction="horizontal">
        <LhLayoutAside
          :width="160"
          aria-label="Боковая навигация"
          style="background: var(--lh-fill-color, #f0ebe2); padding: 16px"
        >
          Aside
        </LhLayoutAside>
        <LhLayoutMain style="background: var(--lh-bg-color); padding: 16px">Main</LhLayoutMain>
      </LhLayout>
      <LhLayoutFooter style="background: var(--lh-fill-color, #f0ebe2); padding: 0 16px; line-height: 48px">
        Footer
      </LhLayoutFooter>
    </LhLayout>
  </div>
</template>
```
<!-- gen-demo-code:end -->

</DemoBlock>

## Layout Props

| Проп | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| direction | Направление расположения (при наличии Aside автоматически vertical) | `'horizontal' \| 'vertical'` | `'horizontal'` |
| sx | Проп sx для быстрого макета | — | — |

## LayoutAside Props

| Проп | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| width | Ширина боковой панели | `number \| string` | `200` |
| ariaLabel | Имя для доступности (имя ориентиров-landmark) | `string` | — |
| sx | Проп sx для быстрого макета | — | — |

::: tip
Header / Main / Footer несут только семантику и раскладку; помимо sx у них нет дополнительных пропов.
:::
