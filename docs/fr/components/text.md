# Texte

Texte typographique : niveaux (h1~h6 / p / caption), couleurs sémantiques et modificateurs booléens, ellipsis multiligne et bouton de copie. Le niveau détermine la balise de rendu (caption est rendue en span, en petits caractères en ligne).

<DemoBlock name="text" title="Texte" :height="360">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px; max-width: 640px">
    <div class="demo-row" style="gap: 16px; flex-wrap: wrap; align-items: baseline">
      <LhText level="h1">Titre un</LhText>
      <LhText level="h3">Titre trois</LhText>
      <LhText level="caption">Petits caractères auxiliaires</LhText>
    </div>
    <div class="demo-row" style="gap: 16px; flex-wrap: wrap; align-items: baseline">
      <LhText type="secondary">Texte secondaire</LhText>
      <LhText type="success">Succès</LhText>
      <LhText type="warning">Avertissement</LhText>
      <LhText type="danger">Danger</LhText>
    </div>
    <div class="demo-row" style="gap: 16px; flex-wrap: wrap; align-items: baseline">
      <LhText strong>En gras</LhText>
      <LhText italic>En italique</LhText>
      <LhText underline>Souligné</LhText>
      <LhText mark>Surligné</LhText>
      <LhText code>code</LhText>
      <LhText disabled>Désactivé</LhText>
    </div>
    <div class="demo-row" style="flex-direction: column; gap: 8px; align-items: stretch">
      <LhText :ellipsis="2">
        Ellipsis multiligne : la peinture à l'encre de Chine aime à dire que « l'encre se divise en cinq tons » ; sur une feuille de papier de riz, tons foncé, concentré, épais, léger et clair se superposent et se diffusent, les montagnes ont de l'ossature, l'eau du rythme, et les espaces laissés vides font aussi partie du tableau — ce paragraphe est automatiquement tronqué et se termine par des points de suspension lorsqu'il dépasse deux lignes.
      </LhText>
      <LhText copyable>Cliquez sur le bouton à droite pour copier ce texte</LhText>
    </div>
  </div>
</template>

<script>
export default {
  data: () => ({}),
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| level | Niveau de titre et forme de paragraphe : h1~h6 pour les titres, p pour le corps, caption pour les petits caractères en ligne | `'h1' \| 'h2' \| 'h3' \| 'h4' \| 'h5' \| 'h6' \| 'p' \| 'caption'` | `'p'` |
| type | Couleur sémantique : default standard, secondary secondaire, les autres sont des couleurs d'état | `'default' \| 'secondary' \| 'success' \| 'warning' \| 'danger'` | `'default'` |
| strong / italic / underline / mark / code | Gras / italique / soulignement / surlignage / style de code | `boolean` | `false` |
| ellipsis | Ellipsis : `true` sur une ligne, un nombre tronque à ce nombre de lignes (limite 10) | `boolean \| number` | `false` |
| copyable | Ajoute un bouton de copie qui écrit dans le presse-papiers et affiche brièvement « copié » | `boolean` | `false` |
| copyLabel | Nom accessible du bouton de copie (paquet de langue text.copy / text.copied en l'absence) | `string` | — |
| disabled | Désactivé : texte grisé, pas de copie | `boolean` | `false` |
| tag | Balise de rendu personnalisée (selon level par défaut) | `string` | — |
| sx | Mise en page rapide via sx | — | — |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| copy | Déclenché au clic sur le bouton de copie | `(text: string)` |

## Slots

| Slot | Description |
| --- | --- |
| default | Contenu du texte (son textContent est pris lors de la copie) |

## Accessibilité

- Avec copyable, émet un `aria-labelledby` associant le bouton de copie, et le texte entre dans le nom accessible
