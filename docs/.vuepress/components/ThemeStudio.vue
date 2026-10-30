<script lang="ts">
import { defineComponent } from 'vue'
import { LH_THEME_PRESETS, buildPresetStyleText, buildPresetDarkVars } from '@lh-ui/share/theme'
import type { LhThemePresetName } from '@lh-ui/share/theme'

/**
 * 主题定制台（docs 站交互组件）
 *
 * 预设选择 → 颜色面板逐令牌编辑 → 预览区实时生效（含明/暗切换）→ 导出一份 scss：
 *   @use '@lh-ui/share/styles/index.scss'; + :root 令牌块 + 暗色适配块。
 *
 * 预览采用「局部 CSS 变量注入」（与 ConfigProvider 同机制），不写 documentElement
 * 内联 style，避免压过 var-dark.scss 的暗色变量；导出文本由 buildPresetStyleText 生成，
 * 暗色块与 share 预设机制完全一致。
 *
 * 仅依赖 vue + @lh-ui/share/theme 与全站样式（lh-* BEM 类名），便于其它端的 docs 站
 * 原样复用（vue2 docs 直接引入同一文件）。
 *
 * 双兼容约定（本文件在 lh-ui-plus（VitePress/Vue3）与 lh-ui-vue2（VuePress/Vue 2.7）
 * 两仓逐字节同步，由 verify:docs-sync 守护）：
 * - Options API + defineComponent：Vue 2.7 与 Vue 3 均可运行（Vue 2.7 的 vue-loader 15
 *   不支持 <script setup>；Vue 3.5 已移除 Vue.extend，只能用 defineComponent）
 * - 不 import vitepress：语言检测用 $lang（VuePress 1.x 原生）+ pathname 前缀兜底
 *   （VitePress 侧），不用 useData
 * - 模板只用两代编译器共有语法：无 TS 断言（as）、无 v-model 参数、无 .prop 修饰符
 * - 样式里 --vp-c-* 均带 fallback，VitePress 之外的环境走 fallback 色
 */

interface TokenField {
  key: string
  /** 九语言展示名（与 docs 站语言键一致） */
  labels: Record<string, string>
  /** 空值表示跟随默认链路（如 selected-color → primary-color-active） */
  optional?: boolean
}

interface TokenGroup {
  labels: Record<string, string>
  tokens: TokenField[]
}

/** 令牌默认值（styles/theme/common/var.scss 的青花瓷明色基线） */
const DEFAULTS: Record<string, string> = {
  '--lh-primary-color': '#2B4C7C',
  '--lh-primary-color-hover': '#3D649E',
  '--lh-primary-color-active': '#1F3A5F',
  '--lh-primary-color-bg': '#E8EDF3',
  '--lh-primary-color-border': '#D4DCE8',
  '--lh-color-on-primary': '#FFFFFF',
  '--lh-selected-color': '',
  '--lh-success-color': '#5B8C5A',
  '--lh-warning-color': '#C4A35A',
  '--lh-danger-color': '#B23A3A',
  '--lh-info-color': '#7A7A7A',
  '--lh-text-primary': '#2C2C2C',
  '--lh-text-regular': '#5A5A5A',
  '--lh-text-secondary': '#8A8A8A',
  '--lh-bg-color': '#FAF6F0',
  '--lh-bg-color-page': '#F5F0EB',
  '--lh-border-color-base': '#D8D3CC',
  '--lh-border-color-light': '#E5E0D8',
}

const GROUPS: TokenGroup[] = [
  {
    labels: {
      'zh-CN': '主色',
      'en-US': 'Primary',
      'zh-TW': '主色',
      'ja-JP': 'メインカラー',
      'ko-KR': '주색',
      es: 'Color principal',
      ar: 'اللون الأساسي',
      'fr-FR': 'Couleur principale',
      ru: 'Основной цвет',
    },
    tokens: [
      {
        key: '--lh-primary-color',
        labels: { 'zh-CN': '主色', 'en-US': 'Primary', 'zh-TW': '主色', 'ja-JP': 'メインカラー', 'ko-KR': '주색', es: 'Color principal', ar: 'اللون الأساسي', 'fr-FR': 'Couleur principale', ru: 'Основной цвет' },
      },
      {
        key: '--lh-primary-color-hover',
        labels: { 'zh-CN': '悬停', 'en-US': 'Hover', 'zh-TW': '懸停', 'ja-JP': 'ホバー', 'ko-KR': '마우스오버', es: 'Hover', ar: 'تمرير', 'fr-FR': 'Survol', ru: 'При наведении' },
      },
      {
        key: '--lh-primary-color-active',
        labels: { 'zh-CN': '按压', 'en-US': 'Active', 'zh-TW': '按壓', 'ja-JP': '押下時', 'ko-KR': '누름', es: 'Activo', ar: 'الضغط', 'fr-FR': 'Activé', ru: 'При нажатии' },
      },
      {
        key: '--lh-primary-color-bg',
        labels: { 'zh-CN': '主色底', 'en-US': 'Primary bg', 'zh-TW': '主色底', 'ja-JP': 'メインカラー背景', 'ko-KR': '주색 배경', es: 'Fondo principal', ar: 'خلفية اللون الأساسي', 'fr-FR': 'Fond principal', ru: 'Фон основного' },
      },
      {
        key: '--lh-primary-color-border',
        labels: { 'zh-CN': '主色边框', 'en-US': 'Primary border', 'zh-TW': '主色邊框', 'ja-JP': 'メインカラー境界', 'ko-KR': '주색 테두리', es: 'Borde principal', ar: 'حدود اللون الأساسي', 'fr-FR': 'Bordure principale', ru: 'Граница основного' },
      },
    ],
  },
  {
    labels: {
      'zh-CN': '主色衍生',
      'en-US': 'Primary-derived',
      'zh-TW': '主色衍生',
      'ja-JP': 'メインカラー派生',
      'ko-KR': '주색 파생',
      es: 'Derivados del principal',
      ar: 'مشتقات اللون الأساسي',
      'fr-FR': 'Dérivés du principal',
      ru: 'Производные основного',
    },
    tokens: [
      {
        key: '--lh-color-on-primary',
        labels: { 'zh-CN': '主色底文字', 'en-US': 'Text on primary', 'zh-TW': '主色底文字', 'ja-JP': 'メインカラー上の文字', 'ko-KR': '주색 위 글자', es: 'Texto sobre principal', ar: 'النص على اللون الأساسي', 'fr-FR': 'Texte sur principal', ru: 'Текст на основном' },
      },
      {
        key: '--lh-selected-color',
        labels: { 'zh-CN': '选中态文字', 'en-US': 'Selected text', 'zh-TW': '選中態文字', 'ja-JP': '選択状態の文字', 'ko-KR': '선택된 글자', es: 'Texto seleccionado', ar: 'النص المحدد', 'fr-FR': 'Texte sélectionné', ru: 'Выделенный текст' },
        optional: true,
      },
    ],
  },
  {
    labels: {
      'zh-CN': '功能色',
      'en-US': 'Functional',
      'zh-TW': '功能色',
      'ja-JP': '機能色',
      'ko-KR': '기능색',
      es: 'Colores funcionales',
      ar: 'ألوان وظيفية',
      'fr-FR': 'Couleurs fonctionnelles',
      ru: 'Функциональные цвета',
    },
    tokens: [
      {
        key: '--lh-success-color',
        labels: { 'zh-CN': '成功', 'en-US': 'Success', 'zh-TW': '成功', 'ja-JP': '成功', 'ko-KR': '성공', es: 'Éxito', ar: 'نجاح', 'fr-FR': 'Succès', ru: 'Успех' },
      },
      {
        key: '--lh-warning-color',
        labels: { 'zh-CN': '警告', 'en-US': 'Warning', 'zh-TW': '警告', 'ja-JP': '警告', 'ko-KR': '경고', es: 'Advertencia', ar: 'تحذير', 'fr-FR': 'Avertissement', ru: 'Предупреждение' },
      },
      {
        key: '--lh-danger-color',
        labels: { 'zh-CN': '危险', 'en-US': 'Danger', 'zh-TW': '危險', 'ja-JP': '危険', 'ko-KR': '위험', es: 'Peligro', ar: 'خطر', 'fr-FR': 'Danger', ru: 'Опасность' },
      },
      {
        key: '--lh-info-color',
        labels: { 'zh-CN': '信息', 'en-US': 'Info', 'zh-TW': '資訊', 'ja-JP': '情報', 'ko-KR': '정보', es: 'Información', ar: 'معلومات', 'fr-FR': 'Info', ru: 'Информация' },
      },
    ],
  },
  {
    labels: {
      'zh-CN': '文本',
      'en-US': 'Text',
      'zh-TW': '文字',
      'ja-JP': 'テキスト',
      'ko-KR': '텍스트',
      es: 'Texto',
      ar: 'النص',
      'fr-FR': 'Texte',
      ru: 'Текст',
    },
    tokens: [
      {
        key: '--lh-text-primary',
        labels: { 'zh-CN': '主要文字', 'en-US': 'Primary text', 'zh-TW': '主要文字', 'ja-JP': '主要テキスト', 'ko-KR': '주요 글자', es: 'Texto principal', ar: 'النص الرئيسي', 'fr-FR': 'Texte principal', ru: 'Основной текст' },
      },
      {
        key: '--lh-text-regular',
        labels: { 'zh-CN': '常规文字', 'en-US': 'Regular text', 'zh-TW': '常規文字', 'ja-JP': '通常テキスト', 'ko-KR': '일반 글자', es: 'Texto regular', ar: 'النص العادي', 'fr-FR': 'Texte normal', ru: 'Обычный текст' },
      },
      {
        key: '--lh-text-secondary',
        labels: { 'zh-CN': '次要文字', 'en-US': 'Secondary text', 'zh-TW': '次要文字', 'ja-JP': '補助テキスト', 'ko-KR': '보조 글자', es: 'Texto secundario', ar: 'النص الثانوي', 'fr-FR': 'Texte secondaire', ru: 'Вторичный текст' },
      },
    ],
  },
  {
    labels: {
      'zh-CN': '背景',
      'en-US': 'Background',
      'zh-TW': '背景',
      'ja-JP': '背景',
      'ko-KR': '배경',
      es: 'Fondo',
      ar: 'الخلفية',
      'fr-FR': 'Fond',
      ru: 'Фон',
    },
    tokens: [
      {
        key: '--lh-bg-color',
        labels: { 'zh-CN': '容器背景', 'en-US': 'Container bg', 'zh-TW': '容器背景', 'ja-JP': 'コンテナ背景', 'ko-KR': '컨테이너 배경', es: 'Fondo del contenedor', ar: 'خلفية الحاوية', 'fr-FR': 'Fond du conteneur', ru: 'Фон контейнера' },
      },
      {
        key: '--lh-bg-color-page',
        labels: { 'zh-CN': '页面背景', 'en-US': 'Page bg', 'zh-TW': '頁面背景', 'ja-JP': 'ページ背景', 'ko-KR': '페이지 배경', es: 'Fondo de página', ar: 'خلفية الصفحة', 'fr-FR': 'Fond de page', ru: 'Фон страницы' },
      },
    ],
  },
  {
    labels: {
      'zh-CN': '边框',
      'en-US': 'Border',
      'zh-TW': '邊框',
      'ja-JP': '境界線',
      'ko-KR': '테두리',
      es: 'Borde',
      ar: 'الحدود',
      'fr-FR': 'Bordure',
      ru: 'Граница',
    },
    tokens: [
      {
        key: '--lh-border-color-base',
        labels: { 'zh-CN': '基础边框', 'en-US': 'Base border', 'zh-TW': '基礎邊框', 'ja-JP': '基本境界', 'ko-KR': '기본 테두리', es: 'Borde base', ar: 'الحدود الأساسية', 'fr-FR': 'Bordure de base', ru: 'Базовая граница' },
      },
      {
        key: '--lh-border-color-light',
        labels: { 'zh-CN': '浅边框', 'en-US': 'Light border', 'zh-TW': '淺邊框', 'ja-JP': '明るい境界', 'ko-KR': '밝은 테두리', es: 'Borde claro', ar: 'الحدود الفاتحة', 'fr-FR': 'Bordure claire', ru: 'Светлая граница' },
      },
    ],
  },
]

const ALL_TOKENS = GROUPS.flatMap((g) => g.tokens.map((t) => t.key))

export default defineComponent({
  name: 'ThemeStudio',
  data() {
    return {
      /** 逐令牌当前值（键全部预声明，Vue2/Vue3 响应式一致） */
      vars: { ...DEFAULTS } as Record<string, string>,
      selectedPreset: 'cerblue' as LhThemePresetName | 'custom',
      isDark: false,
      copied: false,
    }
  },
  computed: {
    /**
     * 当前页面语言键（docs 站九语言统一）。
     * VuePress 1.x 有原生 $lang（SSR 正确）；VitePress 无 $lang，退回 pathname 前缀。
     * 中文真源在根路径，其余语言在 /<locale-key>/ 前缀下。
     */
    lang(): string {
      const lang = (this as unknown as { $lang?: string }).$lang
      if (lang) return lang
      if (typeof location === 'undefined') return 'zh-CN'
      const path = location.pathname
      const PREFIX_TO_LANG: Record<string, string> = {
        '/en/': 'en-US',
        '/zh-TW/': 'zh-TW',
        '/ja/': 'ja-JP',
        '/ko/': 'ko-KR',
        '/es/': 'es',
        '/ar/': 'ar',
        '/fr/': 'fr-FR',
        '/ru/': 'ru',
      }
      for (const [prefix, key] of Object.entries(PREFIX_TO_LANG)) {
        if (path.includes(prefix)) return key
      }
      return 'zh-CN'
    },
    /** Options API 下模板只能访问实例成员，模块常量须经 computed 暴露 */
    presets() {
      return LH_THEME_PRESETS
    },
    groups() {
      return GROUPS
    },
    /** 导出用的非空令牌集 */
    exportVars(): Record<string, string> {
      const out: Record<string, string> = {}
      for (const [key, value] of Object.entries(this.vars)) {
        if (value.trim()) out[key] = value.trim()
      }
      return out
    },
    /** 预览容器的局部令牌注入；暗色块与导出文本同源（都走 buildPresetDarkVars），
     *  保证「预览区看到的」和「导出文件里的」完全一致 */
    previewStyle(): Record<string, string> {
      const style: Record<string, string> = { ...this.exportVars }
      if (this.isDark) Object.assign(style, buildPresetDarkVars(this.exportVars))
      return style
    },
    scssText(): string {
      const date = new Date().toISOString().slice(0, 10)
      return `/* lh-ui 自定义主题 —— 由主题定制台生成（${date}）
 * 令牌定义见 @lh-ui/share/styles/theme/common/var.scss；暗色块与预设机制同源
 *（浅主色下 --lh-color-on-primary / --lh-selected-color 需显式声明，否则白字不达 AA） */
@use '@lh-ui/share/styles/index.scss';

${buildPresetStyleText(this.exportVars)}
`
    },
    /** 界面文案九语言字典；未知语言回退中文 */
    t(): Record<string, string> {
      const T: Record<string, Record<string, string>> = {
        preset: {
          'zh-CN': '预设',
          'en-US': 'Preset',
          'zh-TW': '預設',
          'ja-JP': 'プリセット',
          'ko-KR': '사전 설정',
          es: 'Predefinido',
          ar: 'مسبق الإعداد',
          'fr-FR': 'Préréglage',
          ru: 'Пресет',
        },
        custom: {
          'zh-CN': '自定义',
          'en-US': 'Custom',
          'zh-TW': '自訂',
          'ja-JP': 'カスタム',
          'ko-KR': '사용자 정의',
          es: 'Personalizado',
          ar: 'مخصص',
          'fr-FR': 'Personnalisé',
          ru: 'Пользовательский',
        },
        preview: {
          'zh-CN': '实时预览',
          'en-US': 'Live preview',
          'zh-TW': '即時預覽',
          'ja-JP': 'ライブプレビュー',
          'ko-KR': '실시간 미리보기',
          es: 'Vista previa en vivo',
          ar: 'معاينة مباشرة',
          'fr-FR': 'Aperçu en direct',
          ru: 'Живой предпросмотр',
        },
        light: {
          'zh-CN': '明色',
          'en-US': 'Light',
          'zh-TW': '明色',
          'ja-JP': 'ライト',
          'ko-KR': '라이트',
          es: 'Claro',
          ar: 'فاتح',
          'fr-FR': 'Clair',
          ru: 'Светлая',
        },
        dark: {
          'zh-CN': '暗色',
          'en-US': 'Dark',
          'zh-TW': '暗色',
          'ja-JP': 'ダーク',
          'ko-KR': '다크',
          es: 'Oscuro',
          ar: 'داكن',
          'fr-FR': 'Sombre',
          ru: 'Тёмная',
        },
        export: {
          'zh-CN': '导出 SCSS',
          'en-US': 'Export SCSS',
          'zh-TW': '匯出 SCSS',
          'ja-JP': 'SCSS をエクスポート',
          'ko-KR': 'SCSS 내보내기',
          es: 'Exportar SCSS',
          ar: 'تصدير SCSS',
          'fr-FR': 'Exporter SCSS',
          ru: 'Экспорт SCSS',
        },
        copy: {
          'zh-CN': '复制',
          'en-US': 'Copy',
          'zh-TW': '複製',
          'ja-JP': 'コピー',
          'ko-KR': '복사',
          es: 'Copiar',
          ar: 'نسخ',
          'fr-FR': 'Copier',
          ru: 'Копировать',
        },
        copied: {
          'zh-CN': '已复制',
          'en-US': 'Copied',
          'zh-TW': '已複製',
          'ja-JP': 'コピーしました',
          'ko-KR': '복사됨',
          es: 'Copiado',
          ar: 'تم النسخ',
          'fr-FR': 'Copié',
          ru: 'Скопировано',
        },
        download: {
          'zh-CN': '下载 .scss',
          'en-US': 'Download .scss',
          'zh-TW': '下載 .scss',
          'ja-JP': '.scss をダウンロード',
          'ko-KR': '.scss 다운로드',
          es: 'Descargar .scss',
          ar: 'تنزيل .scss',
          'fr-FR': 'Télécharger .scss',
          ru: 'Скачать .scss',
        },
        reset: {
          'zh-CN': '重置',
          'en-US': 'Reset',
          'zh-TW': '重設',
          'ja-JP': 'リセット',
          'ko-KR': '재설정',
          es: 'Restablecer',
          ar: 'إعادة تعيين',
          'fr-FR': 'Réinitialiser',
          ru: 'Сбросить',
        },
        hint: {
          'zh-CN': '编辑的令牌只作用于预览区（与 ConfigProvider 同机制）；导出的文件已包含暗色适配。',
          'en-US':
            'Tokens you edit apply to the preview area only (same mechanism as ConfigProvider). The exported file also works in dark mode.',
          'zh-TW': '編輯的令牌只作用於預覽區（與 ConfigProvider 同機制）；匯出的檔案已包含暗色適配。',
          'ja-JP':
            '編集したトークンはプレビューエリアにのみ適用されます（ConfigProvider と同じ仕組み）。エクスポートしたファイルにもダークモード適応が含まれます。',
          'ko-KR':
            '편집한 토큰은 미리보기 영역에만 적용됩니다(ConfigProvider 와 동일한 방식). 내보낸 파일에도 다크 모드 적응이 포함되어 있습니다.',
          es: 'Los tokens que editas solo se aplican al área de vista previa (mismo mecanismo que ConfigProvider). El archivo exportado también funciona en modo oscuro.',
          ar: 'الرموز التي تعدّلها تنطبق فقط على منطقة المعاينة (نفس آلية ConfigProvider). الملف المُصدَّر يدعم أيضاً الوضع الداكن.',
          'fr-FR': "Les jetons que vous modifiez ne s'appliquent qu'à la zone d'aperçu (même mécanisme que ConfigProvider). Le fichier exporté fonctionne aussi en mode sombre.",
          ru: 'Токены, которые вы редактируете, применяются только к области предпросмотра (тот же механизм, что у ConfigProvider). Экспортированный файл также поддерживает тёмную тему.',
        },
        followDefault: {
          'zh-CN': '跟随默认链路',
          'en-US': 'follows default chain',
          'zh-TW': '跟隨預設鏈路',
          'ja-JP': 'デフォルトチェーンに従う',
          'ko-KR': '기본 체인 따르기',
          es: 'sigue la cadena predeterminada',
          ar: 'يتبع السلسلة الافتراضية',
          'fr-FR': 'suit la chaîne par défaut',
          ru: 'следует цепочке по умолчанию',
        },
      }
      const lang = this.lang
      const out: Record<string, string> = {}
      for (const key in T) out[key] = T[key][lang] ?? T[key]['zh-CN']
      return out
    },
  },
  /** 挂载时用站点当前生效值初始化（站点可能已切到别的预设） */
  mounted() {
    for (const token of ALL_TOKENS) {
      const value = getComputedStyle(document.documentElement).getPropertyValue(token).trim()
      // 只采纳 hex：getComputedStyle 返回的是 var() 已代换的计算值，暗色下
      // --lh-primary-color-bg / --lh-selected-color 会是 color-mix(...) 文本，
      // 原样写进 <input type="color"> 会被浏览器拒绝并报 "does not conform to the
      // required format"（空串同理）。非 hex 的留给预览自身的暗色块处理。
      if (/^#[0-9a-fA-F]{6}$/.test(value)) this.vars[token] = value
    }
    // 令牌采集后反查命中的预设，下拉框才和站点当前预设同步（否则恒显默认项）。
    // 站点暗色下 buildPresetStyleText 的暗色块会把部分令牌覆盖成 color-mix(...)
    // （深主色预设连主色本身都被提亮），这些令牌采集不进 vars，也没有可比的 hex 文本，
    // 所以期望值要走一遍同样的暗色适配，且只比较两边都能以 hex 观测到的令牌。
    const siteDark =
      document.documentElement.classList.contains('dark') ||
      document.documentElement.getAttribute('data-theme') === 'dark'
    const isHex = (v: unknown): boolean => typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v)
    const matched = LH_THEME_PRESETS.find((preset) => {
      const expected = siteDark ? { ...preset.vars, ...buildPresetDarkVars(preset.vars) } : preset.vars
      return Object.entries(preset.vars).every(([key]) => {
        const current = this.vars[key]
        const want = expected[key]
        // 非 hex 的派生令牌（暗色覆盖的 color-mix）无法观测，跳过；能观测的必须一致
        if (!isHex(current) || !isHex(want)) return true
        return current.toLowerCase() === want.toLowerCase()
      })
    })
    this.selectedPreset = matched ? matched.name : 'custom'
  },
  methods: {
    /** select 的 change 转发：模板表达式不写 TS 断言（as），类型收窄在脚本内完成 */
    onPresetChange(e: Event) {
      this.applyPreset((e.target as HTMLSelectElement).value as LhThemePresetName)
    },
    applyPreset(name: LhThemePresetName) {
      this.selectedPreset = name
      const preset = LH_THEME_PRESETS.find((p) => p.name === name)
      if (!preset) return
      // 预设只覆盖它声明的令牌，其余保持站点当前值
      for (const [key, value] of Object.entries(preset.vars)) this.vars[key] = value
    },
    onTokenInput(_key: string) {
      this.selectedPreset = 'custom'
    },
    /**
     * 颜色输入框的取值：只接受 hex（#rrggbb）。
     * 空串（可选令牌跟随默认链路）或在 hex 文本框里键入的 color-mix() 等文本，
     * 直接写进 <input type="color"> 会被浏览器拒绝并刷 "does not conform to the
     * required format" 警告，故统一回退到一个中性占位色；真实值仍由 vars 保存与导出。
     */
    colorInputValue(v: string | undefined): string {
      return /^#[0-9a-fA-F]{6}$/.test(v ?? '') ? (v as string) : '#cccccc'
    },
    onColorInput(key: string, e: Event) {
      this.vars[key] = (e.target as HTMLInputElement).value
      this.onTokenInput(key)
    },
    resetAll() {
      Object.assign(this.vars, DEFAULTS)
      this.selectedPreset = 'cerblue'
    },
    tField(t: TokenField) {
      return t.labels[this.lang] ?? t.labels['zh-CN']
    },
    tGroup(g: TokenGroup) {
      return g.labels[this.lang] ?? g.labels['zh-CN']
    },
    /** 预设名是意境词品牌名：中文站显中文，其余语言显英文对照名 */
    presetLabel(p: { label: string; labelEn: string }) {
      return this.lang === 'zh-CN' ? p.label : p.labelEn
    },
    async copyExport() {
      try {
        await navigator.clipboard.writeText(this.scssText)
        this.copied = true
        setTimeout(() => (this.copied = false), 1500)
      } catch {
        // 回退：选中文本域内容
        const ta = document.querySelector<HTMLTextAreaElement>('.theme-studio__export-code')
        ta?.select()
        document.execCommand('copy')
      }
    },
    downloadExport() {
      const blob = new Blob([this.scssText], { type: 'text/scss;charset=utf-8' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'lh-theme.scss'
      a.click()
      URL.revokeObjectURL(url)
    },
  },
})
</script>

<template>
  <div class="theme-studio">
    <div class="theme-studio__toolbar">
      <label class="theme-studio__field">
        <span>{{ t.preset }}</span>
        <select
          v-model="selectedPreset"
          class="theme-studio__select"
          @change="onPresetChange($event)"
        >
          <option
            v-for="p in presets"
            :key="p.name"
            :value="p.name"
          >
            {{ presetLabel(p) }}（{{ p.name }}）
          </option>
          <option value="custom">{{ t.custom }}</option>
        </select>
      </label>
      <button
        class="theme-studio__btn"
        @click="resetAll"
      >
        {{ t.reset }}
      </button>
    </div>

    <div class="theme-studio__panel">
      <div
        v-for="g in groups"
        :key="g.labels['zh-CN']"
        class="theme-studio__group"
      >
        <div class="theme-studio__group-title">{{ tGroup(g) }}</div>
        <div
          v-for="token in g.tokens"
          :key="token.key"
          class="theme-studio__token"
        >
          <input
            class="theme-studio__color"
            type="color"
            :value="colorInputValue(vars[token.key])"
            :disabled="!vars[token.key]"
            :aria-label="token.key"
            @input="onColorInput(token.key, $event)"
          >
          <input
            v-model="vars[token.key]"
            class="theme-studio__hex"
            :placeholder="token.optional ? t.followDefault : token.key"
            @input="onTokenInput(token.key)"
          >
          <span class="theme-studio__token-name">{{ token.key }}</span>
        </div>
      </div>
    </div>

    <div class="theme-studio__preview-head">
      <span>{{ t.preview }}</span>
      <button
        class="theme-studio__btn theme-studio__btn--toggle"
        :class="{ 'is-dark': isDark }"
        @click="isDark = !isDark"
      >
        {{ isDark ? '🌙 ' + t.dark : '☀️ ' + t.light }}
      </button>
    </div>
    <div
      class="theme-studio__preview"
      :data-theme="isDark ? 'dark' : undefined"
      :style="previewStyle"
    >
      <button class="lh-button lh-button--primary">主要按钮</button>
      <button class="lh-button lh-button--default">默认按钮</button>
      <button class="lh-button lh-button--success">成功</button>
      <button class="lh-button lh-button--warning">警告</button>
      <button class="lh-button lh-button--danger">危险</button>
      <span class="lh-tag lh-tag--primary">标签</span>
      <span class="lh-tag lh-tag--success">标签</span>
      <span class="lh-tag lh-tag--danger">标签</span>
      <p class="theme-studio__sample-text">
        <strong>主要文字</strong>·常规文字·<span class="theme-studio__secondary">次要文字</span>
      </p>
    </div>
    <p class="theme-studio__hint">{{ t.hint }}</p>

    <div class="theme-studio__export-head">{{ t.export }}</div>
    <div class="theme-studio__export">
      <div class="theme-studio__export-actions">
        <button
          class="theme-studio__btn theme-studio__btn--primary"
          @click="copyExport"
        >
          {{ copied ? t.copied : t.copy }}
        </button>
        <button
          class="theme-studio__btn"
          @click="downloadExport"
        >
          {{ t.download }}
        </button>
      </div>
      <textarea
        class="theme-studio__export-code"
        :value="scssText"
        readonly
        rows="10"
        spellcheck="false"
      />
    </div>
  </div>
</template>

<style scoped>
.theme-studio {
  border: 1px solid var(--vp-c-border, #e2e8f0);
  border-radius: 12px;
  padding: 16px;
  background-color: var(--vp-c-bg-soft, #fafafa);
}

.theme-studio__toolbar,
.theme-studio__preview-head,
.theme-studio__export-head {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  font-weight: 600;
  margin-bottom: 12px;
}

.theme-studio__field {
  display: flex;
  align-items: center;
  gap: 8px;
}

.theme-studio__select,
.theme-studio__hex,
.theme-studio__export-code {
  border: 1px solid var(--vp-c-border, #d0d7de);
  border-radius: 8px;
  padding: 6px 10px;
  background-color: var(--vp-c-bg, #fff);
  color: var(--vp-c-text-1, #333);
  font-size: 13px;
}

.theme-studio__btn {
  border: 1px solid var(--vp-c-border, #d0d7de);
  border-radius: 8px;
  padding: 6px 14px;
  background-color: var(--vp-c-bg, #fff);
  color: var(--vp-c-text-1, #333);
  font-size: 13px;
  cursor: pointer;
  transition: all 0.15s;
}

.theme-studio__btn:hover {
  border-color: var(--lh-primary-color);
  color: var(--lh-primary-color);
}

.theme-studio__btn--primary {
  background-color: var(--lh-primary-color);
  border-color: var(--lh-primary-color);
  color: var(--lh-color-on-primary, #fff);
}

.theme-studio__btn--primary:hover {
  background-color: var(--lh-primary-color-hover);
  border-color: var(--lh-primary-color-hover);
  color: var(--lh-color-on-primary, #fff);
}

.theme-studio__btn--toggle.is-dark {
  background-color: #1e1a16;
  border-color: #1e1a16;
  color: #e8e0d8;
}

.theme-studio__panel {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
  margin-bottom: 20px;
}

.theme-studio__group-title {
  font-size: 12px;
  font-weight: 600;
  color: var(--vp-c-text-2, #666);
  margin-bottom: 8px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.theme-studio__token {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 6px;
}

.theme-studio__color {
  width: 30px;
  height: 30px;
  flex: none;
  padding: 0;
  border: 1px solid var(--vp-c-border, #d0d7de);
  border-radius: 6px;
  background: none;
  cursor: pointer;
}

.theme-studio__hex {
  width: 92px;
  flex: none;
  font-family: var(--vp-font-family-mono, monospace);
}

.theme-studio__token-name {
  font-size: 11px;
  font-family: var(--vp-font-family-mono, monospace);
  color: var(--vp-c-text-3, #999);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.theme-studio__preview {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  border: 1px dashed var(--lh-border-color-base, #d8d3cc);
  border-radius: 10px;
  padding: 16px;
  background-color: var(--lh-bg-color, #faf6f0);
  color: var(--lh-text-primary, #2c2c2c);
}

.theme-studio__sample-text {
  margin: 0;
  width: 100%;
  color: var(--lh-text-regular, #5a5a5a);
  font-size: 13px;
}

.theme-studio__secondary {
  color: var(--lh-text-secondary, #8a8a8a);
}

.theme-studio__hint {
  margin: 8px 0 20px;
  font-size: 12px;
  color: var(--vp-c-text-2, #666);
}

.theme-studio__export-code {
  width: 100%;
  margin-top: 10px;
  font-family: var(--vp-font-family-mono, monospace);
  font-size: 12px;
  line-height: 1.6;
  resize: vertical;
}
</style>
