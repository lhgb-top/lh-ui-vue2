# Autocomplete 自动补全

输入即过滤的建议输入框。输入框承担 combobox 语义、下拉为 listbox，选中后 label 回填；完整键盘导航（方向键 / Enter / ESC）。默认下拉挂载到 body（fixed 定位跟随输入框）。

<DemoBlock name="autocomplete" title="自动补全" :height="320">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <div class="demo-row" style="gap: 12px; flex-wrap: wrap">
      <LhAutocomplete
        v-model="value"
        :options="options"
        placeholder="输入关键词（默认含匹配即展示）"
        @select="onSelect"
      />
      <LhAutocomplete v-model="value" :options="options" disabled />
    </div>
    <div class="demo-row" style="gap: 12px; flex-wrap: wrap">
      <LhAutocomplete v-model="emptyValue" :options="[]">
        <template #empty>
          <span class="demo-note">插槽 empty：暂无匹配题材</span>
        </template>
      </LhAutocomplete>
      <LhAutocomplete
        v-model="readonlyValue"
        :options="options"
        :open-on-focus="false"
        placeholder="聚焦不展开，输入后才过滤"
      />
    </div>
    <p class="demo-note">当前值：{{ value || '（未输入）' }}{{ selected }}</p>
  </div>
</template>

<script>
export default {
  data: () => ({
    value: '',
    selected: '',
    emptyValue: '',
    readonlyValue: '',
    options: [
      { label: '水墨' },
      { label: '宣纸' },
      { label: '印章' },
      { label: '留白' },
      { label: '工笔（禁用）', disabled: true },
    ],
  }),
  methods: {
    onSelect(value) {
      this.selected = `，已选：${value}`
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
| v-model / modelValue | 输入值（受控双绑，Vue2 走 `modelValue` prop + `input` 事件） | `string` | `''` |
| options | 建议选项（label 为展示与回填文案，value 为提交值，缺省与 label 相同） | `LhAutocompleteOption[]` | `[]` |
| caseSensitive | 大小写敏感匹配 | `boolean` | `false` |
| trim | 去除查询串首尾空白后再匹配 | `boolean` | `true` |
| placeholder | 占位提示 | `string` | `''` |
| disabled | 禁用 | `boolean` | `false` |
| openOnFocus | 聚焦时直接展开建议面板 | `boolean` | `true` |
| ariaLabel | 无障碍名称（未传时取语言包 autocomplete.label） | `string` | — |
| sx | sx 快速布局 | — | — |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| input | v-model 双绑事件（选中/输入时触发） | `(value: string)` |
| change | 值变化时触发 | `(value: string)` |
| select | 选中某个建议项 | `(value: string \| number, option: LhAutocompleteOption)` |

## Slots

| 名称 | 说明 |
| --- | --- |
| empty | 无匹配数据时的自定义内容（默认走语言包 autocomplete.noMatch） |

## 方法（ref）

| 方法 | 说明 |
| --- | --- |
| open() | 展开建议面板 |
| close() | 收起面板 |

## 无障碍

- 输入框 `role="combobox"` + `aria-expanded` / `aria-controls` / `aria-activedescendant`（APG combobox pattern，与 Select 同构）
- 选项 `role="option"` + `aria-selected`，禁用项 `aria-disabled="true"`
