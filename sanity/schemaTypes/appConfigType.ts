import { defineField, defineType } from 'sanity'

export const appConfigType = defineType({
    name: 'appConfig',
    title: 'Configuración de la App',
    type: 'document',
    fields: [
        defineField({
            name: 'limiteFree',
            title: 'Límite de Tareas Plan Free',
            type: 'number',
            description: 'El número máximo de tareas para usuarios del plan gratuito',
            initialValue: 5,
            validation: (rule) => rule.required().min(1).max(100),
        }),
        defineField({
            name: 'limiteTareasFreeTexto',
            title: 'Texto Límite Plan Free',
            type: 'string',
            description: 'Texto descriptivo que se muestra al usuario',
            initialValue: '5 tareas',
        }),
        defineField({
            name: 'planFreeNombre',
            title: 'Nombre Plan Gratuito',
            type: 'string',
            initialValue: 'Plan Gratuito',
        }),
        defineField({
            name: 'planProNombre',
            title: 'Nombre Plan Pro',
            type: 'string',
            initialValue: 'Plan Pro',
        }),
        defineField({
            name: 'planProPrecio',
            title: 'Precio Plan Pro (Texto)',
            type: 'string',
            description: 'Texto que se muestra al usuario (ej: $9.99 USD)',
            initialValue: '$9.99 USD',
        }),
        defineField({
            name: 'precioProCentavos',
            title: 'Precio Plan Pro (Centavos)',
            type: 'number',
            description: 'El precio real en centavos para Stripe (999 = $9.99)',
            initialValue: 999,
            validation: (rule) => rule.required().min(100),
        }),
        defineField({
            name: 'planProBeneficios',
            title: 'Beneficios Plan Pro',
            type: 'array',
            of: [{ type: 'string' }],
            initialValue: [
                'Tareas ilimitadas',
                'Prioridad en soporte',
                'Pago único, sin suscripción',
            ],
        }),
    ],
})
