# ImagePreview 이미지 미리보기

이미지 미리보기 레이어: 전체 화면 오버레이 + 이미지 브라우징, 인덱스 표시, 데스크톱 페이지 / 닫기 버튼,
키보드 ←/→ 페이지 전환과 Esc 닫기, 휠 확대, 드래그 이동 및 수평 스와이프 페이지 전환을 지원합니다.
인덱스 변환, 확대 클램프와 드래그 경계는 모두 `@lh-ui/share/core/image-preview` 순수 로직에 있고,
이 컴포넌트는 반응형 접착과 제스처 템플릿만 담당합니다; 스타일은 share `styles/image-preview`에서 옵니다.

`modelValue`는 제어되는 현재 인덱스입니다(`-1` 또는 미전달 = 닫힘). 양방향 바인딩은 `.sync` 규칙을 사용합니다:

```vue
<LhImagePreview :images="images" :model-value.sync="current" />
```

<DemoBlock name="image-preview" title="이미지 미리보기 (제어 열기 / loop / 인덱스 표시 / 오버레이 닫기)"><!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px; max-width: 480px">
    <div class="demo-row" style="gap: 8px">
      <LhButton size="small" @click="open(0)">1번째 열기</LhButton>
      <LhButton size="small" @click="open(2)">3번째 열기</LhButton>
      <LhButton size="small" @click="open(99)">범위 초과 인덱스 정규화</LhButton>
    </div>
    <div class="demo-row" style="gap: 8px">
      <LhButton size="small" @click="loop = !loop">loop 전환 (현재 {{ loop }})</LhButton>
      <LhButton size="small" @click="showIndex = !showIndex">인덱스 표시 ({{ showIndex }})</LhButton>
      <LhButton size="small" @click="closeOverlay = !closeOverlay">오버레이 클릭 닫기 ({{ closeOverlay }})</LhButton>
    </div>
    <LhImagePreview
      :images="images"
      :model-value.sync="current"
      :loop="loop"
      :show-index="showIndex"
      :close-on-press-overlay="closeOverlay"
      label="수묵화 앨범"
    />
    <span class="demo-note">current = {{ current }} (-1 = 닫힘); ←/→ 페이지 전환, Esc 닫기, 휠 확대</span>
  </div>
</template>

<script>
export default {
  data: () => ({
    current: -1,
    loop: true,
    showIndex: true,
    closeOverlay: true,
    images: [
      'data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20width=%27640%27%20height=%27420%27%3E%3Crect%20width=%27640%27%20height=%27420%27%20fill=%27%23e8e2d5%27/%3E%3Ctext%20x=%2750%%27%20y=%2750%%27%20font-size=%2740%27%20fill=%27%232b4c7c%27%20text-anchor=%27middle%27%20font-family=%27serif%27%3E%E6%BA%AA%E5%B1%B1%3C/text%3E%3C/svg%3E',
      'data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20width=%27640%27%20height=%27420%27%3E%3Crect%20width=%27640%27%20height=%27420%27%20fill=%27%23d8d0bd%27/%3E%3Ctext%20x=%2750%%27%20y=%2750%%27%20font-size=%2740%27%20fill=%27%23a63d40%27%20text-anchor=%27middle%27%20font-family=%27serif%27%3E%E6%99%B4%E5%B2%9A%3C/text%3E%3C/svg%3E',
      'data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20width=%27640%27%20height=%27420%27%3E%3Crect%20width=%27640%27%20height=%27420%27%20fill=%27%23cfc6b0%27/%3E%3Ctext%20x=%2750%%27%20y=%2750%%27%20font-size=%2740%27%20fill=%27%233a7d5a%27%20text-anchor=%27middle%27%20font-family=%27serif%27%3E%E6%9D%BE%E9%A3%8E%3C/text%3E%3C/svg%3E',
    ],
  }),
  methods: {
    open(index) {
      this.current = index
    },
  },
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## 제어 인덱스

`modelValue`는 제어 인덱스입니다: `-1`(또는 미전달)은 닫힌 상태, `>= 0`은 열린 상태입니다.
페이지 전환 / 스와이프 / `open()`은 모두 `update:modelValue`를 통해 정규화된 인덱스를 되돌려 보내고,
외부에서 `modelValue`를 직접 수정해도 동일하게 동작합니다(범위 초과 인덱스는 `resolveImagePreviewIndex`로
정규화: loop일 때 모듈로 회랑, loop가 아닐 때 경계로 클램프):

```vue
<LhImagePreview :images="images" :model-value="2" />
```

## 페이지 전환과 루프

`loop`(기본 `true`)가 켜져 있으면 첫/끝에서 회랑합니다; 끄면 경계에서 데스크톱 페이지 전환 버튼을
숨깁니다(`getPrevIndex` / `getNextIndex`가 `-1`을 반환하면 렌더링하지 않음). 모바일(좁은 화면)에서는
페이지 전환 버튼이 스타일에 의해 자동으로 숨겨지고 제스처 페이지 전환이 대신합니다:

```vue
<LhImagePreview :images="images" :model-value.sync="current" :loop="false" />
```

## 제스처와 키보드

- 수평 스와이프(원본 크기 상태, 이동거리 50px 초과): 오른쪽 스와이프 이전 이미지, 왼쪽 스와이프 다음 이미지
- 드래그 이동(확대 상태 `scale > 1`): `clampPan`이 가장자리가 드러나지 않게 클램프
- 휠 확대: 단계별로 확대/축소, `[minZoom, maxZoom]`으로 클램프 (기본 1~3)
- 키보드: `←` / `→` 페이지 전환, `Esc` 닫기 (보일 때만 동작)
- 오버레이 클릭: `closeOnPressOverlay`(기본 `true`)일 때 닫기

`swipeDuration`(기본 300ms)이 페이지 전환 / 되돌아오기 전환 시간을 제어합니다.

## 메서드

`ref`로 호출합니다(`defineExpose`로 노출):

| 메서드 | 설명 |
| --- | --- |
| open(index?) | 미리보기 열기 (기본 0번째; 인덱스는 정규화됨) |
| close() | 미리보기 닫기 (-1로 설정하고 `close` 내보냄) |
| prev() | 이전 이미지 (경계이면서 루프가 아닐 때 동작 없음) |
| next() | 다음 이미지 (경계이면서 루프가 아닐 때 동작 없음) |

```vue
<LhImagePreview ref="preview" :images="images" :model-value.sync="current" />
```

```js
this.$refs.preview.open(1)
```

## Props

| 프로퍼티 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| images | 이미지 주소 목록 (빈 url은 자동 필터링) | `string[]` | `[]` |
| modelValue | 현재 인덱스 (제어; -1 / 미전달 = 닫힘) | `number` | `-` |
| loop | 루프 페이지 전환 | `boolean` | `true` |
| showIndex | 인덱스 표시 (예: '1 / 5') | `boolean` | `true` |
| swipeDuration | 스와이프 / 페이지 전환 전환 시간 ms | `number` | `300` |
| closeOnPressOverlay | 오버레이 클릭 시 닫기 | `boolean` | `true` |
| showClose | 데스크톱 닫기 버튼 표시 | `boolean` | `true` |
| minZoom | 확대 하한 | `number` | `1` |
| maxZoom | 확대 상한 | `number` | `3` |
| label | 접근성 접근 가능한 이름 (미전달 시 기본 텍스트 사용) | `string` | — |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| update:modelValue | 인덱스 변화 (`.sync` 되돌림, 닫힘 시 -1 포함) | `value: number` |
| change | 미리보기 인덱스 전환 | `index: number` |
| close | 미리보기 닫기 | — |

## 접근성

루트 요소는 `getImagePreviewAria`가 `aria-label`을 주입합니다(사용자 정의 `label`이 우선,
그렇지 않으면 '이미지 미리보기 i / N번째'로 읽고), `role="dialog"`,
`aria-modal="true"`를 선언합니다; 페이지 전환 / 닫기 버튼에는 모두 `aria-label`이 있습니다.
