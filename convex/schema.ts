import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    clerkId: v.string(),
    email: v.string(),
    name: v.optional(v.string()),
    role: v.array(v.union(v.literal("user"), v.literal("admin"))),
    plan: v.union(v.literal("free"), v.literal("pro"), v.literal("enterprise")),
    stripeCustomerId: v.optional(v.string()),
    isBlocked: v.boolean(),
    createdAt: v.number(),
  })
    .index("by_clerkId", ["clerkId"])
    .index("by_email", ["email"])
    .index("by_role", ["role"]),

  tareas: defineTable({
    titulo: v.string(),
    descripcion: v.optional(v.string()),
    completed: v.boolean(),
    userId: v.string(), // Clerk user ID
  })
    .index("by_completed", ["completed"])
    .index("by_titulo", ["titulo"])
    .index("by_userId", ["userId"])
    .index("by_userId_completed", ["userId", "completed"]),
});