---
layout: LhHome
sidebar: false

hero:
  name: lh-ui-vue2
  text: Корпоративная библиотека компонентов Vue 2.7 в китайском стиле
  tagline: Красота китайского стиля как фундамент кода —— одно core (@lh-ui/share), а каждый фреймворк — лишь UI-слой
  image:
    src: /logo-banner.png
    alt: lh-ui-vue2 品牌横幅
    width: 640
    height: 213
  actions:
    - theme: brand
      text: Быстрый старт
      link: /ru/guide/quickstart
    - theme: alt
      text: Обзор компонентов
      link: /ru/components/button
    - theme: alt
      text: Версия Vue3
      link: https://www.lhgb.top/lhui/vue3/

features:
  - icon: 🖌️
    title: Дизайн в стиле тушь (китайский стиль)
    details: Система тем на CSS-переменных + пресеты + тёмная тема; все токены поступают из единого источника @lh-ui/share, дублей стилей в библиотеке нет.
    link: /ru/guide/theme
    linkText: Подробнее о системе тем
  - icon: 🔗
    title: Три цепочки связаны воедино
    details: Цепочка тем (ConfigProvider), цепочка форм (валидация + связь aria-invalid), цепочка наложений (Dialog / Tooltip / выпадающие Select разделяют движок позиционирования и z-index).
    link: /ru/components/config-provider
    linkText: Посмотреть ConfigProvider
  - icon: 🧩
    title: 58 компонентов, структура из пяти частей
    details: Каждый компонент = SFC + composable-клей + типы + инсталлятор + демо; вся чистая логика сосредоточена в core из share, Vue2 описывает только реактивную обвязку.
    link: /ru/guide/install
    linkText: Установка и подключение
  - icon: ⚡
    title: Для существующих проектов Vue2
    details: На базе Vue 2.7 (последняя версия) и &lt;script setup&gt;; семантика v-model и .sync полностью совпадает с привычками вашего существующего проекта Vue2.
    link: /ru/guide/quickstart
    linkText: Быстрый старт
  - icon: ♿
    title: Доступность в приоритете
    details: Все компоненты поставляются с ARIA-атрибутами и клавиатурным взаимодействием; управление фокусом, связь aria-invalid и контраст в тёмной теме реализованы в соответствии с WCAG.
    link: /ru/components/dialog
    linkText: Посмотреть практику доступности
  - icon: 🧭
    title: Одно core, UI-слой на разных платформах
    details: Семейство lh-ui разделяет одни и те же чистые функции core и источник стилей; Vue2 / Vue3 / React работают единообразно, стоимость миграции стремится к нулю.
    link: https://www.lhgb.top/lhui/vue3/
    linkText: Перейти к версии Vue3

footer:
  message: Семейство lh-ui · одно core (@lh-ui/share), а каждый фреймворк — лишь UI-слой
---
