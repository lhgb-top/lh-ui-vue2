# Formulario

Combinación de `LhForm` + `LhFormItem`: validación del modelo (required / reglas personalizadas), visualización de errores (`role="alert"`), vinculación de `aria-invalid` en los controles secundarios, y validate / resetFields globales.

<DemoBlock name="form" title="Validación de formulario" :height="390">

<!-- gen-demo-code:begin -->
```vue
<template>
  <div style="max-width: 640px">
    <LhForm ref="form" :model="form" :rules="rules" label-width="80px">
      <LhFormItem prop="name" label="Nombre" required>
        <LhInput v-model="form.name" placeholder="Introduce el nombre" />
      </LhFormItem>
      <LhFormItem prop="genre" label="Tema">
        <LhSelect v-model="form.genre" :options="genres" placeholder="Selecciona" />
      </LhFormItem>
      <LhFormItem>
        <LhButton type="primary" @click="submit">Enviar</LhButton>
        <LhButton @click="reset">Restablecer</LhButton>
      </LhFormItem>
    </LhForm>
    <p class="demo-note">Resultado del envío: {{ result }}</p>
    <p class="demo-note" style="margin-top: 16px">label-position="top":</p>
    <LhForm :model="form2" label-position="top">
      <LhFormItem prop="name" label="Nombre">
        <LhInput v-model="form2.name" placeholder="Etiqueta arriba" />
      </LhFormItem>
    </LhForm>
    <p class="demo-note" style="margin-top: 16px">Formulario en línea con inline:</p>
    <LhForm :model="form3" inline>
      <LhFormItem prop="name" label="Nombre">
        <LhInput v-model="form3.name" placeholder="En línea" />
      </LhFormItem>
      <LhFormItem prop="genre" label="Tema">
        <LhSelect v-model="form3.genre" :options="genres" placeholder="En línea" />
      </LhFormItem>
    </LhForm>
  </div>
</template>

<script>
export default {
  data: () => ({
    form: { name: '', genre: '' },
    form2: { name: '' },
    form3: { name: '', genre: '' },
    rules: { name: [{ required: true, message: '' }] },
    genres: [
      { value: 'shan', label: 'Paisaje' },
      { value: 'hua', label: 'Aves y flores' },
    ],
    result: '(no enviado)',
  }),
  methods: {
    submit() {
      const form = this.$refs.form
      form.validate().then((ok) => {
        this.result = ok ? 'Validación correcta ✓' : 'Validación fallida: el nombre es obligatorio'
      })
    },
    reset() {
      this.$refs.form.resetFields()
      this.result = '(restablecido)'
    },
  },
}
</script>
```
<!-- gen-demo-code:end -->
</DemoBlock>

## Form Props

| Propiedad | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| model | Modelo de datos (obligatorio) | `Record<string, unknown>` | — |
| rules | Reglas de validación (las claves son rutas de prop) | `Record<string, LhFormRule[]>` | — |
| labelPosition | Posición de la etiqueta (left / right siguen la convención de Element Plus: alineación del texto de la etiqueta a la izquierda del control, no su posición; top / bottom la colocan encima / debajo del control) | `'left' \| 'right' \| 'top' \| 'bottom'` | `'right'` |
| labelWidth | Ancho de la etiqueta | `string \| number` | — |
| inline | Disposición en línea | `boolean` | `false` |

## FormItem Props

| Propiedad | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| prop | Ruta del campo del modelo correspondiente (admite rutas profundas `a.b`) | `string` | — |
| label / required / rules | Etiqueta, asterisco de obligatorio, reglas locales (se combinan con las de form) | — | — |

## Métodos

| Método | Descripción |
| --- | --- |
| `validate()` | Valida todos los campos (elementos registrados + elementos sobrescritos por rules); devuelve `Promise<boolean>` |
| `validateField(prop)` | Valida un único campo |
| `resetFields()` / `resetField(prop)` | Restablece el valor inicial (instantánea de las claves de rules al montar) |

::: tip
La vinculación de los controles del formulario ante el fallo de validación es automática: el control se inyecta en el contexto de LhFormItem y, si errorMessage no está vacío, se renderiza `aria-invalid`; no hace falta enlazarlo manualmente.
:::
