import { QueryCtx, MutationCtx } from "../_generated/server";
import { Doc } from "../_generated/dataModel";

export async function getUserOrThrow(
    ctx: QueryCtx | MutationCtx
): Promise<Doc<"users">> {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
        throw new Error("No autenticado");
    }

    const user = await ctx.db
        .query("users")
        .withIndex("by_clerkId", (q) => q.eq("clerkId", identity.subject))
        .first();

    if (!user) {
        throw new Error("Usuario no encontrado");
    }

    if (user.isBlocked) {
        throw new Error("Usuario bloqueado");
    }

    return user;
}

// ✅ Verificar si el usuario tiene un rol específico
export function hasRole(user: Doc<"users">, role: "user" | "admin"): boolean {
    return user.role.includes(role);
}

// ✅ Verificar si es admin
export function isAdmin(user: Doc<"users">): boolean {
    return hasRole(user, "admin");
}

// ✅ NUEVO: Verificar si tiene al menos uno de los roles
export function hasAnyRole(user: Doc<"users">, roles: ("user" | "admin")[]): boolean {
    return roles.some(role => hasRole(user, role));
}

// ✅ NUEVO: Verificar si tiene todos los roles
export function hasAllRoles(user: Doc<"users">, roles: ("user" | "admin")[]): boolean {
    return roles.every(role => hasRole(user, role));
}