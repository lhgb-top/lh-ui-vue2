# Watermark علامة مائية

علامة مائية: تُولَّد وحدة tile كـ dataURL على canvas خارج الشاشة ثم
تُبطَّن كصورة خلفية، وتُغطِّي المحتوى المحمي (`pointer-events:none` + منع
التحديد). وضعان: نص وصورة؛ ويحمل طرف H5 ترميماً ذاتياً مانعاً للتلاعب عبر
MutationObserver. حسابات تبطين tile وحكم التصيير تستهلك بالكامل المنطق
النقي `@lh-ui/share/core/watermark`.

<DemoBlock name="watermark" title="علامة مائية نصية" :height="260">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <LhWatermark content="عائلة lh-ui" :font-size="16" :gap-x="120">
      <div class="watermark-demo-content">
        <p>محتوى محمي: تتراكب العلامة المائية فوق هذه المنطقة دون إعاقة التفاعل.</p>
      </div>
    </LhWatermark>
    <LhWatermark :disabled="true" content="حالة الإغلاق">
      <div class="watermark-demo-content"><p>disabled: لا تُصيَّر طبقة العلامة المائية.</p></div>
    </LhWatermark>
  </div>
</template>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## علامة مائية بصورة والوضع العام

`image` له الأولوية على `content`؛ و`fullscreen` يغطي إطار العرض
(تموضع fixed):

```vue
<LhWatermark image="/logo.png" :opacity="0.2" fullscreen />
```

## Props

| خاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| content | نص العلامة المائية (أسطر متعددة مفصولة بـ `\n`)؛ يسري عند عدم تمرير image | `string` | — |
| image | عنوان صورة العلامة المائية؛ عند تمريره يكون له الأولوية على content | `string` | — |
| opacity | التعتيم الكلي (0-1) | `number` | `0.15` |
| rotate | زاوية دوران وحدة tile | `number` | `-22` |
| gapX | التباعد الأفقي px | `number` | `100` |
| gapY | التباعد العمودي px (عند غيابه يُؤخَذ من gapX) | `number` | — |
| fontSize | حجم خط النص px (عند غيابه يُؤخَذ من رمز watermark.fontSize) | `number` | `14` |
| fontColor | لون النص (عند غيابه يُؤخَذ من رمز color.text.primary) | `string` | — |
| zIndex | طبقة العلامة المائية z-index (عند غيابه يُؤخَذ من zIndex.normal) | `number` | `100` |
| fullscreen | true تغطية كاملة؛ false تموضع مطلق بالنسبة لأقرب أب متموضع | `boolean` | `false` |
| disabled | إيقاف العلامة المائية (لا تُصيَّر الطبقة) | `boolean` | `false` |
| sx | خصائص التخطيط السريع عبر sx | `LhSxProps` | — |

## Slots

| فتحة | الوصف |
| --- | --- |
| default | المحتوى المحمي (تتراكب العلامة المائية فوقه) |

## إمكانية الوصول

طبقة العلامة المائية `aria-hidden="true"`؛ والعقدة الجذر
`aria-label="علامة مائية"`.
