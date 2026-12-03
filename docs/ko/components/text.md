# Text 텍스트

타이포그래피 텍스트: 레벨(h1~h6 / p / caption), 시맨틱 색상과 불리언 수정자, 여러 줄 생략과
복사 버튼을 지원합니다. 레벨이 렌더링할 태그를 결정합니다(caption은 span으로 렌더링되어
인라인 작은 글자로 표시).

<DemoBlock name="text" title="텍스트" :height="360">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px; max-width: 640px">
    <div class="demo-row" style="gap: 16px; flex-wrap: wrap; align-items: baseline">
      <LhText level="h1">제목 1</LhText>
      <LhText level="h3">제목 3</LhText>
      <LhText level="caption">보조 설명 작은 글자</LhText>
    </div>
    <div class="demo-row" style="gap: 16px; flex-wrap: wrap; align-items: baseline">
      <LhText type="secondary">보조 텍스트</LhText>
      <LhText type="success">성공</LhText>
      <LhText type="warning">경고</LhText>
      <LhText type="danger">위험</LhText>
    </div>
    <div class="demo-row" style="gap: 16px; flex-wrap: wrap; align-items: baseline">
      <LhText strong>굵게</LhText>
      <LhText italic>기울임</LhText>
      <LhText underline>밑줄</LhText>
      <LhText mark>표시 강조</LhText>
      <LhText code>code</LhText>
      <LhText disabled>비활성화</LhText>
    </div>
    <div class="demo-row" style="flex-direction: column; gap: 8px; align-items: stretch">
      <LhText :ellipsis="2">
        여러 줄 생략: 수묵화는 '묵의 오색'을 중시하여, 한 장의 선지 위에 농담이 층층이 번지고
        산에는 뼈가 있고 물에는 운치가 있으며, 여백 또한 그림이 되기에, 이 단락이 두 줄을 넘으면 자동으로 잘리고 말줄임표로 끝납니다.
      </LhText>
      <LhText copyable>오른쪽 버튼을 클릭해 이 텍스트를 복사하세요</LhText>
    </div>
  </div>
</template>

<script>
export default {
  data: () => ({}),
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## Props

| 프로퍼티 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| level | 제목 레벨과 단락 형태: h1~h6 제목, p 본문, caption 인라인 작은 글자 | `'h1' \| 'h2' \| 'h3' \| 'h4' \| 'h5' \| 'h6' \| 'p' \| 'caption'` | `'p'` |
| type | 시맨틱 색상: default 일반, secondary 보조, 나머지는 상태 색상 | `'default' \| 'secondary' \| 'success' \| 'warning' \| 'danger'` | `'default'` |
| strong / italic / underline / mark / code | 굵게 / 기울임 / 밑줄 / 표시 강조 / 코드 스타일 | `boolean` | `false` |
| ellipsis | 생략: `true` 한 줄 생략, 숫자는 줄 수로 잘라내기 (상한 10) | `boolean \| number` | `false` |
| copyable | 복사 버튼 추가, 클릭 시 클립보드에 쓰고 잠시 '복사됨'으로 전환 | `boolean` | `false` |
| copyLabel | 복사 버튼의 접근성 이름 (미전달 시 언어 패키지 text.copy / text.copied 사용) | `string` | — |
| disabled | 비활성화: 텍스트 회색 표시, 복사하지 않음 | `boolean` | `false` |
| tag | 사용자 정의 렌더링 태그 (기본: level에 따름) | `string` | — |
| sx | sx 레이아웃 단축 | — | — |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| copy | 복사 버튼 클릭 시 트리거 | `(text: string)` |

## Slots

| 슬롯 | 설명 |
| --- | --- |
| default | 텍스트 콘텐츠 (복사 시 해당 textContent 사용) |

## 접근성

- copyable일 때 `aria-labelledby`로 복사 버튼과 연결되어, 텍스트가 접근 가능한 이름에 포함
