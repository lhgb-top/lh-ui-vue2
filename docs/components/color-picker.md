# ColorPicker 颜色选择

点击触发器打开调色面板：饱和度 / 明度板、色相滑杆、透明度滑杆、十六进制输入与预设色板，支持 hex 与 rgb 两种输出格式。

<DemoBlock name="color-picker" title="颜色选择" :height="420">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <div class="demo-row" style="gap: 12px; flex-wrap: wrap">
      <LhColorPicker v-model="color" />
      <LhColorPicker v-model="color" format="rgb" />
      <LhColorPicker v-model="color" size="small" />
      <LhColorPicker v-model="color" size="large" />
    </div>
    <div class="demo-row" style="gap: 12px; flex-wrap: wrap">
      <LhColorPicker v-model="color" :show-alpha="false" />
      <LhColorPicker v-model="color" disabled />
      <LhColorPicker v-model="empty" />
    </div>
    <LhColorPicker v-model="color" :predefine="predefine" />
    <p class="demo-note">当前颜色：{{ color || '（空）' }}；预设色点击后自动关闭面板。</p>
  </div>
</template>

<script>
export default {
  data: () => ({
    color: '#2B4C7C',
    empty: '',
    predefine: ['#3A7D5A', '#A63D40', '#B8860B', '#2C2C2C', '#FAF6F0'],
  }),
}
</script>
```
<!-- gen-demo-code:end -->

</DemoBlock>

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| value（v-model） | 颜色值（hex / `rgb()` / `rgba()` 字符串） | `string` | — |
| format | 输出格式（hex 下 a<1 输出 8 位 `#rrggbbaa`） | `'hex' \| 'rgb'` | `'hex'` |
| size | 尺寸 | `'small' \| 'medium' \| 'large'` | `'medium'` |
| disabled | 禁用 | `boolean` | `false` |
| showAlpha | 显示透明度滑杆 | `boolean` | `true` |
| predefine | 预设颜色列表 | `string[]` | — |
| teleportTarget | 弹出层挂载目标（Vue2 无 Teleport） | `string \| HTMLElement` | `'body'` |
| sx | sx 快速布局属性 | — | — |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| input | v-model（Vue2 语义） | `(value: string)` |
| change | 颜色变化 | `(value: string)` |

## 交互与精度约定

- 面板内拖动饱和度板 / 色相杆 / 透明度杆时实时提交 v-model；点击预设色后自动关闭面板
- hex / rgb 输入与预设色按解析值精确提交；滑杆路径经 HSV 中间态，通道值存在 1 位量化损耗（core 的色相取整与 s/v 两位小数量化，属既定语义）
- 触发器回显只看绑定值；非法值字符串回退占位文案并标记空态
- 键盘：Enter / 空格打开面板，Escape 关闭；点面板外部自动关闭

## 无障碍

触发器为 `role="button"`（`aria-haspopup="dialog"`、`aria-expanded` / `aria-controls`），面板以 `dialog` 弹出，色相 / 透明度滑杆带 `role="slider"` 与 `aria-valuenow`。
