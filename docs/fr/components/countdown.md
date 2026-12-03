# Compte à rebours

Compte à rebours en temps réel : piloté par la différence avec l'horloge murale (pas de dérive lors du basculement en arrière-plan), deux modes (affichage contrôlé ou marche autonome non contrôlée), jetons de formatage `DD / HH / mm / ss / S`.

<DemoBlock name="countdown" title="Compte à rebours" :height="200">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px">
    <div class="demo-row" style="gap: 24px; flex-wrap: wrap; align-items: baseline">
      <LhCountdown :time="2 * 3600 * 1000" />
      <LhCountdown :time="90 * 1000" format="mm:ss" />
      <LhCountdown :time="26 * 3600 * 1000 + 1500" format="DD天HH:mm:ss.S" millisecond />
    </div>
    <div class="demo-row" style="gap: 24px; flex-wrap: wrap; align-items: baseline">
      <LhCountdown v-model="controlled" />
      <LhButton size="small" @click="controlled = Math.max(0, controlled - 1000)">-1s</LhButton>
      <span class="demo-note">Affichage contrôlé : {{ controlled }}ms (le composant ne s'auto-pilote pas)</span>
    </div>
  </div>
</template>

<script>
export default {
  data: () => ({
    controlled: 65000,
  }),
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| v-model / modelValue | Millisecondes restantes (affichage contrôlé : le composant ne s'auto-pilote pas ; en Vue2 via la prop `modelValue` + l'événement `input`) | `number` | — |
| time | Durée totale non contrôlée en ms (marche autonome après le montage via autoStart) | `number` | — |
| format | Chaîne de formatage (jetons `DD/HH/mm/ss/S` ; en l'absence de DD, HH porte le nombre total d'heures) | `string` | `'HH:mm:ss'` |
| autoStart | Démarre automatiquement après le montage en mode non contrôlé | `boolean` | `true` |
| millisecond | Rafraîchissement image par image (recommandé lorsque la position des millisecondes est affichée) | `boolean` | `false` |
| disabled | Désactivé (grisé et le chronométrage est suspendu) | `boolean` | `false` |
| ariaLabel | Nom accessible (utilise le texte formaté en l'absence) | `string` | — |
| sx | Mise en page rapide via sx | — | — |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| input | Événement de double liaison v-model (affichage contrôlé) | `(value: number)` |
| change | Changement des millisecondes restantes (rappel à chaque étape en mode non contrôlé) | `(value: number)` |
| finish | Le compte à rebours atteint zéro | `()` |

## Méthodes (ref)

| Méthode | Description |
| --- | --- |
| start() | Démarre / reprend (reprend au point de suspension) |
| pause() | Suspend (mémorise le reste) |
| reset() | Réinitialise à la durée totale time (redémarre immédiatement si autoStart) |

## Accessibilité

- Élément racine `role="timer"`, le nom accessible prend `ariaLabel` ou le texte formaté
