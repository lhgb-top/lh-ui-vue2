# أيقونة Icon

أيقونات SVG. تُعرض بالاسم، أو استخدم مكوّنات أيقونات مستقلة صديقة لـ tree-shaking.

<DemoBlock name="icon" title="أيقونات أساسية">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col">
    <div class="demo-row">
      <LhIcon name="star" size="24" />
      <LhIcon name="search" size="24" color="var(--lh-primary-color)" />
      <LhIcon name="loading" size="24" />
      <LhIcon name="arrow-down" size="24" />
      <LhIcon name="check" size="24" color="var(--lh-success-color)" />
      <LhIcon name="warning" size="24" color="var(--lh-warning-color)" />
    </div>
    <div class="demo-row">
      <LhIcon name="star" size="16" />
      <LhIcon name="star" size="20" />
      <LhIcon name="star" size="28" />
      <LhIcon name="star" size="36" color="var(--lh-danger-color)" />
    </div>
  </div>
</template>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## Props

| خاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| name | اسم الأيقونة | `LhIconName` | — |
| size | الحجم (px) | `string \| number` | — |
| color | اللون | `string` | — |
| themeVars / bgPattern | تجاوز السمة | — | — |

## أيقونات قائمة بذاتها (tree-shaking)

```ts
import { LhIconStar, LhIconSearch } from '@lh-ui/vue2'
// كل أيقونة مكوّن مستقل، لا يُضمَّن في الحزمة إلا مسارات SVG المُشار إليها
```

الأسماء المتاحة تجدها في `LH_ICON_SVGS_CONST`: star / search / check / close / arrow-up / arrow-down / arrow-left / arrow-right / warning / error / info / loading / plus / minus.

## تمرير السمات

باستخدام `inheritAttrs: false`، تنتقل السمات غير المُعلنة (مثل `data-*` والأحداث) إلى العنصر الجذر عبر `v-bind="$attrs"`.
