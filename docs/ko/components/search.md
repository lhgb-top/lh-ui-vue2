# Search 검색

검색 상자: input의 검색 시맨틱 셸(형태 + 검색 키 + 취소)입니다. 디바운스 트리거(창 내에서
여러 번 입력을 한 번의 `update:modelValue`로 병합), 검색 키 판정(Enter / 미니프로그램 confirm-type),
클래스명과 지우기 표시 여부는 모두 `@lh-ui/share/core/search` 순수 로직을 소비합니다.

<DemoBlock name="search" title="검색 (디바운스 되돌려 쓰기 + Enter 제출 + 취소)" :height="180">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <LhSearch v-model="value" placeholder="키워드를 입력하세요" @search="onSearch" @clear="onClear"></LhSearch>
    <LhSearch v-model="value2" shape="square" cancel-text="취소" @cancel="onCancel"></LhSearch>
    <p class="demo-note">
      현재 값: {{ value || value2 ? value + ' / ' + value2 : '(빈 값)' }}｜제출 {{ times }}회: {{ last || '아직 제출 안 됨' }}
    </p>
  </div>
</template>

<script>
export default {
  data: () => ({
    value: '',
    value2: '립스틱',
    times: 0,
    last: '',
  }),
  methods: {
    onSearch(v) {
      this.times += 1
      this.last = '제출됨: ' + v
    },
    onClear() {
      this.last = '지워짐'
    },
    onCancel() {
      this.last = '취소 클릭됨'
    },
  },
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## 비활성화와 읽기 전용

비활성화하면 상호작용할 수 없습니다; 읽기 전용은 포커스할 수 있지만 입력할 수 없습니다(지우기 버튼은
두 형태 모두 표시되지 않습니다).

```vue
<LhSearch model-value="고정 단어" disabled />
<LhSearch model-value="읽기 전용 단어" readonly />
```

## Props

| 프로퍼티 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| modelValue | 검색어 (제어, v-model) | `string` | `''` |
| placeholder | 플레이스홀더 텍스트 | `string` | `''` |
| shape | 형태 | `"round" \| "square"` | `'round'` |
| clearable | 값이 있을 때 지우기 버튼 표시 | `boolean` | `true` |
| disabled | 비활성화 | `boolean` | `false` |
| readonly | 읽기 전용 (포커스 가능, 입력 불가) | `boolean` | `false` |
| maxLength | 최대 입력 길이 | `number` | — |
| cancelText | 취소 버튼 텍스트 (미전달 / 빈 문자열 = 렌더링하지 않음) | `string` | — |
| ariaLabel | 접근성 이름 (미전달 시 placeholder / 값 폴백) | `string` | — |
| sx | sx 레이아웃 단축 속성 | `LhSxProps` | — |

## Events

| 이벤트 | 설명 | 페이로드 |
| --- | --- | --- |
| update:modelValue | 검색어 변화 (디바운스 병합 후 콜백; v-model 되돌려 쓰기 경로) | `value: string` |
| search | 검색 제출 (Enter 키 / 미니프로그램 검색 키) | `value: string` |
| cancel | 취소 버튼 클릭 | — |
| clear | 지우기 버튼 클릭 (지운 뒤 빈 문자열로 되돌려 쓰기) | — |
| focus | 포커스 | — |
| blur | 포커스 해제 (포커스 해제 전 대기 중인 디바운스 값을 flush) | — |

## Slots

| 슬롯 | 설명 |
| --- | --- |
| prefix | 접두 영역 (기본 검색 아이콘 ⌕) |

## 접근성

루트 노드의 `aria-label`은 미전달 시 `ariaLabel > placeholder > 값` 순으로 폴백합니다; 지우기
버튼에는 독립적인 `aria-label="지우기"`가 있습니다.

## 크로스 플랫폼 차이

- web 3개 끝: Enter 제출 + 디바운스 되돌려 쓰기; uniapp / wxapp / alipay는 네이티브 input의
  `confirm-type="search"` + `bindconfirm`을 `search` 이벤트로 매핑
- 읽기 전용 / 비활성화 상태에서도 3개 미니프로그램 끝은 지우기 버튼을 표시하지 않음 (순수 함수 파생 일치)
