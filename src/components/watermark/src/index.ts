import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import {
  computeWatermarkTile,
  estimateWatermarkTextSize,
  getWatermarkAria,
  getWatermarkFont,
  getWatermarkClassNames,
  getWatermarkLayerClassNames,
  getWatermarkLayerStyle,
  LH_WATERMARK_DEFAULTS,
  splitWatermarkLines,
} from '@lh-ui/share/core/watermark'
import { sxToStyle } from '@lh-ui/share/core/shared/sx'
import type { LhWatermarkProps } from './types'

/**
 * Watermark 组件 Composable（tile 平铺换算与渲染判定在 share/core/watermark）
 *
 * web 端 canvas 胶水：离屏 canvas 生成单元 tile dataURL 作背景图平铺；
 * H5 MutationObserver 防篡改自愈（样式被改写回，重入守卫防循环）。
 */
export function useLhWatermark(
  props: LhWatermarkProps,
  refs: { layerRef: { value: HTMLDivElement | null } },
) {
  const templateUrl = ref<string | null>(null)

  const renderLayer = computed(
    () =>
      !(props.disabled ?? false) &&
      (Boolean(props.image) || splitWatermarkLines(props.content).length > 0),
  )
  const rootClasses = computed(() =>
    getWatermarkClassNames({ fullscreen: props.fullscreen, disabled: props.disabled }),
  )
  const layerClasses = computed(() => getWatermarkLayerClassNames())
  const sxStyle = computed(() => sxToStyle(props.sx ?? {}))
  const ariaLabel = computed(() => getWatermarkAria())

  const gapY = computed(() => props.gapY ?? props.gapX ?? LH_WATERMARK_DEFAULTS.gapX)
  const fontSize = computed(() => props.fontSize ?? 14)

  /** 内容估算尺寸（文本模式） */
  function contentSize() {
    return estimateWatermarkTextSize(splitWatermarkLines(props.content), fontSize.value)
  }

  /** 离屏 canvas 生成单元 tile dataURL（image 优先于 content） */
  function generateTileUrl(): string | null {
    if (typeof document === 'undefined') return null
    const size = contentSize()
    const tile = computeWatermarkTile({
      size,
      gapX: props.gapX ?? LH_WATERMARK_DEFAULTS.gapX,
      gapY: gapY.value,
    })
    const canvas = document.createElement('canvas')
    canvas.width = tile.width
    canvas.height = tile.height
    const ctx = canvas.getContext('2d')
    if (!ctx) return null
    ctx.font = getWatermarkFont(fontSize.value)
    ctx.fillStyle = props.fontColor ?? 'rgba(0, 0, 0, 1)'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.translate(tile.width / 2, tile.height / 2)
    ctx.rotate(((props.rotate ?? LH_WATERMARK_DEFAULTS.rotate) * Math.PI) / 180)

    if (props.image) {
      const img = new Image()
      img.onload = () => {
        ctx.drawImage(img, -size.width / 2, -size.height / 2, size.width, size.height)
        templateUrl.value = canvas.toDataURL('image/png')
      }
      img.src = props.image
      return null
    }

    const lines = splitWatermarkLines(props.content)
    const lineHeight = fontSize.value * 1.5
    const startY = -((lines.length - 1) * lineHeight) / 2
    lines.forEach((line, i) => {
      ctx.fillText(line, 0, startY + i * lineHeight)
    })
    return canvas.toDataURL('image/png')
  }

  const layerStyle = computed(() =>
    getWatermarkLayerStyle({
      url: templateUrl.value,
      tile: computeWatermarkTile({
        size: contentSize(),
        gapX: props.gapX ?? LH_WATERMARK_DEFAULTS.gapX,
        gapY: gapY.value,
      }),
      opacity: props.opacity ?? LH_WATERMARK_DEFAULTS.opacity,
      zIndex: props.zIndex ?? 100,
    }),
  )

  /** H5 防篡改自愈：水印层样式被改时写回（MutationObserver；重入守卫） */
  let observer: MutationObserver | null = null
  let restoring = false

  function setupObserver(): void {
    if (typeof MutationObserver === 'undefined') return
    const layer = refs.layerRef.value
    if (!layer) return
    teardownObserver()
    observer = new MutationObserver((records) => {
      if (restoring || !layer.isConnected) return
      if (!records.some((r) => r.type === 'attributes' && r.target === layer)) return
      restoring = true
      Object.entries(layerStyle.value).forEach(([key, value]) => {
        layer.style.setProperty(key, value)
      })
      restoring = false
    })
    observer.observe(layer.parentElement ?? document.body, { childList: true, subtree: false })
    observer.observe(layer, { attributes: true, attributeFilter: ['style'] })
  }

  function teardownObserver(): void {
    observer?.disconnect()
    observer = null
  }

  function refresh(): void {
    templateUrl.value = generateTileUrl()
  }

  onMounted(() => {
    refresh()
    nextTickSafe(setupObserver)
  })

  watch(
    () => [
      props.content,
      props.image,
      props.opacity,
      props.rotate,
      props.gapX,
      props.gapY,
      props.fontSize,
      props.fontColor,
      props.zIndex,
      props.fullscreen,
      props.disabled,
    ],
    () => {
      refresh()
      nextTickSafe(setupObserver)
    },
  )

  onBeforeUnmount(teardownObserver)

  function nextTickSafe(fn: () => void): void {
    Promise.resolve().then(fn)
  }

  return {
    templateUrl,
    renderLayer,
    rootClasses,
    layerClasses,
    sxStyle,
    ariaLabel,
    layerStyle,
    refresh,
  }
}
