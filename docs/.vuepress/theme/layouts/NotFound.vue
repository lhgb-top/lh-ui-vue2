<script lang="ts">
import Vue from 'vue'

/**
 * 404 布局（VuePress 1.x 变体）
 *
 * 与 VitePress 站的 components/NotFound.vue 同一形态：缺失路径命中某 locale
 * 前缀且其中文原文存在（即「该语言暂无此页译本」的典型情形）时，提示
 * 「本页暂无该语言译本」并给出中文原文链接与该语言首页链接。
 * SSR 阶段（404.html 静态产物）路径未知，渲染通用文案；客户端挂载后再
 * 按当前 URL 推导并补全链接。
 */
import localePages from '../../locale-pages.json'

const M: Record<string, { title: string; noTranslation: string; viewOriginal: string; home: string }> = {
  'zh-CN': { title: '页面不存在', noTranslation: '本页暂无该语言的译本。', viewOriginal: '查看中文原文', home: '返回首页' },
  'en-US': { title: 'Page not found', noTranslation: 'This page has not been translated into this language yet.', viewOriginal: 'View the original (Chinese)', home: 'Back to home' },
  'zh-TW': { title: '頁面不存在', noTranslation: '本頁暫無該語言的譯本。', viewOriginal: '查看中文原文', home: '返回首頁' },
  'ja-JP': { title: 'ページが見つかりません', noTranslation: 'このページはまだこの言語に翻訳されていません。', viewOriginal: '中国語の原文を見る', home: 'ホームに戻る' },
  'ko-KR': { title: '페이지를 찾을 수 없습니다', noTranslation: '이 페이지는 아직 이 언어로 번역되지 않았습니다.', viewOriginal: '중국어 원문 보기', home: '홈으로' },
  es: { title: 'Página no encontrada', noTranslation: 'Esta página aún no ha sido traducida a este idioma.', viewOriginal: 'Ver el original (chino)', home: 'Volver al inicio' },
  ar: { title: 'الصفحة غير موجودة', noTranslation: 'لم تُترجم هذه الصفحة إلى هذه اللغة بعد.', viewOriginal: 'عرض النص الأصلي (بالصينية)', home: 'العودة إلى الرئيسية' },
  'fr-FR': { title: 'Page introuvable', noTranslation: "Cette page n'a pas encore été traduite dans cette langue.", viewOriginal: "Voir l'original (chinois)", home: "Retour à l'accueil" },
  ru: { title: 'Страница не найдена', noTranslation: 'Эта страница ещё не переведена на этот язык.', viewOriginal: 'Открыть оригинал (китайский)', home: 'На главную' },
}

const VUEPRESS_LOCALE_PREFIXES = ['en', 'zh-TW', 'ja', 'ko', 'es', 'ar', 'fr', 'ru']

/** 把（含 .html / 尾斜杠的）路径拆成 { localeKey, rel }；locale 首页 rel='' */
function splitLocalePath(path: string): { key: string; rel: string } {
  let p = path.replace(/^\/+/, '').replace(/\/+$/, '').replace(/\.html$/, '')
  const segs = p.split('/')
  if (segs.length && segs[0] && (VUEPRESS_LOCALE_PREFIXES as string[]).includes(segs[0])) {
    return { key: segs[0], rel: segs.slice(1).join('/') }
  }
  return { key: 'root', rel: p }
}

export default Vue.extend({
  name: 'LhNotFound',
  data() {
    return {
      detail: null as { original: string; home: string } | null,
    }
  },
  computed: {
    t(): { title: string; noTranslation: string; viewOriginal: string; home: string } {
      return M[this.$lang] ?? M['zh-CN']
    },
    base(): string {
      return (this.$site as unknown as { base?: string }).base || '/'
    },
    homeHref(): string {
      return this.base
    },
  },
  mounted() {
    if (typeof window === 'undefined') return
    const { key, rel } = splitLocalePath(window.location.pathname)
    if (key === 'root') return
    // 中文原文存在 → 这是「缺译本」而非「根本没这页」
    if (!(localePages.root || []).includes(rel)) return
    this.detail = {
      original: `${this.base}${rel}.html`,
      home: `${this.base}${key}/`,
    }
  },
})
</script>

<template>
  <div class="lh-notfound">
    <p class="lh-notfound__code">404</p>
    <h1 class="lh-notfound__title">{{ t.title }}</h1>
    <p
      v-if="detail"
      class="lh-notfound__hint"
    >
      {{ t.noTranslation }}
    </p>
    <p
      v-if="detail"
      class="lh-notfound__links"
    >
      <a :href="detail.original">{{ t.viewOriginal }}</a>
      <a :href="detail.home">{{ t.home }}</a>
    </p>
    <p
      v-else
      class="lh-notfound__links"
    >
      <a :href="homeHref">{{ t.home }}</a>
    </p>
  </div>
</template>

<style scoped>
.lh-notfound {
  max-width: 560px;
  margin: 96px auto 0;
  padding: 0 24px;
  text-align: center;
}

.lh-notfound__code {
  font-size: 64px;
  font-weight: 700;
  line-height: 1;
  color: var(--lh-primary-color, #2b4c7c);
}

.lh-notfound__title {
  margin: 16px 0 8px;
  font-size: 22px;
  font-weight: 600;
}

.lh-notfound__hint {
  margin: 0 0 16px;
  color: #666;
}

.lh-notfound__links {
  display: flex;
  gap: 16px;
  justify-content: center;
}

.lh-notfound__links a {
  color: var(--lh-primary-color, #2b4c7c);
  text-decoration: underline;
  text-underline-offset: 3px;
}
</style>
