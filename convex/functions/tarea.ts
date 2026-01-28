import { v } from "convex/values";
import { query, mutation } from "../_generated/server";
import { getUserOrThrow } from "../templates/auth";

// Get tareas for the authenticated user only
export const getTareas = query({
    args: {},
    handler: async (ctx) => {
        const user = await getUserOrThrow(ctx);

        return await ctx.db
            .query("tareas")
            .withIndex("by_userId", (q) => q.eq("userId", user.clerkId))
            .collect();
    },
});

// Límites por defecto si no hay config en la DB
const LIMITES_DEFAULT = {
    free: 5,
    pro: 999999,
    enterprise: 999999,
};

// Add tarea for authenticated user
export const addTarea = mutation({
    args: {
        titulo: v.string(),
        descripcion: v.optional(v.string()),
        completed: v.optional(v.boolean()),
        limiteFree: v.optional(v.number()), // Límite desde Sanity (opcional)
    },
    handler: async (ctx, args) => {
        const user = await getUserOrThrow(ctx);

        // Usar límite de Sanity (frontend) o default
        const limiteFree = args.limiteFree ?? LIMITES_DEFAULT.free;

        const limites = {
            free: limiteFree,
            pro: LIMITES_DEFAULT.pro,
            enterprise: LIMITES_DEFAULT.enterprise,
        };

        // Verificar límite de tareas según plan
        const tareasActuales = await ctx.db
            .query("tareas")
            .withIndex("by_userId", (q) => q.eq("userId", user.clerkId))
            .collect();

        const plan = user.plan as "free" | "pro" | "enterprise";
        const limite = limites[plan];

        if (tareasActuales.length >= limite) {
            throw new Error(`LIMITE_ALCANZADO:Has alcanzado el límite de ${limite} tareas para el plan ${plan}. Actualiza tu plan para crear más tareas.`);
        }

        const tarea = await ctx.db.insert("tareas", {
            titulo: args.titulo,
            descripcion: args.descripcion,
            completed: args.completed ?? false,
            userId: user.clerkId,
        });

        return tarea;
    },
});

// Delete tarea - only if owned by user
export const eliminarTarea = mutation({
    args: {
        id: v.id("tareas"),
    },
    handler: async (ctx, args) => {
        const user = await getUserOrThrow(ctx);

        const tarea = await ctx.db.get(args.id);
        if (!tarea) {
            throw new Error("Tarea no encontrada");
        }

        // Verify ownership
        if (tarea.userId !== user.clerkId) {
            throw new Error("No autorizado: Solo puedes eliminar tus propias tareas");
        }

        await ctx.db.delete(args.id);
    },
});

// Update tarea completion - only if owned by user
export const ActualizarTarea = mutation({
    args: {
        id: v.id("tareas"),
        completed: v.boolean(),
    },
    handler: async (ctx, args) => {
        const user = await getUserOrThrow(ctx);

        const tarea = await ctx.db.get(args.id);
        if (!tarea) {
            throw new Error("Tarea no encontrada");
        }

        // Verify ownership
        if (tarea.userId !== user.clerkId) {
            throw new Error("No autorizado: Solo puedes actualizar tus propias tareas");
        }

        await ctx.db.patch(args.id, {
            completed: args.completed,
        });
    },
});