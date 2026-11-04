---
layout: LhHome
sidebar: false

hero:
  name: lh-ui-vue2
  text: Biblioteca de componentes de estilo chino para Vue 2.7 de nivel empresarial
  tagline: "La belleza del estilo chino como cimiento del código: un único core (@lh-ui/share); cada framework es solo la capa de UI"
  image:
    src: /logo-banner.png
    alt: lh-ui-vue2 品牌横幅
    width: 640
    height: 213
  actions:
    - theme: brand
      text: Inicio rápido
      link: /es/guide/quickstart
    - theme: alt
      text: Componentes
      link: /es/components/button
    - theme: alt
      text: Versión Vue3
      link: https://www.lhgb.top/lhui/vue3/

features:
  - icon: 🖌️
    title: Diseño con estética 水墨 (tinta china)
    details: Sistema de temas con variables CSS + presets + modo oscuro. Todos los tokens provienen del origen único de @lh-ui/share, sin duplicación de estilos dentro de la biblioteca.
    link: /es/guide/theme
    linkText: Conocer el sistema de temas
  - icon: 🔗
    title: Tres cadenas conectadas
    details: La cadena de temas (ConfigProvider), la cadena de formularios (validación + interacción con aria-invalid) y la cadena de capas superpuestas (los desplegables de Dialog / Tooltip / Select comparten un mismo motor de posicionamiento y de z-index).
    link: /es/components/config-provider
    linkText: Ver ConfigProvider
  - icon: 🧩
    title: 58 componentes con estructura de cinco piezas
    details: Cada componente = SFC + pegamento composable + tipos + instalador + demo. Toda la lógica pura reside en el core de share y Vue2 solo cablea la reactividad.
    link: /es/guide/install
    linkText: Instalación e importación
  - icon: ⚡
    title: Pensado para proyectos Vue2 existentes
    details: Basado en Vue 2.7 (la versión definitiva) y &lt;script setup&gt;; la semántica de v-model y .sync coincide por completo con la de tus proyectos Vue2 actuales.
    link: /es/guide/quickstart
    linkText: Inicio rápido
  - icon: ♿
    title: Accesibilidad antes que nada
    details: Todos los componentes incluyen atributos ARIA e interacción de teclado; la gestión del foco, la interacción con aria-invalid y el contraste del modo oscuro siguen WCAG.
    link: /es/components/dialog
    linkText: Ver las prácticas de accesibilidad
  - icon: 🧭
    title: Un core, varias capas de UI
    details: La familia lh-ui comparte el mismo core de funciones puras y el mismo origen de estilos, de modo que Vue2 / Vue3 / React ofrecen un comportamiento consistente y el coste de migración es casi nulo.
    link: https://www.lhgb.top/lhui/vue3/
    linkText: Visitar la versión Vue3

footer:
  message: Familia lh-ui · un core (@lh-ui/share), cada framework es solo la capa de UI
---
