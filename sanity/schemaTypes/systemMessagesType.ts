import { defineField, defineType } from 'sanity'

export const systemMessagesType = defineType({
    name: 'systemMessages',
    title: 'Mensajes del Sistema',
    type: 'document',
    fields: [
        defineField({
            name: 'errorGenerico',
            title: 'Error Genérico',
            type: 'string',
            initialValue: 'Ha ocurrido un error inesperado',
        }),
        defineField({
            name: 'errorBaseDatos',
            title: 'Error Base de Datos',
            type: 'string',
            initialValue: 'Error al guardar en la base de datos',
        }),
        defineField({
            name: 'limiteAlcanzadoTitulo',
            title: 'Título Modal Límite',
            type: 'string',
            initialValue: '¡Límite de Tareas Alcanzado!',
        }),
        defineField({
            name: 'limiteAlcanzadoDescripcion',
            title: 'Descripción Modal Límite',
            type: 'string',
            initialValue: 'Has alcanzado el límite de tareas del plan gratuito.',
        }),
        defineField({
            name: 'cargando',
            title: 'Texto de Carga',
            type: 'string',
            initialValue: 'Cargando...',
        }),
    ],
})
