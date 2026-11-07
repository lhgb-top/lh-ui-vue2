# ColorPicker 색상 선택

트리거를 클릭해 색상 패널을 엽니다. 채도/명도 보드, 색상 슬라이더, 투명도 슬라이더, 16진수 입력, 정의된 색상 팔레트를 갖추고 있으며 hex 와 rgb 두 가지 출력 형식을 지원합니다.

<DemoBlock name="color-picker" title="색상 선택" :height="420">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px;">
    <div class="demo-row" style="gap: 12px; flex-wrap: wrap;">
      <LhColorPicker v-model="color" />
      <LhColorPicker v-model="color" format="rgb" />
      <LhColorPicker v-model="color" size="small" />
      <LhColorPicker v-model="color" size="large" />
    </div>
    <div class="demo-row" style="gap: 12px; flex-wrap: wrap;">
      <LhColorPicker v-model="color" :show-alpha="false" />
      <LhColorPicker v-model="color" disabled />
      <LhColorPicker v-model="empty" />
    </div>
    <LhColorPicker v-model="color" :predefine="predefine" />
    <p class="demo-note">현재 색상: {{ color || '(비어 있음)' }}; 정의된 색상을 클릭하면 패널이 자동으로 닫힙니다.</p>
  </div>
</template>

<script>
export default {
  data() {
    return {
      color: '#2B4C7C',
      empty: '',
      predefine: ['#3A7D5A', '#A63D40', '#B8860B', '#2C2C2C', '#FAF6F0'],
    }
  },
}
</script>
```
<!-- gen-demo-code:end -->

</DemoBlock>

## Props

| Prop | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| value (v-model) | 색상 값(hex / `rgb()` / `rgba()` 문자열) | `string` | — |
| format | 출력 형식(hex 는 a<1 일 때 8자리 `#rrggbbaa` 출력) | `'hex' \| 'rgb'` | `'hex'` |
| size | 크기 | `'small' \| 'medium' \| 'large'` | `'medium'` |
| disabled | 비활성 | `boolean` | `false` |
| showAlpha | 투명도 슬라이더 표시 | `boolean` | `true` |
| predefine | 정의된 색상 목록 | `string[]` | — |
| teleportTarget | 팝업 마운트 대상(Vue2 는 Teleport 없음) | `string \| HTMLElement` | `'body'` |
| sx | sx 약식 레이아웃 속성 | — | — |

## Events

| Event | 설명 | 콜백 인수 |
| --- | --- | --- |
| input | v-model(Vue2 의미론) | `(value: string)` |
| change | 색상 변경 | `(value: string)` |

## 인터랙션 및 정밀도 규칙

- 채도 보드 / 색상 슬라이더 / 투명도 슬라이더를 드래그하는 동안 v-model 에 실시간 반영; 정의된 색상 클릭 후 패널이 자동으로 닫힘
- hex / rgb 입력과 정의된 색상은 파싱된 값을 그대로 정확히 커밋; 슬라이더 경로는 HSV 중간 상태를 거쳐 채널 값에 1단위 양자화 손실이 있음(core 의 색상 반올림과 s/v 소수점 둘째 자리 양자화, 기정 의미론)
- 트리거 표시는 바인딩된 값만 따름; 잘못된 문자열은 placeholder 로 되돌리고 빈 상태로 표시
- 키보드: Enter / Space 로 패널 열기, Escape 로 닫기; 패널 바깥 클릭 시 자동으로 닫힘

## 접근성

트리거는 `role="button"` + `aria-haspopup="dialog"`, 패널은 `dialog` 로 팝업, 색상 / 투명도 슬라이더는 `role="slider"` 와 `aria-valuenow` 를 갖습니다.
