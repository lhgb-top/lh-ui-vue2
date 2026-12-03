# PullRefresh تحديث بالسحب

تحديث بالسحب: آلة حالة الإيماءة pulling → loosing → loading → success،
وحسابات تخميد الإزاحة (`dampenPull`) واشتراط الوصول إلى القمة (`canPull`)
تستهلك بالكامل المنطق النقي `@lh-ui/share/core/pull-refresh`. تُكتَب إيماءات
اللمس يدوياً في أطراف web الثلاثة.

<DemoBlock name="pull-refresh" title="تحديث بالسحب (التشغيل عند الإفلات + تنبيه النجاح)" :height="260">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <div class="pull-demo-scroll">
      <LhPullRefresh v-model="refreshing" :head-height="50" @refresh="onRefresh">
        <div v-for="item in items" :key="item" class="pull-demo-item">عنصر {{ item }}</div>
      </LhPullRefresh>
    </div>
    <p class="demo-note">{{ items.length }} عنصراً · تم التحديث {{ times }} مرة</p>
  </div>
</template>

<script>
export default {
  data: () => ({
    refreshing: false,
    items: [1, 2, 3],
    times: 0,
  }),
  methods: {
    onRefresh() {
      setTimeout(() => {
        this.times += 1
        this.items = [1, 2, 3].map((i) => i + this.times * 3)
        this.refreshing = false
      }, 800)
    },
  },
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## تخصيص الرأس

فتحة `head` المسماة تستبدل موجهات النص الافتراضية (معاملات النطاق
`{ state }`):

```vue
<LhPullRefresh v-model="refreshing">
  <template #head="{ state }">
    <span v-if="state === 'loading'">جارٍ التحميل…</span>
    <span v-else>{{ state === 'loosing' ? 'حرِّر للتحديث' : 'اسحب للتحديث' }}</span>
  </template>
  <div>محتوى</div>
</LhPullRefresh>
```

## التعطيل

```vue
<LhPullRefresh :model-value="false" disabled />
```

## Props

| خاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| modelValue | جارٍ التحديث (مُتحكَّم به، v-model؛ يضبطه الطرف المستخدم false بعد جلب البيانات) | `boolean` | `false` |
| headHeight | ارتفاع الرأس / عتبة التشغيل px | `number` | `50` |
| pullingText | موجه السحب (عند غيابه يُؤخَذ من pullRefresh.pulling في حزمة اللغة) | `string` | — |
| loosingText | موجه التحرير (عند غيابه يُؤخَذ من pullRefresh.loosing في حزمة اللغة) | `string` | — |
| loadingText | موجه جارٍ التحديث (عند غيابه يُؤخَذ من pullRefresh.loading في حزمة اللغة) | `string` | — |
| successText | موجه النجاح (عند غيابه يُؤخَذ من pullRefresh.success في حزمة اللغة) | `string` | — |
| disabled | تعطيل السحب | `boolean` | `false` |
| sx | خصائص التخطيط السريع عبر sx | `LhSxProps` | — |

## Events

| حدث | الوصف | الحمولة |
| --- | --- | --- |
| update:modelValue | تغيّر حالة التحديث (إعادة الكتابة عند بدء/انتهاء التحديث، مسار v-model) | `value: boolean` |
| refresh | الإفلات بعد تجاوز السحب للقمة: يضبط الطرف المستخدم modelValue=false بعد جلب البيانات | — |

## Slots

| فتحة | الوصف |
| --- | --- |
| default | محتوى الصفحة |
| head | رأس مخصص (معاملات النطاق `{ state }`) |

## إمكانية الوصول

`aria-busy` للعنصر الجذر تعكس جارٍ التحديث.
