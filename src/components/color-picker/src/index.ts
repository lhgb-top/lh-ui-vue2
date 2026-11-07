import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import {
  formatColor,
  getColorPickerClassNames,
  hsvToRgb,
  isValidColorFormat,
  parseColorString,
  rgbToHsv,
} from '@lh-ui/share/core/color-picker'
import { sxToStyle } from '@lh-ui/share/core/shared/sx'
import { generateId } from '@lh-ui/share/utils'
import { useLhZIndex } from '../../../composables'
import { t } from '../../../locale'
import type { LhColorPickerProps } from './types'
import type { LhColorHsv } from '@lh-ui/share/core/color-picker'

export interface LhColorPickerEmits {
  /** v-model（Vue2 语义：value + input） */
  (e: 'input', value: string): void
  (e: 'change', value: string): void
}

/**
 * ColorPicker 组件 Composable
 *
 * 纯颜色数学（解析 / 转换 / 格式化 / 钳制）在 @lh-ui/share/core/color-picker；
 * 本层只做响应式胶水、面板挂载与指针交互。
 *
 * Vue2 适配要点：
 * - v-model 走默认 value prop + input 事件
 * - 无 Teleport：面板 host 在 mounted 移到 teleportTarget（默认 body），卸载时移除
 */
export function useLhColorPicker(props: LhColorPickerProps, emit: LhColorPickerEmits) {
  const { nextZIndex } = useLhZIndex()

  const pickerRef = ref<HTMLElement | null>(null)
  const panelRef = ref<HTMLElement | null>(null)
  // 2.7 无 Teleport：host 根元素在 mounted 时移到 teleportTarget，卸载时移除防泄漏
  const panelHostRef = ref<HTMLElement | null>(null)
  const saturationRef = ref<HTMLElement | null>(null)
  const hueRef = ref<HTMLElement | null>(null)
  const alphaRef = ref<HTMLElement | null>(null)

  const internalVisible = ref(false)
  const panelPosition = ref({ top: 0, left: 0 })
  const panelZIndex = ref(nextZIndex())
  /** 面板活动 hsv：打开时从绑定值同步，拖动/输入/点预设时实时更新并提交 */
  const hsv = ref<LhColorHsv>({ h: 0, s: 1, v: 1, a: 1 })
  /** hex 输入框本地文本（非法输入时保留编辑态，失焦回退） */
  const inputText = ref('')

  const format = computed(() =>
    isValidColorFormat(props.format ?? 'hex') ? props.format! : 'hex',
  )

  /** 面板 id：触发器 aria-controls 与面板 role="dialog" 共用 */
  const panelId = generateId('lh-color-picker-panel')

  const teleportTarget = computed<HTMLElement | null>(() => {
    if (typeof document === 'undefined') return null
    const target = props.teleportTarget ?? 'body'
    if (target === 'body') return document.body
    if (typeof target === 'string') return document.querySelector(target)
    return target
  })

  /** 绑定值解析为 RGB（非法 / 空为 null） */
  const modelRgb = computed(() => parseColorString(props.value))

  const pickerClasses = computed(() => [
    ...getColorPickerClassNames({
      size: props.size,
      disabled: !!props.disabled,
      open: internalVisible.value,
    }),
    { 'lh-color-picker--empty': isEmpty.value },
  ])

  const pickerStyle = computed(() => sxToStyle(props.sx ?? {}))

  /** 空值标记（--empty 类控制占位文本色） */
  const isEmpty = computed(() => !modelRgb.value)

  /** 触发器回显：只看绑定值本身（面板内未确认的改动不影响触发器）；非法值回退占位 */
  const displayValue = computed(() =>
    modelRgb.value && props.value ? props.value : t('colorPicker.placeholder', '选择颜色'),
  )

  /** 触发器色块背景：透明度 0 时也如实展示 rgba() */
  const swatchColor = computed(() => {
    if (!modelRgb.value) return 'transparent'
    const { r, g, b, a } = modelRgb.value
    return `rgba(${r}, ${g}, ${b}, ${a})`
  })

  const panelStyle = computed<Record<string, string>>(() => ({
    position: 'fixed',
    top: `${panelPosition.value.top}px`,
    left: `${panelPosition.value.left}px`,
    zIndex: String(panelZIndex.value),
  }))

  /** 饱和度板底色：纯色相底 + 白（水平饱和度）与黑（垂直明度）渐变叠加 */
  const saturationStyle = computed<Record<string, string>>(() => ({
    backgroundColor: `hsl(${hsv.value.h}, 100%, 50%)`,
    backgroundImage: `linear-gradient(to top, rgba(0, 0, 0, 1), rgba(0, 0, 0, 0)),
      linear-gradient(to right, rgba(255, 255, 255, 1), rgba(255, 255, 255, 0))`,
  }))

  const saturationPointerStyle = computed<Record<string, string>>(() => ({
    left: `${Math.round(hsv.value.s * 100)}%`,
    top: `${Math.round((1 - hsv.value.v) * 100)}%`,
  }))

  const hueThumbStyle = computed<Record<string, string>>(() => ({
    left: `${Math.round((hsv.value.h / 360) * 100)}%`,
  }))

  const alphaThumbStyle = computed<Record<string, string>>(() => ({
    left: `${Math.round(hsv.value.a * 100)}%`,
  }))

  /** 面板内 hex 输入框 placeholder：当前活动色的格式化文案 */
  const inputPlaceholder = computed(() => formatColor(hsvToRgb(hsv.value), format.value))

  const triggerAriaLabel = computed(() => t('colorPicker.label', '颜色选择器'))

  /** Vue2 模板表达式不支持 Math 成员：aria 值预先算好 */
  const hueAriaValue = computed(() => Math.round(hsv.value.h))
  const alphaAriaValue = computed(() => Math.round(hsv.value.a * 100))

  /** 提交当前活动色（受控语义：仅在与绑定值不同时 emit） */
  function commit(): void {
    const next = formatColor(hsvToRgb(hsv.value), format.value)
    if (next !== props.value) {
      emit('input', next)
      emit('change', next)
    }
  }

  /** 打开面板：从绑定值同步活动色（空值给默认红） */
  function syncFromModel(): void {
    if (modelRgb.value) {
      hsv.value = rgbToHsv(modelRgb.value)
    } else {
      hsv.value = { h: 0, s: 1, v: 1, a: 1 }
    }
    inputText.value = ''
  }

  function updatePanelPosition(): void {
    const trigger = pickerRef.value
    if (!trigger) return
    const rect = trigger.getBoundingClientRect()
    panelPosition.value = { top: rect.bottom + 8, left: rect.left }
  }

  function open(): void {
    if (props.disabled || internalVisible.value) return
    syncFromModel()
    internalVisible.value = true
    panelZIndex.value = nextZIndex()
    // 下个帧定位，等面板 v-show 展开有了尺寸再算
    requestAnimationFrame(() => updatePanelPosition())
  }

  function close(): void {
    internalVisible.value = false
  }

  function onTriggerClick(): void {
    if (props.disabled) return
    if (internalVisible.value) close()
    else open()
  }

  function onTriggerKeydown(event: KeyboardEvent): void {
    if (props.disabled) return
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onTriggerClick()
    } else if (event.key === 'Escape' && internalVisible.value) {
      close()
    }
  }

  /** 通用水平滑杆拖动（hue / alpha），ratioFn 把横向百分比换成通道值 */
  function bindSliderDrag(
    el: HTMLElement | null,
    onRatio: (ratio: number) => void,
  ): void {
    if (!el) return
    const move = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect()
      const ratio = Math.min(Math.max((event.clientX - rect.left) / rect.width, 0), 1)
      onRatio(ratio)
      commit()
    }
    const up = () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
  }

  function onHuePointerdown(event: PointerEvent): void {
    if (props.disabled) return
    event.preventDefault()
    const ratioToHue = (ratio: number) => {
      hsv.value = { ...hsv.value, h: Math.round(ratio * 360) }
    }
    bindSliderDrag(hueRef.value, ratioToHue)
    // pointerdown 当次也计一次
    const rect = hueRef.value?.getBoundingClientRect()
    if (rect) {
      ratioToHue(Math.min(Math.max((event.clientX - rect.left) / rect.width, 0), 1))
      commit()
    }
  }

  function onAlphaPointerdown(event: PointerEvent): void {
    if (props.disabled) return
    event.preventDefault()
    const ratioToAlpha = (ratio: number) => {
      hsv.value = { ...hsv.value, a: Math.round(ratio * 100) / 100 }
    }
    bindSliderDrag(alphaRef.value, ratioToAlpha)
    const rect = alphaRef.value?.getBoundingClientRect()
    if (rect) {
      ratioToAlpha(Math.min(Math.max((event.clientX - rect.left) / rect.width, 0), 1))
      commit()
    }
  }

  /** 饱和度 / 明度板：水平 s、垂直 v（向上为高明度） */
  function onSaturationPointerdown(event: PointerEvent): void {
    if (props.disabled) return
    event.preventDefault()
    const el = saturationRef.value
    if (!el) return
    const update = (ev: PointerEvent) => {
      const rect = el.getBoundingClientRect()
      const s = Math.min(Math.max((ev.clientX - rect.left) / rect.width, 0), 1)
      const v = 1 - Math.min(Math.max((ev.clientY - rect.top) / rect.height, 0), 1)
      hsv.value = { ...hsv.value, s: Math.round(s * 100) / 100, v: Math.round(v * 100) / 100 }
      commit()
    }
    const up = () => {
      window.removeEventListener('pointermove', update)
      window.removeEventListener('pointerup', up)
    }
    window.addEventListener('pointermove', update)
    window.addEventListener('pointerup', up)
    update(event)
  }

  /** hex / rgb 输入：合法即提交；非法保留编辑态，失焦回退到当前活动色 */
  function onInputChange(event: Event): void {
    // 直接读目标元素值：v-model 经 input 事件同步有延迟，程序化设值时 inputText 尚未更新
    const el = event.target as HTMLInputElement
    const parsed = parseColorString(el.value)
    if (parsed) {
      hsv.value = rgbToHsv(parsed)
      // 直接按解析值格式化提交，不经 hsv 往返（core 的 hsv 整数量化有 1 位损耗）
      const next = formatColor(parsed, format.value)
      if (next !== props.value) {
        emit('input', next)
        emit('change', next)
      }
    }
    el.value = ''
    inputText.value = ''
  }

  /** 点击预设色：直接按解析值格式化提交，不经 hsv 往返（避免 1 位精度损耗） */
  function onPredefineClick(color: string): void {
    if (props.disabled) return
    const parsed = parseColorString(color)
    if (parsed) {
      hsv.value = rgbToHsv(parsed)
      const next = formatColor(parsed, format.value)
      if (next !== props.value) {
        emit('input', next)
        emit('change', next)
      }
      close()
    }
  }

  function handleClickOutside(event: MouseEvent): void {
    if (!internalVisible.value) return
    const target = event.target as HTMLElement
    if (panelRef.value && panelRef.value.contains(target)) return
    if (pickerRef.value && pickerRef.value.contains(target)) return
    close()
  }

  function onEscape(event: KeyboardEvent): void {
    if (event.key === 'Escape' && internalVisible.value) close()
  }

  function onResizeOrScroll(): void {
    if (internalVisible.value) updatePanelPosition()
  }

  onMounted(() => {
    document.addEventListener('click', handleClickOutside)
    document.addEventListener('keydown', onEscape)
    window.addEventListener('resize', onResizeOrScroll)
    window.addEventListener('scroll', onResizeOrScroll, true)
    // Vue2 无 Teleport：面板 host 移到 teleportTarget（默认 body）
    const host = panelHostRef.value
    const target = teleportTarget.value
    if (host && target && host.parentElement !== target) target.appendChild(host)
  })

  onBeforeUnmount(() => {
    document.removeEventListener('click', handleClickOutside)
    document.removeEventListener('keydown', onEscape)
    window.removeEventListener('resize', onResizeOrScroll)
    window.removeEventListener('scroll', onResizeOrScroll, true)
    // host 被移出 $el 子树，卸载时主动移除防泄漏
    panelHostRef.value?.remove()
  })

  return {
    pickerRef,
    panelRef,
    panelHostRef,
    saturationRef,
    hueRef,
    alphaRef,
    panelId,
    internalVisible,
    pickerClasses,
    pickerStyle,
    isEmpty,
    displayValue,
    swatchColor,
    panelStyle,
    saturationStyle,
    saturationPointerStyle,
    hueThumbStyle,
    alphaThumbStyle,
    inputText,
    inputPlaceholder,
    triggerAriaLabel,
    hueAriaValue,
    alphaAriaValue,
    onTriggerClick,
    onTriggerKeydown,
    onSaturationPointerdown,
    onHuePointerdown,
    onAlphaPointerdown,
    onInputChange,
    onPredefineClick,
  }
}
