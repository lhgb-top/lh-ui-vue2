# InputTag

Saisissez du texte et appuyez sur la touche de déclenchement pour créer des étiquettes. Prise en charge de la suppression ×, de la suppression Backspace de la dernière étiquette, ainsi que des limites max et des doublons.

<DemoBlock name="input-tag" title="Saisie d’étiquettes" :height="420">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px;">
    <div class="demo-row" style="gap: 12px; flex-wrap: wrap; align-items: flex-start;">
      <div style="width: 320px;">
        <p class="demo-note">Par défaut (Entrée pour valider)</p>
        <LhInputTag v-model="tags" />
      </div>
      <div style="width: 320px;">
        <p class="demo-note">Virgule comme déclencheur, max 3</p>
        <LhInputTag v-model="tags2" trigger="comma" :max="3" />
      </div>
    </div>
    <div class="demo-row" style="gap: 12px; flex-wrap: wrap; align-items: flex-start;">
      <div style="width: 320px;">
        <p class="demo-note">Doublons autorisés</p>
        <LhInputTag v-model="tags3" allow-duplicate placeholder="Les doublons sont également acceptés" />
      </div>
      <div style="width: 320px;">
        <p class="demo-note">Désactivé / lecture seule</p>
        <LhInputTag v-model="tags" disabled style="margin-bottom: 8px;" />
        <LhInputTag v-model="tags" readonly />
      </div>
    </div>
    <p class="demo-note">Étiquettes actuelles : {{ tags.join(', ') || '(vide)' }} ; groupe virgule : {{ tags2.join(', ') || '(vide)' }}</p>
  </div>
</template>

<script>
export default {
  data() {
    return { tags: ['Lavis', 'Gongbi'], tags2: ['Colophon'], tags3: [] }
  },
}
</script>
```
<!-- gen-demo-code:end -->

</DemoBlock>

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| value (v-model) | Liste des étiquettes | `string[]` | `[]` |
| trigger | Touche de validation d’une étiquette | `'enter' \| 'space' \| 'comma'` | `'enter'` |
| max | Limite d’étiquettes (une valeur non positive = illimitée) | `number` | — |
| allowDuplicate | Autoriser les doublons | `boolean` | `false` |
| disabled | Désactivé | `boolean` | `false` |
| readonly | Lecture seule (aucune création, aucune touche de suppression, champ non affiché) | `boolean` | `false` |
| placeholder | Texte indicatif | `string` | Message de langue |
| sx | Propriétés de mise en page rapides sx | — | — |

## Events

| Event | Description | Arguments |
| --- | --- | --- |
| input | v-model (sémantique Vue 2) | `(tags: string[])` |
| change | L’ensemble des étiquettes a changé | `(tags: string[])` |
| insert-reject | Soumission rejetée (vide / doublon / max atteint) ; permet à l’UI de décider d’avertir | `(reason: 'empty' \| 'duplicate' \| 'max')` |

## Conventions d’interaction

- Backspace : supprime la dernière étiquette lorsque le champ est vide (ignoré en readonly / disabled)
- La saisie est trimée avant validation ; une chaîne vide après trim ne crée pas d’étiquette
