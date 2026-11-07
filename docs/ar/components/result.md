# نتيجة Result

مكوّن على مستوى الصفحة لتقديم رد فعل حول نتيجة العملية. يدعم أربع حالات — success / warning / info / error — لكل منها أيقنتها ولون السمة الخاص بها، مع إمكانية تمرير العنوان والعنوان الفرعي ومنطقة إجراءات `extra`.

<DemoBlock name="result" title="نتيجة" :height="420">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col">
    <div class="demo-row" style="gap: 24px; align-items: flex-start; flex-wrap: wrap;">
      <LhResult status="success" title="تم الإرسال بنجاح" subtitle="من المتوقع إكمال المراجعة خلال ساعتين" />
      <LhResult status="warning" title="تنبيه" subtitle="الرصيد غير كافٍ، يرجى الشحن أولاً" />
      <LhResult status="error" title="فشل الإرسال" subtitle="خطأ في الشبكة، يرجى إعادة المحاولة لاحقاً">
        <template #extra>
          <LhButton type="primary" @click="retry">إعادة المحاولة</LhButton>
        </template>
      </LhResult>
      <LhResult status="info" title="تنبيه معلومات" subtitle="يمكنك التقدم للتحقق بعد استكمال الملف الشخصي" />
    </div>
    <p class="demo-note">أربع حالات (success / warning / info / error) ومنطقة إجراءات extra.</p>
  </div>
</template>

<script>
export default {
  methods: {
    retry() {
      alert('عرض توضيحي: تشغيل إعادة المحاولة')
    },
  },
}
</script>
```
<!-- gen-demo-code:end -->

</DemoBlock>

## الخصائص

| Prop | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| status | حالة النتيجة (تحدد الأيقونة والألوان) | `'success' \| 'warning' \| 'info' \| 'error'` | `'info'` |
| title | العنوان | `string` | — |
| subtitle | العنوان الفرعي | `string` | — |
| icon | اسم أيقونة مخصصة (تتجاوز الافتراضية، مثل `'refresh'`) | `string` | — |
| sx | خصائص التخطيط المختصرة sx | — | — |

## الفتحات

| Slot | الوصف |
| --- | --- |
| icon | منطقة بصرية مخصصة (تحل محل الأيقونة) |
| title | محتوى العنوان (أولوية على prop العنوان) |
| subtitle | محتوى العنوان الفرعي (أولوية على prop العنوان الفرعي) |
| extra | منطقة الإجراءات أسفل العنوان (مثل زر «رجوع») |

## إمكانية الوصول

يحمل العنصر الجذري `role="status"`، ومنطقة الأيقونة `aria-hidden="true"`، بحيث تعلن برامج قراءة الشاشة عن حالة النتيجة.
