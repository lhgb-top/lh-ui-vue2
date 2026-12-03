# بحث Search

صندوق البحث: غلاف بدلالة البحث لحقل input (الشكل + مفتاح البحث + إلغاء).
تشغيل مع إزالة الارتداد debounce (تُدمج المدخلات المتعددة في النافذة في `update:modelValue`
واحدة)، واشتراط مفتاح البحث (Enter / confirm-type في البرامج المصغرة)،
وأسماء الفئات وإظهار/إخفاء المسح تستهلك بالكامل المنطق النقي
`@lh-ui/share/core/search`.

<DemoBlock name="search" title="صندوق البحث (إعادة الكتابة بإزالة الارتداد + الإرسال بـ Enter + إلغاء)" :height="180">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <LhSearch v-model="value" placeholder="يرجى إدخال كلمة مفتاحية" @search="onSearch" @clear="onClear"></LhSearch>
    <LhSearch v-model="value2" shape="square" cancel-text="إلغاء" @cancel="onCancel"></LhSearch>
    <p class="demo-note">
      القيمة الحالية: {{ value || value2 ? value + ' / ' + value2 : '(فارغة)' }}｜تم الإرسال {{ times }} مرة: {{ last || 'لم يُرسَل بعد' }}
    </p>
  </div>
</template>

<script>
export default {
  data: () => ({
    value: '',
    value2: 'أحمر شفاه',
    times: 0,
    last: '',
  }),
  methods: {
    onSearch(v) {
      this.times += 1
      this.last = 'أُرسل «' + v + '»'
    },
    onClear() {
      this.last = 'تم المسح'
    },
    onCancel() {
      this.last = 'تم النقر على إلغاء'
    },
  },
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## التعطيل والقراءة فقط

المعطّل غير تفاعلي؛ والقراءة فقط قابل للتركيز لكن غير قابل للإدخال (زر
المسح لا يظهر في الحالتين).

```vue
<LhSearch model-value="كلمة ثابتة" disabled />
<LhSearch model-value="كلمة للقراءة فقط" readonly />
```

## Props

| خاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| modelValue | كلمة البحث (مُتحكَّم بها، v-model) | `string` | `''` |
| placeholder | نص العنصر النائب | `string` | `''` |
| shape | الشكل | `"round" \| "square"` | `'round'` |
| clearable | إظهار زر المسح عند وجود قيمة | `boolean` | `true` |
| disabled | تعطيل | `boolean` | `false` |
| readonly | للقراءة فقط (قابل للتركيز غير قابل للإدخال) | `boolean` | `false` |
| maxLength | أقصى طول للإدخال | `number` | — |
| cancelText | نص زر الإلغاء (بدون تمرير / سلسلة فارغة = لا يُصيَّر) | `string` | — |
| ariaLabel | اسم إمكانية الوصول (عند غيابه يُلجأ إلى placeholder / القيمة) | `string` | — |
| sx | خصائص التخطيط السريع عبر sx | `LhSxProps` | — |

## Events

| حدث | الوصف | الحمولة |
| --- | --- | --- |
| update:modelValue | تغيّر كلمة البحث (بعد الدمج بإزالة الارتداد؛ مسار إعادة كتابة v-model) | `value: string` |
| search | إرسال البحث (مفتاح Enter / مفتاح البحث في البرنامج المصغر) | `value: string` |
| cancel | نقر زر الإلغاء | — |
| clear | نقر زر المسح (إعادة كتابة سلسلة فارغة بعد المسح) | — |
| focus | التركيز | — |
| blur | فقدان التركيز (يُفرَّغ ما هو معلَّق من إزالة الارتداد قبل فقدان التركيز) | — |

## Slots

| فتحة | الوصف |
| --- | --- |
| prefix | المنطقة القبلية (أيقونة البحث الافتراضية ⌕) |

## إمكانية الوصول

عند غياب `aria-label` للجذر يتم اللجوء وفق الترتيب `ariaLabel > placeholder
> القيمة`؛ ويزر المسح يحمل `aria-label="مسح"` مستقلاً.

## اختلافات المنصات

- أطراف web الثلاثة: الإرسال بـ Enter وإعادة الكتابة بإزالة الارتداد؛ أما
  uniapp / wxapp / alipay فتستخدم `confirm-type="search"` لحقل input
  الأصلي وتعيِّن `bindconfirm` إلى حدث `search`
- في البرامج المصغرة الثلاثة لا يظهر زر المسح كذلك في حالتي القراءة فقط /
  التعطيل (مشتقٌّ بشكل دوالي خالص ومتسق)
