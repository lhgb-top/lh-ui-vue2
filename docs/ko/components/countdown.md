# Countdown 카운트다운

실시간 카운트다운: 벽시계 차이값 구동(백그라운드 전환 시에도 흐트러지지 않음), 제어 직접 표시와
비제어 자동 진행 두 가지 모드를 지원하며, 포맷 토큰 `DD / HH / mm / ss / S`를 사용합니다.

<DemoBlock name="countdown" title="카운트다운" :height="200">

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
      <span class="demo-note">제어 직접 표시: {{ controlled }}ms (컴포넌트가 자체 구동하지 않음)</span>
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

| 프로퍼티 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| v-model / modelValue | 남은 밀리초 (제어 직접 표시: 컴포넌트가 자체 구동하지 않음, Vue2는 `modelValue` prop + `input` 이벤트 사용) | `number` | — |
| time | 비제어 총 시간 ms (마운트 후 autoStart로 자동 진행) | `number` | — |
| format | 포맷 문자열 (토큰 `DD/HH/mm/ss/S`; DD가 없을 때 HH가 총 시간 수를 담당) | `string` | `'HH:mm:ss'` |
| autoStart | 비제어 모드에서 마운트 후 자동 시작 | `boolean` | `true` |
| millisecond | 매 프레임 새로고침 (밀리초 자리 표시 시 활성화 권장) | `boolean` | `false` |
| disabled | 비활성화 (회색 표시 및 타이머 일시 정지) | `boolean` | `false` |
| ariaLabel | 접근성 이름 (미전달 시 포맷된 텍스트 사용) | `string` | — |
| sx | sx 레이아웃 단축 | — | — |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| input | v-model 양방향 바인딩 이벤트 (제어 직접 표시) | `(value: number)` |
| change | 남은 밀리초 변화 (비제어 모드의 단계별 콜백) | `(value: number)` |
| finish | 카운트다운 0 도달 | `()` |

## 메서드(ref)

| 메서드 | 설명 |
| --- | --- |
| start() | 시작 / 재개 (일시 정지 지점부터 계속) |
| pause() | 일시 정지 (남은 시간 기억) |
| reset() | time 총 시간으로 재설정 (autoStart일 때 즉시 재시작) |

## 접근성

- 루트 요소 `role="timer"`, 접근 가능한 이름은 `ariaLabel` 또는 포맷된 텍스트
