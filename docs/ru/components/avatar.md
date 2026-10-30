# Аватар

Отображение аватара. Три варианта — изображение, значок или текст — с резервированием по приоритету: при ошибке `src` последовательно используются `icon`, затем первый символ `text`.

<DemoBlock name="avatar" title="Аватар" :height="240">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col">
    <div class="demo-row" style="gap: 24px; flex-wrap: wrap">
      <LhAvatar :src="src" alt="Фрагмент Путешествия среди гор и ручьёв" />
      <LhAvatar :src="src" shape="square" />
      <LhAvatar text="Фань Куань" />
      <LhAvatar icon="lh-icon-user" />
      <LhAvatar text="Северная Сун" shape="square" size="large" />
      <LhAvatar text="Го" size="small" />
      <LhAvatar text="Своё" :size="64" fit="cover" />
    </div>
    <p class="demo-note">При ошибке загрузки изображения откат к alt / значку / тексту</p>
    <div class="demo-row" style="gap: 24px; flex-wrap: wrap">
      <LhAvatar src="https://placeholder.lhgb.top/broken.png" alt="Ошибка загрузки" />
      <LhAvatar src="https://placeholder.lhgb.top/broken.png" icon="lh-icon-user" alt="Резервный значок" />
    </div>
  </div>
</template>

<script>
export default {
  data: () => ({
    src: 'data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20width=%2764%27%20height=%2764%27%3E%3Crect%20width=%2764%27%20height=%2764%27%20fill=%27%23e8e2d5%27/%3E%3Cpath%20d=%27M0%2046%20Q16%2032%2032%2046%20T64%2046%20V64%20H0%20Z%27%20fill=%27%23c9c2b2%27/%3E%3Ctext%20x=%2750%%27%20y=%2726%27%20font-size=%2726%27%20fill=%27%232b4c7c%27%20text-anchor=%27middle%27%20font-family=%27serif%27%3E%E5%B1%B1%3C/text%3E%3C/svg%3E',
  }),
}
</script>
```
<!-- gen-demo-code:end -->

</DemoBlock>

## Props

| Проп | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| src | Адрес изображения; если пусто — откат к значку, затем к тексту | `string` | — |
| alt | Альтернативный текст при ошибке загрузки; также используется как alt | `string` | — |
| icon | Имя класса значка (показывается, если src пуст или не загрузился) | `string` | — |
| text | Содержимое текстового аватара (если нет ни src, ни icon — показывается первый символ) | `string` | — |
| shape | Форма аватара | `'circle' \| 'square'` | `'circle'` |
| size | Размер аватара | `'small' \| 'default' \| 'large' \| number` | `'default'` |
| fit | Режим подгонки изображения | `'fill' \| 'contain' \| 'cover' \| 'none' \| 'scale-down'` | `'cover'` |
| sx | Сокращённая запись разметки через sx | — | — |
