# Result 결과

작업 결과를 피드백하는 페이지 수준 컴포넌트입니다. success / warning / info / error 네 가지 상태를 지원하며, 각 상태에 맞는 아이콘과 테마 색상, 제목·부제목·`extra` 작업 영역을 설정할 수 있습니다.

<DemoBlock name="result" title="결과" :height="420">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col">
    <div class="demo-row" style="gap: 24px; align-items: flex-start; flex-wrap: wrap;">
      <LhResult status="success" title="제출 성공" subtitle="2시간 이내에 심사가 완료될 예정입니다" />
      <LhResult status="warning" title="주의" subtitle="잔액이 부족합니다. 먼저 충전해 주세요" />
      <LhResult status="error" title="제출 실패" subtitle="네트워크 오류입니다. 잠시 후 다시 시도해 주세요">
        <template #extra>
          <LhButton type="primary" @click="retry">재시도</LhButton>
        </template>
      </LhResult>
      <LhResult status="info" title="안내" subtitle="프로필을 완성하면 인증을 신청할 수 있습니다" />
    </div>
    <p class="demo-note">네 가지 상태(success / warning / info / error)와 extra 작업 슬롯.</p>
  </div>
</template>

<script>
export default {
  methods: {
    retry() {
      alert('데모: 재시도 트리거')
    },
  },
}
</script>
```
<!-- gen-demo-code:end -->

</DemoBlock>

## Props

| Prop | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| status | 결과 상태(아이콘과 색상 결정) | `'success' \| 'warning' \| 'info' \| 'error'` | `'info'` |
| title | 제목 | `string` | — |
| subtitle | 부제목 | `string` | — |
| icon | 커스텀 아이콘 이름(상태 기본값을 덮어씀, 예: `'refresh'`) | `string` | — |
| sx | sx 약식 레이아웃 속성 | — | — |

## Slots

| Slot | 설명 |
| --- | --- |
| icon | 커스텀 시각 영역(아이콘 대체) |
| title | 제목 내용(title prop보다 우선) |
| subtitle | 부제목 내용(subtitle prop보다 우선) |
| extra | 제목 아래 작업 영역(예: “뒤로” 버튼) |

## 접근성

루트 요소에 `role="status"`, 아이콘 영역에 `aria-hidden="true"`를 지정해 스크린 리더가 결과 상태를 알릴 수 있습니다.
