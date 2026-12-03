# Поиск

Поле поиска: оболочка с семантикой поиска поверх input (форма + клавиша поиска + отмена). Дебаунс-срабатывание (несколько вводов в окне объединяются в один `update:modelValue`), определение клавиши поиска (Enter / confirm-type мини-программ), имена классов и видимость кнопки очистки полностью потребляют чистую логику `@lh-ui/share/core/search`.

<DemoBlock name="search" title="Поле поиска (дебаунс-возврат + отправка по Enter + отмена)" :height="180">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <LhSearch v-model="value" placeholder="Введите ключевое слово" @search="onSearch" @clear="onClear"></LhSearch>
    <LhSearch v-model="value2" shape="square" cancel-text="Отмена" @cancel="onCancel"></LhSearch>
    <p class="demo-note">
      Текущее значение: {{ value || value2 ? value + ' / ' + value2 : '(пусто)' }} | Отправлено {{ times }} раз: {{ last || 'ещё не отправлено' }}
    </p>
  </div>
</template>

<script>
export default {
  data: () => ({
    value: '',
    value2: 'Помада',
    times: 0,
    last: '',
  }),
  methods: {
    onSearch(v) {
      this.times += 1
      this.last = 'Отправлено «' + v + '»'
    },
    onClear() {
      this.last = 'Очищено'
    },
    onCancel() {
      this.last = 'Нажата отмена'
    },
  },
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## Отключение и только для чтения

Отключённое состояние не интерактивно; «только для чтения» получает фокус, но не допускает ввода (кнопка очистки не отображается в обоих состояниях).

```vue
<LhSearch model-value="Фиксированное слово" disabled />
<LhSearch model-value="Слово только для чтения" readonly />
```

## Props

| Проп | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| modelValue | Поисковый запрос (контролируемый, v-model) | `string` | `''` |
| placeholder | Текст плейсхолдера | `string` | `''` |
| shape | Форма | `"round" \| "square"` | `'round'` |
| clearable | Показывать кнопку очистки при наличии значения | `boolean` | `true` |
| disabled | Отключено | `boolean` | `false` |
| readonly | Только для чтения (фокус доступен, ввод нет) | `boolean` | `false` |
| maxLength | Максимальная длина ввода | `number` | — |
| cancelText | Текст кнопки отмены (не передано / пустая строка = не рендерится) | `string` | — |
| ariaLabel | Имя для доступности (если не передано — fallback на placeholder / значение) | `string` | — |
| sx | Быстрая раскладка через sx | `LhSxProps` | — |

## Events

| Событие | Описание | Данные |
| --- | --- | --- |
| update:modelValue | Изменение поискового запроса (колбэк после объединения дебаунсом; путь возврата v-model) | `value: string` |
| search | Отправка поиска (клавиша Enter / клавиша поиска мини-программы) | `value: string` |
| cancel | Клик по кнопке отмены | — |
| clear | Клик по кнопке очистки (после очистки возвращается пустая строка) | — |
| focus | Фокус | — |
| blur | Потеря фокуса (перед потерей фокуса сбрасывается отложенное debounce-значение) | — |

## Slots

| Название | Описание |
| --- | --- |
| prefix | Зона префикса (по умолчанию значок поиска ⌕) |

## Доступность

Если `aria-label` корневого узла не передан, используется fallback `ariaLabel > placeholder > значение`; кнопка очистки
имеет собственный `aria-label="Очистить"`.

## Кроссплатформенные различия

- Все три web-платформы: отправка по Enter + возврат через дебаунс; uniapp / wxapp / alipay используют нативный input с
  `confirm-type="search"` + `bindconfirm`, замапленным на событие `search`
- В состояниях «только для чтения» / «отключено» три мини-программы также не показывают кнопку очистки (единообразно вычисляется чистой функцией)
