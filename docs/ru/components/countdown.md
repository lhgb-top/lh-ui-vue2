# Обратный отсчёт

Обратный отсчёт в реальном времени: на основе разницы с «настенными часами» (не уходит при переключении вкладки в фон), поддерживает два режима — контролируемый прямой показ и неконтролируемое автотабло, токены форматирования `DD / HH / mm / ss / S`.

<DemoBlock name="countdown" title="Обратный отсчёт" :height="200">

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
      <span class="demo-note">Контролируемый прямой показ: {{ controlled }}мс (компонент не тикает сам)</span>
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

| Проп | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| v-model / modelValue | Оставшиеся миллисекунды (контролируемый прямой показ: компонент не тикает сам; в Vue2 используется проп `modelValue` + событие `input`) | `number` | — |
| time | Неконтролируемая общая длительность мс (после монтирования запускается автоматически при autoStart) | `number` | — |
| format | Строка форматирования (токены `DD/HH/mm/ss/S`; без DD значение HH несёт общее количество часов) | `string` | `'HH:mm:ss'` |
| autoStart | Автоматический старт после монтирования в неконтролируемом режиме | `boolean` | `true` |
| millisecond | Покадровое обновление (рекомендуется при отображении миллисекунд) | `boolean` | `false` |
| disabled | Отключено (серый цвет и пауза отсчёта) | `boolean` | `false` |
| ariaLabel | Имя для доступности (если не передано — берётся отформатированный текст) | `string` | — |
| sx | Быстрая раскладка через sx | — | — |

## Events

| Событие | Описание | Параметр колбэка |
| --- | --- | --- |
| input | Событие двусторонней привязки v-model (контролируемый прямой показ) | `(value: number)` |
| change | Изменение оставшихся миллисекунд (пошаговый колбэк в неконтролируемом режиме) | `(value: number)` |
| finish | Отсчёт дошёл до нуля | `()` |

## Методы (ref)

| Метод | Описание |
| --- | --- |
| start() | Старт / возобновление (продолжение с точки паузы) |
| pause() | Пауза (с сохранением остатка) |
| reset() | Сброс к общей длительности time (при autoStart — немедленный перезапуск) |

## Доступность

- Корневой элемент `role="timer"`, доступное имя берётся из `ariaLabel` или отформатированного текста
