# نص Text

نص تنسيقي: المستوى (h1~h6 / p / caption)، الألوان الدلالية والمُعدِّلات
المنطقية، اقتطاع متعدد الأسطر وزر النسخ. يحدد المستوى وسم التصيير (يُصيَّر
caption كـ span بنص صغير سطري).

<DemoBlock name="text" title="نص" :height="360">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px; max-width: 640px">
    <div class="demo-row" style="gap: 16px; flex-wrap: wrap; align-items: baseline">
      <LhText level="h1">عنوان 1</LhText>
      <LhText level="h3">عنوان 3</LhText>
      <LhText level="caption">نص توضيحي صغير</LhText>
    </div>
    <div class="demo-row" style="gap: 16px; flex-wrap: wrap; align-items: baseline">
      <LhText type="secondary">نص ثانوي</LhText>
      <LhText type="success">نجاح</LhText>
      <LhText type="warning">تحذير</LhText>
      <LhText type="danger">خطر</LhText>
    </div>
    <div class="demo-row" style="gap: 16px; flex-wrap: wrap; align-items: baseline">
      <LhText strong>عريض</LhText>
      <LhText italic>مائل</LhText>
      <LhText underline>مسطَّر</LhText>
      <LhText mark>تمييز</LhText>
      <LhText code>code</LhText>
      <LhText disabled>معطّل</LhText>
    </div>
    <div class="demo-row" style="flex-direction: column; gap: 8px; align-items: stretch">
      <LhText :ellipsis="2">
        اقتطاع متعدد الأسطر: في الرسم بالحبر تُقدَّر «درجات الحبر الخمس»، على ورقة الأرز تتدرج
        الألوان من الأغمق إلى الأفتح طبقة تلو الأخرى، للجبال عظمٌ وللماء إيقاعٌ، والفراغ نفسه جزء
        من اللوحة — يُقتطَع هذا النص تلقائياً وينتهي بعلامة الحذف عند تجاوزه سطرين.
      </LhText>
      <LhText copyable>انقر زر النسخ لنسخ هذا النص</LhText>
    </div>
  </div>
</template>

<script>
export default {
  data: () => ({}),
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## Props

| خاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| level | مستوى العنوان وشكل الفقرة: h1~h6 عناوين، p نص عادي، caption نص صغير سطري | `'h1' \| 'h2' \| 'h3' \| 'h4' \| 'h5' \| 'h6' \| 'p' \| 'caption'` | `'p'` |
| type | لون دلالي: default اعتيادي، secondary ثانوي، والباقي ألوان الحالات | `'default' \| 'secondary' \| 'success' \| 'warning' \| 'danger'` | `'default'` |
| strong / italic / underline / mark / code | عريض / مائل / مسطَّر / تمييز / نمط رمزي | `boolean` | `false` |
| ellipsis | اقتطاع: `true` اقتطاع سطر واحد، رقم يقتطع حسب عدد الأسطر (الحد الأقصى 10) | `boolean \| number` | `false` |
| copyable | إضافة زر نسخ، يكتب في الحافظة ويُبدِّل إلى «تم النسخ» لحظياً | `boolean` | `false` |
| copyLabel | اسم إمكانية الوصول لزر النسخ (عند غيابه يُؤخَذ من text.copy / text.copied في حزمة اللغة) | `string` | — |
| disabled | تعطيل: يُرمَّد النص ولا يُنسخ | `boolean` | `false` |
| tag | وسم تصيير مخصص (افتراضياً حسب level) | `string` | — |
| sx | تخطيط سريع عبر sx | — | — |

## Events

| حدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| copy | يُطلق عند نقر زر النسخ | `(text: string)` |

## Slots

| فتحة | الوصف |
| --- | --- |
| default | محتوى النص (يُؤخَذ textContent عند النسخ) |

## إمكانية الوصول

- عند copyable يُخرَج `aria-labelledby` يربط زر النسخ، فيدخل النص في الاسم المتاح
