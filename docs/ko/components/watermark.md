# Watermark 워터마크

워터마크: 단위 tile을 canvas 오프스크린에서 dataURL로 생성한 뒤 배경 이미지로 바둑판
배치하여, 보호되는 콘텐츠 위에 겹칩니다(`pointer-events:none` + 선택 방지). 텍스트와 이미지
두 가지 모드; H5 끝은 MutationObserver로 변조 방지 자가 치유를 갖추고 있습니다. tile 바둑판
배치 변환과 렌더링 판정은 모두 `@lh-ui/share/core/watermark` 순수 로직을 소비합니다.

<DemoBlock name="watermark" title="텍스트 워터마크" :height="260">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <LhWatermark content="lh-ui 패밀리" :font-size="16" :gap-x="120">
      <div class="watermark-demo-content">
        <p>보호되는 콘텐츠: 워터마크가 이 영역 위에 겹쳐지지만 상호작용을 차단하지 않습니다.</p>
      </div>
    </LhWatermark>
    <LhWatermark :disabled="true" content="꺼진 상태">
      <div class="watermark-demo-content"><p>disabled: 워터마크 레이어를 렌더링하지 않습니다.</p></div>
    </LhWatermark>
  </div>
</template>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## 이미지 워터마크와 전체 화면

`image`가 `content`보다 우선합니다; `fullscreen`은 뷰포트를 덮습니다(fixed 위치):

```vue
<LhWatermark image="/logo.png" :opacity="0.2" fullscreen />
```

## Props

| 프로퍼티 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| content | 워터마크 텍스트 (여러 줄은 `\n`으로 구분); image 미전달 시 동작 | `string` | — |
| image | 워터마크 이미지 주소; 전달 시 content보다 우선 | `string` | — |
| opacity | 전체 불투명도 (0-1) | `number` | `0.15` |
| rotate | 단위 tile 회전 각도 | `number` | `-22` |
| gapX | 수평 간격 px | `number` | `100` |
| gapY | 수직 간격 px (미전달 시 gapX 사용) | `number` | — |
| fontSize | 텍스트 글자 크기 px (미전달 시 watermark.fontSize 토큰 사용) | `number` | `14` |
| fontColor | 텍스트 색상 (미전달 시 color.text.primary 토큰 사용) | `string` | — |
| zIndex | 워터마크 레이어 쌓임 순서 (미전달 시 zIndex.normal 사용) | `number` | `100` |
| fullscreen | true면 전체 화면 덮기; false면 가장 가까운 위치 조상에 절대 위치 | `boolean` | `false` |
| disabled | 워터마크 끄기 (워터마크 레이어 미 렌더링) | `boolean` | `false` |
| sx | sx 레이아웃 단축 속성 | `LhSxProps` | — |

## Slots

| 슬롯 | 설명 |
| --- | --- |
| default | 보호되는 콘텐츠 (워터마크가 그 위에 겹쳐짐) |

## 접근성

워터마크 레이어는 `aria-hidden="true"`; 루트 노드는 `aria-label="워터마크"`.
