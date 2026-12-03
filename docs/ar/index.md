---
layout: LhHome
sidebar: false

hero:
  name: lh-ui-vue2
  text: مكتبة مكوّنات بنمط صيني مبنية على Vue 2.7 للمؤسسات
  tagline: بجمال النمط الصيني، نُأسِّس بنية الكود — قلب واحد (core، @lh-ui/share)، وكل إطار عمل ليس سوى طبقة واجهة
  image:
    src: /logo-banner.png
    alt: lh-ui-vue2 品牌横幅
    width: 640
    height: 213
  actions:
    - theme: brand
      text: البدء السريع
      link: /ar/guide/quickstart
    - theme: alt
      text: قائمة المكوّنات
      link: /ar/components/button
    - theme: alt
      text: إصدار Vue3
      link: https://www.lhgb.top/lhui/vue3/

features:
  - icon: 🖌️
    title: تصميم النمط الصيني برسم الحبر
    details: نظام سمات بمتغيرات CSS + سمات مسبقة + وضع داكن، جميع الرموز مصدرها الوحيد @lh-ui/share، ودون أي نسخة أنماط داخل مكتبة المكوّنات.
    link: /ar/guide/theme
    linkText: التعرّف على نظام السمات
  - icon: 🔗
    title: ثلاث سلاسل متكاملة
    details: سلسلة السمات (ConfigProvider)، وسلسلة النماذج (التحقق + الترابط مع aria-invalid)، وسلسلة الطبقات العائمة (تتشارك Dialog / Tooltip / Select محرك التموضع و z-index).
    link: /ar/components/config-provider
    linkText: عرض ConfigProvider
  - icon: 🧩
    title: 61 مكوّنًا ببنية من خمس قطع
    details: كل مكوّن = SFC + لاصق composable + الأنواع + المُثبِّت + عرض تجريبي، ويُرسَّخ المنطق النقي كله في core الخاص بـ share، بينما لا يكتب Vue2 سوى الوصل التفاعلي.
    link: /ar/guide/install
    linkText: التثبيت والاستيراد
  - icon: ⚡
    title: موجَّه لمشاريع Vue2 القائمة
    details: مبني على Vue 2.7 (الإصدار النهائي) و &lt;script setup&gt;، مع توافق تام لدلالات v-model و .sync مع عادات مشاريعك الحالية.
    link: /ar/guide/quickstart
    linkText: البدء السريع
  - icon: ♿
    title: إمكانية الوصول أولًا
    details: جميع المكوّنات تحمل سمات ARIA وتدعم التفاعل بلوحة المفاتيح، وقد نُفِّذت إدارة التركيز والترابط مع aria-invalid وتباين الوضع الداكن وفق معايير WCAG.
    link: /ar/components/dialog
    linkText: عرض ممارسات إمكانية الوصول
  - icon: 🧭
    title: قلب واحد، وطبقات واجهة لمنصات متعددة
    details: تتشارك عائلة lh-ui الدوال الصرفة نفسها في core ومصدر الأنماط نفسه، فتتطابق النتائج عبر أطر Vue2 / Vue3 / React، ويقترب كلفة الانتقال من الصفر.
    link: https://www.lhgb.top/lhui/vue3/
    linkText: زيارة إصدار Vue3

footer:
  message: عائلة lh-ui · قلب واحد (core، @lh-ui/share)، وكل إطار عمل ليس سوى طبقة واجهة
---
