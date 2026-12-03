# توقيع Signature

لوحة توقيع بخط اليد على canvas 2d (سلسلة الرسم في
`@lh-ui/share/core/signature`: استيفاء بيزير التربيعي للتنعيم، وإزالة
اهتزاز النقاط، والتراجع باللقطات وإعادة الرسم الكاملة)، والجذر يحمل الفئة
`lh-signature`، والأنماط من share `styles/signature`.

<DemoBlock name="signature" title="توقيع (لون القلم / عرض الخط / الخط المرشد / الممحاة / التراجع والتصدير)">
<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px; max-width: 480px">
    <LhSignature
      ref="sig"
      :line-width="lineWidth"
      :pen-color="penColor || undefined"
      :background-color="bgColor || undefined"
      :guideline="guideline"
      :disabled="disabled"
      :eraser="eraser"
      :height="height"
      label="توقيع الدفع"
      @start="onStart"
      @signing="onSigning"
      @end="onEnd"
    />
    <span class="demo-note">
      عدّاد الأحداث: start {{ startCount }} / signing {{ signingCount }} / end {{ endCount }}؛ الحالة الفارغة: {{ empty }}
    </span>
    <div class="demo-row" style="gap: 8px; flex-wrap: wrap">
      <LhButton size="small" @click="undo">تراجع</LhButton>
      <LhButton size="small" @click="clear">مسح</LhButton>
      <LhButton size="small" @click="exportData">تصدير dataURL</LhButton>
      <LhButton size="small" @click="guideline = !guideline">الخط المرشد ({{ guideline }})</LhButton>
      <LhButton size="small" @click="eraser = !eraser">الممحاة ({{ eraser }})</LhButton>
      <LhButton size="small" @click="disabled = !disabled">تعطيل ({{ disabled }})</LhButton>
    </div>
    <div class="demo-row" style="gap: 8px; flex-wrap: wrap; align-items: center">
      <LhInput v-model="penColor" style="width: 130px" placeholder="لون القلم (مثل #A63D40)" />
      <LhInput v-model="bgColor" style="width: 130px" placeholder="لون الخلفية (مثل #F6F1EA)" />
      <LhInputNumber v-model="lineWidth" :min="1" :max="12" />
      <span class="demo-note">عرض الخط {{ lineWidth }}</span>
      <LhInputNumber v-model="height" :min="80" :max="400" />
      <span class="demo-note">الارتفاع {{ height }}</span>
    </div>
    <span v-if="dataUrl" class="demo-note">طول dataURL {{ dataUrl.length }} (image/png)</span>
  </div>
</template>

<script>
export default {
  data: () => ({
    lineWidth: 3,
    penColor: '',
    bgColor: '',
    guideline: false,
    eraser: false,
    disabled: false,
    height: 200,
    startCount: 0,
    signingCount: 0,
    endCount: 0,
    empty: true,
    dataUrl: '',
  }),
  methods: {
    // النوع الموحد لـ $refs لا يحتوي على الطرق المكشوفة للمكوّن، يُضيَّق ثم يُستدعى
    sigRef() {
      return this.$refs.sig
    },
    onStart() {
      this.startCount++
    },
    onSigning() {
      this.signingCount++
    },
    onEnd() {
      this.endCount++
      this.empty = this.sigRef().isEmpty()
    },
    undo() {
      this.sigRef().undo()
      this.empty = this.sigRef().isEmpty()
    },
    clear() {
      this.sigRef().clear()
      this.empty = this.sigRef().isEmpty()
    },
    exportData() {
      this.dataUrl = this.sigRef().toDataURL('image/png')
    },
  },
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## الرسم والأحداث

تُطبَّع أحداث pointer (الفأرة / اللمس موحَّدة) إلى نقاط إحداثيات اللوحة
عبر `toSignaturePoint`، وعند الحركة يرسم `drawSmoothSegment` الأجزاء
المجاورة بشكل تزايدي؛ ويُطلق `start` عند بدء الخط، و`signing` عند كل نقطة
حركة (المعامل `{ x, y, t }`)، و`end` عند انتهاء الخط. وبعد الإفلات تُعاد
رسم اللوحة بالكامل وفق اللقطات لضمان اتساق الأجزاء التزايدية مع التراجع /
إعادة الرسم:

```vue
<LhSignature :line-width="3" pen-color="#A63D40" @start="onStart" @end="onEnd" />
```

## التراجع والمسح

تُخزَّن الخطوط كـ لقطات (`pushStroke`)، ويتراجع `undo()` عن آخر خط وفق
اللقطة عبر `redraw`: مسح → تعبئة الخلفية → الخط المرشد → إعادة رسم الخطوط
واحداً تلو الآخر؛ و`clear()` يمسح الكل؛ و`isEmpty()` يتحقق من الفراغ
(يُصيَّر نص العنصر النائب عند عدم وجود خطوط):

```vue
<LhSignature ref="sig" />
<LhButton @click="$refs.sig.undo()">تراجع</LhButton>
<LhButton @click="$refs.sig.clear()">مسح</LhButton>
<LhButton @click="$refs.sig.toDataURL('image/png')">تصدير</LhButton>
```

## الخط المرشد / لون الخلفية / الممحاة

يرسم `guideline` خطاً متقطعاً مرجعياً (عند ثلثَي اللوحة نحو الأسفل)؛
ويملأ `backgroundColor` اللون النقي في طبقة اللوحة السفلية؛ ويبدِّل
`eraser` إلى وضع الإمساك (تُركَّب الخطوط مع `destination-out` لمسح
المسار)، ويُضاف المُعدِّل `--eraser` للجذر.

## Props

| خاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| penColor | لون القلم (عند غيابه يُلجأ إلى احتياطي الرمز `--lh-text-primary`) | `string` | — |
| lineWidth | عرض الخط px | `number` | `3` |
| backgroundColor | لون خلفية اللوحة (شفاف عند غيابه) | `string` | — |
| disabled | تعطيل الرسم (`--disabled` على الجذر) | `boolean` | `false` |
| guideline | خط مرشد مرجعي | `boolean` | `false` |
| height | ارتفاع اللوحة px (ارتفاع الحاوية الجذر) | `number` | `200` |
| eraser | وضع الممحاة (مسح المسار) | `boolean` | `false` |
| label | اسم إمكانية الوصول (عند غيابه يُلجأ إلى نص «توقيع» الافتراضي) | `string` | — |

## Events

| حدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| start | بدء الخط (pointerdown) | — |
| signing | جارٍ الرسم (كل نقطة حركة) | `point: { x, y, t? }` |
| end | انتهاء الخط (pointerup / cancel) | — |

## الطرق (تُستدعى عبر ref)

| طريقة | الوصف | المعاملات |
| --- | --- | --- |
| toDataURL | تصدير صورة اللوحة كـ dataURL | `type?: string`، `quality?: number` |
| clear | مسح اللوحة (مع الاحتفاظ بالخلفية / الخط المرشد) | — |
| undo | التراجع عن آخر خط | — |
| isEmpty | هل لا توجد خطوط | — |

## إمكانية الوصول

العنصر الجذر `role="img"` + `aria-label` (`label` يتجاوز «توقيع»
الافتراضي). يُصيَّر نص العنصر النائب `lh-signature__placeholder` عند عدم
وجود خطوط، ويُضاف مُعدِّل `lh-signature--disabled` للجذر عند التعطيل.
