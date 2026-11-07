import { describe, it, expect } from 'vitest'
import { defineComponent } from 'vue'
import type Vue from 'vue'
import type { ComponentOptions, CreateElement } from 'vue'
import { mount } from '@vue/test-utils'
import LhInputTag from '../../src/components/input-tag'

const InputTagComp = LhInputTag as unknown as ComponentOptions<Vue>

type EmitFn = (event: string, ...args: unknown[]) => void

function mountInputTag(extraProps: Record<string, unknown> = {}) {
  // 宿主转发 input（v-model）/ change / insert-reject，供 wrapper.emitted 断言
  const { value, ...rest } = extraProps
  const Host = defineComponent({
    name: 'InputTagHost',
    data() {
      return { tags: value ?? [] }
    },
    render(this: Vue & { $emit: EmitFn; tags: string[] }, h: CreateElement) {
      return h(InputTagComp, {
        props: { value: this.tags, ...rest },
        on: {
          input: (v: string[]) => {
            this.tags = v
            this.$emit('input', v)
          },
          change: (v: string[]) => this.$emit('change', v),
          'insert-reject': (r: string) => this.$emit('insert-reject', r),
        },
      })
    },
  })
  return mount(Host as unknown as ComponentOptions<Vue>)
}

/** 在输入框上触发 keydown（jsdom 的 trigger('keydown') 需显式传 key） */
function keydown(wrapper: ReturnType<typeof mountInputTag>, key: string) {
  return wrapper.find('.lh-input-tag__input').trigger('keydown', { key })
}

describe('LhInputTag', () => {
  it('渲染容器与输入框，默认 trigger 为 enter', async () => {
    const wrapper = mountInputTag()
    expect(wrapper.find('.lh-input-tag').exists()).toBe(true)
    expect(wrapper.find('.lh-input-tag__input').exists()).toBe(true)
    expect(wrapper.find('.lh-input-tag__input').attributes('placeholder')).toBe(
      '输入标签后回车',
    )
    wrapper.destroy()
  })

  it('Enter 提交标签：emit input/change，输入框清空', async () => {
    const wrapper = mountInputTag()
    const input = wrapper.find('.lh-input-tag__input')
    await input.setValue('水墨')
    await keydown(wrapper, 'Enter')
    expect(wrapper.emitted('input')?.[0]).toEqual([['水墨']])
    expect(wrapper.emitted('change')?.[0]).toEqual([['水墨']])
    expect((wrapper.find('.lh-input-tag__input').element as HTMLInputElement).value).toBe('')
    expect(wrapper.findAll('.lh-input-tag__tag').length).toBe(1)
    wrapper.destroy()
  })

  it('空输入不提交（insert-reject: empty）', async () => {
    const wrapper = mountInputTag()
    await keydown(wrapper, 'Enter')
    expect(wrapper.emitted('input')).toBeFalsy()
    expect(wrapper.emitted('insert-reject')?.[0]).toEqual(['empty'])
    wrapper.destroy()
  })

  it('trim 后空串视为空输入', async () => {
    const wrapper = mountInputTag()
    await wrapper.find('.lh-input-tag__input').setValue('   ')
    await keydown(wrapper, 'Enter')
    expect(wrapper.emitted('input')).toBeFalsy()
    wrapper.destroy()
  })

  it('未开 allowDuplicate 时重复标签被拦截（insert-reject: duplicate）', async () => {
    const wrapper = mountInputTag({ value: ['水墨'] })
    const input = wrapper.find('.lh-input-tag__input')
    await input.setValue('水墨')
    await keydown(wrapper, 'Enter')
    expect(wrapper.emitted('input')).toBeFalsy()
    expect(wrapper.emitted('insert-reject')?.[0]).toEqual(['duplicate'])
    wrapper.destroy()
  })

  it('allowDuplicate 允许重复标签', async () => {
    const wrapper = mountInputTag({ value: ['水墨'], allowDuplicate: true })
    const input = wrapper.find('.lh-input-tag__input')
    await input.setValue('水墨')
    await keydown(wrapper, 'Enter')
    expect(wrapper.emitted('input')?.[0]).toEqual([['水墨', '水墨']])
    wrapper.destroy()
  })

  it('max 达上限后拦截插入（insert-reject: max）', async () => {
    const wrapper = mountInputTag({ value: ['甲'], max: 1 })
    const input = wrapper.find('.lh-input-tag__input')
    await input.setValue('乙')
    await keydown(wrapper, 'Enter')
    expect(wrapper.emitted('input')).toBeFalsy()
    expect(wrapper.emitted('insert-reject')?.[0]).toEqual(['max'])
    wrapper.destroy()
  })

  it('trigger=space / comma 按各自键提交', async () => {
    const spaceWrapper = mountInputTag({ trigger: 'space' })
    await spaceWrapper.find('.lh-input-tag__input').setValue('标签一')
    await keydown(spaceWrapper, ' ')
    expect(spaceWrapper.emitted('input')?.[0]).toEqual([['标签一']])
    spaceWrapper.destroy()

    const commaWrapper = mountInputTag({ trigger: 'comma' })
    await commaWrapper.find('.lh-input-tag__input').setValue('标签二')
    await keydown(commaWrapper, ',')
    expect(commaWrapper.emitted('input')?.[0]).toEqual([['标签二']])
    commaWrapper.destroy()
  })

  it('Backspace 在输入框为空时删除最后一个标签', async () => {
    const wrapper = mountInputTag({ value: ['甲', '乙'] })
    // 先让输入框聚焦态有值 → 不删标签
    await wrapper.find('.lh-input-tag__input').setValue('丙')
    await keydown(wrapper, 'Backspace')
    expect(wrapper.emitted('input')).toBeFalsy()
    // 清空输入框 → Backspace 删尾
    await wrapper.find('.lh-input-tag__input').setValue('')
    await keydown(wrapper, 'Backspace')
    expect(wrapper.emitted('input')?.[0]).toEqual([['甲']])
    wrapper.destroy()
  })

  it('点 × 删除指定标签', async () => {
    const wrapper = mountInputTag({ value: ['甲', '乙'] })
    await wrapper.findAll('.lh-input-tag__tag-close').at(0)!.trigger('click')
    expect(wrapper.emitted('input')?.[0]).toEqual([['乙']])
    wrapper.destroy()
  })

  it('disabled：不渲染删除按钮、输入框禁用、键盘事件无效', async () => {
    const wrapper = mountInputTag({ value: ['甲'], disabled: true })
    expect(wrapper.find('.lh-input-tag__tag-close').exists()).toBe(false)
    expect(wrapper.find('.lh-input-tag__input').attributes('disabled')).toBeTruthy()
    await wrapper.find('.lh-input-tag__input').setValue('乙')
    await keydown(wrapper, 'Enter')
    expect(wrapper.emitted('input')).toBeFalsy()
    expect(wrapper.classes()).toContain('lh-input-tag--disabled')
    wrapper.destroy()
  })

  it('readonly：不渲染输入框、无删除按钮、不响应键盘', async () => {
    const wrapper = mountInputTag({ value: ['甲'], readonly: true })
    expect(wrapper.find('.lh-input-tag__input').exists()).toBe(false)
    expect(wrapper.find('.lh-input-tag__tag-close').exists()).toBe(false)
    expect(wrapper.classes()).toContain('lh-input-tag--readonly')
    wrapper.destroy()
  })
})
