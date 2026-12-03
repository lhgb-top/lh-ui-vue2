# Highlight 텍스트 강조

키워드 강조: 키워드를 기준으로 콘텐츠를 일반 텍스트와 매칭 세그먼트로 잘라내고(`splitByKeywords`,
대소문자 정규화, 겹치는 단어는 최장 매칭 선택, 정규식 메타 문자 이스케이프), 매칭된 세그먼트는
`<mark class="lh-highlight__mark">`로 렌더링합니다; 전체에서 매칭이 없으면 루트에 `--plain` 수정자를 추가합니다.

<DemoBlock name="highlight" title="텍스트 강조 (단일 키워드 / 여러 키워드 / 대소문자 구분 / 사용자 정의 스타일 / 잘라내기)"><!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px; max-width: 480px">
    <LhHighlight :content="content" keywords="lh-ui" />
    <LhHighlight :content="content" :keywords="['두 혈통', '8개 저장소']" />
    <LhHighlight :content="content" keywords="LH-UI" case-sensitive />
    <LhHighlight
      :content="content"
      keywords="패밀리"
      highlight-class="custom-mark"
      highlight-style="border-bottom: 2px solid var(--lh-warning-color);"
    />
    <LhHighlight :content="content" :max-length="20" keywords="두 혈통" />
  </div>
</template>

<script>
export default {
  data: () => ({
    content: 'lh-ui는 크로스 플랫폼 컴포넌트 라이브러리 패밀리로, 두 혈통 아키텍처, 8개 저장소 동시 전개, 문서 사이트 10개를 갖추고 있습니다',
  }),
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## 여러 키워드와 최장 매칭

`keywords`는 문자열과 배열 두 가지 형태를 지원합니다; 배열은 길이 내림차순으로 중복 제거하며, 같은
위치에서 여러 키워드가 매칭될 때 가장 긴 것을 기준으로 잘라냅니다(`lh-ui`와 `lh`가 동시에 전달되면
`lh-ui`를 우선 매칭):

```vue
<LhHighlight :content="content" :keywords="['lh-ui', 'lh']" />
```

## 사용자 정의 매칭 세그먼트 스타일

`highlightClass`는 `mark`의 클래스명에 추가되고, `highlightStyle`은 인라인 스타일 문자열로
`mark`에 주입됩니다(미니프로그램 환경처럼 style 문자열 파싱 능력이 없는 경우 색상을 전달할 수 있습니다):

```vue
<LhHighlight
  :content="content"
  keywords="패밀리"
  highlight-class="custom-mark"
  highlight-style="border-bottom: 2px solid var(--lh-warning-color);"
/>
```

## 스코프 슬롯

`highlight` 슬롯은 `{ keyword, index, segment }`를 받아 매칭 세그먼트의 **내부
렌더링**을 사용자 정의합니다(외부는 항상 `highlightClass` / `highlightStyle`가 적용된 `mark`):

```vue
<LhHighlight :content="content" keywords="lh-ui">
  <template #highlight="{ keyword, index }">
    <span class="my-mark">{{ index }}번째 매칭: {{ keyword }}</span>
  </template>
</LhHighlight>
```

## Props

| 프로퍼티 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| content | 텍스트 콘텐츠 (필수) | `string` | — |
| keywords | 키워드 (문자열 또는 배열; 배열은 길이 내림차순 중복 제거, 같은 위치에서 최장 매칭 선택) | `string \| string[]` | — |
| caseSensitive | 대소문자 구분 (기본 false: 대소문자 정규화 매칭, 매칭된 텍스트는 원래대로 출력) | `boolean` | `false` |
| highlightClass | mark에 추가할 클래스명 | `string` | — |
| highlightStyle | mark 인라인 스타일 문자열 | `string` | — |
| maxLength | 콘텐츠 최대 길이 (0보다 클 때 해당 길이로 잘라내고 …를 추가한 뒤 분할) | `number` | — |
| highlightLabel | 접근성 이름 (미전달 시 콘텐츠 앞 40자 요약 사용) | `string` | — |
| sx | sx 레이아웃 단축 속성 | `LhSxProps` | — |

## Slots

| 슬롯 | 설명 | 스코프 매개변수 |
| --- | --- | --- |
| highlight | 사용자 정의 매칭 세그먼트 렌더링 (기본: `mark`가 매칭된 텍스트를 감싸 렌더링) | `keyword`(매칭된 키워드), `index`(키워드 순번), `segment`(잘라낸 세그먼트) |

## 접근성

루트 요소의 `aria-label`은 `highlightLabel`이 제공하며, 미전달 시 콘텐츠 앞 40자 요약을 사용합니다.
매칭 세그먼트는 브라우저 네이티브 `<mark>` 시맨틱을 사용합니다(매칭이 없으면 `mark`를 출력하지 않습니다).
