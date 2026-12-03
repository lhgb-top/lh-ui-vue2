# لوحة عائمة FloatingPanel

لوحة عائمة مثبتة في الأسفل، تلتقط عند درجات الارتكاز (هندسة الارتكاز وحساب
الالتقاط في `@lh-ui/share/core/floating-panel`)، والجذر يحمل الفئة
`lh-floating-panel`، والأنماط من share `styles/floating-panel`.

<DemoBlock name="floating-panel" title="لوحة عائمة (الالتقاط عند الارتكاز / الدرجة المُتحكَّم بها / المحتوى قابل للسحب / المنطقة الآمنة)">
<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px; max-width: 480px">
    <div class="demo-row" style="gap: 8px; flex-wrap: wrap">
      <LhButton size="small" @click="anchorIndex = 0">أدنى درجة</LhButton>
      <LhButton size="small" @click="anchorIndex = 1">درجة وسطى</LhButton>
      <LhButton size="small" @click="anchorIndex = 2">أعلى درجة</LhButton>
      <LhButton size="small" @click="contentDraggable = !contentDraggable">المحتوى قابل للسحب ({{ contentDraggable }})</LhButton>
    </div>
    <div class="demo-row" style="gap: 8px; flex-wrap: wrap">
      <LhButton size="small" @click="safeArea = !safeArea">هامش المنطقة الآمنة ({{ safeArea }})</LhButton>
      <LhButton size="small" @click="disabled = !disabled">تعطيل ({{ disabled }})</LhButton>
    </div>
    <span class="demo-note">
      الدرجة: {{ anchorIndex }} / الارتفاع اللحظي: {{ height }}px (anchors: 60px / 40% / 80% من ارتفاع إطار العرض)
    </span>
    <LhFloatingPanel
      :anchors="anchors"
      :model-value.sync="anchorIndex"
      :content-draggable="contentDraggable"
      :safe-area-inset-bottom="safeArea"
      :disabled="disabled"
      label="لوحة التصفية"
      @change="onChange"
      @height-change="onHeightChange"
    >
      <div style="padding: 12px; display: flex; flex-direction: column; gap: 12px">
        <p class="demo-note" style="margin: 0">اسحب مقبض الرأس أو منطقة المحتوى لتغيير ارتفاع اللوحة، وعند الإفلات تلتقط عند أقرب ارتكاز.</p>
        <p class="demo-note" style="margin: 0">فتحة الرأس المسماة لتخصيص المقبض؛ عند contentDraggable=false يكون الرأس فقط قابلاً للسحب.</p>
      </div>
    </LhFloatingPanel>
  </div>
</template>

<script>
export default {
  data: () => ({
    anchors: [60, '40%', '80%'],
    anchorIndex: 1,
    contentDraggable: true,
    safeArea: true,
    disabled: false,
    height: 0,
  }),
  methods: {
    onChange(index) {
      this.anchorIndex = index
    },
    onHeightChange(height) {
      this.height = Math.round(height)
    },
  },
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## الارتكاز والالتقاط

`anchors` مصفوفة ارتفاعات: القيمة العددية = px، والسلسلة بالشكل `'40%'` =
نسبة من ارتفاع إطار العرض؛ وتُطبَّع داخلياً إلى px مرتبة تصاعدياً
(`normalizeAnchors`). عند سحب مقبض الرأس يتبع الارتفاع اليد عبر
`computeDragHeight` (ويُغلَف انتقال الارتفاع عند `--dragging`)، وعند الإفلات
يُلتقط عند أقرب ارتكاز وفق `resolveSnapIndex` ويُطلق `change` /
`update:modelValue`:

```vue
<LhFloatingPanel :anchors="[60, '40%', '80%']" @change="onChange" />
```

## الدرجة المُتحكَّم بها

`modelValue` هو فهرس درجة الالتقاط الحالية (يبدأ من 0، بترتيب الارتكاز
التصاعدي)؛ والتحكم له الأولوية — يقدّم الطرف الخارجي على الدرجة الداخلية،
ويكتفي السحب بإطلاق الأحداث (قرار إعادة التدفق عبر `.sync`):

```vue
<LhFloatingPanel :anchors="[60, '40%']" :model-value.sync="index" />
```

## منطقة السحب والمنطقة الآمنة

`contentDraggable` (افتراضي `true`) يفعّل السحب في منطقة المحتوى، وعند
`false` يكون مقبض الرأس فقط قابلاً للسحب؛ و`safeAreaInsetBottom` (افتراضي
`true`) يضيف هامش المنطقة الآمنة السفلية (المُعدِّل `--safe-area`)؛
و`disabled` يُعطِّل السحب (المُعدِّل `--disabled`). تُصيَّر الفتحة المسماة
`header` افتراضياً شريط المقبض `__handle`، ويمكن تخصيصها.

## Props

| خاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| anchors | مصفوفة ارتفاعات الالتقاط (قيمة عددية px أو سلسلة 'نسبة مئوية') | `(number \| string)[]` | `[60, '40%']` |
| modelValue | فهرس درجة الالتقاط الحالية (مُتحكَّم به؛ عند غيابه يكون الأعلى افتراضياً) | `number` | — |
| contentDraggable | منطقة المحتوى قابلة للسحب (عند false: الرأس فقط) | `boolean` | `true` |
| safeAreaInsetBottom | هامش المنطقة الآمنة السفلية | `boolean` | `true` |
| disabled | تعطيل السحب | `boolean` | `false` |
| label | اسم إمكانية الوصول (عند غيابه يُلجأ إلى الافتراضي «لوحة عائمة، الدرجة i/N») | `string` | — |

## Events

| حدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| update:modelValue | تغيّر الدرجة (`.sync` مُتحكَّم به) | `anchorIndex: number` |
| change | تغيّر درجة الالتقاط | `anchorIndex: number` |
| heightChange | تغيّر ارتفاع اللوحة (متابعة السحب / استقرار الالتقاط) | `height: number` |

## Slots

| فتحة | الوصف |
| --- | --- |
| header | منطقة مقبض الرأس (تُصيَّر افتراضياً شريط الإشارة `lh-floating-panel__handle`) |
| default | محتوى اللوحة |

## إمكانية الوصول

العنصر الجذر `role="region"` + `aria-label` (يُولَّد «لوحة عائمة، الدرجة
i/N» عبر `getFloatingPanelAria`، ويمكن تجاوزه عبر `label`).
