# Autocomplete 자동 완성

입력 즉시 필터링하는 추천 입력 상자입니다. 입력 상자는 combobox 시맨틱을 담당하고, 드롭다운은 listbox이며, 선택 후 label을 되돌려 채웁니다. 완전한 키보드 탐색(방향키 / Enter / ESC)을 지원합니다. 기본적으로 드롭다운은 body에 마운트됩니다(fixed 위치로 입력 상자를 따라감).

<DemoBlock name="autocomplete" title="자동 완성" :height="320">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <div class="demo-row" style="gap: 12px; flex-wrap: wrap">
      <LhAutocomplete
        v-model="value"
        :options="options"
        placeholder="키워드 입력 (기본: 매칭 항목이 있으면 표시)"
        @select="onSelect"
      />
      <LhAutocomplete v-model="value" :options="options" disabled />
    </div>
    <div class="demo-row" style="gap: 12px; flex-wrap: wrap">
      <LhAutocomplete v-model="emptyValue" :options="[]">
        <template #empty>
          <span class="demo-note">empty 슬롯: 매칭되는 주제 없음</span>
        </template>
      </LhAutocomplete>
      <LhAutocomplete
        v-model="readonlyValue"
        :options="options"
        :open-on-focus="false"
        placeholder="포커스로는 펼쳐지지 않고, 입력 후 필터링"
      />
    </div>
    <p class="demo-note">현재 값: {{ value || '(미입력)' }}{{ selected }}</p>
  </div>
</template>

<script>
export default {
  data: () => ({
    value: '',
    selected: '',
    emptyValue: '',
    readonlyValue: '',
    options: [
      { label: '수묵' },
      { label: '선지' },
      { label: '인장' },
      { label: '여백' },
      { label: '공필 (비활성화)', disabled: true },
    ],
  }),
  methods: {
    onSelect(value) {
      this.selected = `, 선택됨: ${value}`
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
| v-model / modelValue | 입력값 (제어 양방향 바인딩, Vue2는 `modelValue` prop + `input` 이벤트 사용) | `string` | `''` |
| options | 추천 옵션 (label이 표시 및 되돌려 채울 텍스트, value는 제출 값, 생략 시 label과 동일) | `LhAutocompleteOption[]` | `[]` |
| caseSensitive | 대소문자 구분 매칭 | `boolean` | `false` |
| trim | 조회 문자열 앞뒤 공백을 제거한 뒤 매칭 | `boolean` | `true` |
| placeholder | 플레이스홀더 | `string` | `''` |
| disabled | 비활성화 | `boolean` | `false` |
| openOnFocus | 포커스 시 추천 패널을 바로 펼침 | `boolean` | `true` |
| ariaLabel | 접근성 이름 (미전달 시 언어 패키지 autocomplete.label 사용) | `string` | — |
| sx | sx 레이아웃 단축 | — | — |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| input | v-model 양방향 바인딩 이벤트 (선택/입력 시 트리거) | `(value: string)` |
| change | 값이 변할 때 트리거 | `(value: string)` |
| select | 추천 항목 선택 | `(value: string \| number, option: LhAutocompleteOption)` |

## Slots

| 슬롯 | 설명 |
| --- | --- |
| empty | 매칭 데이터가 없을 때의 사용자 정의 콘텐츠 (기본: 언어 패키지 autocomplete.noMatch 사용) |

## 메서드(ref)

| 메서드 | 설명 |
| --- | --- |
| open() | 추천 패널 펼침 |
| close() | 패널 접기 |

## 접근성

- 입력 상자 `role="combobox"` + `aria-expanded` / `aria-controls` / `aria-activedescendant` (APG combobox pattern, Select와 동일한 구조)
- 옵션 `role="option"` + `aria-selected`, 비활성화 항목 `aria-disabled="true"`
