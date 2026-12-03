/**
 * lh-ui-vue2 文档站客户端增强（VuePress 1.x theme enhanceApp）
 *
 * 本文件由 webpack 客户端构建编译（可 import .vue / TS 源码），与 theme/index.js
 * （Node 侧纯配置）分工。样式加载顺序：share 全量聚合（令牌明/暗 + 组件规则）先行，
 * 站点自身的 ../styles/index.styl（v1 约定路径，自动应用）后置覆盖 --lh-* 令牌。
 */
import LhUIVue2, { LhMessage, LhNotification, LhLoading } from '../../../src'
import DemoBlock from '../components/DemoBlock.vue'
import ApiStyleToggle from '../components/ApiStyleToggle.vue'
import ThemeStudio from '../components/ThemeStudio.vue'
import LhHome from './LhHome.vue'
// locale 页面清单（由 docs/.vuepress/config.ts 构建期扫描生成，见其注释）：
// 语言切换目标页在该语言不存在时，守卫把目标改写为该语言首页，避免 404
import localePages from '../locale-pages.json'
import '@lh-ui/share/styles/index.scss'

/**
 * v-reveal 滚动渐入（Vue 2 指令钩子）：bind 时加 .reveal 初始隐藏，进入视口加
 * .reveal--visible（样式在 styles/index.styl §reveal）。用法 `v-reveal` 或
 * `v-reveal="120"`（stagger 延迟毫秒）。SSR 阶段自定义指令不执行，内容直接可见。
 */
const revealObserver = {
  bind(el, binding) {
    el.classList.add('reveal')
    if (typeof binding.value === 'number') {
      el.style.setProperty('--reveal-delay', `${binding.value}ms`)
    }
    if (typeof IntersectionObserver === 'undefined') {
      // 环境不支持（旧浏览器/SSG 爬虫）直接可见，不遮挡内容
      el.classList.add('reveal--visible')
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.classList.add('reveal--visible')
            observer.disconnect()
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    )
    observer.observe(el)
    // 卸载时兜底断开（元素随路由切换移除）
    el.__lhRevealObserver = observer
  },
  unbind(el) {
    el.__lhRevealObserver?.disconnect()
    delete el.__lhRevealObserver
  },
}

// 语言切换不入历史栈（2026-10-15）：默认主题语言下拉是 RouterLink → router.push，
// 每切一种语言 push 一条历史，同一页面试 N 种语言就要 back N 次。
// 这里在全局守卫里识别「locale 前缀跨段」的跳转（如 `/guide/x` ↔ `/ko/guide/x`），
// 改走 router.replace：保持 SPA 无刷新，且不留历史条目，back 直达切换前的页面。
// replacing 标志防 replace 自身重入守卫。
//
// 首屏导航必须放行（2026-10-16 修正）：SSR 构建 / 浏览器首次进入时 from 是
// vue-router 的 START 路由（path '/'、matched 为空）。原实现只按 from.path 取段
// 得到 ''，与任何目标 locale 段（'en'、'ko'…）都不相等，误判为「跨段」，
// 于是 next(false) + router.replace 的重入 dance 在 SSR 下把导航卡死——
// 路由停在空状态，GlobalLayout 不渲染，updateMeta 根 mixin 不执行，
// SSR 模板求值缺 pageMeta 直接抛 ReferenceError，非默认 locale 页面全部渲染失败。
// START 路由本身没有历史条目可保，push 与 replace 无差别，直接放行即可。
const VUEPRESS_LOCALE_PREFIXES = ['', 'en', 'zh-TW', 'ja', 'ko', 'es', 'ar', 'fr', 'ru']

function localeSegmentOf(path) {
  const first = path.replace(/^\/+/, '').split('/')[0]
  return VUEPRESS_LOCALE_PREFIXES.includes(first) ? first : ''
}

/** 把（含 .html / 尾斜杠的）路径拆成 { localeKey, rel }；locale 首页 rel='' */
function splitLocalePath(path) {
  let p = path.replace(/^\/+/, '').replace(/\/+$/, '').replace(/\.html$/, '')
  const segs = p.split('/')
  if (segs.length && segs[0] && VUEPRESS_LOCALE_PREFIXES.includes(segs[0])) {
    return { key: segs[0], rel: segs.slice(1).join('/') }
  }
  return { key: 'root', rel: p }
}

/** 目标页在该语言的清单中是否存在（清单缺失视为不存在 → 触发回退） */
function localePageExists(path) {
  const { key, rel } = splitLocalePath(path)
  return (localePages[key] || []).includes(rel)
}

function setupLocaleReplaceNavigation(router) {
  let replacing = null
  router.beforeEach((to, from, next) => {
    if (replacing !== null && to.path === replacing) {
      replacing = null
      next()
      return
    }
    // 首屏（START，matched 为空）直接放行，不做 push→replace 改写
    if (!from.matched.length) {
      next()
      return
    }
    if (localeSegmentOf(to.path) !== localeSegmentOf(from.path)) {
      // 译本缺页：目标改写为该语言首页（root → '/'，其余 → '/<key>/'），
      // 不让语言切换落到 404（线上再被 nginx try_files 兜底成中文首页）
      if (!localePageExists(to.path)) {
        const { key } = splitLocalePath(to.path)
        const home = key === 'root' ? '/' : `/${key}/`
        replacing = home
        next(false)
        router.replace(home)
        return
      }
      replacing = to.path
      next(false)
      router.replace(to.fullPath)
      return
    }
    next()
  })
}

export default ({ Vue, router }) => {
  // 库全量注册：demo 模板字符串直接使用全局 Lh* 组件
  Vue.use(LhUIVue2)

  // 语言切换：push → replace（见 setupLocaleReplaceNavigation 注释）
  setupLocaleReplaceNavigation(router)

  // 命令式服务挂全局：demo 的 methods 直接裸写 LhMessage.success(...)（浏览器全局解析）。
  // 与 dev/demo-main.ts 相同接线，此处是 docs 活渲染的专有配置，不进文档代码块；仅客户端
  if (typeof window !== 'undefined') {
    window.LhMessage = LhMessage
    window.LhNotification = LhNotification
    window.LhLoading = LhLoading
  }

  Vue.component('DemoBlock', DemoBlock)
  Vue.component('ApiStyleToggle', ApiStyleToggle)
  Vue.component('ThemeStudio', ThemeStudio)
  // 首页自定义布局（frontmatter layout: LhHome）
  Vue.component('LhHome', LhHome)
  // DarkToggle 由 layouts/Layout.vue 的 page-bottom 插槽渲染，无需在此注册
  Vue.directive('reveal', revealObserver)
}
