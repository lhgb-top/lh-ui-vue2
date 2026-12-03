# IndexBar панель индексов

Панель индексов в стиле адресной книги: алфавитный индекс справа + переход к якорным группам. Все вычисления активного элемента при scroll-spy (`resolveActiveIndex`) и обработки касаний (`hitIndexBar`) полностью потребляют чистую логику `@lh-ui/share/core/index-bar`; на этой стороне — только измерение DOM и клей scrollTo.

<DemoBlock name="index-bar" title="Панель индексов (переход к группам кликом / касанием)" :height="320">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <div class="index-demo-scroll">
      <LhIndexBar :index-list="['A', 'B', 'C']" @select="onSelect">
        <LhIndexBarGroup v-for="key in ['A', 'B', 'C']" :key="key" :index="key">
          <LhIndexBarItem v-for="name in groups[key]" :key="name">{{ name }}</LhIndexBarItem>
        </LhIndexBarGroup>
      </LhIndexBar>
    </div>
    <p class="demo-note">Текущий индекс: {{ current }}</p>
  </div>
</template>

<script>
export default {
  data: () => ({
    current: '',
    groups: {
      A: ['Абай', 'Алаж'],
      B: ['Байчжоу', 'Бохэ'],
      C: ['Чунжи', 'Чунь'],
    },
  }),
  methods: {
    onSelect(index) {
      this.current = index
    },
  },
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## Прилипание к верху и пользовательская подсветка

`sticky` включает прилипание заголовков групп (по умолчанию включено), `sticky-offset-top` — отступ для резервирования места под панель навигации, `highlight-color` задаёт цвет подсветки активного индекса.

```vue
<LhIndexBar :index-list="['Цзя', 'И', 'Бин']" :sticky-offset-top="0" highlight-color="#c0392b">
  <LhIndexBarGroup index="Цзя"><LhIndexBarItem>Цзя-1</LhIndexBarItem></LhIndexBarGroup>
  <LhIndexBarGroup index="И"><LhIndexBarItem>И-1</LhIndexBarItem></LhIndexBarGroup>
  <LhIndexBarGroup index="Бин"><LhIndexBarItem>Бин-1</LhIndexBarItem></LhIndexBarGroup>
</LhIndexBar>
```

## Props

| Проп | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| indexList | Массив элементов индекса (если не передано — по умолчанию A-Z, 26 элементов; пустой массив — боковая панель не рендерится) | `string[]` | A-Z |
| sticky | Прилипание заголовков якорных групп | `boolean` | `true` |
| stickyOffsetTop | Отступ прилипания px (для резервирования места под панель навигации) | `number` | `0` |
| highlightColor | Цвет подсветки активного индекса (если не передано — токен indexBar.highlightColor) | `string` | — |
| sx | Быстрая раскладка через sx | `LhSxProps` | — |

## Events

| Событие | Описание | Данные |
| --- | --- | --- |
| select | Клик / касание по элементу индекса в боковой панели | `index: string` |

## Slots

| Название | Описание | Данные |
| --- | --- | --- |
| default | Содержимое групп (пара LhIndexBarGroup / LhIndexBarItem) | — |
| item | Пользовательский рендеринг элемента индекса | `{ index }` |

## LhIndexBarGroup Props

| Проп | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| index | Ключ индекса группы (выравнивается с элементами indexList, обязательно) | `string` | — |
| sx | Быстрая раскладка через sx | `LhSxProps` | — |

## LhIndexBarItem Props

| Проп | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| disabled | Отключено (сниженная контрастность) | `boolean` | `false` |
| sx | Быстрая раскладка через sx | `LhSxProps` | — |

## Доступность

Корневой элемент `role="navigation"` + `aria-label="Панель индексов"`.
