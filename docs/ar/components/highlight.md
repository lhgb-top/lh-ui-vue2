# Highlight تمييز النص

تمييز الكلمات المفتاحية: يُقطَّع المحتوى وفق الكلمات المفتاحية إلى نص عادي
وأجزاء مطابقة (`splitByKeywords`، تطبيع حالة الأحرف، أطول مطابقة للكلمات
المتداخلة، تهريب محارف التعابير النمطية)، وتُصيَّر الأجزاء المطابقة كـ
`<mark class="lh-highlight__mark">`؛ وعند عدم وجود أي مطابقة يُضاف
المُعدِّل `--plain` للجذر.

<DemoBlock name="highlight" title="تمييز النص (كلمة مفتاحية واحدة / متعددة / حساس لحالة الأحرف / أنماط مخصصة / اقتطاع)"><!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px; max-width: 480px">
    <LhHighlight :content="content" keywords="lh-ui" />
    <LhHighlight :content="content" :keywords="['سلالتين', 'ثمانية مستودعات']" />
    <LhHighlight :content="content" keywords="LH-UI" case-sensitive />
    <LhHighlight
      :content="content"
      keywords="عائلة"
      highlight-class="custom-mark"
      highlight-style="border-bottom: 2px solid var(--lh-warning-color);"
    />
    <LhHighlight :content="content" :max-length="20" keywords="سلالتين" />
  </div>
</template>

<script>
export default {
  data: () => ({
    content: 'lh-ui عائلة مكتبة مكوّنات متعددة المنصات، بنية سلالتين، وثمانية مستودعات، وعشرة مواقع توثيق',
  }),
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## الكلمات المتعددة وأطول مطابقة

يدعم `keywords` شكلين: سلسلة ومصفوفة؛ تُرتَّب المصفوفة تنازلياً حسب الطول
وتُزال التكرارات، وعند مطابقة كلمات متعددة في الموضع نفسه يُختار أطولها
(`lh-ui` و`lh` معاً يُفضَّل مطابقة `lh-ui`):

```vue
<LhHighlight :content="content" :keywords="['lh-ui', 'lh']" />
```

## تخصيص نمط الجزء المطابق

يُضاف `highlightClass` إلى فئة `mark`، ويُحقن `highlightStyle` كسلسلة نمط
مضمَّنة في `mark` (في المنصات التي لا تستطيع تحليل نص النمط يمكن تمرير
اللون عبر هذا):

```vue
<LhHighlight
  :content="content"
  keywords="عائلة"
  highlight-class="custom-mark"
  highlight-style="border-bottom: 2px solid var(--lh-warning-color);"
/>
```

## فتحة النطاق

تستقبل الفتحة `highlight` المعاملات `{ keyword, index, segment }` لتخصيص
**العرض الداخلي** للجزء المطابق (يظل الغلاف `mark` حاملاً `highlightClass` /
`highlightStyle`):

```vue
<LhHighlight :content="content" keywords="lh-ui">
  <template #highlight="{ keyword, index }">
    <span class="my-mark">المطابقة رقم {{ index }}: {{ keyword }}</span>
  </template>
</LhHighlight>
```

## Props

| خاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| content | محتوى النص (مطلوب) | `string` | — |
| keywords | الكلمات المفتاحية (سلسلة أو مصفوفة؛ تُرتَّب تنازلياً حسب الطول وتُزال التكرارات، وتُؤخَذ أطول مطابقة في الموضع نفسه) | `string \| string[]` | — |
| caseSensitive | حساس لحالة الأحرف (الافتراضي false: مطابقة بتطبيع الأحرف وإخراج النص المطابق كما هو) | `boolean` | `false` |
| highlightClass | فئة تُضاف إلى mark | `string` | — |
| highlightStyle | سلسلة النمط المضمَّنة لـ mark | `string` | — |
| maxLength | أقصى طول للمحتوى (عند >0 يُقطَّع إلى هذا الطول ويُلحَق …، ثم يُقطَّع) | `number` | — |
| highlightLabel | اسم إمكانية الوصول (عند غيابه يُؤخَذ ملخص أول 40 حرفاً) | `string` | — |
| sx | خصائص التخطيط السريع عبر sx | `LhSxProps` | — |

## Slots

| فتحة | الوصف | معاملات النطاق |
| --- | --- | --- |
| highlight | عرض مخصص للجزء المطابق (افتراضياً `mark` يحتوي النص المطابق) | `keyword` (الكلمة المطابقة)، `index` (ترتيب الكلمة)، `segment` (الجزء المقطَّع) |

## إمكانية الوصول

يُوفَّر `aria-label` للعنصر الجذر عبر `highlightLabel`، وعند غيابه يُؤخَذ
ملخص أول 40 حرفاً من المحتوى. تستخدم الأجزاء المطابقة الدلالة الأصلية
`<mark>` في المتصفح (لا يُخرَج أي `mark` عند عدم وجود مطابقة).
