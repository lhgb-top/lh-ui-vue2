import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import LhResult from '../../src/components/result'

describe('LhResult', () => {
  it('默认 info 状态：类名、role 与默认图标', () => {
    const wrapper = mount(LhResult)
    expect(wrapper.classes()).toContain('lh-result')
    expect(wrapper.classes()).toContain('lh-result--info')
    expect(wrapper.attributes('role')).toBe('status')
    expect(wrapper.find('.lh-result__icon').exists()).toBe(true)
    wrapper.destroy()
  })

  it('四种状态类名与对应默认图标', () => {
    const cases: Array<[string, string]> = [
      ['success', 'check'],
      ['warning', 'warning'],
      ['error', 'error'],
      ['info', 'info'],
    ]
    for (const [status, icon] of cases) {
      const wrapper = mount(LhResult, { propsData: { status } })
      expect(wrapper.classes()).toContain(`lh-result--${status}`)
      expect(wrapper.find('.lh-result__icon .lh-icon').classes()).toContain(`lh-icon--${icon}`)
      wrapper.destroy()
    }
  })

  it('自定义图标名覆盖状态默认图标', () => {
    const wrapper = mount(LhResult, { propsData: { status: 'success', icon: 'refresh' } })
    expect(wrapper.find('.lh-result__icon .lh-icon').classes()).toContain('lh-icon--refresh')
    wrapper.destroy()
  })

  it('渲染标题与副标题（props）', () => {
    const wrapper = mount(LhResult, {
      propsData: { title: '操作成功', subtitle: '预计两小时内到账' },
    })
    expect(wrapper.find('.lh-result__title').text()).toBe('操作成功')
    expect(wrapper.find('.lh-result__subtitle').text()).toBe('预计两小时内到账')
    wrapper.destroy()
  })

  it('未传标题时不渲染标题节点', () => {
    const wrapper = mount(LhResult)
    expect(wrapper.find('.lh-result__title').exists()).toBe(false)
    expect(wrapper.find('.lh-result__subtitle').exists()).toBe(false)
    wrapper.destroy()
  })

  it('title / subtitle / icon / extra 插槽优先于 props', () => {
    const wrapper = mount(LhResult, {
      propsData: { title: '被覆盖' },
      slots: {
        title: '<b>插槽标题</b>',
        subtitle: '<span>插槽副标题</span>',
        icon: '<i class="custom-icon"></i>',
        extra: '<button>返回</button>',
      },
    })
    expect(wrapper.find('.lh-result__title').text()).toBe('插槽标题')
    expect(wrapper.find('.lh-result__subtitle').text()).toBe('插槽副标题')
    expect(wrapper.find('.lh-result__icon .custom-icon').exists()).toBe(true)
    expect(wrapper.find('.lh-result__extra button').text()).toBe('返回')
    wrapper.destroy()
  })

  it('无 extra 插槽时不渲染操作区', () => {
    const wrapper = mount(LhResult, { propsData: { title: '标题' } })
    expect(wrapper.find('.lh-result__extra').exists()).toBe(false)
    wrapper.destroy()
  })

  it('非法 status 被 composable 守卫收敛回 info（validator 仅警告）', () => {
    const wrapper = mount(LhResult, { propsData: { status: 'unknown' } })
    // Vue2 validator 失败只警告不拒绝值；composable 的 isValidResultStatus 兜底
    expect(wrapper.classes()).toContain('lh-result--info')
    wrapper.destroy()
  })
})
