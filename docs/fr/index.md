---
layout: LhHome
sidebar: false

hero:
  name: lh-ui-vue2
  text: Bibliothèque de composants Vue 2.7 de style chinois pour les entreprises
  tagline: Avec la beauté du style chinois, bâtir les fondations du code —— un seul core (@lh-ui/share), chaque framework n'est qu'une couche UI
  image:
    src: /logo-banner.png
    alt: lh-ui-vue2 品牌横幅
    width: 640
    height: 213
  actions:
    - theme: brand
      text: Démarrage rapide
      link: /fr/guide/quickstart
    - theme: alt
      text: Liste des composants
      link: /fr/components/button
    - theme: alt
      text: Version Vue3
      link: https://www.lhgb.top/lhui/vue3/

features:
  - icon: 🖌️
    title: Design 国风 (style chinois) à l'encre de Chine
    details: Système de thème à variables CSS + préréglages + mode sombre. Tous les jetons proviennent de la source unique @lh-ui/share, zéro duplication de styles au sein de la bibliothèque.
    link: /fr/guide/theme
    linkText: Découvrir le système de thème
  - icon: 🔗
    title: Trois chaînes reliées
    details: La chaîne de thème (ConfigProvider), la chaîne de formulaires (validation + couplage aria-invalid) et la chaîne de superpositions (Dialog / Tooltip / listes déroulantes Select partagent le même moteur de positionnement et de z-index).
    link: /fr/components/config-provider
    linkText: Voir ConfigProvider
  - icon: 🧩
    title: 61 composants, structure en cinq parties
    details: Chaque composant = SFC + colle composable + types + installeur + démo. Toute la logique pure est centralisée dans le core de share ; Vue2 ne fournit que le câblage réactif.
    link: /fr/guide/install
    linkText: Installation et import
  - icon: ⚡
    title: Pensée pour les projets Vue2 existants
    details: Basée sur Vue 2.7 (version finale) et &lt;script setup&gt; ; la sémantique de v-model et de .sync correspond exactement aux habitudes de vos projets Vue2 actuels.
    link: /fr/guide/quickstart
    linkText: Démarrage rapide
  - icon: ♿
    title: Accessibilité d'abord
    details: Tous les composants sont livrés avec des attributs ARIA et des interactions clavier ; la gestion du focus, le couplage aria-invalid et le contraste en mode sombre sont implémentés conformément au WCAG.
    link: /fr/components/dialog
    linkText: Voir les pratiques d'accessibilité
  - icon: 🧭
    title: Un seul core, des couches UI multiplateformes
    details: La famille lh-ui partage les mêmes fonctions pures du core et la même source de styles ; Vue2 / Vue3 / React offrent un rendu cohérent sur chaque plateforme, avec un coût de migration quasi nul.
    link: https://www.lhgb.top/lhui/vue3/
    linkText: Accéder à la version Vue3

footer:
  message: Famille lh-ui · un seul core (@lh-ui/share), chaque framework n'est qu'une couche UI
---
