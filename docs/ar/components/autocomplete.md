# الإكمال التلقائي Autocomplete

حقل إدخال اقتراحات يُفلتر أثناء الكتابة. يحمل حقل الإدخال دلالة combobox، والقائمة المنسدلة listbox، ويُعاد تعبئة label عند الاختيار؛ تنقّل كامل بلوحة المفاتيح (مفاتيح الاتجاه / Enter / ESC). يُركَّب المنسدل افتراضياً على body (تموضع fixed يتبع حقل الإدخال).

<DemoBlock name="autocomplete" title="الإكمال التلقائي" :height="320">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <div class="demo-row" style="gap: 12px; flex-wrap: wrap">
      <LhAutocomplete
        v-model="value"
        :options="options"
        placeholder="يرجى إدخال كلمة مفتاحية (الافتراضي: تطابق جزئي يُظهر النتائج)"
        @select="onSelect"
      />
      <LhAutocomplete v-model="value" :options="options" disabled />
    </div>
    <div class="demo-row" style="gap: 12px; flex-wrap: wrap">
      <LhAutocomplete v-model="emptyValue" :options="[]">
        <template #empty>
          <span class="demo-note">فتحة empty: لا يوجد موضوع مطابق</span>
        </template>
      </LhAutocomplete>
      <LhAutocomplete
        v-model="readonlyValue"
        :options="options"
        :open-on-focus="false"
        placeholder="لا يُفتح عند التركيز، يبدأ التصفية عند الكتابة"
      />
    </div>
    <p class="demo-note">القيمة الحالية: {{ value || '(غير مُدخل)' }}{{ selected }}</p>
  </div>
</template>

<script>
export default {
  data: () => ({
    value: '',
    selected: '',
    emptyValue: '',
    readonlyValue: '',
    options: [
      { label: 'رسم الحبر' },
      { label: 'ورق الأرز' },
      { label: 'ختم' },
      { label: 'فراغ' },
      { label: 'رسم دقيق (معطّل)', disabled: true },
    ],
  }),
  methods: {
    onSelect(value) {
      this.selected = `، تم الاختيار: ${value}`
    },
  },
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## Props

| خاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| v-model / modelValue | قيمة الإدخال (ربط ثنائي مُتحكَّم به؛ في Vue2 عبر الخاصية `modelValue` وحدث `input`) | `string` | `''` |
| options | خيارات الاقتراحات (`label` هو نص العرض وإعادة التعبئة، و`value` هو قيمة الإرسال، ويُساوي `label` عند غيابه) | `LhAutocompleteOption[]` | `[]` |
| caseSensitive | مطابقة حساسة لحالة الأحرف | `boolean` | `false` |
| trim | إزالة الفراغات من طرفي نص الاستعلام قبل المطابقة | `boolean` | `true` |
| placeholder | نص العنصر النائب | `string` | `''` |
| disabled | تعطيل | `boolean` | `false` |
| openOnFocus | فتح لوحة الاقتراحات مباشرة عند التركيز | `boolean` | `true` |
| ariaLabel | اسم إمكانية الوصول (يُؤخَذ من `autocomplete.label` في حزمة اللغة عند غيابه) | `string` | — |
| sx | تخطيط سريع عبر sx | — | — |

## Events

| حدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| input | حدث ربط v-model (يُطلق عند الاختيار/الكتابة) | `(value: string)` |
| change | يُطلق عند تغيّر القيمة | `(value: string)` |
| select | اختيار أحد العناصر المقترحة | `(value: string \| number, option: LhAutocompleteOption)` |

## Slots

| فتحة | الوصف |
| --- | --- |
| empty | محتوى مخصص عند عدم وجود بيانات مطابقة (افتراضياً يُؤخَذ من `autocomplete.noMatch` في حزمة اللغة) |

## الطرق (عبر ref)

| طريقة | الوصف |
| --- | --- |
| open() | فتح لوحة الاقتراحات |
| close() | إغلاق اللوحة |

## إمكانية الوصول

- حقل الإدخال `role="combobox"` + `aria-expanded` / `aria-controls` / `aria-activedescendant` (نمط APG combobox، مماثل لـ Select)
- الخيارات `role="option"` + `aria-selected`، والعناصر المعطّلة `aria-disabled="true"`
