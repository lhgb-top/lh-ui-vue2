# Qrcode QR-код

Собственная чисто-JS реализация кодирования QR-кода (`@lh-ui/share/core/qrcode`, полный путь ISO/IEC 18004: режим байтов UTF-8 → коррекция ошибок Рида-Соломона → выбор оптимальной маски по штрафам → BCH формата / версии), матрица рендерится как SVG `<path>`, `viewBox` включает зону тишины; корневой класс `lh-qrcode`, стили — из share `styles/qrcode`.

<DemoBlock name="qrcode" title="QR-код (уровень коррекции / размер / цвета / пустое состояние)"><!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px; max-width: 480px">
    <div class="demo-row" style="gap: 12px; flex-wrap: wrap; align-items: center">
      <LhInput v-model="text" placeholder="Кодируемый текст" style="width: 220px" />
      <LhButton size="small" @click="cycleLevel">Уровень коррекции: {{ level }}</LhButton>
    </div>
    <div class="demo-row" style="gap: 24px; flex-wrap: wrap; align-items: flex-start">
      <div class="demo-col" style="align-items: center; gap: 8px">
        <LhQrcode :value="text" :level="level" label="QR-код по умолчанию" />
        <span class="demo-note">По умолчанию (уровень M / size=120)</span>
      </div>
      <div class="demo-col" style="align-items: center; gap: 8px">
        <LhQrcode :value="text" :level="level" :size="160" :margin="2" color="#A63D40" />
        <span class="demo-note">size=160 margin=2, цвет киновари</span>
      </div>
      <div class="demo-col" style="align-items: center; gap: 8px">
        <LhQrcode :value="text" :level="level" :version="5" bg-color="#F6F1EA" />
        <span class="demo-note">version=5 фиксированный + фоновый rect</span>
      </div>
    </div>
    <div class="demo-row" style="gap: 24px; flex-wrap: wrap; align-items: flex-start">
      <div class="demo-col" style="align-items: center; gap: 8px">
        <LhQrcode value="" />
        <span class="demo-note">Пустой value — пустое состояние</span>
      </div>
      <div class="demo-col" style="align-items: center; gap: 8px">
        <LhQrcode :value="tooLong" />
        <span class="demo-note">Превышение вместимости — деградация в пустое состояние (console.warn)</span>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data: () => ({
    text: 'lh-ui семейство · тушевая живопись',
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

## Уровень коррекции и версия

`level` — четыре ступени `L` / `M` / `Q` / `H` (по умолчанию `M`), чем выше уровень, тем больше избыточность и тем меньше байтов помещается; `version` — 1-40 (по умолчанию `0` = автоматически выбирается минимальная вместимая версия). При фиксированном `version` выход текста за вместимость этой версии вызывает ошибку, на уровне компонента срабатывает защита `try/catch` с деградацией в пустое состояние и `console.warn`:

```vue
<LhQrcode value="https://lhgb.top" level="H" :version="10" />
```

## Размер и зона тишины

`size` управляет шириной/высотой отрисовки svg (записывается в корневую CSS-переменную `--lh-qrcode-size`, по умолчанию 120); `margin` — количество модулей зоны тишины (по умолчанию 4, минимум по спецификации), уже учтён в `viewBox`:

```vue
<LhQrcode value="Тушевая живопись" :size="160" :margin="2" />
```

## Цвета

`color` — цвет модулей, `bgColor` — цвет фона (рендерится как `<rect>` на весь `viewBox`); если `color` не передан, используется токен `--lh-text-primary`, если `bgColor` не передан — прозрачный (проглядывает фон корневого контейнера):

```vue
<LhQrcode value="Киноварь" color="#A63D40" bg-color="#F6F1EA" />
```

## Props

| Проп | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| value | Кодируемый текст (UTF-8, поддерживает китайские иероглифы) | `string` | `''` |
| level | Уровень коррекции ошибок | `'L' \| 'M' \| 'Q' \| 'H'` | `'M'` |
| version | Версия 1-40 (0 = автоматически выбрать минимальную вместимую версию) | `number` | `0` |
| margin | Количество модулей зоны тишины | `number` | `4` |
| color | Цвет переднего плана (цвет модулей, если не передано — токен lh-qrcode) | `string` | — |
| bgColor | Цвет фона (если не передано — токен lh-qrcode) | `string` | — |
| size | Размер px (размер полотна отрисовки) | `number` | `120` |
| label | Доступное имя (если не передано — текст по умолчанию «QR-код») | `string` | — |

## Доступность

Корневой элемент `role="img"` + `aria-label` (`label` может переопределить значение по умолчанию «QR-код»).
При пустом `value` или деградации из-за превышения вместимости `svg` не выводится, а на корневом узле остаётся модификатор `lh-qrcode--empty`.
