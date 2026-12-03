import { describe, expect, it } from 'vitest'
import { mountComp as mount } from '../helpers'
import LhAutocomplete from '../../src/components/autocomplete'

const OPTIONS = [
  { label: '水墨' },
  { label: '宣纸' },
  { label: '印章（禁用）', disabled: true },
  { label: '留白' },
]

describe('LhAutocomplete', () => {
  it('渲染输入框与默认 aria 标签', () => {
    const wrapper = mount(LhAutocomplete, { propsData: { options: OPTIONS } })
    const input = wrapper.find('.lh-autocomplete__inner')
    expect(input.exists()).toBe(true)
    expect(input.attributes('role')).toBe('combobox')
    expect(input.attributes('aria-haspopup')).toBe('listbox')
    expect(input.attributes('aria-expanded')).toBe('false')
    expect(input.attributes('aria-label')).toBeTruthy()
    expect(wrapper.find('.lh-autocomplete').classes()).not.toContain(
      'lh-autocomplete--disabled',
    )
    wrapper.destroy()
  })

  it('输入即过滤并展开面板（aria-expanded 走字符串）', async () => {
    const wrapper = mount(LhAutocomplete, {
      propsData: { options: OPTIONS },
      attachToDocument: true,
    })
    const input = wrapper.find('.lh-autocomplete__inner')
    await input.setValue('水')
    expect(input.attributes('aria-expanded')).toBe('true')
    const options = wrapper.findAll('[role="option"]')
    expect(options).toHaveLength(1)
    expect(options.at(0)!.text()).toBe('水墨')
    wrapper.destroy()
  })

  it('空查询展示全部选项；含禁用项（保留渲染，样式置灰）', async () => {
    const wrapper = mount(LhAutocomplete, {
      propsData: { options: OPTIONS },
      attachToDocument: true,
    })
    await wrapper.find('.lh-autocomplete__inner').setValue('')
    const options = wrapper.findAll('[role="option"]')
    expect(options).toHaveLength(OPTIONS.length)
    expect(options.at(2)!.attributes('aria-disabled')).toBe('true')
    wrapper.destroy()
  })

  it('键盘 ArrowDown 循环高亮并跳过禁用项，Enter 选中回填', async () => {
    const wrapper = mount(LhAutocomplete, {
      propsData: { options: OPTIONS },
      attachToDocument: true,
    })
    const input = wrapper.find('.lh-autocomplete__inner')
    await input.trigger('keydown', { key: 'ArrowDown' }) // 首按仅展开（高亮 -1，plus 同款语义）
    await input.trigger('keydown', { key: 'ArrowDown' }) // 高亮第 0 项
    await input.trigger('keydown', { key: 'ArrowDown' }) // 高亮第 1 项
    await input.trigger('keydown', { key: 'ArrowDown' }) // 跳过禁用第 2 项 → 高亮第 3 项
    expect(wrapper.find('.lh-autocomplete__option--highlighted').text()).toBe('留白')
    await input.trigger('keydown', { key: 'Enter' })
    const emitted = wrapper.emitted()
    expect(emitted.input?.[0]).toEqual(['留白'])
    expect(emitted.change?.[0]).toEqual(['留白'])
    // select 事件第二个参数是原选项
    const selectEmitted = wrapper.emitted('select')
    expect((selectEmitted as unknown[][])[0][0]).toBe('留白')
    // 选中后面板收起且输入框回填
    expect(input.attributes('aria-expanded')).toBe('false')
    expect((input.element as HTMLInputElement).value).toBe('留白')
    wrapper.destroy()
  })

  it('Escape 关闭面板；ArrowUp 反向循环', async () => {
    const wrapper = mount(LhAutocomplete, {
      propsData: { options: OPTIONS },
      attachToDocument: true,
    })
    const input = wrapper.find('.lh-autocomplete__inner')
    await input.trigger('keydown', { key: 'ArrowDown' }) // 首按仅展开（高亮 -1）
    await input.trigger('keydown', { key: 'ArrowDown' }) // 高亮第 0 项
    await input.trigger('keydown', { key: 'ArrowUp' }) // 反向 → 跳过禁用第 2 项回绕到末位可用项（3）
    expect(wrapper.find('.lh-autocomplete__option--highlighted').text()).toBe('留白')
    await input.trigger('keydown', { key: 'Escape' })
    expect(input.attributes('aria-expanded')).toBe('false')
    wrapper.destroy()
  })

  it('点击选项触发选中；点击禁用项不选中', async () => {
    const wrapper = mount(LhAutocomplete, {
      propsData: { options: OPTIONS },
      attachToDocument: true,
    })
    await wrapper.find('.lh-autocomplete__inner').setValue('')
    const options = wrapper.findAll('[role="option"]')
    await options.at(2)!.trigger('click') // 禁用项
    expect(wrapper.emitted('select')).toBeUndefined()
    await options.at(0)!.trigger('click') // 水墨
    const selectEmitted = wrapper.emitted('select')
    expect(selectEmitted).toHaveLength(1)
    expect((selectEmitted as unknown[][])[0][0]).toBe('水墨')
    wrapper.destroy()
  })

  it('openOnFocus=false 时聚焦不展开，输入仍会展开', async () => {
    const wrapper = mount(LhAutocomplete, {
      propsData: { options: OPTIONS, openOnFocus: false },
      attachToDocument: true,
    })
    const input = wrapper.find('.lh-autocomplete__inner')
    await input.trigger('focus')
    expect(input.attributes('aria-expanded')).toBe('false')
    await input.setValue('宣')
    expect(input.attributes('aria-expanded')).toBe('true')
    expect(wrapper.findAll('[role="option"]')).toHaveLength(1)
    wrapper.destroy()
  })

  it('无匹配时渲染 empty 插槽', async () => {
    const wrapper = mount(LhAutocomplete, {
      propsData: { options: OPTIONS },
      slots: { empty: '<span class="empty-slot">暂无匹配</span>' },
      attachToDocument: true,
    })
    await wrapper.find('.lh-autocomplete__inner').setValue('不存在的词')
    expect(wrapper.find('.empty-slot').exists()).toBe(true)
    expect(wrapper.find('.lh-autocomplete__empty').exists()).toBe(true)
    wrapper.destroy()
  })

  it('disabled 时输入框禁用、不展开面板', async () => {
    const wrapper = mount(LhAutocomplete, {
      propsData: { options: OPTIONS, disabled: true },
    })
    const input = wrapper.find('.lh-autocomplete__inner')
    expect(input.attributes('disabled')).toBe('disabled')
    expect(wrapper.find('.lh-autocomplete').classes()).toContain('lh-autocomplete--disabled')
    await input.trigger('keydown', { key: 'ArrowDown' })
    expect(input.attributes('aria-expanded')).toBe('false')
    wrapper.destroy()
  })

  it('外部 mousedown 收起面板；点 teleported 下拉内部不收起', async () => {
    const wrapper = mount(LhAutocomplete, {
      propsData: { options: OPTIONS },
      attachToDocument: true,
    })
    const input = wrapper.find('.lh-autocomplete__inner')
    await input.setValue('水')
    expect(input.attributes('aria-expanded')).toBe('true')
    // dropdown host 已移到 body，点击其内部不收起
    // dropdown host 已移到 body，点击下拉列表（listbox）内部不收起
    const listbox = document.querySelector('[role="listbox"]') as HTMLElement
    expect(listbox).toBeTruthy()
    listbox.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
    await wrapper.vm.$nextTick()
    expect(input.attributes('aria-expanded')).toBe('true')
    // 点击外部收起（Vue2 响应式异步渲染，断言前等 nextTick）
    document.body.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
    await wrapper.vm.$nextTick()
    expect(input.attributes('aria-expanded')).toBe('false')
    wrapper.destroy()
  })

  it('v-model 外部回写同步输入框（受控模式）', async () => {
    const wrapper = mount(LhAutocomplete, {
      propsData: { options: OPTIONS, modelValue: '水墨' },
    })
    const input = wrapper.find('.lh-autocomplete__inner')
    expect((input.element as HTMLInputElement).value).toBe('水墨')
    await wrapper.setProps({ modelValue: '宣纸' })
    expect((input.element as HTMLInputElement).value).toBe('宣纸')
    wrapper.destroy()
  })
})
