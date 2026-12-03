# Countdown 倒數計時

即時倒數計時：牆鐘差值驅動（背景切換不漂移），支援受控直顯與非受控自走兩種模式，
格式化令牌 `DD / HH / mm / ss / S`。

<DemoBlock name="countdown" title="倒數計時" :height="200">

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
      <span class="demo-note">受控直顯：{{ controlled }}ms（元件不自驅動）</span>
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

| 屬性 | 說明 | 類型 | 預設值 |
| --- | --- | --- | --- |
| v-model / modelValue | 剩餘毫秒（受控直顯：元件不自驅動，Vue2 走 `modelValue` prop + `input` 事件） | `number` | — |
| time | 非受控總時長 ms（掛載後 autoStart 自走） | `number` | — |
| format | 格式化串（令牌 `DD/HH/mm/ss/S`；無 DD 時 HH 承載總小時數） | `string` | `'HH:mm:ss'` |
| autoStart | 非受控模式掛載後自動開始 | `boolean` | `true` |
| millisecond | 逐幀重新整理（毫秒位顯示時建議開啟） | `boolean` | `false` |
| disabled | 停用（灰化並暫停計時） | `boolean` | `false` |
| ariaLabel | 無障礙名稱（未傳取格式化文案） | `string` | — |
| sx | sx 快速版面配置 | — | — |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| input | v-model 雙綁事件（受控直顯） | `(value: number)` |
| change | 剩餘毫秒變化（非受控每步回呼） | `(value: number)` |
| finish | 倒數計時歸零 | `()` |

## 方法（ref）

| 方法 | 說明 |
| --- | --- |
| start() | 開始 / 復原（暫停點續走） |
| pause() | 暫停（記住剩餘） |
| reset() | 重設回 time 總時長（autoStart 時立即重啟） |

## 無障礙

- 根元素 `role="timer"`，可達名稱取 `ariaLabel` 或格式化文案
