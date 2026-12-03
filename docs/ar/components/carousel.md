# عرض دوار Carousel

عرض دوار أفقي: سحب باللمس (عتبتان: الإزاحة والسرعة)، تشغيل تلقائي (إيقاف مؤقت أثناء التحويم والسحب)، وضعان: التفاف دائري وحصر عند الحواف، مؤشرات dots (bottom / overlay) وأسهم لسطح المكتب. تُستهلك رياضيات رقم الصفحة بالكامل من `@lh-ui/share/core/carousel`.

<DemoBlock name="carousel" title="عرض دوار" :height="420">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <div class="demo-row" style="max-width: 420px">
      <LhCarousel :autoplay="3000" :height="160">
        <div class="carousel-page">رسم الحبر</div>
        <div class="carousel-page">ألوان دانتشينغ</div>
        <div class="carousel-page">رسم دقيق</div>
      </LhCarousel>
    </div>
    <div class="demo-row" style="max-width: 420px">
      <LhCarousel v-model="page" :loop="false" :autoplay="0" show-arrow :height="140">
        <div class="carousel-page">صفحة 1</div>
        <div class="carousel-page">صفحة 2</div>
      </LhCarousel>
    </div>
    <p class="demo-note">الصفحة الحالية المُتحكَّم بها (غير دائري): {{ page }} (مفاتيح الاتجاه ←/→ تقلب الصفحات أيضاً)</p>
  </div>
</template>

<script>
export default {
  data: () => ({
    page: 0,
  }),
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## Props

| خاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| v-model / modelValue | فهرس الصفحة الحالية (مُتحكَّم به؛ بدون تمرير يسير ذاتياً بشكل غير مُتحكَّم به) | `number` | — |
| autoplay | فاصل التشغيل التلقائي ms (0 / بدون تمرير = بدون تشغيل تلقائي) | `number` | `0` |
| loop | التفاف دائري | `boolean` | `true` |
| indicator | شكل المؤشر | `'dots' \| 'none'` | `'dots'` |
| indicatorPosition | موضع المؤشر | `'bottom' \| 'overlay'` | `'bottom'` |
| height | الارتفاع px | `number` | `200` |
| showArrow | إظهار أسهم التنقل (سطح المكتب) | `boolean` | `false` |
| disabled | تعطيل | `boolean` | `false` |
| ariaLabel | اسم إمكانية الوصول (عند غيابه يُؤخَذ من نص رقم الصفحة الإعلامي) | `string` | — |
| sx | تخطيط سريع عبر sx | — | — |

## Events

| حدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| input | حدث ربط v-model (إعادة كتابة فهرس الصفحة المُتحكَّم به) | `(value: number)` |
| change | تبديل الصفحة | `(value: number)` |

## Slots

| فتحة | الوصف |
| --- | --- |
| default | محتوى صفحات العرض الدوار (كل ابن مباشر = صفحة) |
| item | فتحة صفحة مسماة `{ index }` (بديلة عن default) |

## الطرق (عبر ref)

| طريقة | الوصف |
| --- | --- |
| prev() / next() | الصفحة السابقة / الصفحة التالية |
| goTo(index) | الانتقال إلى صفحة محددة |

## إمكانية الوصول

- العنصر الجذر `role="region"` + `aria-roledescription="carousel"`، والاسم المتاح من `ariaLabel` أو نص رقم الصفحة الإعلامي؛ مفاتيح الاتجاه ←/→ لقلب الصفحات؛ الصفحات غير الحالية `aria-hidden`
