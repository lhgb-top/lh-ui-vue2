# Carousel 캐러셀

가로 캐러셀: 터치 드래그(위치 / 속도 이중 임계값), 자동 재생(hover 및 드래그 중 일시 정지),
루프 회랑과 경계 클램프 두 가지 모드, dots 인디케이터(bottom / overlay)와 데스크톱 화살표를 지원합니다.
페이지 순번 수학은 모두 `@lh-ui/share/core/carousel`을 소비합니다.

<DemoBlock name="carousel" title="캐러셀" :height="420">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <div class="demo-row" style="max-width: 420px">
      <LhCarousel :autoplay="3000" :height="160">
        <div class="carousel-page">수묵</div>
        <div class="carousel-page">단청</div>
        <div class="carousel-page">공필</div>
      </LhCarousel>
    </div>
    <div class="demo-row" style="max-width: 420px">
      <LhCarousel v-model="page" :loop="false" :autoplay="0" show-arrow :height="140">
        <div class="carousel-page">첫 페이지</div>
        <div class="carousel-page">둘째 페이지</div>
      </LhCarousel>
    </div>
    <p class="demo-note">루프 아님 제어 현재 페이지: {{ page }} (방향키 ←/→로도 페이지 전환 가능)</p>
  </div>
</template>

<script>
export default {
  data: () => ({
    page: 0,
  }),
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## Props

| 프로퍼티 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| v-model / modelValue | 현재 페이지 순번 (제어; 미전달 시 비제어로 자동 진행) | `number` | — |
| autoplay | 자동 재생 간격 ms (0 / 미전달 = 자동 재생 안 함) | `number` | `0` |
| loop | 루프 회랑 | `boolean` | `true` |
| indicator | 인디케이터 형태 | `'dots' \| 'none'` | `'dots'` |
| indicatorPosition | 인디케이터 위치 | `'bottom' \| 'overlay'` | `'bottom'` |
| height | 높이 px | `number` | `200` |
| showArrow | 좌우 화살표 표시 (데스크톱) | `boolean` | `false` |
| disabled | 비활성화 | `boolean` | `false` |
| ariaLabel | 접근성 이름 (미전달 시 페이지 번호 읽기) | `string` | — |
| sx | sx 레이아웃 단축 | — | — |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| input | v-model 양방향 바인딩 이벤트 (제어 페이지 순번 되돌려 쓰기) | `(value: number)` |
| change | 페이지 전환 | `(value: number)` |

## Slots

| 슬롯 | 설명 |
| --- | --- |
| default | 캐러셀 페이지 콘텐츠 (직계 자식 노드마다 한 페이지) |
| item | 이름 있는 페이지 슬롯 `{ index }` (default와 둘 중 하나) |

## 메서드(ref)

| 메서드 | 설명 |
| --- | --- |
| prev() / next() | 이전 / 다음 페이지 |
| goTo(index) | 지정 페이지로 이동 |

## 접근성

- 루트 요소 `role="region"` + `aria-roledescription="carousel"`, 접근 가능한 이름은 `ariaLabel`
  또는 페이지 번호 읽기 텍스트; 방향키 ←/→로 페이지 전환; 현재 페이지가 아닌 항목은 `aria-hidden`
