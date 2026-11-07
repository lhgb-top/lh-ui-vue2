# InputTag

Введите текст и нажмите клавишу-триггер, чтобы создать тег. Поддерживается удаление ×, удаление последнего тега клавишей Backspace, а также ограничение максимума и контроль дубликатов.

<DemoBlock name="input-tag" title="Ввод тегов" :height="420">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px;">
    <div class="demo-row" style="gap: 12px; flex-wrap: wrap; align-items: flex-start;">
      <div style="width: 320px;">
        <p class="demo-note">По умолчанию (Enter для отправки)</p>
        <LhInputTag v-model="tags" />
      </div>
      <div style="width: 320px;">
        <p class="demo-note">Триггер — запятая, максимум 3</p>
        <LhInputTag v-model="tags2" trigger="comma" :max="3" />
      </div>
    </div>
    <div class="demo-row" style="gap: 12px; flex-wrap: wrap; align-items: flex-start;">
      <div style="width: 320px;">
        <p class="demo-note">Дубликаты разрешены</p>
        <LhInputTag v-model="tags3" allow-duplicate placeholder="Дубликаты тоже принимаются" />
      </div>
      <div style="width: 320px;">
        <p class="demo-note">Отключено / только чтение</p>
        <LhInputTag v-model="tags" disabled style="margin-bottom: 8px;" />
        <LhInputTag v-model="tags" readonly />
      </div>
    </div>
    <p class="demo-note">Текущие теги: {{ tags.join(', ') || '(пусто)' }}; группа запятой: {{ tags2.join(', ') || '(пусто)' }}</p>
  </div>
</template>

<script>
export default {
  data() {
    return { tags: ['Лессировка', 'Гунби'], tags2: ['Колофон'], tags3: [] }
  },
}
</script>
```
<!-- gen-demo-code:end -->

</DemoBlock>

## Props

| Prop | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| value (v-model) | Список тегов | `string[]` | `[]` |
| trigger | Клавиша отправки тега | `'enter' \| 'space' \| 'comma'` | `'enter'` |
| max | Лимит тегов (неположительное число = без ограничений) | `number` | — |
| allowDuplicate | Разрешить дубликаты | `boolean` | `false` |
| disabled | Отключено | `boolean` | `false` |
| readonly | Только чтение (без создания тегов, без клавиш удаления, поле не отображается) | `boolean` | `false` |
| placeholder | Текст-заполнитель | `string` | Языковой пакет |
| sx | Краткие свойства макета sx | — | — |

## Events

| Event | Описание | Аргументы |
| --- | --- | --- |
| input | v-model (семантика Vue 2) | `(tags: string[])` |
| change | Набор тегов изменился | `(tags: string[])` |
| insert-reject | Отправка отклонена (пусто / дубликат / превышен максимум); позволяет UI решить, показывать уведомление | `(reason: 'empty' \| 'duplicate' \| 'max')` |

## Правила взаимодействия

- Backspace: удаляет последний тег, когда поле пусто (игнорируется в readonly / disabled)
- Ввод обрезается (trim) перед отправкой; пустая строка после trim не создаёт тег
