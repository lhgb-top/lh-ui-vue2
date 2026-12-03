---
'@lh-ui/vue2': minor
---

# 新增 Autocomplete / Link / Text 三组件（vue2 追平 plus 全量 66 组件）

- **Autocomplete 自动补全**：输入即过滤建议输入框，combobox/listbox 语义
  （aria-expanded / aria-controls / aria-activedescendant），方向键循环跳过禁用项、
  Enter 选中回填、ESC 收起；下拉走 body host + useLhPopper 定位（2.7 无 Teleport 红线
  适配），过滤 / id / aria 全部消费 `@lh-ui/share/core/autocomplete`
- **Link 链接**：六语义色 + 三档下划线形态，禁用渲染为 `span`（不渲染 href、
  `aria-disabled` + `role="link"`），current 输出 `aria-current`；单根红线用动态根元素
  `<component :is>` 承接 a/span 双形态
- **Text 文本**：八档级别（h1~h6 / p / caption，caption 渲染 span）+ 语义色 +
  布尔修饰，ellipsis 单行 / 多行（1~10 clamp + 内联 line-clamp），copyable 复制按钮
  （jsdom / 剪贴板不可用静默降级仍抛 copy 事件），自定义 tag 覆盖渲染标签
- 三组件均附 demo（DEMOS 注册表唯一真源）、docs 页与九语言侧边栏条目、组件 spec
