# منتقي الألوان ColorPicker

انقر على المشغّل لفتح لوحة الألوان: لوحة تشبّع/قيمة، وشريط درجة اللون، وشريط الشفافية، وإدخال سداسي عشري، ولوحة ألوان معرفة مسبقًا، مع تنسيقي إخراج hex و rgb.

<DemoBlock name="color-picker" title="منتقي الألوان" :height="420">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px;">
    <div class="demo-row" style="gap: 12px; flex-wrap: wrap;">
      <LhColorPicker v-model="color" />
      <LhColorPicker v-model="color" format="rgb" />
      <LhColorPicker v-model="color" size="small" />
      <LhColorPicker v-model="color" size="large" />
    </div>
    <div class="demo-row" style="gap: 12px; flex-wrap: wrap;">
      <LhColorPicker v-model="color" :show-alpha="false" />
      <LhColorPicker v-model="color" disabled />
      <LhColorPicker v-model="empty" />
    </div>
    <LhColorPicker v-model="color" :predefine="predefine" />
    <p class="demo-note">اللون الحالي: {{ color || '(فارغ)' }}؛ تُغلق اللوحة تلقائيًا بعد اختيار لون معرّف مسبقًا.</p>
  </div>
</template>

<script>
export default {
  data() {
    return {
      color: '#2B4C7C',
      empty: '',
      predefine: ['#3A7D5A', '#A63D40', '#B8860B', '#2C2C2C', '#FAF6F0'],
    }
  },
}
</script>
```
<!-- gen-demo-code:end -->

</DemoBlock>

## الخصائص

| Prop | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| value (v-model) | قيمة اللون (سلسلة hex / `rgb()` / `rgba()`) | `string` | — |
| format | تنسيق الإخراج (hex يُخرج `#rrggbbaa` من 8 منازل عندما a<1) | `'hex' \| 'rgb'` | `'hex'` |
| size | الحجم | `'small' \| 'medium' \| 'large'` | `'medium'` |
| disabled | معطّل | `boolean` | `false` |
| showAlpha | إظهار شريط الشفافية | `boolean` | `true` |
| predefine | قائمة الألوان المعرفة مسبقًا | `string[]` | — |
| teleportTarget | وجهة تركيب النافذة المنبثقة (لا يوجد Teleport في Vue 2) | `string \| HTMLElement` | `'body'` |
| sx | خصائص التخطيط المختصرة sx | — | — |

## الأحداث

| Event | الوصف | وسائط الاستدعاء |
| --- | --- | --- |
| input | v-model (دلالات Vue 2) | `(value: string)` |
| change | تغيّر اللون | `(value: string)` |

## قواعد التفاعل والدقة

- يؤدي سحب لوحة التشبّع / شريط درجة اللون / شريط الشفافية إلى إرسال v-model في الوقت الفعلي؛ تُغلق اللوحة تلقائيًا بعد النقر على لون معرّف مسبقًا
- يُعتمد الإدخال السداسي / rgb والألوان المعرفة مسبقًا من القيمة المحلَّلة بدقة؛ تمر مسارات الأشرطة عبر الحالة الوسيطة HSV حيث يوجد فقدان تكميم بمقدار وحدة واحدة في القنوات (تقريب درجة اللون وتكميم s/v إلى منزلتين — دلالات معتمدة في core)
- يعكس المشغّل القيمة المرتبطة فقط؛ السلسلة غير الصالحة ترجع إلى نص placeholder وتُعلَّمة كفارغة
- لوحة المفاتيح: Enter / Space يفتح اللوحة، Escape يغلقها؛ النقر خارج اللوحة يغلقها

## إمكانية الوصول

المشغّل هو `role="button"` + `aria-haspopup="dialog"`، تظهر اللوحة كـ `dialog`، ويحمل شريطا درجة اللون / الشفافية `role="slider"` مع `aria-valuenow`.
