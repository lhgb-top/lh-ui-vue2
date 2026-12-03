# @lh-ui/vue2

## 1.1.0

### Minor Changes

- a1e7f15: # 新增 Autocomplete / Link / Text 三组件（vue2 追平 plus 全量 66 组件）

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

- a1e7f15: 新增批次 4 新组件族五件：Navbar / Tabbar / ActionSheet / NoticeBar / Barcode

  - **Navbar 顶部导航栏**：title/leftText+leftIcon/rightText+rightIcon、bordered（默认 true）、
    fixed + placeholder 占位防塌陷（placeholder 默认跟随 fixed）、left/right/title 三具名槽；
    点击左右按钮抛 `left-click` / `right-click`；无障碍 nav role + 纯图标按钮文案兜底
    （`ariaLabels.back`）。存在性判定 / 类名 / 标签全部消费 `@lh-ui/share/core/navbar`
  - **Tabbar 底部标签栏**：受控 `modelValue`（`.sync` / `v-model` 双绑）+ `items`
    （text / icon / activeIcon / dot / badge / disabled），角标格式化（`'dot'` / `'99+'` /
    数字 / 不渲染，badge 优先于 dot），激活下标越界钳制，`select` + `update:modelValue`
    双事件、禁用项与重复点击静默；`fixed` / `placeholder` / `safeAreaInsetBottom` 三布局
    开关，占位高度按实测量渲染。纯逻辑消费 `@lh-ui/share/core/tabbar`
  - **ActionSheet 动作面板**：受控 `modelValue`，`items`（name / subname / disabled /
    color / group）按相邻 group 分组（组间分隔线）、禁用项不触发、`color: 'danger'` 危险态；
    `title` / `cancelText`（空串隐藏，默认本地化「取消」）、`closeOnClickMask`、
    `safeAreaInsetBottom`；显隐与弹层栈复用本仓 overlay 体系（`useLhOverlayStack` +
    share scroll-lock 引用计数，同 Dialog），Esc 恒可关闭且仅栈顶响应，Vue2 无 Teleport
    host 挂 body。核心纯逻辑消费 `@lh-ui/share/core/action-sheet`
  - **NoticeBar 公告栏**：跑马灯播报，滚动几何（`shouldRollNotice` / `noticeRollDurationMs` /
    `noticeLoopText`）全部消费 `@lh-ui/share/core/notice-bar` 纯函数，渲染层 WAAPI（CSS
    animation 等价无缝循环）优先 + rAF 兜底双驱动；`\n` 分隔多行逐条轮播、mode=none 静止、
    speed / delay 透传、closeable 关闭抛 `close`、`replay()` 暴露方法抛 `replay` 并复位
  - **Barcode 条形码**：CODE128（A/B/C 子集自动择优 + mod 103 校验位）与 EAN-13（12 位补
    校验位 / 13 位校验，690123456789 → 2），模块位 → SVG path 渲染（与 qrcode 同口径：
    viewBox `0 0 modules 1` + preserveAspectRatio 拉高）、height / margin / color / bgColor /
    showText 透传；非法输入（CODE128 非 ASCII / EAN13 校验失败）`console.warn` 兜底降级空态
  - 五件均附 `tests/components/<name>.spec.ts`（合计 70+ 用例）、`dev/demos` 注册表五项与
    5174 沙箱页（`dev/<name>.html`）；`lhComponents` 注册表同步登记

- a1e7f15: 新增 Carousel 轮播组件（新组件族批次 1）：触摸拖拽（位移 / 速度双阈值）、自动轮播
  （hover 与拖拽期间暂停）、循环回绕与边界钳制两种模式、dots 指示器（bottom / overlay）
  与桌面箭头；方向键 ←/→ 翻页。页序数学在 `@lh-ui/share/core/carousel`；箭头文案键
  `carousel.prev / carousel.next` 已随 share 十语言包补齐。模板遵守 2.7 红线
  （动态组件单根、aria 字符串化）。
- a1e7f15: # 新增 Chart 统计图组件

  零三方依赖的纯 SVG 统计图（`type: 'bar' | 'line' | 'area' | 'pie' | 'donut'`），
  几何与命中检测消费 `@lh-ui/share/core/chart`，样式来自 share `styles/chart`：

  - **柱状图**：多系列分组并排（`stack` 切类目单柱堆叠），正负值锚 0 基线，nice 刻度
  - **折线图**：`smooth` 单调三次贝塞尔防过冲；多系列叠加，数据点聚焦可达
  - **面积图**：填充带向 0 基线闭合（`stack` 逐层堆叠），顶线复用折线渲染
  - **饼图 / 环形图**：donut 内半径 0.6；单扇区 100% 退化为整圆路径
  - **悬浮提示**：pointermove 命中检测 + 键盘 focus 双通道，画布顶部自动翻转
  - **图例**：点击隐藏系列（调色板位置不漂移）；pie / donut 的图例为扇区静态色板
  - **性能**：固定逻辑画布 + viewBox 矢量缩放，零 ResizeObserver / resize 监听；
    几何全 computed，仅 props / 图例态变化重算；入场动画纯 CSS 关键帧
  - **主题**：调色板 / 网格 / 坐标轴 / 提示层全走 `--lh-chart-*` 令牌，暗色零适配
  - **无障碍**：`role="img"` + 可达名称、视觉隐藏原始数据表、图例 `button` +
    `aria-pressed`、`prefers-reduced-motion` 兜底
  - **兜底**：空数据空态占位（`empty` 插槽 / `emptyText` / 十语言文案）；
    `labels` 缺失按序号兜底；非法 `type` 收敛回 `bar`

- a1e7f15: 新增 `LhCircleProgress` 进度环组件（新组件族批次 2）：

  - **能力**：`modelValue`（0-100 受控，越界由 share core 钳制）、`size` /
    `strokeWidth` 尺寸换算、`color` 单色或渐变色数组（≥2 项渲染
    `defs > linearGradient`，同页多实例 id 唯一）、`trackColor` 轨道色、
    `clockwise=false` svg 追加 `scaleX(-1)` 翻转扫描方向、`startAngle`
    （0 = 12 点钟、顺时针为正）经 `getCircleRotation` 换算为 svg rotate、
    `linecap` 端点形状、`showText=false` 根加 `--no-text` 修饰
  - **文案**：默认取整百分号（`formatCircleText`），`format` 自定义
    （入参为钳制后的百分比），默认插槽覆盖整段文案
  - **无障碍**：`getCircleProgressAria` 注入 `role="progressbar"` +
    `aria-valuemin/max/now`（已钳制）+ `label` 可达名称
  - **架构**：纯受控、无内部态、无事件；环几何 / 颜色 / 文案换算全部消费
    `@lh-ui/share/core/circle-progress` 纯逻辑（composable + SFC 胶水）；
    dev 沙箱 demo、docs 页（九语侧边栏标签）同步登记；单测 16 例

- 26446bd: # 新增 ColorPicker 颜色选择组件

  - 面板：饱和度 / 明度板（水平 s、垂直 v）、色相滑杆、透明度滑杆（`showAlpha` 可关）、hex / rgb 输入、预设色板（`predefine`，点击后自动关闭）
  - Props：`v-model` / `format`（hex 或 rgb，hex 下 a<1 输出 8 位）/ `size` / `disabled` / `showAlpha` / `predefine` / `teleportTarget` / `sx`
  - Events：`input` / `change`（面板拖动实时提交）
  - 纯颜色数学（解析 / HSV↔RGB / 格式化 / 钳制）消费 `@lh-ui/share/core/color-picker`，样式来自 share `styles/color-picker`
  - 精度约定：hex 输入与预设色按解析值精确提交；滑杆路径经 HSV 中间态存在 1 位量化损耗（core 语义）
  - 无障碍：触发器 `role="button"` + `aria-haspopup="dialog"`，面板 `role="dialog"`，滑杆 `role="slider"`；Enter / 空格打开，Escape 关闭

- a1e7f15: 新增 Countdown 倒计时组件（新组件族批次 3 打样）：墙钟差值驱动（后台切换不漂移），
  受控直显（`modelValue` prop + `input` 事件，Vue2 自定义 model）与非受控自走
  （time + autoStart）双模式；格式化令牌 `DD/HH/mm/ss/S`；pause/start/reset 句柄；
  纯逻辑在 `@lh-ui/share/core/countdown`，样式来自 share `styles/countdown`。
  模板逐段渲染遵守 2.7 红线（`<template v-for>` 不挂 key，key 落真实子元素）。
- a1e7f15: 新增 `LhEllipsis` 文本省略组件（新组件族批次 2）：

  - **能力**：多行 CSS `line-clamp`（行数经 `--lh-ellipsis-rows` CSS
    变量驱动）、`middle` 中间省略走 JS 截断（首尾 8 字符 + 中段省略号）、
    `expandable` 展开 / 收起 action（受控 v-model 与非受控双形态）、
    自定义 actionText、Enter / Space 键盘操作、`aria-expanded` 同步
  - 截断换算与展开态判定消费 `@lh-ui/share/core/ellipsis` 纯逻辑
    （composable + SFC 胶水）；dev 沙箱 demo、docs 页（八语侧边栏标签）
    同步登记；单测 9 例

- a1e7f15: 新增 `LhFloatingPanel` 悬浮面板组件（新组件族批次 3）：

  - **能力**：fixed 底部悬浮面板，`anchors` 吸附高度数组（数值 px 或
    `'40%'` 视口百分比，默认 `[60, '40%']`，内部升序去重换算）、
    `modelValue` 档位下标受控（未传默认最高档）、`contentDraggable`
    内容区可拖拽（默认 true，false 时仅头部把手）、`safeAreaInsetBottom`
    底部安全区留白（默认 true）、`disabled` 禁用拖拽
  - **拖拽吸附**：头部把手（或内容区）pointer 拖拽，`computeDragHeight`
    跟手（`--dragging` 修饰关闭高度过渡），松手 `resolveSnapIndex`
    吸附最近锚点并抛 `change` / `update:modelValue`；受控优先，
    外部 `modelValue` 推进覆盖内部档位
  - **事件**：`update:modelValue`（`.sync` 受控）、`change`（吸附档位变化）、
    `heightChange`（高度变化，拖拽跟手实时抛）
  - **插槽**：`header` 头部把手区（默认渲染 `__handle` 指示条，可自定义）、
    `default` 面板内容
  - **无障碍**：`role="region"` + `aria-label`（`getFloatingPanelAria`
    生成「悬浮面板 第 i/N 档」，`label` 可覆盖）
  - **架构**：锚点换算 / 吸附 / 钳制全部消费
    `@lh-ui/share/core/floating-panel` 纯逻辑（composable + SFC 胶水）；
    dev 沙箱 demo、docs 页（九语侧边栏标签）同步登记；单测 11 例

- a1e7f15: 新增 `LhHighlight` 文本高亮组件（新组件族批次 2）：

  - **能力**：关键词高亮（`keywords` 支持字符串与数组，大小写归一匹配、
    重叠词取最长匹配、转义正则元字符）、`caseSensitive` 大小写敏感开关、
    `highlightClass` / `highlightStyle` 透传到 `mark`、`maxLength` 截断追加
    省略号、整段无命中时根加 `--plain` 修饰
  - **插槽**：`highlight` 作用域插槽收到 `{ keyword, index, segment }`，
    自定义命中段内部渲染（外层始终保留 `mark` 语义与透传类名 / 样式）
  - **无障碍**：`aria-label` 由 `highlightLabel` 提供，未传取内容前 40 字符
    摘要；命中段使用浏览器原生 `<mark>` 语义
  - 切分与类名 / 摘要换算消费 `@lh-ui/share/core/highlight` 纯逻辑
    （composable + SFC 胶水）；dev 沙箱 demo、docs 页（九语侧边栏标签）
    同步登记；单测 13 例

- a1e7f15: 新增 ImagePreview 图片预览组件（新组件族批次 2）：全屏遮罩图片浏览，
  下标换算 / 缩放钳制 / 拖拽边界消费 `@lh-ui/share/core/image-preview`，
  样式来自 share `styles/image-preview`（BEM `lh-image-preview`）。

  - **受控下标**：`modelValue`（-1 / 不传 = 关闭），双绑走 `update:modelValue`
    （`.sync` 约定）；越界下标经 `resolveImagePreviewIndex` 归一（loop 取模回绕 /
    非 loop 钳制边界），翻页 / 打开抛 `change`，关闭抛 `close`
  - **翻页**：桌面 `__nav--prev/next` 按钮（边界且非循环时隐藏，`getPrevIndex` /
    `getNextIndex` 为 -1 即不渲染）、`loop` 循环模式、`showIndex` 下标指示
    （`getImagePreviewIndexText`「1 / 5」）
  - **手势子集**：原尺寸态水平滑动翻页（50px 阈值，右滑上一张 / 左滑下一张）、
    缩放态拖拽平移（`clampPan` 按尺寸度量钳制不露边缘）、滚轮缩放
    （`clampScale` 钳制到 `minZoom` / `maxZoom`，缩回最小档平移归零）
  - **键盘**：`←` / `→` 翻页、`Esc` 关闭（visible 时生效，document keydown，
    与 dialog 同口径）
  - **方法**：`open(index?)` / `close()` / `prev()` / `next()` 经 ref 暴露
  - **无障碍**：根 `role="dialog"` + `aria-modal` + `getImagePreviewAria`
    默认「图片预览 第 i / N 张」标签（`label` 可覆盖），翻页 / 关闭按钮均带
    `aria-label`
  - 弹层挂载遵循 2.7 无 Teleport 红线：host 根元素 mounted 时挂到 body
    （dialog 同口径）
  - 附 demo（DEMOS 注册表唯一真源）、docs 页与九语言侧边栏条目、组件 spec
    （21 个用例）

- a1e7f15: 新增 `LhIndexBar` 索引栏组件（新组件族批次 1 收尾件，三件套）：

  - **组件**：`LhIndexBar`（侧栏 + 内容滚动区）+ `LhIndexBarGroup`（锚点分组，
    prop `index`）+ `LhIndexBarItem`（普通条目，`disabled`）
  - **能力**：点击 / 触摸侧栏定位分组（scrollTo）、scroll-spy 激活联动、
    分组头吸顶（`sticky-offset-top` 计入偏移）、激活索引高亮
    （`highlight-color` 经 provide/inject 注入子件）、item 插槽、触摸提示气泡
  - scroll-spy 换算（`resolveActiveIndex`）与触摸换算（`hitIndexBar`）消费
    `@lh-ui/share/core/index-bar` 纯逻辑；本端只写 DOM 测量 + scrollTo 胶水
  - dev 沙箱 demo、docs 页（八语侧边栏标签）同步登记；单测 11 例
    （VTU v1 WrapperArray 口径 + jsdom 桩 getBoundingClientRect 模拟布局）

- 26446bd: # 新增 InputTag 标签输入组件

  - 输入文本按触发键（`enter` / `space` / `comma`）生成标签，支持 × 删除与 Backspace 删尾
  - Props：`v-model`（`value` + `input` 语义）/ `trigger` / `max` / `allowDuplicate` / `disabled` / `readonly` / `placeholder` / `sx`
  - Events：`input` / `change` / `insert-reject`（空串 / 重复 / 超上限的拦截原因，供 UI 层决定是否提示）
  - 纯逻辑消费 `@lh-ui/share/core/input-tag`（插入 / 删除 / 触发键判定 / 拦截原因），样式来自 share `styles/input-tag`

- a1e7f15: 新增 List 滚动列表组件（新组件族批次 1 第二件）：触底判定与状态机
  （idle → loading → finished / error，error 优先展示）全部消费
  `@lh-ui/share/core/list`；web 端自动探测最近可滚动祖先（无则 window），
  rAF 节流一帧一查，immediateCheck 默认开；loading 指示复用 spinner；
  error 底部重试入口回写 update:error 并重发 load；finished 文案走语言包
  `list.finished`（share 十语言同步新增）。附演示页（dev/demos + gen-demo-code）、
  docs 页 + 九语言 slug、组件 spec 与 registry 反向登记。

  另修 UMD 构建的 share 解析：umd 模式新增 resolveId 插件，家族布局下优先解析
  同级 share 仓 es 产物（存在性守卫，CI 单仓 clone 不启用）——已发布 npm 产物
  滞后于兄弟仓源码（新 core 模块未随版）时 UMD 全量打入会报 ENOENT，对齐家族
  「共享库本地链接」最高约束；esm / cjs 模式 share 保持 external 不受影响。

- a1e7f15: 新增 PullRefresh 下拉刷新组件（新组件族批次 1 第四件）：touch 手势状态机
  （pulling → loosing → loading → success），阻尼换算与顶判定全部消费
  `@lh-ui/share/core/pull-refresh` 纯逻辑；v-model 回写 + 成功提示自动复位；
  head 具名插槽（作用域 { state }）；文案走语言包 pullRefresh.*（十语言包已同步）；
  附 dev 沙箱 demo 页、docs 页（八语侧边栏标签）与单测 10 例。
- a1e7f15: 新增 Qrcode 二维码组件（新组件族批次 2 末件）：自研纯 JS 编码渲染 SVG，
  矩阵 / path 派生消费 `@lh-ui/share/core/qrcode`，样式来自 share
  `styles/qrcode`（BEM `lh-qrcode`）。

  - **编码链路**：`encodeQrcode(value, { level, version, margin })` → 矩阵 →
    `qrcodeToSvgPath` 合并 path（每深色模块一个 1×1 矩形，含静默区偏移）；
    UTF-8 字节模式、Reed-Solomon 纠错、掩码惩罚择优、格式 / 版本信息 BCH
    全部在 share 纯逻辑里（版本 1-40 全支持）
  - **Props**：`value`（默认 ''）、`level`（L/M/Q/H，默认 M）、`version`
    （0 = 自动选最小可容纳版本）、`margin`（默认 4）、`color` / `bgColor`、
    `size`（默认 120）
  - **视图**：根类 `lh-qrcode` + `role="img"` + `aria-label`（`label` 可覆盖
    默认「二维码」）；`<svg :viewBox="0 0 total total">`（total = size +
    2*margin），`bgColor` 渲染铺满 viewBox 的背景 rect，`width` / `height`
    = size px；矩阵与 path 由 computed 派生，无事件无插槽
  - **空态守卫**：空 value 或超容量 / 固定版本装不下（encodeQrcode 抛错）
    时 try/catch 降级为不渲染 svg，根加 `--empty` 修饰并 `console.warn`
    兜底（布局与无障碍语义保留）
  - **尺寸令牌联动**：size 写入根 CSS 变量 `--lh-qrcode-size` 供 share
    样式消费；`color` 未传走 `--lh-text-primary` 令牌兜底
  - 附 demo（DEMOS 注册表唯一真源）、docs 页与九语言侧边栏条目、组件 spec
    （16 个用例）

- 26446bd: # 新增 Result 结果页组件

  - 状态：success / warning / info / error（默认 info），各配图标与主题配色
  - Props：`status` / `title` / `subtitle` / `icon`（自定义图标名覆盖默认）/ `sx`
  - 插槽：`icon` / `title` / `subtitle` / `extra`（操作区），插槽优先于同名 prop
  - 纯逻辑消费 `@lh-ui/share/core/result`（状态类名、图标映射、合法性守卫），样式来自 share `styles/result`
  - 无障碍：根元素 `role="status"`，图标区 `aria-hidden="true"`

- a1e7f15: 新增 Search 搜索框组件（新组件族批次 1 第三件）：input 的搜索语义壳
  （形状 + 搜索键 + 取消），防抖触发 / 搜索键判定 / 类名与清除显隐全部消费
  `@lh-ui/share/core/search` 纯逻辑；附 docs 页（八语侧边栏标签）、dev
  沙箱 demo 页与单测。

  - **Props**：modelValue（v-model）/ placeholder / shape（round 默认、square）/
    clearable（默认 true）/ disabled / readonly / maxLength / cancelText /
    ariaLabel / sx
  - **Events**：update:modelValue（防抖合并回写）/ search（Enter 提交）/ cancel /
    clear / focus / blur
  - **Slots**：prefix（前缀区，默认搜索图标）

- a1e7f15: 新增 `LhSignature` 签名组件（新组件族批次 3）：

  - **能力**：canvas 2d 手写签名板，`penColor` 笔色（未传走 `--lh-text-primary`
    令牌兜底）、`lineWidth` 线宽（默认 3）、`backgroundColor` 背景填充、
    `guideline` 基准辅助线、`height` 画布高度（默认 200）、`eraser`
    橡皮擦模式（`destination-out` 擦除路径，根加 `--eraser` 修饰）、
    `disabled` 禁用绘制（根加 `--disabled` 修饰）
  - **绘制**：pointer 事件统一鼠标 / 触摸，经 `toSignaturePoint` 归一画布
    坐标（含位图 / css 比例换算），移动时 `drawSmoothSegment` 二次贝塞尔
    增量平滑；起笔落点圆点反馈，收笔按快照整幅重绘对齐口径
  - **事件**：`start`（起笔）/ `signing`（绘制中，参数 `{ x, y, t? }`）/
    `end`（收笔）
  - **方法（经 ref 调用）**：`toDataURL(type?, quality?)` 导出、`clear()`
    清空、`undo()` 撤销最后一笔（快照出栈 + 整幅重绘）、`isEmpty()` 判空
    （无笔迹时展示 `__placeholder` 占位文案）
  - **无障碍**：`role="img"` + `aria-label`（`label` 可覆盖默认「签名」）
  - **架构**：笔迹平滑 / 去抖 / 快照 / 重绘全部消费
    `@lh-ui/share/core/signature` 纯逻辑（composable + SFC 胶水）；
    dev 沙箱 demo、docs 页（九语侧边栏标签）同步登记；单测 13 例

- a1e7f15: 新增 `LhWatermark` 水印组件（新组件族批次 2 首件）：

  - **能力**：文字水印（多行 `\n` 分隔）/ 图片水印（image 优先于 content）、
    单元 tile canvas 离屏生成 dataURL 背景图平铺、`gapX/gapY` 平铺换算
    （gapY 未传取 gapX）、`rotate` 旋转、`opacity` 不透明度、`zIndex` 层级、
    `fullscreen` 全屏覆盖、`disabled` 关闭、H5 端 MutationObserver 防篡改自愈
    （样式被改写回，重入守卫防循环）
  - tile 平铺换算（`computeWatermarkTile`）与渲染判定消费
    `@lh-ui/share/core/watermark` 纯逻辑；本端为 composable + SFC 胶水
  - dev 沙箱 demo、docs 页（八语侧边栏标签）同步登记；单测 10 例

- e1da94f: # Input 新增 labelPosition / labelWidth，Form labelPosition 支持 bottom

  - Input 新增 `labelPosition`（默认 `'float'`）：`float` 浮动标签（聚焦或有值时浮到控件左上缺口缩小，有值失焦不回落）、`top` / `bottom` 静态上下、`left` / `right` 与控件同行内联（label 在控件左 / 右侧）
  - Input 新增 `labelWidth`（`string | number`），仅为 `left` / `right` 位置的标签定宽（数字按 px，字符串原样）
  - Form 的 `labelPosition` 扩为 `'left' | 'right' | 'top' | 'bottom'`：`left` / `right` 沿 Element Plus 口径为控件左侧标签的文字对齐方向而非标签位置，新增 `bottom` 表示标签在控件下方
  - 文档（input / form）补五档标签位置说明与示例，九语言同步

### Patch Changes

- 16d1926: # 对齐家族发包元数据

  - `publishConfig` 补 `registry: https://registry.npmjs.org/`，锁定公共注册表
  - `repository` / `bugs` 修正为家族组织 `lhgb-top`（原误写 `lh-ui`）

- b145e9d: 文档站页脚接入家族统一备案/版权方案（机制见家族 docs/备案资源同步方案.md）：

  - 页脚新增备案行（中文界面展示「版权 | 宁ICP备2024006574号 | [公安图标]苏公网安备32040002010537」，非中文仅版权），数据由工作区根 `scripts/sync-beian.mjs` 从 `lh-feng-mo-workspace` 真源同步到 `docs/.beian/beian.json`，结束年份动态取当前年。
  - 站点差异化入口 `docs/.beian/beian.local.json`（深合并，未覆盖项继续随真源）。首页页脚由计算属性接管，九份 index.md frontmatter 的死 copyright 键已清理。

- a1e7f15: 补齐 17 个组件页的九语言译本（文档站九语言内容完整里程碑）：
  - docs/{en,zh-TW,ja,ko,es,ar,fr,ru}/components/ 下的
    autocomplete / carousel / circle-progress / countdown / ellipsis /
    floating-panel / highlight / image-preview / index-bar / link / list /
    pull-refresh / qrcode / search / signature / text / watermark
    共 136 页，按 docs/i18n/glossary.md 术语表与既有译本文风翻译；
  - 格式串字面量 `DD天HH:mm:ss.S` 及渲染结果保持原样（与 android/harmony/
    uniapp 既有英文译本约定一致，属代码块不译范畴）；
  - 至此 79 个组件页在九语言下全部齐备，语言切换不再触发回退/404 兜底。
- b145e9d: 文档站搜索结果图标（favicon）与社交分享图补齐（家族统一整改，机制见家族 docs/SEO提交与曝光指南.md「搜索结果图标」一节）：

  - 品牌图标统一为家族 logo（靛蓝印章 + lh 字标，源 lh-ui-plus/docs/public/logo.svg），栅格化产物（favicon.ico 16/32/48、apple-touch-icon 180、og.png 512）分发到本站静态目录。
  - head 补齐 icon 声明：SVG 主链接 + ICO fallback（供 Bing/Google 等搜索引擎与老浏览器）+ apple-touch-icon；社交卡片补 og:image / twitter:image。

- b145e9d: 文档站语言切换体验改进：

  - 语言切换是「同一页换语言」而非新页面：VuePress 全局路由守卫识别 locale 前缀跨段跳转（`/guide/x` ↔ `/ko/guide/x` 等），`next(false)` + `router.replace(to.fullPath)`，保持 SPA 无刷新、不留历史条目，back 直达切换前页面；`replacing` 标志防 replace 自身重入，初始路由（from 为 VueRouter START）不触发，SSR 与首次进入安全。
  - `buildSiteLocales()` 加内容门禁：目标语言内容目录 `docs/<key>/` 尚不存在时跳过该语言（切换器不展示空内容语言，避免点到无翻译的语言），目录出现后守卫自动失效，无需手工撤销。

- df9dcb4: 文档站换用家族新品牌 logo（AIGC 新标，母版存 docs/部署/favicon-src/masters/，机制见家族 docs/SEO提交与曝光指南.md「搜索结果图标」一节）：

  - 旧品牌标（靛蓝印章 + lh 字标 SVG）废止，改用新品牌 logo 的 PNG 栅格体系：logo.png（浅底主标，真透明）/ logo-dark.png（暗底主标，浅色字标透明）/ logo-banner.png（首页横幅）/ favicon.ico 16/32/48 / apple-touch-icon 180 / og.png 512。
  - 导航栏新增品牌 logo 展示（明暗双图自动切换）；favicon head 声明改指 logo.png；og:image / apple-touch-icon 换用新品牌深色方版。
  - 首页 hero 区新增家族统一横幅。
  - empty 组件文档 demo 的占位图随品牌资产迁移（logo.svg → logo.png）。

- b145e9d: 文档站 SEO 增强（家族统一整改，机制见家族 docs/SEO提交与曝光指南.md）：

  - 首页 `<title>` 描述化为「lh-ui-vue2 · 企业级 Vue 2.7 国风组件库」。
  - head 补齐 og:description、Twitter 卡片与 JSON-LD SoftwareApplication 结构化数据。
  - 仓内 `docs/.vuepress/public/robots.txt` 与批量构建生成版统一格式。

- a1e7f15: 文档站新增国风预设色板切换器（VuePress 1 / Vue 2.7 版）：
  - theme/components/PresetThemeSwitcher.vue 浮动切换器（Options API），色点按钮
    - 五预设下拉，localStorage 键 lh-docs-preset；
  - theme/composables/useDocsPresetTheme.ts 直接消费 share 根入口聚合导出
    （webpack 4 无 exports 字段解析，客户端走 local-share-alias-webpack），
    预设变量写 `<style id="lh-preset-theme">` 样式表节点（不写内联 style，
    避免压过暗色变量表）；
  - config.ts head 加 PRESET_FOUC_SCRIPT 防闪烁；styles/index.styl 把默认主题
    $accentColor 落点改引 `var(--lh-primary-color)`，切换预设时外壳整体换色；
  - Layout.vue page-bottom 插槽同时挂载预设切换器与既有暗色切换器；
  - 顺带修复构建阻塞：buildSidebar 加条目级内容门禁（译本目录缺该组件页时
    隐藏侧栏条目），消除扩编新增 17 个组件页在各译本下缺失导致的
    SidebarLinks 渲染崩溃（TypeError: reading 'match' of undefined）。
- b145e9d: 修复文档站非默认 locale 页面 SSR 构建全部失败（`ReferenceError: pageMeta is not defined`，9 语言中 8 个 × 63 页共 504 页渲染失败）：

  - 根因 1（导航守卫）：2026-10-15 加入的「语言切换不入历史栈」全局守卫在首屏导航时误判「跨段」——from 是 vue-router START 路由（path '/'、matched 为空），按 from.path 取 locale 段得到 ''，与目标 locale 段（'en'、'ko'…）不等，触发 next(false) + router.replace 重入 dance，在 SSR 下把导航卡死，路由停在空状态，GlobalLayout 不渲染，updateMeta 根 mixin 不执行，SSR 模板求值缺 pageMeta 抛 ReferenceError。修正：from.matched 为空（START 路由）时直接放行（START 无历史条目可保，push 与 replace 无差别；浏览器内 SPA 语言切换的改写行为不变）。
  - 根因 2（内容门禁路径）：`buildSiteLocales()` 的目录存在性检查 `resolve(__dirname, dir)` 漏了「..」，永远解析到不存在的 `docs/.vuepress/<locale>`，导致除 '/' 外所有 locale 被静默过滤，siteData.locales 只剩根 locale（locale 页 $lang/$siteTitle 等全部回退中文）。修正为 `resolve(__dirname, '..', dir)`。

- e1da94f: # Input 清理死代码 inputStyle computed

  同 plus 仓：`useLhInput` 的 `inputStyle` computed（core `getInputStyle`）从未被模板引用，尺寸由 `.lh-input--<size>` 类的令牌承载。删除死代码与 import（零行为变化）。

- e1da94f: # loading 服务滚动锁竞态修复【P1】

  同 react 仓：「close → 200ms 内再 show」会把退场动画延迟还原期间残留的 `'hidden'` 当作原始值快照，二次 close 后 body 永久锁死。`closeLoading` 改为同步还原 overflow/inert/position，仅遮罩 `destroy()` 延迟到退场动画后。

- b145e9d: 修复文档站 es 首页 frontmatter：`hero.tagline` 明文标量含「冒号+空格」（`código: un único core`），YAML 解析失败；给值加上双引号。
- a1e7f15: 修复文档站「切换语言 404 / 落到中文首页」家族级缺陷（VuePress 1 变体）：
  - 语言下拉按「当前页路径 + 目标 locale 前缀」拼链接、零存在性校验，译本
    缺页时切语言会 404（线上再被 nginx try_files 兜底成中文首页）。config
    构建期生成 locale 页面清单 JSON（放 .vuepress/ 根而非 theme/——theme 目录
    的非 .vue 文件会被 v1 主题扫描卷入编译导致子进程崩溃），enhanceApp.js
    的跨语言路由守卫据此把缺译本的目标改写为该语言首页；
  - 新增 theme/layouts/NotFound.vue：缺失路径命中 locale 前缀且中文原文存在时，
    提示「本页暂无该语言译本」并给出原文链接与该语言首页链接；
  - 侧栏条目级 existsSync 门禁为既有实现。译本补齐后门禁自动失效。
- e1da94f: # 弹层族修复批次：time-picker 回显、滚动锁引用计数、message 单条 offset

  - **TimePicker 触发器回显未提交态【P1】**：`formatDisplay` 改为对绑定值 `extractTime` 后格式化；`open()` 补 `syncColumnsFromModel` 打开即重置内部列（与 plus / react 同款修复）
  - **滚动锁引用计数**：Dialog / Drawer / Loading 改用 share 新模块 `lockScrollTarget` / `unlockScrollTarget`（与 plus 同款，loading 服务的 close→show 竞态同步解）
  - **Message 单条 offset 生效**：host 去掉容器 `paddingTop`，单条 `offset` 走 `LhMessageItem` 的 `margin-top`（对齐 react / uniapp 与 share 样式契约）
  - docs `message.md` Props 表补 `offset` 行（demo-code-sync 门禁）

- 1445ebb: # 契约对齐修复（与 lh-ui-plus 逐组件审计）

  - `anchor` 补齐 `click` 事件：点击锚点链接时先对外抛出 `click`（携带原生 MouseEvent 与目标 id），再执行既有滚动（此前 LhAnchorEmits 已声明但未接线）
  - `steps` 补齐 `themeVars` prop：组件级主题变量经 `useLhComponentTheme` 落成 `--lh-` 前缀内联样式，优先级同 plus（组件 themeVars > componentTheme.steps > 全局 themeVars > sx）
  - `time-picker` 补齐 `start` / `end` props：小时列按范围过滤（`filterTimeColumnByRange`）、范围外选中值与「此刻」收敛（`clampTimeValue`）、键盘滚动回绕（`wrapTimeValueInRange`），默认 0~24 全量程行为不变

- b145e9d: 优化文档站首页与组件演示区的窄屏布局及长内容溢出处理。
- 6b1587c: 升级 `@lh-ui/share` 至 ^0.6.0——消费 share 0.6.0 新增的 core 子路径（barcode/qrcode/navbar/tabbar/action-sheet/notice-bar/countdown 等），修复 CI 单仓 clone 回退 npm 时的 typecheck 失败

## 1.0.0

### Major Changes

- **首个正式版 1.0.0**（M0b 脚手架 → M2 全量移植完成）：
  - **58 个组件五件套全量交付**：基础 / 布局 / 数据录入 / 数据展示 / 反馈 / 导航六大组，每个组件
    SFC + composable 胶水 + 类型 + 安装器 + 演示，纯逻辑全部下沉 `@lh-ui/share`，本库零 core / 样式 / 文案副本。
  - **响应式适配层**：locale 响应式适配（share emitter → ref）、composables 胶水
    （useLhSize / useLhDisabled / useLhNamespace / useLhVModel（Vue2 语义）/ useLhZIndex /
    useLhBreakpoint / useLhComponentTheme / useLhTheme / useLhPresetTheme）、命令式挂载 mountToBody。
  - **ConfigProvider**：provide/inject 配置上下文 + locale 接线 + themeVars 落 CSS 变量。
  - **三套产物**：ESM（preserveModules，tree-shaking 友好）/ CJS / UMD 单文件（script 标签自足），
    附 tsc 生成的类型声明；CSS 变量主题（明暗模式 + 预设主题）。
- **命名规范整改**：第一方标识符统一带 LH 前缀（家族反域名根 `top.lhgb`）。破坏性重命名（公开导出）：
  `CONFIG_PROVIDER_KEY` → `LH_CONFIG_PROVIDER_KEY`、`DropdownItemRecord` → `LhDropdownItemRecord`、
  `usePresetTheme` → `useLhPresetTheme`；另有若干组件内部重命名（不影响公开 API）。
  包名维持 `@lh-ui/vue2` 不变；`top.lhgb.*` 反域名形态只约束后续新包。

### Minor Changes

- **跟进 share 高度令牌专项（control-height）**：share 新增 `--lh-control-height-{mini,small,medium,large,x-large}`
  并统一全部表单控件高度，本库构建期编译 share 样式进 `dist/`，自动随之更新。视觉破坏性变化（随 share 0.4.0 生效）：
  input 由 padding 派生改为固定高度（mini 28→20、small 32→24、medium 39→32、large 50→40）、
  cascader 42→32、tree-select 44→32、input-number small 30→24、date-picker / time-picker 约 35→32，
  input 单行分支移除 has-label 的 `padding-top: 16px`（textarea 不变）。
  依赖 `@lh-ui/share` `^0.3.0` → `^0.4.0`。
- **Divider 竖向支持文案**：放开横向门控后，竖向分割线传入默认插槽即渲染文案，升级为 `role="separator"`
  并声明 `aria-orientation="vertical"`；竖向文案恒居中，纵向布局由 share 的 scss 承载。
- **docs 站迁移 VuePress 1.x**：VitePress（Vue3 运行时）→ VuePress 1.9 + Vue 2.7 原生，docs 站与库同框架；
  demo 改为注册表活渲染（`<component :is>` 运行时编译），iframe 沙箱整体退役；补齐暗色与首页自定义布局。
  （docs/ 不在 npm 产物内，不影响包体积与运行时。）
- **图标修复**：date-picker / time-picker 触发器图标由 emoji（📅 / 🕐）改为 `<LhIcon name="date">`；
  input 前后缀由无效的字体图标类 `<i :class>` 改为 `<LhIcon :name>`，与 plus 的 `prefix-icon` API 对齐。
- **跟随 share 命名规范收敛**：`SxProps` → `LhSxProps`、`DEFAULT_DRAWER_DIRECTION` → `LH_DRAWER_DIRECTION_DEFAULT`、
  `THEME_PRESETS` → `LH_THEME_PRESETS`、`ThemePresetName` → `LhThemePresetName` 等全量消费侧改名。
  用户侧迁移：从 `@lh-ui/vue2` 引入的类型名按上表改 import 即可；`zhCN` / `enUS` 不变。
- **主题定制台**：docs 站新增与 lh-ui-plus 同源的「主题定制台」页——选预设 → 逐令牌调色 →
  实时预览（含明/暗）→ 导出 scss 一键复制；并补齐带守卫的本地联动 alias（dev / test / docs / typecheck 四处）。
- **三库审计修复批次**：
  - **form**：provide 上下文改 plain getter 对象（provide 不得快照）、`model` 去快照、initialValues 随 rules 增量补拍
  - **collapse**：受控模式补 `watch(modelValue)` 同步
  - **Dialog / Drawer**：关闭链状态守卫、Esc 弹层顺序栈、滚动锁状态跟踪、初始打开补栈登记
  - **slider**：受控值变化回显（拖拽中跳过）；**transfer / tree**：键盘焦点限定本实例子树
  - **breadcrumb / steps**：子项注册改为落 DOM 的 uid，父级按 DOM 位序重排（签名比对防死循环）；
    steps 折行机制同步（`lineLast` 结构性类名 + 四时机测 offsetTop 算行末项）
  - **typecheck**：新增 `gen-dev-tsconfig` 机制，typecheck 映射到兄弟仓源码，与运行时口径一致

### Patch Changes

- **breadcrumb / steps token 类型修正**：`LhBreadcrumbContext` / `LhStepsContext` 的 `itemTokens`
  声明由 `Ref<symbol[]>` 改为 `Ref<string[]>`（纯属类型声明错误，运行时行为不变）。
- **站点域名统一**：docs 站互链与 `package.json` 的 homepage 统一到家族部署域名 `www.lhgb.top/lhui/vue2/`。
- **本地构建联动**：新增 `pnpm build:local`（junction `node_modules/@lh-ui/share` → 同级 share 仓已构建产物），
  构建链不再依赖 share 发版；发版链（`pnpm build`）仍读 npm 包。
- **share 依赖切换为已发布 npm 包**：`dependencies` 从发布前过渡形态 `link:../lh-ui-share` 改为
  `"@lh-ui/share": "^0.2.0"`（现为 `^0.4.0`），克隆本仓即可直接安装开发。
