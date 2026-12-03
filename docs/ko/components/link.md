# Link 링크

텍스트 링크: 시맨틱 색상, 밑줄 형태와 비활성화 상태를 지원하며, 접두/접미 아이콘 자리를 지원합니다. 비활성화 시 `span`으로 렌더링되고 이동하지 않으며, 스크린 리더는 '링크'로 읽지만 사용할 수 없음을 명확히 합니다.

<DemoBlock name="link" title="링크" :height="200">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <div class="demo-row" style="gap: 16px; flex-wrap: wrap">
      <LhLink href="https://www.lhgb.top" target="_blank">기본 링크</LhLink>
      <LhLink type="primary" href="https://www.lhgb.top" target="_blank">주요 링크</LhLink>
      <LhLink type="success">성공</LhLink>
      <LhLink type="warning">경고</LhLink>
      <LhLink type="danger" underline="always">상시 밑줄</LhLink>
      <LhLink type="info" underline="none">밑줄 없음</LhLink>
    </div>
    <div class="demo-row" style="gap: 16px; flex-wrap: wrap">
      <LhLink disabled>비활성화 링크 (클릭에 반응하지 않음)</LhLink>
      <LhLink href="https://www.lhgb.top" @click.prevent="onClicked">
        <template #prefix>→</template>
        접두/접미 아이콘 자리
        <template #suffix>←</template>
      </LhLink>
    </div>
    <p class="demo-note">
      {{ clicked ? '기본 이동을 차단했습니다, click 이벤트가 트리거됨' : '접두/접미 아이콘 자리 링크를 클릭해 click 트리거 (기본 이동 차단됨)' }}
    </p>
  </div>
</template>

<script>
export default {
  data: () => ({
    clicked: false,
  }),
  methods: {
    onClicked() {
      this.clicked = true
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
| href | 링크 주소 (disabled일 때 href 미 렌더링) | `string` | — |
| target | 목표 창 (예: `_blank`) | `string` | — |
| type | 시맨틱 타입 | `'default' \| 'primary' \| 'success' \| 'warning' \| 'danger' \| 'info'` | `'default'` |
| underline | 밑줄 형태: `always` / `hover` / `none` | `'always' \| 'hover' \| 'none'` | `'hover'` |
| disabled | 비활성화: span으로 렌더링하고 이동하지 않음 | `boolean` | `false` |
| current | 현재 페이지 / 현재 위치 표시 (`aria-current` 출력) | `true \| 'page' \| 'location'` | — |
| sx | sx 레이아웃 단축 | — | — |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| click | 링크 클릭 시 트리거 (비활성화 시 트리거하지 않음) | `(event: MouseEvent)` |

## Slots

| 슬롯 | 설명 |
| --- | --- |
| default | 링크 텍스트 |
| prefix | 접두 아이콘 자리 |
| suffix | 접미 아이콘 자리 |

## 접근성

- 비활성화 시 `aria-disabled="true"`를 출력하고 `role="link"`를 유지
- current에 값이 있으면 `aria-current` 출력 (브레드크럼 현재 페이지 등의 시나리오)
