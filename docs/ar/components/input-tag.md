# إدخال الوسوم InputTag

أدخل نصًا ثم اضغط مفتاح التشغيل لإنشاء وسم. يدعم الحذف عبر ×، وحذف الوسم الأخير بمفتاح Backspace، وحدّ العدد الأقصى والتحكم في التكرار.

<DemoBlock name="input-tag" title="إدخال الوسوم" :height="420">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px;">
    <div class="demo-row" style="gap: 12px; flex-wrap: wrap; align-items: flex-start;">
      <div style="width: 320px;">
        <p class="demo-note">الافتراضي (Enter للإرسال)</p>
        <LhInputTag v-model="tags" />
      </div>
      <div style="width: 320px;">
        <p class="demo-note">فاصلة كمشغّل + 3 كحد أقصى</p>
        <LhInputTag v-model="tags2" trigger="comma" :max="3" />
      </div>
    </div>
    <div class="demo-row" style="gap: 12px; flex-wrap: wrap; align-items: flex-start;">
      <div style="width: 320px;">
        <p class="demo-note">السماح بالتكرار</p>
        <LhInputTag v-model="tags3" allow-duplicate placeholder="الوسوم المكررة مقبولة أيضًا" />
      </div>
      <div style="width: 320px;">
        <p class="demo-note">معطّل / للقراءة فقط</p>
        <LhInputTag v-model="tags" disabled style="margin-bottom: 8px;" />
        <LhInputTag v-model="tags" readonly />
      </div>
    </div>
    <p class="demo-note">الوسوم الحالية: {{ tags.join('، ') || '(فارغة)' }}؛ مجموعة الفاصلة: {{ tags2.join('، ') || '(فارغة)' }}</p>
  </div>
</template>

<script>
export default {
  data() {
    return { tags: ['حبر', 'غونغبي'], tags2: ['إهداء'], tags3: [] }
  },
}
</script>
```
<!-- gen-demo-code:end -->

</DemoBlock>

## الخصائص

| Prop | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| value (v-model) | قائمة الوسوم | `string[]` | `[]` |
| trigger | مفتاح إرسال الوسم | `'enter' \| 'space' \| 'comma'` | `'enter'` |
| max | الحد الأقصى للوسوم (الرقم غير الموجب = غير محدود) | `number` | — |
| allowDuplicate | السماح بالوسوم المكررة | `boolean` | `false` |
| disabled | معطّل | `boolean` | `false` |
| readonly | للقراءة فقط (بدون إنشاء وسوم، بدون مفاتيح حذف، دون عرض حقل الإدخال) | `boolean` | `false` |
| placeholder | نص placeholder | `string` | حزمة اللغة |
| sx | خصائص التخطيط المختصرة sx | — | — |

## الأحداث

| Event | الوصف | وسائط الاستدعاء |
| --- | --- | --- |
| input | v-model (دلالات Vue 2) | `(tags: string[])` |
| change | تغيّر مجموعة الوسوم | `(tags: string[])` |
| insert-reject | رفض الإرسال (فارغ / مكرر / تجاوز الحد الأقصى)، يتيح للواجهة تحديد وجوب التنبيه | `(reason: 'empty' \| 'duplicate' \| 'max')` |

## قواعد التفاعل

- Backspace: يحذف الوسم الأخير عندما يكون حقل الإدخال فارغًا (يُتجاهل في حالتي readonly / disabled)
- يُقصّ النص (trim) قبل الإرسال؛ السلسلة الفارغة بعد القص لا تنشئ وسمًا
