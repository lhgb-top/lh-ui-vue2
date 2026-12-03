import { describe, it, expect } from 'vitest'

/**
 * 本测试已并入 tests/components/color-picker.spec.ts
 * （用例「destroy 后 body 无残留 panel（host 移除防泄漏，覆盖原 cp-leak 回归）」）。
 *
 * 文件保留为标记：工具守卫拦截了 bash 删除操作，请手动删除本文件。
 */
describe.skip('cp-leak 已并入 color-picker.spec.ts（待人工删除本文件）', () => {
  it('placeholder', () => {
    expect(true).toBe(true)
  })
})
