# Result 结果页

用于反馈操作结果的页面级组件。支持 success / warning / info / error 四种状态，各自配图标与主题配色，可传标题、副标题与「extra」操作区。

<DemoBlock name="result" title="结果页" :height="420">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col">
    <div class="demo-row" style="gap: 24px; align-items: flex-start; flex-wrap: wrap">
      <LhResult status="success" title="提交成功" subtitle="预计两小时内完成审核" />
      <LhResult status="warning" title="注意" subtitle="当前余额不足，请先充值" />
      <LhResult status="error" title="提交失败" subtitle="网络异常，请稍后重试">
        <template #extra>
          <LhButton type="primary" @click="retry">重试</LhButton>
        </template>
      </LhResult>
      <LhResult status="info" title="提示" subtitle="完善资料后可申请认证" />
    </div>
    <p class="demo-note">四种状态（success/warning/info/error）与 extra 操作区插槽。</p>
  </div>
</template>

<script>
export default {
  methods: {
    retry() {
      alert('演示：触发重试')
    },
  },
}
</script>
```
<!-- gen-demo-code:end -->

</DemoBlock>

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| status | 结果状态（决定图标与配色） | `'success' \| 'warning' \| 'info' \| 'error'` | `'info'` |
| title | 标题 | `string` | — |
| subtitle | 副标题描述 | `string` | — |
| icon | 自定义图标名（覆盖状态默认图标，如 `'refresh'`） | `string` | — |
| sx | sx 快速布局属性 | — | — |

## Slots

| 插槽 | 说明 |
| --- | --- |
| icon | 自定义视觉区（替代图标） |
| title | 标题内容（优先于 title prop） |
| subtitle | 副标题内容（优先于 subtitle prop） |
| extra | 标题下方的操作区（如「返回」按钮） |

## 无障碍

根元素带 `role="status"`，图标区 `aria-hidden="true"`，可被读屏器作为结果状态通告。

## 示例

```vue
<template>
  <LhResult status="success" title="提交成功" subtitle="预计两小时内完成审核">
    <template #extra>
      <LhButton type="primary" @click="back">返回</LhButton>
    </template>
  </LhResult>
</template>
```
