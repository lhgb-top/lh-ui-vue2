import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import LhSignature from '../../src/components/signature'

/** jsdom 无原生 canvas 实现：getContext / toDataURL 注入记录型 mock */
function createMockCtx() {
  return {
    save: vi.fn(),
    restore: vi.fn(),
    beginPath: vi.fn(),
    moveTo: vi.fn(),
    lineTo: vi.fn(),
    quadraticCurveTo: vi.fn(),
    stroke: vi.fn(),
    clearRect: vi.fn(),
    fillRect: vi.fn(),
    setLineDash: vi.fn(),
    fillStyle: '',
    strokeStyle: '',
    lineWidth: 0,
    lineCap: '',
    lineJoin: '',
    globalCompositeOperation: 'source-over',
  }
}

type MockCtx = ReturnType<typeof createMockCtx>

/** 画布布局矩形（css 300×200；位图按此宽 + height prop 落位） */
const RECT = {
  left: 0,
  top: 0,
  width: 300,
  height: 200,
  right: 300,
  bottom: 200,
  x: 0,
  y: 0,
  toJSON: () => ({}),
} as DOMRect

let ctx: MockCtx

/** jsdom 无 PointerEvent 构造器：原生 MouseEvent 透传 clientX/clientY */
const firePointer = (el: Element, type: string, x: number, y: number) => {
  el.dispatchEvent(new MouseEvent(type, { bubbles: true, clientX: x, clientY: y } as MouseEventInit))
}

const canvasEl = (wrapper: ReturnType<typeof mount>) =>
  wrapper.find('.lh-signature__canvas').element as HTMLCanvasElement

describe('LhSignature', () => {
  beforeEach(() => {
    ctx = createMockCtx()
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(
      ctx as unknown as CanvasRenderingContext2D,
    )
    vi.spyOn(HTMLCanvasElement.prototype, 'toDataURL').mockReturnValue('data:image/png,mock')
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue(RECT)
  })

  afterEach(() => {
    vi.restoreAllMocks()
    document.body.innerHTML = ''
  })

  it('默认渲染：根类 lh-signature + canvas + aria + 空态占位 + 挂载即清屏重绘', () => {
    const wrapper = mount(LhSignature)
    expect(wrapper.classes()).toContain('lh-signature')
    const canvas = wrapper.find('.lh-signature__canvas')
    expect(canvas.exists()).toBe(true)
    // 位图宽按 css 300 落位、高按 height prop（默认 200）
    expect(canvasEl(wrapper).width).toBe(300)
    expect(canvasEl(wrapper).height).toBe(200)
    expect((wrapper.element as HTMLElement).style.height).toBe('200px')
    // 空态占位
    expect(wrapper.find('.lh-signature__placeholder').text()).toBe('在此签名')
    // 无障碍
    expect(wrapper.attributes('role')).toBe('img')
    expect(wrapper.attributes('aria-label')).toBe('签名')
    // 挂载即按快照重绘：清屏已调用，未传背景 / 辅助线不填充不画虚线
    expect(ctx.clearRect).toHaveBeenCalledWith(0, 0, 300, 200)
    expect(ctx.fillRect).not.toHaveBeenCalled()
    expect(ctx.setLineDash).not.toHaveBeenCalled()
  })

  it('绘制序列：pointerdown → start，move → signing（画布坐标点），up → end 并落笔快照', async () => {
    const wrapper = mount(LhSignature)
    const el = canvasEl(wrapper)
    firePointer(el, 'pointerdown', 10, 10)
    expect(wrapper.emitted('start')).toHaveLength(1)
    firePointer(el, 'pointermove', 40, 40)
    firePointer(el, 'pointermove', 70, 60)
    expect(wrapper.emitted('signing')).toHaveLength(2)
    // 坐标经 toSignaturePoint 归一（rect 原点 0,0、比例 1:1）
    expect(wrapper.emitted('signing')?.at(0)?.[0]).toMatchObject({ x: 40, y: 40 })
    expect(wrapper.emitted('signing')?.at(1)?.[0]).toMatchObject({ x: 70, y: 60 })
    firePointer(el, 'pointerup', 70, 60)
    expect(wrapper.emitted('end')).toHaveLength(1)
    // 一笔入库：非空 + 占位消失（Vue2 异步渲染，DOM 断言前 nextTick）
    const vm = wrapper.vm as unknown as { isEmpty(): boolean }
    expect(vm.isEmpty()).toBe(false)
    await wrapper.vm.$nextTick()
    expect(wrapper.find('.lh-signature__placeholder').exists()).toBe(false)
  })

  it('增量平滑：drawSmoothSegment 二次贝塞尔（prev 为控制点、中点为锚点）', () => {
    const wrapper = mount(LhSignature)
    const el = canvasEl(wrapper)
    firePointer(el, 'pointerdown', 10, 10)
    firePointer(el, 'pointermove', 40, 40)
    expect(ctx.moveTo).toHaveBeenCalledWith(10, 10)
    expect(ctx.quadraticCurveTo).toHaveBeenCalledWith(10, 10, 25, 25)
    expect(ctx.stroke).toHaveBeenCalled()
    firePointer(el, 'pointerup', 40, 40)
  })

  it('penColor / lineWidth 透传到绘制上下文；未传 penColor 走令牌兜底', () => {
    const colored = mount(LhSignature, {
      propsData: { penColor: '#A63D40', lineWidth: 6 },
    })
    firePointer(canvasEl(colored), 'pointerdown', 5, 5)
    expect(ctx.strokeStyle).toBe('#A63D40')
    expect(ctx.lineWidth).toBe(6)
    const token = mount(LhSignature)
    firePointer(canvasEl(token), 'pointerdown', 5, 5)
    expect(ctx.strokeStyle).toBe('var(--lh-text-primary, #1D2129)')
  })

  it('backgroundColor：挂载重绘铺满画布的背景填充', () => {
    const wrapper = mount(LhSignature, { propsData: { backgroundColor: '#F6F1EA' } })
    expect(ctx.fillRect).toHaveBeenCalledWith(0, 0, 300, 200)
    expect(ctx.fillStyle).toBe('#F6F1EA')
    expect(wrapper.find('.lh-signature__placeholder').exists()).toBe(true)
    // 清空后背景仍重绘
    ctx.fillRect.mockClear()
    const vm = wrapper.vm as unknown as { clear(): void }
    vm.clear()
    expect(ctx.fillRect).toHaveBeenCalledWith(0, 0, 300, 200)
  })

  it('guideline：drawSignatureGuideline 画偏下 2/3 处水平虚线', () => {
    const wrapper = mount(LhSignature, { propsData: { guideline: true } })
    expect(ctx.setLineDash).toHaveBeenCalledWith([6, 6])
    // y = 200 * 0.66 = 132
    expect(ctx.moveTo).toHaveBeenCalledWith(0, 132)
    expect(ctx.lineTo).toHaveBeenCalledWith(300, 132)
    expect(wrapper.find('.lh-signature__placeholder').exists()).toBe(true)
    ;(wrapper.vm as unknown as { clear(): void }).clear()
  })

  it('disabled：根加 --disabled，start / signing / end 均不抛，笔迹不入快照', () => {
    const wrapper = mount(LhSignature, { propsData: { disabled: true } })
    expect(wrapper.classes()).toContain('lh-signature--disabled')
    const el = canvasEl(wrapper)
    firePointer(el, 'pointerdown', 10, 10)
    firePointer(el, 'pointermove', 40, 40)
    firePointer(el, 'pointerup', 40, 40)
    expect(wrapper.emitted('start')).toBeUndefined()
    expect(wrapper.emitted('signing')).toBeUndefined()
    expect(wrapper.emitted('end')).toBeUndefined()
    expect((wrapper.vm as unknown as { isEmpty(): boolean }).isEmpty()).toBe(true)
  })

  it('undo：逐笔撤销（快照出栈 + 整幅重绘），空快照再 undo 无操作', async () => {
    const wrapper = mount(LhSignature)
    const el = canvasEl(wrapper)
    const vm = wrapper.vm as unknown as { isEmpty(): boolean; undo(): void }
    // 两笔
    firePointer(el, 'pointerdown', 10, 10)
    firePointer(el, 'pointermove', 60, 60)
    firePointer(el, 'pointerup', 60, 60)
    firePointer(el, 'pointerdown', 100, 10)
    firePointer(el, 'pointermove', 160, 60)
    firePointer(el, 'pointerup', 160, 60)
    expect(vm.isEmpty()).toBe(false)
    await wrapper.vm.$nextTick()
    expect(wrapper.find('.lh-signature__placeholder').exists()).toBe(false)
    ctx.clearRect.mockClear()
    vm.undo()
    expect(vm.isEmpty()).toBe(false)
    // 撤销触发整幅重绘（清屏 → 背景 → 逐笔）
    expect(ctx.clearRect).toHaveBeenCalledWith(0, 0, 300, 200)
    vm.undo()
    expect(vm.isEmpty()).toBe(true)
    await wrapper.vm.$nextTick()
    // 空态占位回归
    expect(wrapper.find('.lh-signature__placeholder').exists()).toBe(true)
    // 空快照再撤销无操作（不抛错）
    vm.undo()
    expect(vm.isEmpty()).toBe(true)
  })

  it('clear()：清空全部笔迹（背景 / 辅助线保留）', async () => {
    const wrapper = mount(LhSignature, { propsData: { backgroundColor: '#F6F1EA', guideline: true } })
    const el = canvasEl(wrapper)
    const vm = wrapper.vm as unknown as { isEmpty(): boolean; clear(): void }
    firePointer(el, 'pointerdown', 10, 10)
    firePointer(el, 'pointermove', 60, 60)
    firePointer(el, 'pointerup', 60, 60)
    expect(vm.isEmpty()).toBe(false)
    vm.clear()
    expect(vm.isEmpty()).toBe(true)
    await wrapper.vm.$nextTick()
    expect(wrapper.find('.lh-signature__placeholder').exists()).toBe(true)
    // 背景与辅助线仍重绘
    expect(ctx.fillRect).toHaveBeenCalledWith(0, 0, 300, 200)
    expect(ctx.setLineDash).toHaveBeenCalled()
  })

  it('toDataURL：type / quality 透传 canvas.toDataURL', () => {
    const wrapper = mount(LhSignature)
    const vm = wrapper.vm as unknown as {
      toDataURL(type?: string, quality?: number): string
    }
    expect(vm.toDataURL()).toBe('data:image/png,mock')
    expect(HTMLCanvasElement.prototype.toDataURL).toHaveBeenCalledWith('image/png', undefined)
    expect(vm.toDataURL('image/jpeg', 0.8)).toBe('data:image/png,mock')
    expect(HTMLCanvasElement.prototype.toDataURL).toHaveBeenCalledWith('image/jpeg', 0.8)
  })

  it('eraser：根加 --eraser，笔迹以 destination-out 叠加（擦除语义）', () => {
    const wrapper = mount(LhSignature, { propsData: { eraser: true } })
    expect(wrapper.classes()).toContain('lh-signature--eraser')
    const el = canvasEl(wrapper)
    firePointer(el, 'pointerdown', 10, 10)
    expect(ctx.globalCompositeOperation).toBe('destination-out')
    firePointer(el, 'pointermove', 40, 40)
    firePointer(el, 'pointerup', 40, 40)
    // 橡皮擦笔迹同样入快照（撤销可回退）
    expect((wrapper.vm as unknown as { isEmpty(): boolean }).isEmpty()).toBe(false)
    // 非 erase 模式不改合成模式（mock ctx 跨挂载共享，先复位）
    ctx.globalCompositeOperation = 'source-over'
    const normal = mount(LhSignature)
    firePointer(canvasEl(normal), 'pointerdown', 10, 10)
    expect(ctx.globalCompositeOperation).toBe('source-over')
  })

  it('height prop：根容器高度 + 画布位图高随 prop 变化重设并重绘', async () => {
    const wrapper = mount(LhSignature, { propsData: { height: 120 } })
    expect((wrapper.element as HTMLElement).style.height).toBe('120px')
    expect(canvasEl(wrapper).height).toBe(120)
    ctx.clearRect.mockClear()
    await wrapper.setProps({ height: 240 })
    expect((wrapper.element as HTMLElement).style.height).toBe('240px')
    expect(canvasEl(wrapper).height).toBe(240)
    // 位图重设后按快照整幅重绘
    expect(ctx.clearRect).toHaveBeenCalledWith(0, 0, 300, 240)
  })

  it('label 覆盖默认 aria-label', () => {
    const wrapper = mount(LhSignature, { propsData: { label: '收款签名' } })
    expect(wrapper.attributes('aria-label')).toBe('收款签名')
  })
})
