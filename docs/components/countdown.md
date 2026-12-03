# Countdown 倒计时

实时倒计时：墙钟差值驱动（后台切换不漂移），支持受控直显与非受控自走两种模式，
格式化令牌 `DD / HH / mm / ss / S`。

<DemoBlock name="countdown" title="倒计时" :height="200">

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
      <span class="demo-note">受控直显：{{ controlled }}ms（组件不自驱动）</span>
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

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| v-model / modelValue | 剩余毫秒（受控直显：组件不自驱动，Vue2 走 `modelValue` prop + `input` 事件） | `number` | — |
| time | 非受控总时长 ms（挂载后 autoStart 自走） | `number` | — |
| format | 格式化串（令牌 `DD/HH/mm/ss/S`；无 DD 时 HH 承载总小时数） | `string` | `'HH:mm:ss'` |
| autoStart | 非受控模式挂载后自动开始 | `boolean` | `true` |
| millisecond | 逐帧刷新（毫秒位显示时建议开启） | `boolean` | `false` |
| disabled | 禁用（灰化并暂停计时） | `boolean` | `false` |
| ariaLabel | 无障碍名称（未传取格式化文案） | `string` | — |
| sx | sx 快速布局 | — | — |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| input | v-model 双绑事件（受控直显） | `(value: number)` |
| change | 剩余毫秒变化（非受控每步回调） | `(value: number)` |
| finish | 倒计时归零 | `()` |

## 方法（ref）

| 方法 | 说明 |
| --- | --- |
| start() | 开始 / 恢复（暂停点续走） |
| pause() | 暂停（记住剩余） |
| reset() | 重置回 time 总时长（autoStart 时立即重启） |

## 无障碍

- 根元素 `role="timer"`，可达名称取 `ariaLabel` 或格式化文案
