# العد التنازلي Countdown

عد تنازلي لحظي: مدفوع بفرق زمن الساعة (لا ينحرف عند التبديل إلى الخلفية)، يدعم وضعين: العرض المباشر المُتحكَّم به والسير الذاتي غير المُتحكَّم به، رموز التنسيق `DD / HH / mm / ss / S`.

<DemoBlock name="countdown" title="عد تنازلي" :height="200">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <div class="demo-row" style="gap: 24px; flex-wrap: wrap; align-items: baseline">
      <LhCountdown :time="2 * 3600 * 1000" />
      <LhCountdown :time="90 * 1000" format="mm:ss" />
      <LhCountdown :time="26 * 3600 * 1000 + 1500" format="DD天HH:mm:ss.S" millisecond />
    </div>
    <div class="demo-row" style="gap: 24px; flex-wrap: wrap; align-items: baseline">
      <LhCountdown v-model="controlled" />
      <LhButton size="small" @click="controlled = Math.max(0, controlled - 1000)">-1s</LhButton>
      <span class="demo-note">عرض مباشر مُتحكَّم به: {{ controlled }}ms (المكوّن لا يسير ذاتياً)</span>
    </div>
  </div>
</template>

<script>
export default {
  data: () => ({
    controlled: 65000,
  }),
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## Props

| خاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| v-model / modelValue | الميلي ثانية المتبقية (عرض مباشر مُتحكَّم به: المكوّن لا يسير ذاتياً؛ في Vue2 عبر الخاصية `modelValue` وحدث `input`) | `number` | — |
| time | المدة الإجمالية غير المُتحكَّم بها ms (يسير ذاتياً بعد التركيب عبر autoStart) | `number` | — |
| format | سلسلة التنسيق (الرموز `DD/HH/mm/ss/S`؛ بدون DD يحمل HH إجمالي الساعات) | `string` | `'HH:mm:ss'` |
| autoStart | البدء تلقائياً بعد التركيب في الوضع غير المُتحكَّم به | `boolean` | `true` |
| millisecond | تحديث كل إطار (يُستحسن تشغيله عند إظهار خانة الميلي ثانية) | `boolean` | `false` |
| disabled | تعطيل (يُرمَّد ويُوقَف العد) | `boolean` | `false` |
| ariaLabel | اسم إمكانية الوصول (عند غيابه يُؤخَذ من النص المنسَّق) | `string` | — |
| sx | تخطيط سريع عبر sx | — | — |

## Events

| حدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| input | حدث ربط v-model (العرض المباشر المُتحكَّم به) | `(value: number)` |
| change | تغيّر الميلي ثانية المتبقية (رد كل خطوة في الوضع غير المُتحكَّم به) | `(value: number)` |
| finish | انتهاء العد التنازلي حتى الصفر | `()` |

## الطرق (عبر ref)

| طريقة | الوصف |
| --- | --- |
| start() | بدء / استئناف (يستأنف من نقطة الإيقاف) |
| pause() | إيقاف مؤقت (يحفظ المتبقي) |
| reset() | إعادة الضبط إلى المدة الإجمالية time (مع autoStart يُعيد البدء فوراً) |

## إمكانية الوصول

- العنصر الجذر `role="timer"`، والاسم المتاح من `ariaLabel` أو النص المنسَّق
