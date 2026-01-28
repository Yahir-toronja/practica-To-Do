import { defineField, defineType } from 'sanity'

export const landingPageType = defineType({
    name: 'landingPage',
    title: 'Landing Page',
    type: 'document',
    fields: [
        defineField({
            name: 'titulo',
            title: 'Título Principal',
            type: 'string',
            validation: (rule) => rule.required(),
        }),
        defineField({
            name: 'descripcion',
            title: 'Descripción',
            type: 'text',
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
