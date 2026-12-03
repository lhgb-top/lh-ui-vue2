/**
 * lh-ui-vue2 文档站配置（VuePress 1.x）
 *
 * 2026-10-10 架构迁移：VitePress（Vue3）→ VuePress 1.x（Vue 2.7 原生），
 * live demo 从 iframe 沙箱改为注册表活渲染（见 components/DemoBlock.vue）。
 * 原 VitePress 配置的 locales / sidebar / head / env 结构在此逐段平移。
 */
import crypto from 'node:crypto'
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
// ESM 适配器：VuePress 经 bundle-require（esbuild）把本配置内联成 .mjs 执行，
// 依赖模块必须用静态 import（node: 内置模块在内联后不能走 require）
import { createLocalShareAliasesWebpack } from '../../scripts/local-share-alias-webpack.mjs'

// ------------------------------------------------------------------------------
// webpack 4 / Node 17+ 的 md4 hash 兼容 shim
// webpack 4 默认用 OpenSSL 的 md4 生成模块哈希，OpenSSL 3（Node 17+）已移除该算法，
// 直接构建报 ERR_OSSL_EVP_UNSUPPORTED。把 createHash('md4') 重定向到 md5，
// 不依赖 --openssl-legacy-provider（该 flag 在部分 Node 构建中不可用）。
// VuePress 构建与本配置同进程求值，此处 patch 即全局生效。
// ------------------------------------------------------------------------------
const originalCreateHash = crypto.createHash.bind(crypto)
;(crypto as any).createHash = (algorithm: string, options?: any) =>
  originalCreateHash(algorithm === 'md4' ? 'md5' : algorithm, options)

// ------------------------------------------------------------------------------
// 部署 base：单一数据源。显式读 .env 文件（行内变量优先），
// 部署路径改 docs/.env.production，临时覆盖仍可用行内变量。
// ------------------------------------------------------------------------------
function loadDocsEnv(): Record<string, string> {
  const mode = process.env.NODE_ENV === 'production' ? 'production' : 'development'
  const out: Record<string, string> = {}
  for (const file of ['.env', `.env.${mode}`]) {
    const full = resolve(__dirname, '..', file)
    if (!existsSync(full)) continue
    for (const line of readFileSync(full, 'utf8').split('\n')) {
      const m = line.match(/^\s*(DOCS_[A-Za-z0-9_]+)\s*=\s*(.*)\s*$/)
      if (m && !(m[1] in out)) out[m[1]] = m[2].replace(/^["']|["']$/g, '')
    }
  }
  // 行内环境变量最优先（Windows Git Bash 行内变量会被 MSYS 转路径，与 vitepress 时代一致）
  for (const [k, v] of Object.entries(process.env)) {
    if (k.startsWith('DOCS_') && v != null) out[k] = v
  }
  return out
}

const env = loadDocsEnv()
const base = env.DOCS_BASE || '/'
const hostname = (env.DOCS_HOSTNAME || 'https://www.lhgb.top').replace(/\/$/, '')
const siteUrl = hostname + base

// 暗色防闪烁：首屏绘制前恢复上次选择的暗色态（与 DarkToggle.vue 同一 localStorage 键）
const DARK_FOUC_SCRIPT = `
(function () {
  try {
    if (localStorage.getItem('lh-docs-dark') === '1') {
      document.documentElement.dataset.theme = 'dark'
    }
  } catch (e) { /* localStorage 不可用时静默失败 */ }
})()
`.trim()

// 预设主题防闪烁：构建期把「预设名 → 样式文本」序列化为 JSON，供 head 同步脚本读取。
// 与 PresetThemeSwitcher.vue（经 theme/composables/useDocsPresetTheme.ts）共用同一个
// <style id="lh-preset-theme"> 元素（同一机制、同一特异性），localStorage 同键
// lh-docs-preset。不能写 documentElement 内联 style——内联特异性 1,0,0,0 恒压样式表，
// 会压过暗色变量表。（机制同 lh-ui-plus 文档站）
//
// 注意：VuePress 1 的 config 经 bundle-require（esbuild）内联执行，不走 webpack
// alias，故此处从 npm 产物取预设数据（裸导入 '@lh-ui/share'，theme 由根入口聚合导出）；
// 客户端运行时则经 local-share-alias-webpack 解析到同级 share 仓源码。改 share 预设后
// 需 pnpm up @lh-ui/share 回归，保持两端一致。
import {
  LH_THEME_PRESETS,
  buildPresetStyleText,
  LH_PRESET_THEME_STYLE_ID,
} from '@lh-ui/share'

const PRESET_STYLE_JSON = JSON.stringify(
  Object.fromEntries(LH_THEME_PRESETS.map((p) => [p.name, buildPresetStyleText(p.vars)])),
)

const PRESET_FOUC_SCRIPT = `
(function () {
  try {
    var presets = ${PRESET_STYLE_JSON}
    var saved = localStorage.getItem('lh-docs-preset')
    var text = saved && presets[saved] ? presets[saved] : presets['cerblue']
    var styleEl = document.getElementById('${LH_PRESET_THEME_STYLE_ID}')
    if (!styleEl) {
      styleEl = document.createElement('style')
      styleEl.id = '${LH_PRESET_THEME_STYLE_ID}'
    }
    styleEl.textContent = text
    document.head.appendChild(styleEl)
  } catch (e) { /* SSR 或 localStorage 不可用时静默失败 */ }
})()
`.trim()

// ------------------------------------------------------------------------------
// 侧边栏数据：中英双语标签同源维护（原 vitepress 配置逐段平移）。
// VuePress 1.x 的侧边栏条目为纯路径字符串，条目文案取自各页面 h1 标题。
// ------------------------------------------------------------------------------
/** 九语言键（与各站文档语言一致；vue2 站中文在根，其余在 /<locale>/ 前缀下） */
type Lang = 'zh-CN' | 'en-US' | 'zh-TW' | 'ja-JP' | 'ko-KR' | 'es' | 'ar' | 'fr-FR' | 'ru'

interface SidebarEntry {
  /** 九语言展示名（侧边栏标题；中文是本仓组件页 H1 的真源） */
  labels: Record<Lang, string>
  slug: string
}

interface SidebarGroup {
  labels: Record<Lang, string>
  items: SidebarEntry[]
}

const componentGroups: SidebarGroup[] = [
  {
    labels: { 'zh-CN': '基础', 'en-US': 'Basics', 'zh-TW': '基礎', 'ja-JP': '基本', 'ko-KR': '기본', es: 'Conceptos básicos', ar: 'الأساسيات', 'fr-FR': 'Bases', ru: 'Основы' },
    items: [
      { slug: 'config-provider', labels: { 'zh-CN': 'ConfigProvider 全局配置', 'en-US': 'ConfigProvider', 'zh-TW': 'ConfigProvider 設定', 'ja-JP': 'ConfigProvider 設定', 'ko-KR': 'ConfigProvider 설정', es: 'ConfigProvider (configuración)', ar: 'ConfigProvider (إعداد)', 'fr-FR': 'ConfigProvider (configuration)', ru: 'ConfigProvider (настройка)' } },
      { slug: 'button', labels: { 'zh-CN': 'Button 按钮', 'en-US': 'Button', 'zh-TW': 'Button 按鈕', 'ja-JP': 'Button ボタン', 'ko-KR': 'Button 버튼', es: 'Botón', ar: 'زر Button', 'fr-FR': 'Bouton', ru: 'Кнопка' } },
      { slug: 'icon', labels: { 'zh-CN': 'Icon 图标', 'en-US': 'Icon', 'zh-TW': 'Icon 圖示', 'ja-JP': 'Icon アイコン', 'ko-KR': 'Icon 아이콘', es: 'Icono', ar: 'أيقونة Icon', 'fr-FR': 'Icône', ru: 'Значок' } },
      { slug: 'tag', labels: { 'zh-CN': 'Tag 标签', 'en-US': 'Tag', 'zh-TW': 'Tag 標籤', 'ja-JP': 'Tag タグ', 'ko-KR': 'Tag 태그', es: 'Etiqueta', ar: 'وسم Tag', 'fr-FR': 'Étiquette', ru: 'Тег' } },
      { slug: 'divider', labels: { 'zh-CN': 'Divider 分割线', 'en-US': 'Divider', 'zh-TW': 'Divider 分隔線', 'ja-JP': 'Divider 区切り線', 'ko-KR': 'Divider 구분선', es: 'Divisor', ar: 'فاصل Divider', 'fr-FR': 'Séparateur', ru: 'Разделитель' } },
      { slug: 'space', labels: { 'zh-CN': 'Space 间距', 'en-US': 'Space', 'zh-TW': 'Space 間距', 'ja-JP': 'Space 間隔', 'ko-KR': 'Space 간격', es: 'Espaciado', ar: 'تباعد Space', 'fr-FR': 'Espacement', ru: 'Интервал' } },
      { slug: 'card', labels: { 'zh-CN': 'Card 卡片', 'en-US': 'Card', 'zh-TW': 'Card 卡片', 'ja-JP': 'Card カード', 'ko-KR': 'Card 카드', es: 'Tarjeta', ar: 'بطاقة Card', 'fr-FR': 'Carte', ru: 'Карточка' } },
      { slug: 'text', labels: { 'zh-CN': 'Text 文本', 'en-US': 'Text', 'zh-TW': 'Text 文字', 'ja-JP': 'Text テキスト', 'ko-KR': 'Text 텍스트', es: 'Texto', ar: 'نص Text', 'fr-FR': 'Texte', ru: 'Текст' } },
      { slug: 'countdown', labels: { 'zh-CN': 'Countdown 倒计时', 'en-US': 'Countdown', 'zh-TW': 'Countdown 倒數計時', 'ja-JP': 'Countdown カウントダウン', 'ko-KR': 'Countdown 카운트다운', es: 'Cuenta regresiva', ar: 'العد التنازلي Countdown', 'fr-FR': 'Compte à rebours', ru: 'Обратный отсчёт' } },
      { slug: 'list', labels: { 'zh-CN': 'List 滚动列表', 'en-US': 'List', 'zh-TW': 'List 滾動列表', 'ja-JP': 'List リスト', 'ko-KR': 'List 리스트', es: 'Lista', ar: 'قائمة List', 'fr-FR': 'Liste', ru: 'Список' } },
      { slug: 'search', labels: { 'zh-CN': 'Search 搜索框', 'en-US': 'Search', 'zh-TW': 'Search 搜尋框', 'ja-JP': 'Search 検索', 'ko-KR': 'Search 검색', es: 'Búsqueda', ar: 'بحث Search', 'fr-FR': 'Recherche', ru: 'Поиск' } },
      { slug: 'pull-refresh', labels: { 'zh-CN': 'PullRefresh 下拉刷新', 'en-US': 'PullRefresh', 'zh-TW': 'PullRefresh 下拉更新', 'ja-JP': 'PullRefresh プル更新', 'ko-KR': 'PullRefresh 당겨서 새로고침', es: 'PullRefresh desliza para actualizar', ar: 'PullRefresh تحديث بالسحب', 'fr-FR': 'PullRefresh rafraîchir', ru: 'PullRefresh потяните' } },
      { slug: 'index-bar', labels: { 'zh-CN': 'IndexBar 索引栏', 'en-US': 'IndexBar', 'zh-TW': 'IndexBar 索引欄', 'ja-JP': 'IndexBar インデックスバー', 'ko-KR': 'IndexBar 인덱스 바', es: 'Barra de índice', ar: 'IndexBar شريط الفهرس', 'fr-FR': 'IndexBar barre d’index', ru: 'IndexBar панель индексов' } },
      { slug: 'watermark', labels: { 'zh-CN': 'Watermark 水印', 'en-US': 'Watermark', 'zh-TW': 'Watermark 浮水印', 'ja-JP': 'Watermark ウォーターマーク', 'ko-KR': 'Watermark 워터마크', es: 'Marca de agua', ar: 'Watermark علامة مائية', 'fr-FR': 'Filigrane', ru: 'Watermark водяной знак' } },
      { slug: 'ellipsis', labels: { 'zh-CN': 'Ellipsis 文本省略', 'en-US': 'Ellipsis', 'zh-TW': 'Ellipsis 文本省略', 'ja-JP': 'Ellipsis テキスト省略', 'ko-KR': 'Ellipsis 텍스트 생략', es: 'Elipsis', ar: 'Ellipsis اقتطاع النص', 'fr-FR': 'Ellipse', ru: 'Ellipsis усечение' } },
      { slug: 'highlight', labels: { 'zh-CN': 'Highlight 文本高亮', 'en-US': 'Highlight', 'zh-TW': 'Highlight 文本高亮', 'ja-JP': 'Highlight テキストハイライト', 'ko-KR': 'Highlight 텍스트 강조', es: 'Resaltado', ar: 'Highlight تمييز النص', 'fr-FR': 'Surlignage', ru: 'Highlight подсветка' } },
      { slug: 'circle-progress', labels: { 'zh-CN': 'CircleProgress 进度环', 'en-US': 'CircleProgress', 'zh-TW': 'CircleProgress 進度環', 'ja-JP': 'CircleProgress プログレスリング', 'ko-KR': 'CircleProgress 진행률 링', es: 'Anillo de progreso', ar: 'CircleProgress حلقة التقدم', 'fr-FR': 'Anneau de progression', ru: 'CircleProgress кольцо прогресса' } },
      { slug: 'qrcode', labels: { 'zh-CN': 'Qrcode 二维码', 'en-US': 'Qrcode', 'zh-TW': 'Qrcode 二維碼', 'ja-JP': 'Qrcode QRコード', 'ko-KR': 'Qrcode QR 코드', es: 'Código QR', ar: 'Qrcode رمز QR', 'fr-FR': 'Qrcode code QR', ru: 'Qrcode QR-код' } },
      { slug: 'carousel', labels: { 'zh-CN': 'Carousel 轮播', 'en-US': 'Carousel', 'zh-TW': 'Carousel 輪播', 'ja-JP': 'Carousel カルーセル', 'ko-KR': 'Carousel 캐러셀', es: 'Carrusel', ar: 'عرض دوار Carousel', 'fr-FR': 'Carrousel', ru: 'Карусель' } },
    ],
  },
  {
    labels: { 'zh-CN': '布局', 'en-US': 'Layout', 'zh-TW': '版面配置', 'ja-JP': 'レイアウト', 'ko-KR': '레이아웃', es: 'Diseño', ar: 'التخطيط', 'fr-FR': 'Mise en page', ru: 'Макет' },
    items: [
      { slug: 'grid', labels: { 'zh-CN': 'Row / Col 栅格', 'en-US': 'Grid', 'zh-TW': 'Grid 欄格', 'ja-JP': 'Grid グリッド', 'ko-KR': 'Grid 그리드', es: 'Rejilla', ar: 'شبكة Grid', 'fr-FR': 'Grille', ru: 'Сетка' } },
      { slug: 'layout', labels: { 'zh-CN': 'Layout 布局容器', 'en-US': 'Layout', 'zh-TW': 'Layout 版面容器', 'ja-JP': 'Layout レイアウトコンテナ', 'ko-KR': 'Layout 레이아웃 컨테이너', es: 'Contenedor de diseño', ar: 'حاوي التخطيط Layout', 'fr-FR': 'Conteneur de mise en page', ru: 'Контейнер макета' } },
      { slug: 'collapse', labels: { 'zh-CN': 'Collapse 折叠面板', 'en-US': 'Collapse', 'zh-TW': 'Collapse 折疊面板', 'ja-JP': 'Collapse 折りたたみパネル', 'ko-KR': 'Collapse 접기 패널', es: 'Panel plegable', ar: 'لوحة قابلة للطي Collapse', 'fr-FR': 'Panneau repliable', ru: 'Сворачиваемая панель' } },
      { slug: 'descriptions', labels: { 'zh-CN': 'Descriptions 描述列表', 'en-US': 'Descriptions', 'zh-TW': 'Descriptions 描述列表', 'ja-JP': 'Descriptions 記述リスト', 'ko-KR': 'Descriptions 설명 목록', es: 'Descripciones', ar: 'قائمة الوصف Descriptions', 'fr-FR': 'Descriptions', ru: 'Описания' } },
      { slug: 'floating-panel', labels: { 'zh-CN': 'FloatingPanel 悬浮面板', 'en-US': 'FloatingPanel', 'zh-TW': 'FloatingPanel 懸浮面板', 'ja-JP': 'FloatingPanel フローティングパネル', 'ko-KR': 'FloatingPanel 플로팅 패널', es: 'Panel flotante', ar: 'لوحة عائمة FloatingPanel', 'fr-FR': 'Panneau flottant', ru: 'FloatingPanel плавающая панель' } },
    ],
  },
  {
    labels: { 'zh-CN': '数据录入', 'en-US': 'Data Entry', 'zh-TW': '資料錄入', 'ja-JP': 'データ入力', 'ko-KR': '데이터 입력', es: 'Entrada de datos', ar: 'إدخال البيانات', 'fr-FR': 'Saisie de données', ru: 'Ввод данных' },
    items: [
      { slug: 'input', labels: { 'zh-CN': 'Input 输入框', 'en-US': 'Input', 'zh-TW': 'Input 輸入框', 'ja-JP': 'Input 入力フィールド', 'ko-KR': 'Input 입력 상자', es: 'Campo de entrada', ar: 'حقل إدخال Input', 'fr-FR': 'Champ de saisie', ru: 'Поле ввода' } },
      { slug: 'input-tag', labels: { 'zh-CN': 'InputTag 标签输入', 'en-US': 'InputTag', 'zh-TW': 'InputTag 標籤輸入', 'ja-JP': 'InputTag タグ入力', 'ko-KR': 'InputTag 태그 입력', es: 'InputTag (entrada de etiquetas)', ar: 'إدخال الوسوم InputTag', 'fr-FR': 'Saisie d’étiquettes', ru: 'Ввод тегов' } },
      { slug: 'select', labels: { 'zh-CN': 'Select 选择器', 'en-US': 'Select', 'zh-TW': 'Select 選擇器', 'ja-JP': 'Select セレクト', 'ko-KR': 'Select 셀렉트', es: 'Selector', ar: 'منتقي Select', 'fr-FR': 'Sélecteur', ru: 'Выпадающий список' } },
      { slug: 'autocomplete', labels: { 'zh-CN': 'Autocomplete 自动补全', 'en-US': 'Autocomplete', 'zh-TW': 'Autocomplete 自動補全', 'ja-JP': 'Autocomplete 自動補完', 'ko-KR': 'Autocomplete 자동 완성', es: 'Autocompletado', ar: 'الإكمال التلقائي Autocomplete', 'fr-FR': 'Saisie semi-automatique', ru: 'Автозаполнение' } },
      { slug: 'checkbox', labels: { 'zh-CN': 'Checkbox 多选框', 'en-US': 'Checkbox', 'zh-TW': 'Checkbox 核取方塊', 'ja-JP': 'Checkbox チェックボックス', 'ko-KR': 'Checkbox 체크박스', es: 'Casilla de verificación', ar: 'مربع اختيار Checkbox', 'fr-FR': 'Case à cocher', ru: 'Флажок' } },
      { slug: 'radio', labels: { 'zh-CN': 'Radio 单选框', 'en-US': 'Radio', 'zh-TW': 'Radio 單選鈕', 'ja-JP': 'Radio ラジオボタン', 'ko-KR': 'Radio 라디오 버튼', es: 'Botón de radio', ar: 'زر اختيار Radio', 'fr-FR': 'Bouton radio', ru: 'Радиокнопка' } },
      { slug: 'switch', labels: { 'zh-CN': 'Switch 开关', 'en-US': 'Switch', 'zh-TW': 'Switch 開關', 'ja-JP': 'Switch スイッチ', 'ko-KR': 'Switch 스위치', es: 'Interruptor', ar: 'مفتاح Switch', 'fr-FR': 'Interrupteur', ru: 'Переключатель' } },
      { slug: 'input-number', labels: { 'zh-CN': 'InputNumber 计数器', 'en-US': 'InputNumber', 'zh-TW': 'InputNumber 計數器', 'ja-JP': 'InputNumber 数値入力', 'ko-KR': 'InputNumber 숫자 입력', es: 'InputNumber (contador)', ar: 'InputNumber (عدّاد)', 'fr-FR': 'InputNumber (compteur)', ru: 'InputNumber (счётчик)' } },
      { slug: 'rate', labels: { 'zh-CN': 'Rate 评分', 'en-US': 'Rate', 'zh-TW': 'Rate 評分', 'ja-JP': 'Rate 評価', 'ko-KR': 'Rate 평점', es: 'Valoración', ar: 'تقييم Rate', 'fr-FR': 'Évaluation', ru: 'Оценка' } },
      { slug: 'slider', labels: { 'zh-CN': 'Slider 滑块', 'en-US': 'Slider', 'zh-TW': 'Slider 滑桿', 'ja-JP': 'Slider スライダー', 'ko-KR': 'Slider 슬라이더', es: 'Deslizador', ar: 'شريط تمرير Slider', 'fr-FR': 'Curseur', ru: 'Ползунок' } },
      { slug: 'segmented', labels: { 'zh-CN': 'Segmented 分段选择', 'en-US': 'Segmented', 'zh-TW': 'Segmented 分段選擇器', 'ja-JP': 'Segmented セグメント選択', 'ko-KR': 'Segmented 세그먼트 선택기', es: 'Selector segmentado', ar: 'مفتاح مقسم Segmented', 'fr-FR': 'Sélecteur segmenté', ru: 'Сегментированный переключатель' } },
      { slug: 'cascader', labels: { 'zh-CN': 'Cascader 级联选择', 'en-US': 'Cascader', 'zh-TW': 'Cascader 級聯選擇器', 'ja-JP': 'Cascader カスケードセレクト', 'ko-KR': 'Cascader 계단식 선택기', es: 'Selector en cascada', ar: 'اختيار متسلسل Cascader', 'fr-FR': 'Sélecteur en cascade', ru: 'Каскадный выбор' } },
      { slug: 'color-picker', labels: { 'zh-CN': 'ColorPicker 颜色选择', 'en-US': 'ColorPicker', 'zh-TW': 'ColorPicker 顏色選擇', 'ja-JP': 'ColorPicker カラーピッカー', 'ko-KR': 'ColorPicker 색상 선택', es: 'Selector de color', ar: 'منتقي الألوان ColorPicker', 'fr-FR': 'Sélecteur de couleur', ru: 'Выбор цвета' } },
      { slug: 'date-picker', labels: { 'zh-CN': 'DatePicker 日期选择', 'en-US': 'DatePicker', 'zh-TW': 'DatePicker 日期選擇器', 'ja-JP': 'DatePicker 日付ピッカー', 'ko-KR': 'DatePicker 날짜 선택기', es: 'Selector de fecha', ar: 'منتقي التاريخ DatePicker', 'fr-FR': 'Sélecteur de date', ru: 'Выбор даты' } },
      { slug: 'time-picker', labels: { 'zh-CN': 'TimePicker 时间选择', 'en-US': 'TimePicker', 'zh-TW': 'TimePicker 時間選擇器', 'ja-JP': 'TimePicker 時刻ピッカー', 'ko-KR': 'TimePicker 시간 선택기', es: 'Selector de hora', ar: 'منتقي الوقت TimePicker', "fr-FR": "Sélecteur d'heure", ru: 'Выбор времени' } },
      { slug: 'tree-select', labels: { 'zh-CN': 'TreeSelect 树选择器', 'en-US': 'TreeSelect', 'zh-TW': 'TreeSelect 樹選擇', 'ja-JP': 'TreeSelect ツリーセレクト', 'ko-KR': 'TreeSelect 트리 선택기', es: 'Selector en árbol', ar: 'اختيار شجري TreeSelect', 'fr-FR': 'Sélecteur arborescent', ru: 'Дерево-выбор' } },
      { slug: 'upload', labels: { 'zh-CN': 'Upload 上传', 'en-US': 'Upload', 'zh-TW': 'Upload 上傳', 'ja-JP': 'Upload アップロード', 'ko-KR': 'Upload 업로드', es: 'Carga de archivos', ar: 'رفع الملفات Upload', 'fr-FR': 'Téléversement', ru: 'Загрузка файлов' } },
      { slug: 'form', labels: { 'zh-CN': 'Form 表单', 'en-US': 'Form', 'zh-TW': 'Form 表單', 'ja-JP': 'Form フォーム', 'ko-KR': 'Form 폼', es: 'Formulario', ar: 'نموذج Form', 'fr-FR': 'Formulaire', ru: 'Форма' } },
      { slug: 'signature', labels: { 'zh-CN': 'Signature 签名', 'en-US': 'Signature', 'zh-TW': 'Signature 簽名', 'ja-JP': 'Signature サイン', 'ko-KR': 'Signature 서명', es: 'Firma', ar: 'توقيع Signature', 'fr-FR': 'Signature', ru: 'Signature подпись' } },
    ],
  },
  {
    labels: { 'zh-CN': '数据展示', 'en-US': 'Data Display', 'zh-TW': '資料展示', 'ja-JP': 'データ表示', 'ko-KR': '데이터 표시', es: 'Visualización de datos', ar: 'عرض البيانات', 'fr-FR': 'Affichage des données', ru: 'Отображение данных' },
    items: [
      { slug: 'badge', labels: { 'zh-CN': 'Badge 徽标', 'en-US': 'Badge', 'zh-TW': 'Badge 徽標', 'ja-JP': 'Badge バッジ', 'ko-KR': 'Badge 배지', es: 'Insignia', ar: 'شارة Badge', 'fr-FR': 'Badge', ru: 'Бейдж' } },
      { slug: 'avatar', labels: { 'zh-CN': 'Avatar 头像', 'en-US': 'Avatar', 'zh-TW': 'Avatar 頭像', 'ja-JP': 'Avatar アバター', 'ko-KR': 'Avatar 아바타', es: 'Avatar', ar: 'Avatar (صورة رمزية)', 'fr-FR': 'Avatar', ru: 'Аватар' } },
      { slug: 'statistic', labels: { 'zh-CN': 'Statistic 统计数值', 'en-US': 'Statistic', 'zh-TW': 'Statistic 統計數值', 'ja-JP': 'Statistic 統計数値', 'ko-KR': 'Statistic 통계 수치', es: 'Estadística', ar: 'إحصائية Statistic', 'fr-FR': 'Statistique', ru: 'Статистика' } },
      { slug: 'chart', labels: { 'zh-CN': 'Chart 统计图', 'en-US': 'Chart', 'zh-TW': 'Chart 統計圖', 'ja-JP': 'Chart チャート', 'ko-KR': 'Chart 차트', es: 'Gráfico', ar: 'مخطط Chart', 'fr-FR': 'Graphique', ru: 'Диаграмма' } },
      { slug: 'progress', labels: { 'zh-CN': 'Progress 进度条', 'en-US': 'Progress', 'zh-TW': 'Progress 進度條', 'ja-JP': 'Progress プログレスバー', 'ko-KR': 'Progress 진행률 표시줄', es: 'Barra de progreso', ar: 'شريط التقدم Progress', 'fr-FR': 'Barre de progression', ru: 'Индикатор выполнения' } },
      { slug: 'timeline', labels: { 'zh-CN': 'Timeline 时间线', 'en-US': 'Timeline', 'zh-TW': 'Timeline 時間軸', 'ja-JP': 'Timeline タイムライン', 'ko-KR': 'Timeline 타임라인', es: 'Línea de tiempo', ar: 'الخط الزمني Timeline', 'fr-FR': 'Chronologie', ru: 'Лента времени' } },
      { slug: 'empty', labels: { 'zh-CN': 'Empty 空状态', 'en-US': 'Empty', 'zh-TW': 'Empty 空狀態', 'ja-JP': 'Empty 空の状態', 'ko-KR': 'Empty 빈 상태', es: 'Vacío', ar: 'فارغ Empty', 'fr-FR': 'Vide', ru: 'Пусто' } },
      { slug: 'skeleton', labels: { 'zh-CN': 'Skeleton 骨架屏', 'en-US': 'Skeleton', 'zh-TW': 'Skeleton 骨架屏', 'ja-JP': 'Skeleton スケルトン', 'ko-KR': 'Skeleton 스켈레톤', es: 'Esqueleto', ar: 'هيكل Skeleton', 'fr-FR': 'Squelette', ru: 'Скелетон' } },
      { slug: 'spinner', labels: { 'zh-CN': 'Spinner 加载指示器', 'en-US': 'Spinner', 'zh-TW': 'Spinner 旋轉圖形', 'ja-JP': 'Spinner スピナー', 'ko-KR': 'Spinner 회전 그래픽', es: 'Spinner (indicador giratorio)', ar: 'Spinner (مؤشر دوّار)', 'fr-FR': 'Spinner (indicateur de chargement)', ru: 'Spinner (вращающийся индикатор)' } },
      { slug: 'image', labels: { 'zh-CN': 'Image 图片', 'en-US': 'Image', 'zh-TW': 'Image 圖片', 'ja-JP': 'Image 画像', 'ko-KR': 'Image 이미지', es: 'Imagen', ar: 'صورة Image', 'fr-FR': 'Image', ru: 'Изображение' } },
      { slug: 'image-preview', labels: { 'zh-CN': 'ImagePreview 图片预览', 'en-US': 'ImagePreview', 'zh-TW': 'ImagePreview 圖片預覽', 'ja-JP': 'ImagePreview 画像プレビュー', 'ko-KR': 'ImagePreview 이미지 미리보기', es: 'Vista previa de imagen', ar: 'معاينة الصورة ImagePreview', 'fr-FR': 'Aperçu d’image', ru: 'ImagePreview просмотр изображений' } },
      { slug: 'virtual-list', labels: { 'zh-CN': 'VirtualList 虚拟列表', 'en-US': 'VirtualList', 'zh-TW': 'VirtualList 虛擬列表', 'ja-JP': 'VirtualList 仮想リスト', 'ko-KR': 'VirtualList 가상 목록', es: 'Lista virtual', ar: 'قائمة افتراضية VirtualList', 'fr-FR': 'Liste virtuelle', ru: 'Виртуальный список' } },
      { slug: 'calendar', labels: { 'zh-CN': 'Calendar 日历', 'en-US': 'Calendar', 'zh-TW': 'Calendar 日曆面板', 'ja-JP': 'Calendar カレンダー', 'ko-KR': 'Calendar 캘린더', es: 'Calendario', ar: 'تقويم Calendar', 'fr-FR': 'Calendrier', ru: 'Календарь' } },
      { slug: 'table', labels: { 'zh-CN': 'Table 表格', 'en-US': 'Table', 'zh-TW': 'Table 表格', 'ja-JP': 'Table テーブル', 'ko-KR': 'Table 테이블', es: 'Tabla', ar: 'جدول Table', 'fr-FR': 'Tableau', ru: 'Таблица' } },
      { slug: 'tree', labels: { 'zh-CN': 'Tree 树形控件', 'en-US': 'Tree', 'zh-TW': 'Tree 樹狀元件', 'ja-JP': 'Tree ツリー', 'ko-KR': 'Tree 트리', es: 'Árbol', ar: 'شجرة Tree', 'fr-FR': 'Arborescence', ru: 'Дерево' } },
      { slug: 'transfer', labels: { 'zh-CN': 'Transfer 穿梭框', 'en-US': 'Transfer', 'zh-TW': 'Transfer 穿梭框', 'ja-JP': 'Transfer トランスファー', 'ko-KR': 'Transfer 트랜스퍼', es: 'Transferencia', ar: 'نقل Transfer', 'fr-FR': 'Transfert', ru: 'Перенос' } },
    ],
  },
  {
    labels: { 'zh-CN': '反馈', 'en-US': 'Feedback', 'zh-TW': '回饋', 'ja-JP': 'フィードバック', 'ko-KR': '피드백', es: 'Retroalimentación', ar: 'التغذية الراجعة', "fr-FR": "Retour d'information", ru: 'Обратная связь' },
    items: [
      { slug: 'alert', labels: { 'zh-CN': 'Alert 警告提示', 'en-US': 'Alert', 'zh-TW': 'Alert 警告提示', 'ja-JP': 'Alert アラート', 'ko-KR': 'Alert 경고', es: 'Alerta', ar: 'تنبيه Alert', 'fr-FR': 'Alerte', ru: 'Предупреждение' } },
      { slug: 'message', labels: { 'zh-CN': 'Message 全局提示', 'en-US': 'Message', 'zh-TW': 'Message 全域輕提示', 'ja-JP': 'Message グローバルメッセージ', 'ko-KR': 'Message 전역 메시지', es: 'Message (notificación breve)', ar: 'Message (رسالة عامة)', 'fr-FR': 'Message (notification globale)', ru: 'Message (глобальное сообщение)' } },
      { slug: 'notification', labels: { 'zh-CN': 'Notification 通知提醒', 'en-US': 'Notification', 'zh-TW': 'Notification 通知', 'ja-JP': 'Notification 通知', 'ko-KR': 'Notification 알림', es: 'Notificación', ar: 'إشعار Notification', 'fr-FR': 'Notification', ru: 'Уведомление' } },
      { slug: 'loading', labels: { 'zh-CN': 'Loading 加载', 'en-US': 'Loading', 'zh-TW': 'Loading 載入', 'ja-JP': 'Loading ローディング', 'ko-KR': 'Loading 로딩', es: 'Cargando', ar: 'تحميل Loading', 'fr-FR': 'Chargement', ru: 'Загрузка' } },
      { slug: 'dialog', labels: { 'zh-CN': 'Dialog 对话框', 'en-US': 'Dialog', 'zh-TW': 'Dialog 對話框', 'ja-JP': 'Dialog ダイアログ', 'ko-KR': 'Dialog 대화상자', es: 'Diálogo', ar: 'مربع حوار Dialog', 'fr-FR': 'Boîte de dialogue', ru: 'Диалог' } },
      { slug: 'drawer', labels: { 'zh-CN': 'Drawer 抽屉', 'en-US': 'Drawer', 'zh-TW': 'Drawer 抽屜', 'ja-JP': 'Drawer ドロワー', 'ko-KR': 'Drawer 서랍', es: 'Cajón', ar: 'درج Drawer', 'fr-FR': 'Tiroir', ru: 'Выдвижная панель' } },
      { slug: 'tooltip', labels: { 'zh-CN': 'Tooltip 文字提示', 'en-US': 'Tooltip', 'zh-TW': 'Tooltip 提示', 'ja-JP': 'Tooltip ツールチップ', 'ko-KR': 'Tooltip 툴팁', es: 'Tooltip (información sobre herramientas)', ar: 'Tooltip (تلميح)', 'fr-FR': 'Tooltip (infobulle)', ru: 'Tooltip (подсказка)' } },
      { slug: 'popover', labels: { 'zh-CN': 'Popover 气泡卡片', 'en-US': 'Popover', 'zh-TW': 'Popover 彈出框', 'ja-JP': 'Popover ポップオーバー', 'ko-KR': 'Popover 팝오버', es: 'Popover (cuadro emergente)', ar: 'Popover (مربع منبثق)', 'fr-FR': 'Popover (fenêtre contextuelle)', ru: 'Popover (всплывающее окно)' } },
      { slug: 'popconfirm', labels: { 'zh-CN': 'Popconfirm 气泡确认框', 'en-US': 'Popconfirm', 'zh-TW': 'Popconfirm 氣泡確認', 'ja-JP': 'Popconfirm 確認バルーン', 'ko-KR': 'Popconfirm 확인 풍선', es: 'Popconfirm (confirmación emergente)', ar: 'Popconfirm (تأكيد منبثق)', 'fr-FR': 'Popconfirm (confirmation contextuelle)', ru: 'Popconfirm (всплывающее подтверждение)' } },
      { slug: 'dropdown', labels: { 'zh-CN': 'Dropdown 下拉菜单', 'en-US': 'Dropdown', 'zh-TW': 'Dropdown 下拉選單', 'ja-JP': 'Dropdown ドロップダウン', 'ko-KR': 'Dropdown 드롭다운', es: 'Menú desplegable', ar: 'قائمة منسدلة Dropdown', 'fr-FR': 'Menu déroulant', ru: 'Выпадающее меню' } },
      { slug: 'result', labels: { 'zh-CN': 'Result 结果页', 'en-US': 'Result', 'zh-TW': 'Result 結果頁', 'ja-JP': 'Result 結果', 'ko-KR': 'Result 결과', es: 'Resultado', ar: 'نتيجة Result', 'fr-FR': 'Résultat', ru: 'Результат' } },
    ],
  },
  {
    labels: { 'zh-CN': '导航', 'en-US': 'Navigation', 'zh-TW': '導航', 'ja-JP': 'ナビゲーション', 'ko-KR': '內비게이션', es: 'Navegación', ar: 'التنقل', 'fr-FR': 'Navigation', ru: 'Навигация' },
    items: [
      { slug: 'breadcrumb', labels: { 'zh-CN': 'Breadcrumb 面包屑', 'en-US': 'Breadcrumb', 'zh-TW': 'Breadcrumb 麵包屑', 'ja-JP': 'Breadcrumb パンくずリスト', 'ko-KR': 'Breadcrumb 빵조각 내비게이션', es: 'Ruta de navegación (breadcrumb)', ar: 'مسار التنقل Breadcrumb', "fr-FR": "Fil d'Ariane", ru: 'Хлебные крошки' } },
      { slug: 'link', labels: { 'zh-CN': 'Link 链接', 'en-US': 'Link', 'zh-TW': 'Link 連結', 'ja-JP': 'Link リンク', 'ko-KR': 'Link 링크', es: 'Enlace', ar: 'رابط Link', 'fr-FR': 'Lien', ru: 'Ссылка' } },
      { slug: 'pagination', labels: { 'zh-CN': 'Pagination 分页', 'en-US': 'Pagination', 'zh-TW': 'Pagination 分頁', 'ja-JP': 'Pagination ページネーション', 'ko-KR': 'Pagination 페이지 매김', es: 'Paginación', ar: 'ترقيم الصفحات Pagination', 'fr-FR': 'Pagination', ru: 'Постраничная навигация' } },
      { slug: 'tabs', labels: { 'zh-CN': 'Tabs 页签', 'en-US': 'Tabs', 'zh-TW': 'Tabs 分頁', 'ja-JP': 'Tabs タブ', 'ko-KR': 'Tabs 탭', es: 'Pestañas', ar: 'علامات التبويب Tabs', 'fr-FR': 'Onglets', ru: 'Вкладки' } },
      { slug: 'steps', labels: { 'zh-CN': 'Steps 步骤条', 'en-US': 'Steps', 'zh-TW': 'Steps 步驟條', 'ja-JP': 'Steps ステップ', 'ko-KR': 'Steps 단계 표시', es: 'Pasos', ar: 'خطوات Steps', 'fr-FR': 'Étapes', ru: 'Шаги' } },
      { slug: 'menu', labels: { 'zh-CN': 'Menu 导航菜单', 'en-US': 'Menu', 'zh-TW': 'Menu 導覽選單', 'ja-JP': 'Menu ナビゲーションメニュー', 'ko-KR': 'Menu 내비게이션 메뉴', es: 'Menú de navegación', ar: 'قائمة التنقل Menu', 'fr-FR': 'Menu de navigation', ru: 'Меню навигации' } },
      { slug: 'anchor', labels: { 'zh-CN': 'Anchor 锚点', 'en-US': 'Anchor', 'zh-TW': 'Anchor 錨點', 'ja-JP': 'Anchor アンカー', 'ko-KR': 'Anchor 앵커', es: 'Ancla', ar: 'مرساة Anchor', 'fr-FR': 'Ancre', ru: 'Якорь' } },
      { slug: 'affix', labels: { 'zh-CN': 'Affix 固钉', 'en-US': 'Affix', 'zh-TW': 'Affix 固釘', 'ja-JP': 'Affix 固定', 'ko-KR': 'Affix 고정', es: 'Anclaje', ar: 'تثبيت Affix', 'fr-FR': 'Ancrage', ru: 'Закрепление' } },
      { slug: 'backtop', labels: { 'zh-CN': 'BackTop 回到顶部', 'en-US': 'BackTop', 'zh-TW': 'BackTop 返回頂部', 'ja-JP': 'BackTop 上に戻る', 'ko-KR': 'BackTop 맨 위로', es: 'Volver arriba', ar: 'العودة للأعلى BackTop', 'fr-FR': 'Retour en haut', ru: 'Наверх BackTop' } },
    ],
  },
]

const guideGroups: SidebarGroup[] = [
  {
    labels: { 'zh-CN': '指南', 'en-US': 'Guide', 'zh-TW': '指南', 'ja-JP': 'ガイド', 'ko-KR': '가이드', es: 'Guía', ar: 'دليل', 'fr-FR': 'Guide', ru: 'Руководство' },
    items: [
      { slug: 'install', labels: { 'zh-CN': '安装', 'en-US': 'Installation', 'zh-TW': '安裝', 'ja-JP': 'インストール', 'ko-KR': '설치', es: 'Instalación', ar: 'التثبيت', 'fr-FR': 'Installation', ru: 'Установка' } },
      { slug: 'quickstart', labels: { 'zh-CN': '快速上手', 'en-US': 'Quick Start', 'zh-TW': '快速上手', 'ja-JP': 'クイックスタート', 'ko-KR': '빠른 시작', es: 'Inicio rápido', ar: 'البدء السريع', 'fr-FR': 'Démarrage rapide', ru: 'Быстрый старт' } },
      { slug: 'theme', labels: { 'zh-CN': '主题', 'en-US': 'Theming', 'zh-TW': '主題', 'ja-JP': 'テーマ', 'ko-KR': '테마', es: 'Temas', ar: 'السمات', 'fr-FR': 'Thèmes', ru: 'Темы' } },
      { slug: 'theme-studio', labels: { 'zh-CN': '主题定制台', 'en-US': 'Theme Studio', 'zh-TW': '主題定制台', 'ja-JP': 'テーマスタジオ', 'ko-KR': '테마 스튜디오', es: 'Estudio de temas', ar: 'استوديو السمات', 'fr-FR': 'Studio de thèmes', ru: 'Студия тем' } },
    ],
  },
]

/** 按 locale 生成侧边栏（prefix 为 '/guide' 或 '/en/guide'，与文件目录结构一致） */
function buildSidebar(prefix: string, groups: SidebarGroup[], lang: Lang) {
  // 条目级内容门禁：译本目录缺该组件页时隐藏侧栏条目（页面本就 404），
  // 避免 VuePress 1 SidebarLinks 对不存在的 path 渲染崩溃。
  // 语义同 buildSiteLocales 的目录级门禁，只是粒度细化到单页（2026-11-30）。
  return groups
    .map((group) => ({
      title: group.labels[lang],
      collapsable: false,
      children: group.items
        .filter((item) => existsSync(resolve(__dirname, '..', `.${prefix}/${item.slug}.md`)))
        .map((item) => `${prefix}/${item.slug}`),
    }))
    .filter((group) => group.children.length > 0)
}

// 九语言 site locales：key 为 URL 前缀（'/' 为中文真源，内容在 docs/ 根，其余在 docs/<key>/）。
// 内容门禁：目标语言内容目录尚不存在时跳过（切换器不展示该语言），目录出现后自动失效（2026-10-15）
const SITE_LOCALES = {
  '/': {
    label: '简体中文',
    lang: 'zh-CN',
    title: 'lh-ui-vue2 · 企业级 Vue 2.7 国风组件库',
    description: '企业级 Vue 2.7 国风组件库',
  },
  '/en/': {
    label: 'English',
    lang: 'en-US',
    title: 'lh-ui-vue2 · Enterprise Vue 2.7 Chinese-style UI Library',
    description: 'Enterprise-grade Vue 2.7 ink-style component library',
  },
  '/zh-TW/': {
    label: '繁體中文',
    lang: 'zh-TW',
    title: 'lh-ui-vue2 · 企業級 Vue 2.7 國風元件庫',
    description: '企業級 Vue 2.7 國風元件庫',
  },
  '/ja/': {
    label: '日本語',
    lang: 'ja-JP',
    title: 'lh-ui-vue2 · Vue 2.7 向け中国風 UI ライブラリ',
    description: 'エンタープライズ向け Vue 2.7 中華風コンポーネントライブラリ',
  },
  '/ko/': {
    label: '한국어',
    lang: 'ko-KR',
    title: 'lh-ui-vue2 · Vue 2.7 용 중국풍 UI 라이브러리',
    description: '엔터프라이즈급 Vue 2.7 중국풍 컴포넌트 라이브러리',
  },
  '/es/': {
    label: 'Español',
    lang: 'es',
    title: 'lh-ui-vue2 · Biblioteca de UI de estilo chino para Vue 2.7',
    description: 'Biblioteca de componentes de estilo chino para Vue 2.7 de nivel empresarial',
  },
  '/ar/': {
    label: 'العربية',
    lang: 'ar',
    title: 'lh-ui-vue2 · مكتبة واجهة صينية الطراز لـ Vue 2.7',
    description: 'مكتبة مكوّنات احترافية لـ Vue 2.7 بأسلوب صيني',
  },
  '/fr/': {
    label: 'Français',
    lang: 'fr-FR',
    title: 'lh-ui-vue2 · Bibliothèque d\'UI au style chinois pour Vue 2.7',
    description: 'Bibliothèque de composants Vue 2.7 de style chinois pour les entreprises',
  },
  '/ru/': {
    label: 'Русский',
    lang: 'ru',
    title: 'lh-ui-vue2 · Библиотека UI в китайском стиле для Vue 2.7',
    description: 'Корпоративная библиотека компонентов Vue 2.7 в китайском стиле',
  },
}

function buildSiteLocales() {
  return Object.fromEntries(
    Object.entries(SITE_LOCALES).filter(([prefix]) => {
      if (prefix === '/') return true
      const dir = prefix.replace(/^\/+|\/+$/g, '')
      // __dirname 是 docs/.vuepress，locale 内容目录在 docs/<locale>，要上一层；
      // 原实现漏了 '..'，永远解析到 docs/.vuepress/<locale>（不存在），
      // 导致除 '/' 外全部 locale 被「门控」误过滤，siteData.locales 只剩根 locale
      return existsSync(resolve(__dirname, '..', dir))
    }),
  )
}

// ------------------------------------------------------------------------------
// locale 页面清单（构建期扫描，VuePress 1.x 变体）
//
// 与 VitePress 站同一机制：语言下拉按「当前页路径 + 目标 locale 前缀」拼链接，
// 译本缺页时切语言会 404。此处把每语言实际存在的页面收集成 JSON，供客户端
// 路由守卫（theme/enhanceApp.js）回退到目标语言首页；侧栏条目门禁由
// buildSidebar 的 existsSync 直接做（不分两处）。
//
// 生成物 docs/.vuepress/locale-pages.json（.gitignore），由 enhanceApp.js
// 静态 import（webpack 4 原生支持 JSON）；注意不能放 theme/ 目录——VuePress 1
// 的主题扫描会把 theme 下的非 .vue 文件卷入编译导致子进程崩溃。
// config 先于客户端 bundle 执行，dev / build 均保证文件就绪。新增译本 md 后
// 重启 dev 或重跑 build 即自动更新。
// ------------------------------------------------------------------------------
const NON_CONTENT_DIRS = new Set([
  '.vuepress',
  'public',
  '.beian',
  'node_modules',
  'scripts',
  ...Object.keys(SITE_LOCALES)
    .filter((p) => p !== '/')
    .map((p) => p.replace(/^\/+|\/+$/g, '')),
])

function collectPages(dir: string): string[] {
  const out: string[] = []
  const walk = (d: string, rel: string) => {
    for (const name of readdirSync(d)) {
      if (name.startsWith('.')) continue
      const full = resolve(d, name)
      if (statSync(full).isDirectory()) {
        if (NON_CONTENT_DIRS.has(name)) continue
        walk(full, rel ? `${rel}/${name}` : name)
      } else if (name.endsWith('.md')) {
        const slug = name.slice(0, -3)
        const path = rel ? `${rel}/${slug}` : slug
        // index.md / README.md 是目录首页，映射为空串（locale 根路径）
        out.push(path === 'index' || path === 'README' ? '' : path)
      }
    }
  }
  walk(dir, '')
  return out
}

function generateLocalePages(): Record<string, string[]> {
  const map: Record<string, string[]> = { root: collectPages(resolve(__dirname, '..')) }
  for (const prefix of Object.keys(SITE_LOCALES)) {
    if (prefix === '/') continue
    const key = prefix.replace(/^\/+|\/+$/g, '')
    const dir = resolve(__dirname, '..', key)
    if (existsSync(dir)) map[key] = collectPages(dir)
  }
  try {
    writeFileSync(
      resolve(__dirname, 'locale-pages.json'),
      JSON.stringify(map, null, 2) + '\n',
    )
  } catch {
    /* 只读环境（CI）静默失败 */
  }
  return map
}

generateLocalePages()

export default {
  // 部署到子路径（如 /lhui/vue2/）时通过 docs/.env.production 的 DOCS_BASE 配置
  base,
  // SEO <title> 用描述性文案（导航栏品牌标同时显示 title；vue2 站无 siteTitle 短名机制，
  // 保持与家族其他站一致的描述性标题）。文案与 docs/部署/seo-meta.json 同源
  title: 'lh-ui-vue2 · 企业级 Vue 2.7 国风组件库',
  description: '企业级 Vue 2.7 国风组件库',
  head: [
    // 静态资源放 .vuepress/public（v1 约定；VitePress 的 docs/public 已迁移），
    // href 写根绝对路径即可——非根 base 下 App.normalizeHeadTagUrls 会自动补前缀
    ['link', { rel: 'icon', type: 'image/png', sizes: '512x512', href: '/logo.png' }],
    ['link', { rel: 'icon', sizes: '32x32', href: '/favicon.ico' }],
    ['link', { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' }],
    ['meta', { property: 'og:image', content: siteUrl + 'og.png' }],
    ['meta', { name: 'description', content: '企业级 Vue 2.7 国风组件库，基于 @lh-ui/share 共享层的 UI 层实现。' }],
    ['meta', { name: 'keywords', content: 'Vue2,Vue 2.7,Component,UI,lh-ui,国风,组件库,水墨' }],
    ['meta', { property: 'og:title', content: 'lh-ui-vue2 · 企业级 Vue 2.7 国风组件库' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:url', content: siteUrl }],
    ['meta', { property: 'og:description', content: '企业级 Vue 2.7 国风组件库，基于 @lh-ui/share 共享层的 UI 层实现。' }],
    // Twitter Card
    ['meta', { name: 'twitter:card', content: 'summary' }],
    ['meta', { name: 'twitter:title', content: 'lh-ui-vue2 · Enterprise Vue 2 Chinese-style UI Library' }],
    [
      'meta',
      {
        name: 'twitter:description',
        content: 'Enterprise-grade Vue 2.7 UI component library with Chinese traditional aesthetics.',
      },
    ],
    // JSON-LD structured data
    [
      'script',
      { type: 'application/ld+json' },
      JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'lh-ui-vue2',
        description: '企业级 Vue 2.7 国风组件库',
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Web',
        programmingLanguage: 'TypeScript',
        url: siteUrl,
        author: { '@type': 'Organization', name: 'lhgb.top' },
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'CNY' },
      }),
    ],
    ['script', {}, DARK_FOUC_SCRIPT],
    ['script', {}, PRESET_FOUC_SCRIPT],
  ],
  plugins: [
    // 站点地图对齐 vitepress 时代的 sitemap.hostname 配置
    // exclude：404 路由不该被收录；changefreq：组件库文档更新频率远低于 daily
    // dateFormatter 兜底：last-updated 插件把 lastUpdated 转成 toLocaleString 字符串，
    // 其中 zh-TW / ko / ar 的本地化格式（如「上午10:40:00」「2‏/2‏/2026」）回传 new Date()
    // 会得到 Invalid Date，默认实现 toISOString() 直接抛 RangeError；解析失败时返回
    // undefined，该 URL 仅省略 lastmod（站点地图其余字段不受影响）
    [
      'sitemap',
      {
        hostname: siteUrl,
        exclude: ['/404.html'],
        changefreq: 'weekly',
        dateFormatter: (lastUpdated: unknown) => {
          const d = new Date(lastUpdated as string | number | Date)
          return Number.isNaN(d.getTime()) ? undefined : d.toISOString()
        },
      },
    ],
  ],
  locales: buildSiteLocales(),
  themeConfig: {
    // GitHub 徽标链接（v1 默认主题原生渲染 repo 图标）
    repo: 'lh-ui/lh-ui-vue2',
    repoLabel: 'GitHub',
    // navbar 左侧品牌标（默认主题走 $withBase，自动补 base）
    logo: '/logo.png',
    lastUpdated: true,
    smoothScroll: true,
    // v1 内置搜索的 placeholder 只支持全局单值（不按 locale 取），九语言无法逐一切换，
    // 用中英双语折中（其余语言用户看到同一提示词，搜索本身按当前页面内容匹配）
    searchPlaceholder: '搜索 / Search',
    searchMaxSuggestions: 10,
    locales: {
      '/': {
        nav: [
          { text: '指南', link: '/guide/install' },
          { text: '组件', link: '/components/button' },
          // 站点互链：各组件库文档统一部署在 www.lhgb.top/lhui/{库名}/
          { text: 'Vue3 版', link: 'https://www.lhgb.top/lhui/vue3/' },
        ],
        sidebar: {
          '/guide/': buildSidebar('/guide', guideGroups, 'zh-CN' as Lang),
          '/components/': buildSidebar('/components', componentGroups, 'zh-CN' as Lang),
        },
        lastUpdated: '最后更新',
      },
      '/en/': {
        nav: [
          { text: 'Guide', link: '/en/guide/install' },
          { text: 'Components', link: '/en/components/button' },
          // 站点互链：各组件库文档统一部署在 www.lhgb.top/lhui/{库名}/
          { text: 'Vue3 Version', link: 'https://www.lhgb.top/lhui/vue3/' },
        ],
        sidebar: {
          '/en/guide/': buildSidebar('/en/guide', guideGroups, 'en-US' as Lang),
          '/en/components/': buildSidebar('/en/components', componentGroups, 'en-US' as Lang),
        },
        lastUpdated: 'Last Updated',
      },
      '/zh-TW/': {
        nav: [
          { text: '指南', link: '/zh-TW/guide/install' },
          { text: '元件', link: '/zh-TW/components/button' },
          // 站点互链：各组件库文档统一部署在 www.lhgb.top/lhui/{库名}/
          { text: 'Vue3 版', link: 'https://www.lhgb.top/lhui/vue3/' },
        ],
        sidebar: {
          '/zh-TW/guide/': buildSidebar('/zh-TW/guide', guideGroups, 'zh-TW' as Lang),
          '/zh-TW/components/': buildSidebar('/zh-TW/components', componentGroups, 'zh-TW' as Lang),
        },
        lastUpdated: '最後更新',
      },
      '/ja/': {
        nav: [
          { text: 'ガイド', link: '/ja/guide/install' },
          { text: 'コンポーネント', link: '/ja/components/button' },
          // 站点互链：各组件库文档统一部署在 www.lhgb.top/lhui/{库名}/
          { text: 'Vue3 版', link: 'https://www.lhgb.top/lhui/vue3/' },
        ],
        sidebar: {
          '/ja/guide/': buildSidebar('/ja/guide', guideGroups, 'ja-JP' as Lang),
          '/ja/components/': buildSidebar('/ja/components', componentGroups, 'ja-JP' as Lang),
        },
        lastUpdated: '最終更新',
      },
      '/ko/': {
        nav: [
          { text: '가이드', link: '/ko/guide/install' },
          { text: '컴포넌트', link: '/ko/components/button' },
          // 站点互链：各组件库文档统一部署在 www.lhgb.top/lhui/{库名}/
          { text: 'Vue3 버전', link: 'https://www.lhgb.top/lhui/vue3/' },
        ],
        sidebar: {
          '/ko/guide/': buildSidebar('/ko/guide', guideGroups, 'ko-KR' as Lang),
          '/ko/components/': buildSidebar('/ko/components', componentGroups, 'ko-KR' as Lang),
        },
        lastUpdated: '최근 업데이트',
      },
      '/es/': {
        nav: [
          { text: 'Guía', link: '/es/guide/install' },
          { text: 'Componentes', link: '/es/components/button' },
          // 站点互链：各组件库文档统一部署在 www.lhgb.top/lhui/{库名}/
          { text: 'Versión Vue3', link: 'https://www.lhgb.top/lhui/vue3/' },
        ],
        sidebar: {
          '/es/guide/': buildSidebar('/es/guide', guideGroups, 'es' as Lang),
          '/es/components/': buildSidebar('/es/components', componentGroups, 'es' as Lang),
        },
        lastUpdated: 'Última actualización',
      },
      '/ar/': {
        nav: [
          { text: 'دليل', link: '/ar/guide/install' },
          { text: 'المكوّنات', link: '/ar/components/button' },
          // 站点互链：各组件库文档统一部署在 www.lhgb.top/lhui/{库名}/
          { text: 'إصدار Vue3', link: 'https://www.lhgb.top/lhui/vue3/' },
        ],
        sidebar: {
          '/ar/guide/': buildSidebar('/ar/guide', guideGroups, 'ar' as Lang),
          '/ar/components/': buildSidebar('/ar/components', componentGroups, 'ar' as Lang),
        },
        lastUpdated: 'آخر تحديث',
      },
      '/fr/': {
        nav: [
          { text: 'Guide', link: '/fr/guide/install' },
          { text: 'Composants', link: '/fr/components/button' },
          // 站点互链：各组件库文档统一部署在 www.lhgb.top/lhui/{库名}/
          { text: 'Version Vue3', link: 'https://www.lhgb.top/lhui/vue3/' },
        ],
        sidebar: {
          '/fr/guide/': buildSidebar('/fr/guide', guideGroups, 'fr-FR' as Lang),
          '/fr/components/': buildSidebar('/fr/components', componentGroups, 'fr-FR' as Lang),
        },
        lastUpdated: 'Dernière mise à jour',
      },
      '/ru/': {
        nav: [
          { text: 'Руководство', link: '/ru/guide/install' },
          { text: 'Компоненты', link: '/ru/components/button' },
          // 站点互链：各组件库文档统一部署在 www.lhgb.top/lhui/{库名}/
          { text: 'Версия Vue3', link: 'https://www.lhgb.top/lhui/vue3/' },
        ],
        sidebar: {
          '/ru/guide/': buildSidebar('/ru/guide', guideGroups, 'ru' as Lang),
          '/ru/components/': buildSidebar('/ru/components', componentGroups, 'ru' as Lang),
        },
        lastUpdated: 'Последнее обновление',
      },
    },
  },
  // config.ts 经 bundle-require（esbuild）转译加载，不做类型检查；webpack-chain
  // 的完整类型在 docs 包内没有类型源，这里用宽松签名
  chainWebpack: (config: any) => {
    // TS 支持：@vuepress/core 不内置 ts-loader，库源码（.ts + SFC lang="ts"）与
    // theme/enhanceApp.js 引入的 .ts 模块全靠这条规则；transpileOnly 只转译不查类型
    // （类型检查由各仓自身的 pnpm typecheck 负责）；appendTsSuffixTo 让 vue-loader 15
    // 的 SFC script lang="ts" 块也走 ts-loader
    config.module
      .rule('ts')
      .test(/\.ts$/)
      .use('ts-loader')
      .loader('ts-loader')
      .options({
        transpileOnly: true,
        happyPackMode: true,
        appendTsSuffixTo: [/\.vue$/],
        // ts-loader 向上查到仓库根 tsconfig（target: es2020），?? / ?. 原样保留；
        // webpack 4 的 acorn 只到 ES2019，解析阶段就 "Module parse failed"。
        // 这里覆盖到 es2018，仅影响 docs 构建的产物语法，不碰库的 tsconfig
        compilerOptions: { target: 'es2018' },
      })
    // 目录式导入（enhanceApp.js 的 '../../../src'、DemoBlock 的 '../../../dev/demos'）
    // 要解析到 index.ts：v1 默认 extensions 只有 .js/.jsx/.vue/.json/.styl，得补 .ts。
    // 关键顺序：.ts 必须排在 .vue 前面。库源码里每个组件目录都同时有 src/index.ts
    // （composable）与 src/index.vue（组件），SFC 里 `import { useLhXxx } from './index'`
    // 一律指 .ts；.ts 排在 .vue 之后会命中 index.vue，形成循环导入，useLhXxx 拿到
    // undefined，demo 全部渲染成空注释节点（vite 默认扩展名不含 .vue，所以库本体无此问题）。
    // 全仓 .ts 与 .vue 的同名碰撞只有这一类，且全部要 .ts，重排无其它副作用
    config.resolve.extensions.delete('.ts')
    config.resolve.extensions.delete('.vue')
    config.resolve.extensions.add('.ts')
    config.resolve.extensions.add('.vue')
    // demo 模板字符串需要运行时编译器：vue 别名到完整构建（dev 沙箱同款，红线 #10 的 docs 版）。
    // 用子路径而非绝对路径，保证解析到 docs 包自装的 vue@2.7.16，与库源码引用同一实例
    config.resolve.alias.set('vue$', 'vue/dist/vue.esm.js')
    // 库源码联动：活渲染直接吃 src/ 源码（vue-loader15 + 上面的 ts-loader 编译 Options API）
    config.resolve.alias.set('@lh-ui/vue2$', resolve(__dirname, '../../src/index.ts'))
    // 家族布局下解析到同级 lh-ui-share 源码；兄弟仓不存在时守卫返回空对象、回退 npm 包
    const shareAliases = createLocalShareAliasesWebpack(resolve(__dirname, '../..'))
    for (const [key, value] of Object.entries(shareAliases)) {
      config.resolve.alias.set(key, value)
    }
  },
}
