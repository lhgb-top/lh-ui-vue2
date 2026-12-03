# Resaltado

Resaltado de palabras clave: el contenido se divide, según las palabras clave, en texto normal y segmentos coincidentes (`splitByKeywords`,
normalización de mayúsculas y minúsculas, coincidencia más larga para palabras superpuestas, escapado de metacaracteres de regex); los segmentos coincidentes se renderizan como
`<mark class="lh-highlight__mark">`; cuando no hay ninguna coincidencia en todo el texto, la raíz recibe el modificador `--plain`.

<DemoBlock name="highlight" title="Resaltado de texto (una palabra clave / varias palabras clave / sensible a mayúsculas / estilo personalizado / truncamiento)"><!-- gen-demo-code:begin -->
```vue
<template>
  <div class="demo-col" style="gap: 18px; max-width: 480px">
    <LhHighlight :content="content" keywords="lh-ui" />
    <LhHighlight :content="content" :keywords="['dos linajes', 'ocho repositorios']" />
    <LhHighlight :content="content" keywords="LH-UI" case-sensitive />
    <LhHighlight
      :content="content"
      keywords="familia"
      highlight-class="custom-mark"
      highlight-style="border-bottom: 2px solid var(--lh-warning-color);"
    />
    <LhHighlight :content="content" :max-length="30" keywords="dos linajes" />
  </div>
</template>

<script>
export default {
  data: () => ({
    content: 'lh-ui es una familia de bibliotecas de componentes multiplataforma, arquitectura de dos linajes, ocho repositorios publicados, diez sitios de documentación completos',
  }),
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## Varias palabras clave y coincidencia más larga

`keywords` admite forma de cadena y de arreglo; el arreglo se desduplica en orden descendente de longitud y, cuando varias palabras clave
coinciden en la misma posición, se elige la más larga para el corte (si se pasan a la vez `lh-ui` y `lh`, se prioriza `lh-ui`):

```vue
<LhHighlight :content="content" :keywords="['lh-ui', 'lh']" />
```

## Estilo personalizado de los segmentos coincidentes

`highlightClass` se añade a la clase del `mark` y `highlightStyle` se inyecta como cadena de estilo en línea
en el `mark` (útil para pasar colores en plataformas de miniprogramas sin capacidad de analizar cadenas de style):

```vue
<LhHighlight
  :content="content"
  keywords="familia"
  highlight-class="custom-mark"
  highlight-style="border-bottom: 2px solid var(--lh-warning-color);"
/>
```

## Slot de ámbito

El slot `highlight` recibe `{ keyword, index, segment }` y sirve para personalizar el **renderizado interno**
de los segmentos coincidentes (la capa externa siempre es un `mark` con `highlightClass` / `highlightStyle`):

```vue
<LhHighlight :content="content" keywords="lh-ui">
  <template #highlight="{ keyword, index }">
    <span class="my-mark">Coincidencia n.º {{ index }}: {{ keyword }}</span>
  </template>
</LhHighlight>
```

## Props

| Propiedad | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| content | Contenido del texto (obligatorio) | `string` | — |
| keywords | Palabras clave (cadena o arreglo; el arreglo se desduplica en orden descendente de longitud y, en la misma posición, se toma la coincidencia más larga) | `string \| string[]` | — |
| caseSensitive | Sensible a mayúsculas y minúsculas (false por defecto: coincidencia con normalización de mayúsculas y minúsculas; el texto coincidente se muestra tal cual) | `boolean` | `false` |
| highlightClass | Clase añadida al mark | `string` | — |
| highlightStyle | Cadena de estilo en línea del mark | `string` | — |
| maxLength | Longitud máxima del contenido (cuando > 0, se trunca a esa longitud, se añade … y luego se divide) | `number` | — |
| highlightLabel | Nombre de accesibilidad (si no se pasa, se toma el resumen de los primeros 40 caracteres del contenido) | `string` | — |
| sx | Propiedad de diseño rápido sx | `LhSxProps` | — |

## Slots

| Slot | Descripción | Parámetros de ámbito |
| --- | --- | --- |
| highlight | Renderizado personalizado del segmento coincidente (por defecto, un `mark` que envuelve el texto coincidente) | `keyword` (palabra clave coincidente), `index` (número de orden de la palabra clave), `segment` (segmento del corte) |

## Accesibilidad

El `aria-label` del elemento raíz lo proporciona `highlightLabel`; si no se pasa, se toma el resumen de los primeros 40 caracteres del contenido.
Los segmentos coincidentes usan la semántica nativa de `<mark>` del navegador (cuando no hay coincidencias, no se renderiza ningún `mark`).
