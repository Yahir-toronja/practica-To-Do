import { z } from 'zod';

// Schema para una tarea completa (con todos los campos)
export const tareaSchema = z.object({
    id: z.number(),
    titulo: z.string(),
    descripcion: z.string().optional(),
    completed: z.boolean().optional().default(false),
});

// Schema para el formulario de creación (solo validación del título)
export const TareaFormS = z.object({
    titulo: z.string()
        .min(1, 'El título es requerido')
        .min(3, 'El título debe tener al menos 3 caracteres')
        .max(100, 'El título no puede exceder 100 caracteres'),
    descripcion: z.string().max(500, 'La descripción no puede exceder 500 caracteres').optional(),
    completed: z.boolean().optional().default(false),
});

// Tipos inferidos desde Zod
export type Tarea = z.infer<typeof tareaSchema>;
export type TareaFormInput = z.infer<typeof TareaFormS>;