# رابط Link

رابط نصي: ألوان دلالية، أشكال التسطير وحالة التعطيل، مع مواضع أيقونات قبلية
وبعدية. عند التعطيل يُصيَّر كـ `span` ولا ينتقل، ويظل قارئ الشاشة يُعلن
«رابط» لكنه غير متاح بوضوح.

<DemoBlock name="link" title="رابط" :height="200">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <div class="demo-row" style="gap: 16px; flex-wrap: wrap">
      <LhLink href="https://www.lhgb.top" target="_blank">رابط افتراضي</LhLink>
      <LhLink type="primary" href="https://www.lhgb.top" target="_blank">رابط رئيسي</LhLink>
      <LhLink type="success">نجاح</LhLink>
      <LhLink type="warning">تحذير</LhLink>
      <LhLink type="danger" underline="always">تسطير دائم</LhLink>
      <LhLink type="info" underline="none">بدون تسطير</LhLink>
    </div>
    <div class="demo-row" style="gap: 16px; flex-wrap: wrap">
      <LhLink disabled>رابط معطّل (لا يستجيب للنقر)</LhLink>
      <LhLink href="https://www.lhgb.top" @click.prevent="onClicked">
        <template #prefix>→</template>
        مواضع الأيقونات القبلية والبعدية
        <template #suffix>←</template>
      </LhLink>
    </div>
    <p class="demo-note">
      {{ clicked ? 'تم اعتراض الانتقال الافتراضي، وأُطلق حدث click' : 'انقر «مواضع الأيقونات القبلية والبعدية» لإطلاق click (تم منع الانتقال الافتراضي)' }}
    </p>
  </div>
</template>

<script>
export default {
  data: () => ({
    clicked: false,
  }),
  methods: {
    onClicked() {
      this.clicked = true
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
| href | عنوان الرابط (لا يُصيَّر href عند disabled) | `string` | — |
| target | النافذة الهدف (مثل `_blank`) | `string` | — |
| type | النوع الدلالي | `'default' \| 'primary' \| 'success' \| 'warning' \| 'danger' \| 'info'` | `'default'` |
| underline | شكل التسطير: `always` / `hover` / `none` | `'always' \| 'hover' \| 'none'` | `'hover'` |
| disabled | تعطيل: يُصيَّر كـ span ولا ينتقل | `boolean` | `false` |
| current | علم الصفحة الحالية / الموقع الحالي (يُخرَج `aria-current`) | `true \| 'page' \| 'location'` | — |
| sx | تخطيط سريع عبر sx | — | — |

## Events

| حدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| click | يُطلق عند نقر الرابط (لا يُطلق عند التعطيل) | `(event: MouseEvent)` |

## Slots

| فتحة | الوصف |
| --- | --- |
| default | نص الرابط |
| prefix | موضع الأيقونة القبلي |
| suffix | موضع الأيقونة البعدي |

## إمكانية الوصول

- عند التعطيل يُخرَج `aria-disabled="true"` مع الاحتفاظ بـ `role="link"`
- عند وجود قيمة لـ current يُخرَج `aria-current` (مثل الصفحة الحالية في فتات التنقل)
