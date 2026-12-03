# Ellipsis اقتطاع النص

اقتطاع النص: يُفضَّل `line-clamp` متعدد الأسطر بواسطة CSS (عدد الأسطر مدفوع
بالمتغير `--lh-ellipsis-rows`)، ويستخدم اقتطاع الوسط `middle` اقتطاع JS
(`truncateMiddle`)؛ يخدم سيناريوهات «قابل للتوسيع/الطي، اقتطاع من الوسط،
إجراء مخصص» (الاقتطاع البحت يستمر عبر ellipsis في مكوّن Text).

<DemoBlock name="ellipsis" title="اقتطاع النص (سطر واحد / متعدد الأسطر / middle / قابل للتوسيع)" :height="220">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px; max-width: 360px">
    <LhEllipsis :content="longText" />
    <LhEllipsis :content="longText" :rows="2" />
    <LhEllipsis :content="longText" position="middle" />
    <LhEllipsis :content="longText" :rows="2" expandable />
  </div>
</template>

<script>
export default {
  data: () => ({
    longText: 'lh-ui عائلة مكتبة مكوّنات متعددة المنصات، بنية سلالتين، وثمانية مستودعات، وعشرة مواقع توثيق.',
  }),
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## التوسيع المُتحكَّم به (v-model)

```vue
<LhEllipsis
  v-model:expanded="open"
  :content="longText"
  :rows="2"
  expandable
  @change="onChange"
/>
```

## Props

| خاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| content | محتوى النص | `string` | — |
| rows | عدد الأسطر المعروضة في الحالة المطوية (≥1، والقيم غير الصالحة تُعامَل كـ 1) | `number` | `1` |
| expandable | قابل للتوسيع (يُصيَّر الإجراء) | `boolean` | `false` |
| expanded | حالة التوسيع (مُتحكَّم بها؛ بدون تمرير تُدار ذاتياً) | `boolean` | — |
| actionText | نص الإجراء (عند غيابه يُؤخَذ من `ellipsis.expand/collapse` في حزمة اللغة) | `string` | — |
| position | موضع الاقتطاع (`end` / `middle`؛ middle سطر واحد فقط ويمر باقتطاع JS) | `'end' \| 'middle'` | `'end'` |
| ellipsisLabel | اسم إمكانية الوصول (عند غيابه يُؤخَذ ملخص أول 40 حرفاً من المحتوى) | `string` | — |
| sx | خصائص التخطيط السريع عبر sx | `LhSxProps` | — |

## Events

| حدث | الوصف | الحمولة |
| --- | --- | --- |
| update:expanded | تغيّر حالة التوسيع (إعادة الكتابة المُتحكَّم بها) | `expanded: boolean` |
| change | تغيّر حالة التوسيع (نقر الإجراء) | `expanded: boolean` |
| clickAction | نُقر الإجراء (في الوقت نفسه مع change) | — |

## إمكانية الوصول

الإجراء عنصر مستقل قابل للتركيز (`role="button"` + `tabindex="0"`،
يُفعَّل بـ Enter / Space)، ويتزامن `aria-expanded` مع حالة التوسيع.
