# IndexBar شريط الفهرس

شريط فهرس على طراز دفتر العناوين: فهرس أحرف جانبي + تحديد موقع ارتكاز
المجموعات. حسابات تنشيط scroll-spy (`resolveActiveIndex`) وحسابات اللمس
(`hitIndexBar`) تستهلك بالكامل المنطق النقي `@lh-ui/share/core/index-bar`؛
وهذا الطرف مجرد قياس DOM + غراء scrollTo.

<DemoBlock name="index-bar" title="شريط الفهرس (تحديد موقع المجموعات بالنقر / اللمس)" :height="320">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <div class="index-demo-scroll">
      <LhIndexBar :index-list="['A', 'B', 'C']" @select="onSelect">
        <LhIndexBarGroup v-for="key in ['A', 'B', 'C']" :key="key" :index="key">
          <LhIndexBarItem v-for="name in groups[key]" :key="name">{{ name }}</LhIndexBarItem>
        </LhIndexBarGroup>
      </LhIndexBar>
    </div>
    <p class="demo-note">الفهرس الحالي: {{ current }}</p>
  </div>
</template>

<script>
export default {
  data: () => ({
    current: '',
    groups: {
      A: ['أحمد', 'أيمن'],
      B: ['باسل', 'بسمة'],
      C: ['سعاد', 'سمير'],
    },
  }),
  methods: {
    onSelect(index) {
      this.current = index
    },
  },
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## التثبيت العلوي والتمييز المخصص

`sticky` يفعّل تثبيت رأس المجموعة في الأعلى (مُفعَّل افتراضياً)،
و`sticky-offset-top` هو إزاحة احتلال شريط التنقل، و`highlight-color` لون
تمييز مخصص للفهرس النشط.

```vue
<LhIndexBar :index-list="['أ', 'ب', 'ج']" :sticky-offset-top="0" highlight-color="#c0392b">
  <LhIndexBarGroup index="أ"><LhIndexBarItem>عنصر أ 1</LhIndexBarItem></LhIndexBarGroup>
  <LhIndexBarGroup index="ب"><LhIndexBarItem>عنصر ب 1</LhIndexBarItem></LhIndexBarGroup>
  <LhIndexBarGroup index="ج"><LhIndexBarItem>عنصر ج 1</LhIndexBarItem></LhIndexBarGroup>
</LhIndexBar>
```

## Props

| خاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| indexList | مصفوفة عناصر الفهرس (عند غيابها افتراضياً A-Z و26 عنصراً؛ والمصفوفة الفارغة لا يُصيَّر لها شريط جانبي) | `string[]` | A-Z |
| sticky | تثبيت رأس مجموعة الارتكاز | `boolean` | `true` |
| stickyOffsetTop | إزاحة التثبيت px (لاحتلال شريط التنقل) | `number` | `0` |
| highlightColor | لون تمييز الفهرس النشط (عند غيابه يُؤخَذ من رمز indexBar.highlightColor) | `string` | — |
| sx | خصائص التخطيط السريع عبر sx | `LhSxProps` | — |

## Events

| حدث | الوصف | الحمولة |
| --- | --- | --- |
| select | النقر / اللمس على عنصر الفهرس الجانبي | `index: string` |

## Slots

| فتحة | الوصف | الحمولة |
| --- | --- | --- |
| default | محتوى المجموعات (أزواج LhIndexBarGroup / LhIndexBarItem) | — |
| item | عرض مخصص لعنصر الفهرس | `{ index }` |

## LhIndexBarGroup Props

| خاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| index | مفتاح فهرس المجموعة (محاذٍ مع عناصر indexList، مطلوب) | `string` | — |
| sx | خصائص التخطيط السريع عبر sx | `LhSxProps` | — |

## LhIndexBarItem Props

| خاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| disabled | تعطيل (تقليل التباين) | `boolean` | `false` |
| sx | خصائص التخطيط السريع عبر sx | `LhSxProps` | — |

## إمكانية الوصول

العنصر الجذر `role="navigation"` + `aria-label="شريط الفهرس"`.
