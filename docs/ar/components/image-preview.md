# معاينة الصورة ImagePreview

طبقة معاينة الصور: غطاء كامل + تصفح الصور، يدعم مؤشر الفهرس، وأزرار تقليب
الصفحات والإغلاق لسطح المكتب، وتقليب الصفحات بمفاتيح ←/→ والإغلاق بـ Esc،
والتكبير بعجلة الماوس، والسحب للإزاحة والتقليب بالتمرير الأفقي. حسابات
الفهرس وحصر التكبير وحدود السحب بالكامل في المنطق النقي
`@lh-ui/share/core/image-preview`، وهذا المكوّن مجرد غراء تفاعلي وقالب
الإيماءات؛ والأنماط من share `styles/image-preview`.

`modelValue` هو الفهرس الحالي المُتحكَّم به (`-1` أو بدون تمرير = مغلق).
ويُستخدم اصطلاح `.sync` للربط الثنائي:

```vue
<LhImagePreview :images="images" :model-value.sync="current" />
```

<DemoBlock name="image-preview" title="معاينة الصورة (فتح مُتحكَّم به / loop / مؤشر الفهرس / الإغلاق بالغطاء)"><!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px; max-width: 480px">
    <div class="demo-row" style="gap: 8px">
      <LhButton size="small" @click="open(0)">فتح الصورة 1</LhButton>
      <LhButton size="small" @click="open(2)">فتح الصورة 3</LhButton>
      <LhButton size="small" @click="open(99)">تطبيع الفهرس المتجاوز</LhButton>
    </div>
    <div class="demo-row" style="gap: 8px">
      <LhButton size="small" @click="loop = !loop">تبديل loop (الحالي {{ loop }})</LhButton>
      <LhButton size="small" @click="showIndex = !showIndex">مؤشر الفهرس ({{ showIndex }})</LhButton>
      <LhButton size="small" @click="closeOverlay = !closeOverlay">الإغلاق عند النقر على الغطاء ({{ closeOverlay }})</LhButton>
    </div>
    <LhImagePreview
      :images="images"
      :model-value.sync="current"
      :loop="loop"
      :show-index="showIndex"
      :close-on-press-overlay="closeOverlay"
      label="ألبوم رسم الحبر"
    />
    <span class="demo-note">current = {{ current }} (-1 = مغلق)؛ ←/→ لتقليب الصفحات، Esc للإغلاق، وعجلة الماوس للتكبير</span>
  </div>
</template>

<script>
export default {
  data: () => ({
    current: -1,
    loop: true,
    showIndex: true,
    closeOverlay: true,
    images: [
      'data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20width=%27640%27%20height=%27420%27%3E%3Crect%20width=%27640%27%20height=%27420%27%20fill=%27%23e8e2d5%27/%3E%3Ctext%20x=%2750%%27%20y=%2750%%27%20font-size=%2740%27%20fill=%27%232b4c7c%27%20text-anchor=%27middle%27%20font-family=%27serif%27%3E%E6%BA%AA%E5%B1%B1%3C/text%3E%3C/svg%3E',
      'data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20width=%27640%27%20height=%27420%27%3E%3Crect%20width=%27640%27%20height=%27420%27%20fill=%27%23d8d0bd%27/%3E%3Ctext%20x=%2750%%27%20y=%2750%%27%20font-size=%2740%27%20fill=%27%23a63d40%27%20text-anchor=%27middle%27%20font-family=%27serif%27%3E%E6%99%B4%E5%B2%9A%3C/text%3E%3C/svg%3E',
      'data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20width=%27640%27%20height=%27420%27%3E%3Crect%20width=%27640%27%20height=%27420%27%20fill=%27%23cfc6b0%27/%3E%3Ctext%20x=%2750%%27%20y=%2750%%27%20font-size=%2740%27%20fill=%27%233a7d5a%27%20text-anchor=%27middle%27%20font-family=%27serif%27%3E%E6%9D%BE%E9%A3%8E%3C/text%3E%3C/svg%3E',
    ],
  }),
  methods: {
    open(index) {
      this.current = index
    },
  },
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## الفهرس المُتحكَّم به

`modelValue` هو فهرس مُتحكَّم به: `-1` (أو بدون تمرير) حالة الإغلاق،
و`>= 0` حالة الفتح. يمر التقليب / التمرير / `open()` جميعها عبر
`update:modelValue` لإعادة تدفق الفهرس المُطبَّع، والتعديل المباشر لـ
`modelValue` من الطرف الخارجي يسري أيضاً (يُطبَّع الفهرس المتجاوز عبر
`resolveImagePreviewIndex`: في وضع loop يُؤخَذ باقي القسمة للالتفاف، وفي
غير loop يُحصر عند الحواف):

```vue
<LhImagePreview :images="images" :model-value="2" />
```

## تقليب الصفحات والتكرار

`loop` (افتراضي `true`) عند تفعيله يلتف بين البداية والنهاية؛ وعند إيقافه
تُخفى أزرار التقليب عند الحواف (عندما تُعيد `getPrevIndex` / `getNextIndex`
القيمة `-1` لا يُصيَّر شيء). وعلى الأجهزة المحمولة (الشاشات الضيقة) تُخفى
أزرار التقليب تلقائياً عبر الأنماط وتتولى الإيماءات التقليب:

```vue
<LhImagePreview :images="images" :model-value.sync="current" :loop="false" />
```

## الإيماءات ولوحة المفاتيح

- تمرير أفقي (في الحجم الأصلي، إزاحة تتجاوز 50px): الانتقال إلى الصورة السابقة / التالية
- سحب للإزاحة (حالة التكبير `scale > 1`): `clampPan` يحصرها كي لا تظهر الحواف
- التكبير بعجلة الماوس: تقدم بالدرجات ومحصور في `[minZoom, maxZoom]` (افتراضياً 1~3)
- لوحة المفاتيح: `←` / `→` لتقليب الصفحات، `Esc` للإغلاق (ساري عند الظهور)
- النقر على الغطاء: `closeOnPressOverlay` (افتراضي `true`) يُغلق

يتحكم `swipeDuration` (افتراضي 300ms) في مدة انتقال التقليب / الارتداد.

## الطرق

تُستدعى عبر `ref` (مكشوفة بواسطة `defineExpose`):

| طريقة | الوصف |
| --- | --- |
| open(index?) | فتح المعاينة (افتراضياً الصورة 0؛ ويُطبَّع الفهرس) |
| close() | إغلاق المعاينة (يضبط -1 ويُطلق `close`) |
| prev() | الصورة السابقة (لا شيء عند الحافة في الوضع غير الدائري) |
| next() | الصورة التالية (لا شيء عند الحافة في الوضع غير الدائري) |

```vue
<LhImagePreview ref="preview" :images="images" :model-value.sync="current" />
```

```js
this.$refs.preview.open(1)
```

## Props

| خاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| images | قائمة عناوين الصور (يُفلتر url الفارغ تلقائياً) | `string[]` | `[]` |
| modelValue | الفهرس الحالي (مُتحكَّم به؛ -1 / بدون تمرير = مغلق) | `number` | `-` |
| loop | تقليب دائري | `boolean` | `true` |
| showIndex | إظهار مؤشر الفهرس (مثل «1 / 5») | `boolean` | `true` |
| swipeDuration | مدة انتقال التمرير / التقليب ms | `number` | `300` |
| closeOnPressOverlay | الإغلاق عند النقر على الغطاء | `boolean` | `true` |
| showClose | إظهار زر الإغلاق على سطح المكتب | `boolean` | `true` |
| minZoom | الحد الأدنى للتكبير | `number` | `1` |
| maxZoom | الحد الأقصى للتكبير | `number` | `3` |
| label | اسم إمكانية الوصول (عند غيابه يُلجأ إلى النص الافتراضي) | `string` | — |

## Events

| حدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| update:modelValue | تغيّر الفهرس (إعادة تدفق `.sync`، شاملة -1 عند الإغلاق) | `value: number` |
| change | تبديل فهرس المعاينة | `index: number` |
| close | إغلاق المعاينة | — |

## إمكانية الوصول

يُحقن في العنصر الجذر عبر `getImagePreviewAria` كل من `aria-label` (`label`
المخصص له الأولوية، وإلا يُعلَن «معاينة الصورة، الصورة i / N») ويُصرَّح
`role="dialog"` و`aria-modal="true"`؛ وتحمل أزرار التقليب والإغلاق
`aria-label`.
