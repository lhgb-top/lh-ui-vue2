# CircleProgress حلقة التقدم

مؤشر تقدم دائري: يعبر عن النسبة المئوية بدائرتي svg (مسار + قوس التقدم)، مُتحكَّم به بالكامل دون حالة داخلية ولا أحداث. حسابات الهندسة (نصف القطر / المحيط / dasharray / زاوية دوران البداية) وتطبيع الألوان بالكامل في المنطق النقي `@lh-ui/share/core/circle-progress`؛ هذا المكوّن مجرد غراء تفاعلي وقالب.

`modelValue` هي النسبة المئوية المُتحكَّم بها بين 0-100، ويُحصر تجاوز الحدود بواسطة share core (`clampPercent`)؛ يُعتبر اتجاه الساعة 12 هو 0 درجة لـ `startAngle` والموجب مع اتجاه عقارب الساعة (مثل عقرب الساعة)، وعند `clockwise=false` يُضيف svg تحويل `scaleX(-1)` لعكس اتجاه المسح.

<DemoBlock name="circle-progress" title="حلقة التقدم (الحجم / لون واحد وتدرج / الاتجاه وزاوية البداية / النص)"><!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px; flex-wrap: wrap; flex-direction: row; align-items: flex-start">
    <div class="demo-col" style="align-items: center; gap: 8px">
      <LhCircleProgress :model-value="percent" />
      <span class="demo-note">افتراضي (percent مُتحكَّم به = {{ percent }})</span>
    </div>
    <div class="demo-col" style="align-items: center; gap: 8px">
      <LhCircleProgress :model-value="percent" :size="80" :stroke-width="4" />
      <span class="demo-note">size=80 strokeWidth=4</span>
    </div>
    <div class="demo-col" style="align-items: center; gap: 8px">
      <LhCircleProgress :model-value="percent" color="#A63D40" track-color="#EDE8E0" />
      <span class="demo-note">لون واحد + trackColor</span>
    </div>
    <div class="demo-col" style="align-items: center; gap: 8px">
      <LhCircleProgress :model-value="percent" :color="['#2B4C7C', '#3A7D5A']" />
      <span class="demo-note">تدرج بلونين</span>
    </div>
    <div class="demo-col" style="align-items: center; gap: 8px">
      <LhCircleProgress :model-value="percent" :clockwise="false" :start-angle="90" />
      <span class="demo-note">عكس اتجاه عقارب الساعة + البداية عند الساعة 3</span>
    </div>
    <div class="demo-col" style="align-items: center; gap: 8px">
      <LhCircleProgress :model-value="percent" :show-text="false" linecap="butt" />
      <span class="demo-note">بدون نص + linecap=butt</span>
    </div>
    <div class="demo-col" style="align-items: center; gap: 8px">
      <LhCircleProgress :model-value="percent" :format="format" label="تقدم رقمي" />
      <span class="demo-note">نص مخصص عبر format</span>
    </div>
    <div class="demo-col" style="align-items: center; gap: 8px">
      <LhCircleProgress :model-value="percent" label="تقدم الجمع">
        <span style="font-size: 12px">{{ percent }}/100</span>
      </LhCircleProgress>
      <span class="demo-note">الفتحة الافتراضية تتجاوز النص</span>
    </div>
    <div class="demo-row" style="gap: 12px; align-items: center">
      <LhButton size="small" @click="dec">-10</LhButton>
      <LhButton size="small" @click="inc">+10</LhButton>
    </div>
  </div>
</template>

<script>
export default {
  data: () => ({
    percent: 65,
  }),
  methods: {
    format(v) {
      return `${v} عُشر`
    },
    inc() {
      this.percent = Math.min(this.percent + 10, 130)
    },
    dec() {
      this.percent = Math.max(this.percent - 10, -20)
    },
  },
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## الحجم والحد

`size` هو قطر الحلقة (px)، و`strokeWidth` هو عرض الحد (px)؛ ويُؤخَذ نصف القطر كـ
`(size - strokeWidth) / 2`، فلا يتجاوز الحد إطار العرض:

```vue
<LhCircleProgress :model-value="70" :size="80" :stroke-width="4" />
```

## الألوان

يدعم `color` سلسلة لون واحد ومصفوفة ألوان متدرجة (عند ≥2 عناصر يُصيَّر
`defs > linearGradient` بترتيب إزاحة متساوٍ)؛ ويتجاوز `trackColor` لون المسار.
وعند عدم تمريرهما معاً يُلجأ إلى احتياطي الرموز في
`lh-circle-progress` (`--lh-primary-color` / رمادي المسار):

```vue
<LhCircleProgress :model-value="70" color="#A63D40" track-color="#EDE8E0" />
<LhCircleProgress :model-value="70" :color="['#2B4C7C', '#3A7D5A']" />
```

## الاتجاه وزاوية البداية

يحدد `startAngle` (بالدرجات، 0 = الساعة 12، والموجب مع اتجاه عقارب الساعة)
موضع البداية، ويُحوَّل داخلياً إلى تحويل `rotate` في svg (افتراضياً يبدأ
svg circle من الساعة 3)؛ وعند `clockwise=false` يُضاف `scaleX(-1)`
لقلب الرسم بالكامل:

```vue
<LhCircleProgress :model-value="70" :clockwise="false" :start-angle="90" />
```

## شكل الطرف والنص

يأخذ `linecap` القيم `butt` / `round` / `square` (الافتراضي `round`).
وعند `showText=false` يُضاف المُعدِّل `--no-text` للجذر ويُختبئ النص داخل
الحلقة؛ ويخصص `format` النص الافتراضي (المعامل هو النسبة المئوية بعد
الحصر)؛ وتستبدل الفتحة الافتراضية النص بالكامل:

```vue
<LhCircleProgress :model-value="70" :format="(v) => `${v} عُشر`" />
<LhCircleProgress :model-value="70" label="تقدم الجمع">
  <span style="font-size: 12px;">70/100</span>
</LhCircleProgress>
```

## Props

| خاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| modelValue | نسبة التقدم 0-100 (مُتحكَّم بها؛ يتجاوز الحد فيُحصر) | `number` | `0` |
| size | حجم الحلقة px (القطر) | `number` | `120` |
| strokeWidth | عرض الحد px | `number` | `6` |
| color | لون التقدم: سلسلة لون واحد أو مصفوفة ألوان متدرجة (عند ≥2 عناصر تُستخدم كنقاط نهاية linearGradient) | `string \| string[]` | — |
| trackColor | لون المسار (عند غيابه يُلجأ إلى احتياطي الرموز) | `string` | — |
| clockwise | مع اتجاه عقارب الساعة (عند false يُضاف scaleX(-1) إلى svg) | `boolean` | `true` |
| startAngle | زاوية البداية (درجات، 0 = اتجاه الساعة 12، والموجب مع عقارب الساعة) | `number` | `0` |
| showText | إظهار نص النسبة المئوية الافتراضي | `boolean` | `true` |
| format | تنسيق النص (المعامل هو النسبة المئوية بعد الحصر؛ والافتراضي نسبة مئوية صحيحة) | `(percentage: number) => string` | — |
| linecap | شكل طرف الحد | `'butt' \| 'round' \| 'square'` | `'round'` |
| label | اسم إمكانية الوصول (aria-label) | `string` | — |
| sx | خصائص التخطيط السريع عبر sx | `LhSxProps` | — |

## Slots

| فتحة | الوصف | معاملات النطاق |
| --- | --- | --- |
| default | تستبدل النص الافتراضي داخل الحلقة (افتراضياً يُصيَّر ناتج `formatCircleText`) | — |

## إمكانية الوصول

يُحقن في العنصر الجذر عبر `getCircleProgressAria` كل من `role="progressbar"` و
`aria-valuemin="0"` و`aria-valuemax="100"` و`aria-valuenow` (النسبة المئوية
بعد الحصر)؛ ويوفر `label` الاسم المتاح (ضروري عند عدم وجود نص مرئي).
