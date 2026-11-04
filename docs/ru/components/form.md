# Форма

Комбинация `LhForm` + `LhFormItem`: валидация модели (required / настраиваемые правила), отображение ошибок (`role="alert"`), связывание `aria-invalid` дочерних контролов, а также validate / resetFields для всей формы.

<DemoBlock name="form" title="Валидация формы" :height="390">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div style="max-width: 640px">
    <LhForm ref="form" :model="form" :rules="rules" label-width="80px">
      <LhFormItem prop="name" label="Имя" required>
        <LhInput v-model="form.name" placeholder="Введите имя" />
      </LhFormItem>
      <LhFormItem prop="genre" label="Тематика">
        <LhSelect v-model="form.genre" :options="genres" placeholder="Выберите" />
      </LhFormItem>
      <LhFormItem>
        <LhButton type="primary" @click="submit">Отправить</LhButton>
        <LhButton @click="reset">Сбросить</LhButton>
      </LhFormItem>
    </LhForm>
    <p class="demo-note">Результат отправки: {{ result }}</p>
    <p class="demo-note" style="margin-top: 16px">label-position="top":</p>
    <LhForm :model="form2" label-position="top">
      <LhFormItem prop="name" label="Имя">
        <LhInput v-model="form2.name" placeholder="Метка сверху" />
      </LhFormItem>
    </LhForm>
    <p class="demo-note" style="margin-top: 16px">inline — строчная форма:</p>
    <LhForm :model="form3" inline>
      <LhFormItem prop="name" label="Имя">
        <LhInput v-model="form3.name" placeholder="Строчно" />
      </LhFormItem>
      <LhFormItem prop="genre" label="Тематика">
        <LhSelect v-model="form3.genre" :options="genres" placeholder="Строчно" />
      </LhFormItem>
    </LhForm>
  </div>
</template>

<script>
export default {
  data: () => ({
    form: { name: '', genre: '' },
    form2: { name: '' },
    form3: { name: '', genre: '' },
    rules: { name: [{ required: true, message: '' }] },
    genres: [
      { value: 'shan', label: 'Пейзаж' },
      { value: 'hua', label: 'Цветы и птицы' },
    ],
    result: '(не отправлено)',
  }),
  methods: {
    submit() {
      const form = this.$refs.form
      form.validate().then((ok) => {
        this.result = ok ? 'Валидация пройдена ✓' : 'Ошибка: имя обязательно'
      })
    },
    reset() {
      this.$refs.form.resetFields()
      this.result = '(сброшено)'
    },
  },
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## Form Props

| Проп | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| model | Модель данных (обязательный) | `Record<string, unknown>` | — |
| rules | Правила валидации (ключи — пути пропов) | `Record<string, LhFormRule[]>` | — |
| labelPosition | Положение метки (left / right следуют соглашению Element Plus: выравнивание текста метки слева от элемента управления, а не её положение; top / bottom размещают её над / под элементом) | `'left' \| 'right' \| 'top' \| 'bottom'` | `'right'` |
| labelWidth | Ширина метки | `string \| number` | — |
| inline | Строчная (inline) разметка | `boolean` | `false` |

## FormItem Props

| Проп | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| prop | Путь к полю модели (поддержка глубоких путей вида `a.b`) | `string` | — |
| label / required / rules | Метка, звёздочка обязательности, локальные правила (объединяются с правилами form) | — | — |

## Методы

| Метод | Описание |
| --- | --- |
| `validate()` | Валидирует все поля (зарегистрированные и переопределённые через rules), возвращает `Promise<boolean>` |
| `validateField(prop)` | Валидирует одно поле |
| `resetFields()` / `resetField(prop)` | Восстанавливает начальные значения (снимок по ключам rules при монтировании) |

::: tip
Связывание ошибки валидации формы происходит автоматически: контролы внедряют контекст LhFormItem, и при непустом errorMessage отображается `aria-invalid` — ручная привязка не нужна.
:::
