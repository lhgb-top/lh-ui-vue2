# List 리스트

스크롤 리스트 바닥 도달 로딩: 바닥 도달 판정과 상태 기계(idle → loading → finished / error)는 모두
`@lh-ui/share/core/list`를 소비합니다; 스크롤 컨테이너를 자동 탐지하고(가장 가까운 스크롤 가능
조상, 없으면 window), rAF로 프레임 단위 검사를 조절합니다. loading 표시는 spinner 컴포넌트를 재사용합니다.

<DemoBlock name="list" title="바닥 도달 로딩 (실패 재시도와 빈 상태 포함)" :height="320">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <div class="list-demo-scroll">
      <LhList
        :loading="loading"
        :finished="finished"
        :error="error"
        empty-text="주문 없음"
        @load="onLoad"
        @update:error="error = $event"
      >
        <div v-for="item in items" :key="item" class="list-demo-item">주문 {{ item }}</div>
      </LhList>
    </div>
    <p class="demo-note">로드됨 {{ items.length }}건 (페이지당 8건, 총 20건, 첫 번째 바닥 도달은 실패를 시뮬레이션하며 재시도 가능)</p>
  </div>
</template>

<script>
export default {
  data: () => ({
    items: [],
    loading: false,
    finished: false,
    error: false,
    attempts: 0,
  }),
  methods: {
    onLoad() {
      this.attempts += 1
      if (this.attempts === 1) {
        this.error = true
        return
      }
      this.loading = true
      setTimeout(() => {
        for (let i = 0; i < 8; i += 1) this.items.push(this.items.length + 1)
        this.loading = false
        if (this.items.length >= 20) this.finished = true
      }, 600)
    },
  },
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## Props

| 프로퍼티 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| loading | 로딩 중 (데이터 가져오기 전 true, 완료 후 false) | `boolean` | `false` |
| finished | 더 이상 없음 (하단에 언어 패키지 텍스트 또는 finished 슬롯 렌더링) | `boolean` | `false` |
| error | 로딩 실패 (하단에 재시도 진입 렌더링) | `boolean` | `false` |
| offset | 바닥 도달 여유분 px | `number` | `100` |
| immediateCheck | 마운트 후 바닥 도달 검정을 한 번 즉시 실행 | `boolean` | `true` |
| emptyText | 빈 상태 텍스트 (finished이면서 콘텐츠가 없을 때 렌더링) | `string` | — |
| ariaLabel | 접근성 이름 | `string` | — |
| sx | sx 레이아웃 단축 | — | — |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| load | 바닥 도달 (사용 측이 데이터를 가져온 뒤 loading / finished 변경) | `()` |
| update:error | 재시도 클릭 되돌려 쓰기 (error 제어 0으로 초기화) | `(value: boolean)` |

## Slots

| 슬롯 | 설명 |
| --- | --- |
| default | 리스트 콘텐츠 |
| loading | 로딩 중 표시 (기본 spinner) |
| finished | '더 이상 없음' 텍스트 (기본: 언어 패키지 `list.finished` 사용) |
| error | 오류 영역 (기본 '로딩 실패, 클릭하여 재시도' 재시도 진입) |
| empty | 빈 상태 (기본 emptyText 렌더링) |

## 접근성

- 루트 요소 `aria-busy`가 로딩 중을 반영; 접근 가능한 이름은 `ariaLabel`
