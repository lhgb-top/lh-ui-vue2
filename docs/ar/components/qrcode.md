# Qrcode رمز QR

تشفير QR خالص بـ JS طورته العائلة (`@lh-ui/share/core/qrcode`، وفق
ISO/IEC 18004 بالكامل: وضع بايتات UTF-8 → تصحيح Reed-Solomon → اختيار
القناع الأمثل وفق العقوبة → معلومات التنسيق / الإصدار BCH)، يُصيَّر
المصفوفة كـ `<path>` في SVG ضمن `viewBox` يشمل المنطقة الهادئة؛
والجذر يحمل الفئة `lh-qrcode`، والأنماط من share `styles/qrcode`.

<DemoBlock name="qrcode" title="رمز QR (مستوى التصحيح / الحجم / الألوان / التراجع إلى الحالة الفارغة)"><!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px; max-width: 480px">
    <div class="demo-row" style="gap: 12px; flex-wrap: wrap; align-items: center">
      <LhInput v-model="text" placeholder="نص التشفير" style="width: 220px" />
      <LhButton size="small" @click="cycleLevel">مستوى التصحيح: {{ level }}</LhButton>
    </div>
    <div class="demo-row" style="gap: 24px; flex-wrap: wrap; align-items: flex-start">
      <div class="demo-col" style="align-items: center; gap: 8px">
        <LhQrcode :value="text" :level="level" label="رمز QR افتراضي" />
        <span class="demo-note">افتراضي (مستوى M / size=120)</span>
      </div>
      <div class="demo-col" style="align-items: center; gap: 8px">
        <LhQrcode :value="text" :level="level" :size="160" :margin="2" color="#A63D40" />
        <span class="demo-note">size=160 margin=2 وحدات الزنجفر</span>
      </div>
      <div class="demo-col" style="align-items: center; gap: 8px">
        <LhQrcode :value="text" :level="level" :version="5" bg-color="#F6F1EA" />
        <span class="demo-note">version=5 ثابت + خلفية rect</span>
      </div>
    </div>
    <div class="demo-row" style="gap: 24px; flex-wrap: wrap; align-items: flex-start">
      <div class="demo-col" style="align-items: center; gap: 8px">
        <LhQrcode value="" />
        <span class="demo-note">قيمة فارغة = حالة فارغة</span>
      </div>
      <div class="demo-col" style="align-items: center; gap: 8px">
        <LhQrcode :value="tooLong" />
        <span class="demo-note">نص يتجاوز السعة يتراجع إلى الحالة الفارغة (console.warn)</span>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data: () => ({
    text: 'عائلة lh-ui · رسم الحبر',
    level: 'M',
    tooLong: 'lh-ui'.repeat(600),
  }),
  methods: {
    cycleLevel() {
      const order = ['L', 'M', 'Q', 'H']
      this.level = order[(order.indexOf(this.level) + 1) % order.length]
    },
  },
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## مستوى التصحيح والإصدار

`level` أربع درجات `L` / `M` / `Q` / `H` (افتراضي `M`)، وكلما ارتفع
المستوى زاد التكرار وقلَّ عدد البايتات الممكنة؛ و`version` من 1-40
(افتراضي `0` = اختيار أصغر إصدار يتسع تلقائياً). وعند تثبيت `version` فإن
تجاوز النص لسعة هذا الإصدار يطرح خطأً، يحميه المكوّن عبر try/catch
فيتراجع إلى الحالة الفارغة ويُسجِّل `console.warn`:

```vue
<LhQrcode value="https://lhgb.top" level="H" :version="10" />
```

## الحجم والمنطقة الهادئة

يتحكم `size` في عرض/ارتفاع تصيير svg (يُكتب في متغير CSS الجذر
`--lh-qrcode-size`، افتراضي 120)؛ و`margin` هو عدد وحدات المنطقة الهادئة
(افتراضي 4، الحد الأدنى وفق spec)، محسوب ضمن `viewBox`:

```vue
<LhQrcode value="رسم الحبر" :size="160" :margin="2" />
```

## الألوان

`color` لون الوحدات و`bgColor` لون الخلفية (يُصيَّر كـ `<rect>` يملأ
`viewBox`)؛ وعند غياب `color` يُلجأ إلى احتياطي الرمز `--lh-text-primary`،
وعند غياب `bgColor` يكون شفافاً (يمتد لون خلفية الحاوية الجذر):

```vue
<LhQrcode value="زنجفر" color="#A63D40" bg-color="#F6F1EA" />
```

## Props

| خاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| value | النص المشفَّر (UTF-8، يدعم الصينية) | `string` | `''` |
| level | مستوى التصحيح | `'L' \| 'M' \| 'Q' \| 'H'` | `'M'` |
| version | الإصدار 1-40 (0 = اختيار أصغر إصدار يتسع تلقائياً) | `number` | `0` |
| margin | عدد وحدات المنطقة الهادئة | `number` | `4` |
| color | اللون الأمامي (لون الوحدات، عند غيابه يُؤخَذ من رموز lh-qrcode) | `string` | — |
| bgColor | لون الخلفية (عند غيابه يُؤخَذ من رموز lh-qrcode) | `string` | — |
| size | الحجم px (حجم لوحة التصيير) | `number` | `120` |
| label | اسم إمكانية الوصول (عند غيابه يُلجأ إلى نص «رمز QR» الافتراضي) | `string` | — |

## إمكانية الوصول

العنصر الجذر `role="img"` + `aria-label` (`label` يتجاوز «رمز QR»
الافتراضي). عند `value` الفارغة أو التراجع لتجاوز السعة لا يُخرَج `svg`،
ويُحتفَظ بمُعدِّل `lh-qrcode--empty` على الجذر.
