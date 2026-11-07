# InputTag 태그 입력

텍스트를 입력하고 트리거 키를 눌러 태그를 생성합니다. × 삭제, Backspace 로 마지막 태그 삭제, 최대 개수 및 중복 제어를 지원합니다.

<DemoBlock name="input-tag" title="태그 입력" :height="420">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px;">
    <div class="demo-row" style="gap: 12px; flex-wrap: wrap; align-items: flex-start;">
      <div style="width: 320px;">
        <p class="demo-note">기본 (Enter 로 제출)</p>
        <LhInputTag v-model="tags" />
      </div>
      <div style="width: 320px;">
        <p class="demo-note">쉼표 트리거 + 최대 3개</p>
        <LhInputTag v-model="tags2" trigger="comma" :max="3" />
      </div>
    </div>
    <div class="demo-row" style="gap: 12px; flex-wrap: wrap; align-items: flex-start;">
      <div style="width: 320px;">
        <p class="demo-note">중복 허용</p>
        <LhInputTag v-model="tags3" allow-duplicate placeholder="중복 태그도 제출 가능" />
      </div>
      <div style="width: 320px;">
        <p class="demo-note">비활성 / 읽기 전용</p>
        <LhInputTag v-model="tags" disabled style="margin-bottom: 8px;" />
        <LhInputTag v-model="tags" readonly />
      </div>
    </div>
    <p class="demo-note">현재 태그: {{ tags.join('·') || '(비어 있음)' }}; 쉼표 그룹: {{ tags2.join('·') || '(비어 있음)' }}</p>
  </div>
</template>

<script>
export default {
  data() {
    return { tags: ['수묵', '공필'], tags2: ['제발'], tags3: [] }
  },
}
</script>
```
<!-- gen-demo-code:end -->

</DemoBlock>

## Props

| Prop | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| value (v-model) | 태그 목록 | `string[]` | `[]` |
| trigger | 태그를 제출할 트리거 키 | `'enter' \| 'space' \| 'comma'` | `'enter'` |
| max | 태그 상한(0 이하는 무제한) | `number` | — |
| allowDuplicate | 중복 태그 허용 | `boolean` | `false` |
| disabled | 비활성 | `boolean` | `false` |
| readonly | 읽기 전용(태그 생성 없음, 삭제 키 미응답, 입력 미렌더링) | `boolean` | `false` |
| placeholder | 자리표시 텍스트 | `string` | 언어 팩 |
| sx | sx 약식 레이아웃 속성 | — | — |

## Events

| Event | 설명 | 콜백 인수 |
| --- | --- | --- |
| input | v-model(Vue2 의미론) | `(tags: string[])` |
| change | 태그 집합 변화 | `(tags: string[])` |
| insert-reject | 제출 거부(빈 값 / 중복 / 상한 초과), UI 가 알림 여부를 결정 | `(reason: 'empty' \| 'duplicate' \| 'max')` |

## 인터랙션 규칙

- Backspace: 입력창이 비어 있으면 마지막 태그 삭제(readonly / disabled 시 동작 안 함)
- 제출 전 입력을 trim 하며, trim 결과가 비어 있으면 태그를 생성하지 않음
