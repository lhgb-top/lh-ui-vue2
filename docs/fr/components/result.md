# Result

Composant de niveau page pour renvoyer le résultat d’une opération. Quatre statuts sont disponibles — success / warning / info / error — chacun avec son icône et sa couleur thématique, ainsi qu’un titre, un sous-titre et une zone d’action `extra`.

<DemoBlock name="result" title="Résultat" :height="420">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col">
    <div class="demo-row" style="gap: 24px; align-items: flex-start; flex-wrap: wrap;">
      <LhResult status="success" title="Envoyé avec succès" subtitle="Examen terminé sous deux heures" />
      <LhResult status="warning" title="Attention" subtitle="Solde insuffisant, veuillez recharger" />
      <LhResult status="error" title="Échec de l’envoi" subtitle="Erreur réseau, réessayez plus tard">
        <template #extra>
          <LhButton type="primary" @click="retry">Réessayer</LhButton>
        </template>
      </LhResult>
      <LhResult status="info" title="Info" subtitle="Complétez votre profil pour demander la certification" />
    </div>
    <p class="demo-note">Quatre statuts (success / warning / info / error) et le slot d’action extra.</p>
  </div>
</template>

<script>
export default {
  methods: {
    retry() {
      alert('Démo : déclencher la réessay')
    },
  },
}
</script>
```
<!-- gen-demo-code:end -->

</DemoBlock>

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| status | Statut du résultat (détermine l’icône et les couleurs) | `'success' \| 'warning' \| 'info' \| 'error'` | `'info'` |
| title | Titre | `string` | — |
| subtitle | Sous-titre | `string` | — |
| icon | Nom d’icône personnalisé (remplace l’icône par défaut du statut, ex. `'refresh'`) | `string` | — |
| sx | Propriétés de mise en page rapides sx | — | — |

## Slots

| Slot | Description |
| --- | --- |
| icon | Zone visuelle personnalisée (remplace l’icône) |
| title | Contenu du titre (prioritaire sur la prop title) |
| subtitle | Contenu du sous-titre (prioritaire sur la prop subtitle) |
| extra | Zone d’action sous le titre (ex. bouton « Retour ») |

## Accessibilité

L’élément racine porte `role="status"` et la zone d’icône est `aria-hidden="true"`, afin que le statut du résultat soit annoncé par les lecteurs d’écran.
