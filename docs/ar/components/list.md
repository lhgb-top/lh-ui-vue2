# قائمة List

تحميل عند الوصول إلى أسفل القائمة المتدفقة: اكتشاف الوصول إلى القاع وآلة
الحالة (idle → loading → finished / error) تستهلك بالكامل
`@lh-ui/share/core/list`؛ ويُكتشَف حاوية التمرير تلقائياً (أقرب سلف قابل
للتمرير، وإلا window)، ويتم الفحص كل إطار عبر rAF. يعيد مؤشر التحميل
استخدام مكوّن spinner.

<DemoBlock name="list" title="التحميل عند الوصول إلى القاع (مع إعادة المحاولة عند الفشل والحالة الفارغة)" :height="320">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <div class="list-demo-scroll">
      <LhList
        :loading="loading"
        :finished="finished"
        :error="error"
        empty-text="لا توجد طلبات"
        @load="onLoad"
        @update:error="error = $event"
      >
        <div v-for="item in items" :key="item" class="list-demo-item">طلب {{ item }}</div>
      </LhList>
    </div>
    <p class="demo-note">تم تحميل {{ items.length }} عنصراً (8 عناصر لكل صفحة، 20 عنصراً إجمالاً، أول الوصول إلى القاع يُحاكي الفشل مع إمكانية إعادة المحاولة)</p>
  </div>
</template>

<script>
export default {
  data: () => ({
    items: [],
    loading: false,
    finished: false,
    error: false,
    attempts: 0,
  }),
  methods: {
    onLoad() {
      this.attempts += 1
      if (this.attempts === 1) {
        this.error = true
        return
      }
      this.loading = true
      setTimeout(() => {
        for (let i = 0; i < 8; i += 1) this.items.push(this.items.length + 1)
        this.loading = false
        if (this.items.length >= 20) this.finished = true
      }, 600)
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
| loading | جارٍ التحميل (يُضبَط true قبل جلب البيانات، وfalse بعده) | `boolean` | `false` |
| finished | لا يزيد (يُصيَّر في الأسفل نص حزمة اللغة أو فتحة finished) | `boolean` | `false` |
| error | فشل التحميل (يُصيَّر في الأسفل مدخل إعادة المحاولة) | `boolean` | `false` |
| offset | مقدار الوصول المبكر إلى القاع px | `number` | `100` |
| immediateCheck | إجراء فحص واحد للوصول إلى القاع فور التركيب | `boolean` | `true` |
| emptyText | نص الحالة الفارغة (يُصيَّر عندما يكون finished دون محتوى) | `string` | — |
| ariaLabel | اسم إمكانية الوصول | `string` | — |
| sx | تخطيط سريع عبر sx | — | — |

## Events

| حدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| load | الوصول إلى القاع (يُغيِّر الطرف المستخدم loading / finished بعد جلب البيانات) | `()` |
| update:error | إعادة كتابة نقر إعادة المحاولة (تصفير error المُتحكَّم به) | `(value: boolean)` |

## Slots

| فتحة | الوصف |
| --- | --- |
| default | محتوى القائمة |
| loading | مؤشر التحميل (افتراضي spinner) |
| finished | نص «لا يزيد» (افتراضياً يُؤخَذ من حزمة اللغة `list.finished`) |
| error | منطقة الخطأ (افتراضياً مدخل إعادة المحاولة «فشل التحميل، انقر لإعادة المحاولة») |
| empty | الحالة الفارغة (افتراضياً يُصيَّر emptyText) |

## إمكانية الوصول

- `aria-busy` للعنصر الجذر تعكس حالة التحميل؛ والاسم المتاح من `ariaLabel`
