import { v } from "convex/values";
import { mutation, query } from "../_generated/server";
import { getUserOrThrow, isAdmin } from "../templates/auth";
import { internalMutation } from "../_generated/server";

// Get or create user in database when they first log in
export const getOrCreateUser = mutation({
    args: {},
    handler: async (ctx) => {
        const identity = await ctx.auth.getUserIdentity();
        if (!identity) {
            throw new Error("No autenticado");
        }

        // Check if user already exists
        const existingUser = await ctx.db
            .query("users")
            .withIndex("by_clerkId", (q) => q.eq("clerkId", identity.subject))
            .first();

        if (existingUser) {
            return existingUser;
        }

        // Create new user with default role (ahora es un array)
        const userId = await ctx.db.insert("users", {
            clerkId: identity.subject,
            email: identity.email ?? "",
            name: identity.name,
            role: ["user"],
            plan: "free",
            isBlocked: false,
            createdAt: Date.now(),
        });

        return await ctx.db.get(userId);
    },
});

// Get current authenticated user
export const getCurrentUser = query({
    args: {},
    handler: async (ctx) => {
        const identity = await ctx.auth.getUserIdentity();
        if (!identity) {
            return null;
        }

        return await ctx.db
            .query("users")
            .withIndex("by_clerkId", (q) => q.eq("clerkId", identity.subject))
            .first();
    },
});

// Admin only: Get all users
export const getAllUsers = query({
    args: {},
    handler: async (ctx) => {
        const user = await getUserOrThrow(ctx);

        if (!isAdmin(user)) {
            throw new Error("No autorizado: Se requiere acceso de administrador");
        }

        return await ctx.db.query("users").collect();
    },
});

// Admin only: Block or unblock a user
export const toggleBlockUser = mutation({
    args: {
        userId: v.id("users"),
        isBlocked: v.boolean(),
    },
    handler: async (ctx, args) => {
        const user = await getUserOrThrow(ctx);

        if (!isAdmin(user)) {
            throw new Error("No autorizado: Se requiere acceso de administrador");
        }

        await ctx.db.patch(args.userId, {
            isBlocked: args.isBlocked,
        });
    },
});

// Admin only: Delete a user
export const deleteUser = mutation({
    args: {
        userId: v.id("users"),
        deleteTodos: v.optional(v.boolean()),
    },
    handler: async (ctx, args) => {
        const currentUser = await getUserOrThrow(ctx);

        if (!isAdmin(currentUser)) {
            throw new Error("No autorizado: Se requiere acceso de administrador");
        }

        const targetUser = await ctx.db.get(args.userId);
        if (!targetUser) {
            throw new Error("Usuario no encontrado");
        }

        if (targetUser.clerkId === currentUser.clerkId) {
            throw new Error("No puedes eliminarte a ti mismo");
        }

        if (args.deleteTodos) {
            const userTodos = await ctx.db
                .query("tareas")
                .withIndex("by_userId", (q) => q.eq("userId", targetUser.clerkId))
                .collect();

            for (const todo of userTodos) {
                await ctx.db.delete(todo._id);
            }
        }

        await ctx.db.delete(args.userId);
    },
});

// ✅ NUEVO: Agregar un rol a un usuario
export const addRole = mutation({
    args: {
        userId: v.id("users"),
        role: v.union(v.literal("user"), v.literal("admin")),
    },
    handler: async (ctx, args) => {
        const currentUser = await getUserOrThrow(ctx);

        if (!isAdmin(currentUser)) {
            throw new Error("No autorizado: Se requiere acceso de administrador");
        }

        const targetUser = await ctx.db.get(args.userId);
        if (!targetUser) {
            throw new Error("Usuario no encontrado");
        }

        // Solo agregar si no tiene el rol
        if (!targetUser.role.includes(args.role)) {
            await ctx.db.patch(args.userId, {
                role: [...targetUser.role, args.role],
            });
        }
    },
});

// ✅ NUEVO: Remover un rol de un usuario
export const removeRole = mutation({
    args: {
        userId: v.id("users"),
        role: v.union(v.literal("user"), v.literal("admin")),
    },
    handler: async (ctx, args) => {
        const currentUser = await getUserOrThrow(ctx);

        if (!isAdmin(currentUser)) {
            throw new Error("No autorizado: Se requiere acceso de administrador");
        }

        const targetUser = await ctx.db.get(args.userId);
        if (!targetUser) {
            throw new Error("Usuario no encontrado");
        }

        await ctx.db.patch(args.userId, {
            role: targetUser.role.filter(r => r !== args.role),
        });
    },
});

// ✅ ACTUALIZADO: Reemplazar roles completamente
export const updateUserRole = mutation({
    args: {
        userId: v.id("users"),
        roles: v.array(v.union(v.literal("user"), v.literal("admin"))), // ✅ Ahora es array
    },
    handler: async (ctx, args) => {
        const currentUser = await getUserOrThrow(ctx);

        if (!isAdmin(currentUser)) {
            throw new Error("No autorizado: Se requiere acceso de administrador");
        }

        await ctx.db.patch(args.userId, {
            role: args.roles, // ✅ Asignar array
        });
    },
});

// ========================================
// FUNCIONES PARA INTEGRACIÓN CON STRIPE
// ========================================

// Actualizar plan del usuario (llamado desde webhook de Stripe)
export const updateUserPlan = mutation({
    args: {
        clerkId: v.string(),
        plan: v.union(v.literal("free"), v.literal("pro"), v.literal("enterprise")),
    },
    handler: async (ctx, args) => {
        const user = await ctx.db
            .query("users")
            .withIndex("by_clerkId", (q) => q.eq("clerkId", args.clerkId))
            .first();

        if (!user) {
            throw new Error("Usuario no encontrado");
        }

        await ctx.db.patch(user._id, {
            plan: args.plan,
        });

        return { success: true, plan: args.plan };
    },
});

// Guardar stripeCustomerId del usuario
export const saveStripeCustomerId = mutation({
    args: {
        clerkId: v.string(),
        stripeCustomerId: v.string(),
    },
    handler: async (ctx, args) => {
        const user = await ctx.db
            .query("users")
            .withIndex("by_clerkId", (q) => q.eq("clerkId", args.clerkId))
            .first();

        if (!user) {
            throw new Error("Usuario no encontrado");
        }

        await ctx.db.patch(user._id, {
            stripeCustomerId: args.stripeCustomerId,
        });

        return { success: true };
    },
});

// Buscar usuario por stripeCustomerId
export const getUserByStripeId = query({
    args: {
        stripeCustomerId: v.string(),
    },
    handler: async (ctx, args) => {
        const users = await ctx.db.query("users").collect();
        return users.find(u => u.stripeCustomerId === args.stripeCustomerId) || null;
    },
});

// ========================================
// MUTACIONES INTERNAS (para webhooks HTTP)
// ========================================



// Actualizar plan del usuario (interno - llamado desde http.ts)
export const updateUserPlanInternal = internalMutation({
    args: {
        clerkId: v.string(),
        plan: v.union(v.literal("free"), v.literal("pro"), v.literal("enterprise")),
    },
    handler: async (ctx, args) => {
        const user = await ctx.db
            .query("users")
            .withIndex("by_clerkId", (q) => q.eq("clerkId", args.clerkId))
            .first();

        if (!user) {
            throw new Error("Usuario no encontrado");
        }

        await ctx.db.patch(user._id, {
            plan: args.plan,
        });

        return { success: true, plan: args.plan };
    },
});

// Guardar stripeCustomerId (interno - llamado desde http.ts)
export const saveStripeCustomerIdInternal = internalMutation({
    args: {
        clerkId: v.string(),
        stripeCustomerId: v.string(),
    },
    handler: async (ctx, args) => {
        const user = await ctx.db
            .query("users")
            .withIndex("by_clerkId", (q) => q.eq("clerkId", args.clerkId))
            .first();

        if (!user) {
            throw new Error("Usuario no encontrado");
        }

        await ctx.db.patch(user._id, {
            stripeCustomerId: args.stripeCustomerId,
        });

        return { success: true };
    },
});