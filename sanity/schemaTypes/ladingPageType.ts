import { defineField, defineType } from 'sanity'
export const landingPageType = defineType({
  name: 'landingPage',        // Identificador único del tipo
  title: 'Landing Page',      // Nombre visible en Sanity Studio
  type: 'document',           // Tipo: documento (puede haber múltiples)
  fields: [
    defineField({
      name: 'titulo',         // Nombre del campo (usado en queries)
      title: 'Título Principal',  // Label visible en el formulario
      type: 'string',         // Tipo de dato
      validation: (rule) => rule.required(),  // Validación: obligatorio
    }),
    defineField({
      name: 'descripcion',
      title: 'Descripción',
      type: 'text',           // text = textarea (múltiples líneas)
    }),
    defineField({
      name: 'ctaTexto',
      title: 'Texto del Botón CTA',
      type: 'string',
    }),
    defineField({
      name: 'ctaUrl',
      title: 'URL del CTA',
      type: 'string',
    }),
  ],
})