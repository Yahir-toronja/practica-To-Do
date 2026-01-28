import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";

type UserRole = "user" | "admin";

export function useRolesUser() {
  const user = useQuery(api.functions.users.getCurrentUser);
  
  return {
    // Usuario completo de Convex
    user,
    
    // Estado de carga
    isLoading: user === undefined,
    
    // Verificaciones de roles individuales
    isAdmin: user?.role.includes("admin") ?? false,
    isUser: user?.role.includes("user") ?? false,
    
    // Verificar si tiene un rol específico
    hasRole: (role: "user" | "admin") => user?.role.includes(role) ?? false,
    
    // Verificar si tiene AL MENOS UNO de los roles (útil para OR)
    hasAnyRole: (roles: ("user" | "admin")[]) => 
      roles.some(role => user?.role.includes(role)) ?? false,
    
    // Verificar si tiene TODOS los roles (útil para AND)
    hasAllRoles: (roles: ("user" | "admin")[]) => 
      roles.every(role => user?.role.includes(role)) ?? false,
    
    // Array de roles actuales
    roles: user?.role ?? [],
    
    // Etiqueta legible para mostrar en UI
    roleLabel: (() => {
      if (!user?.role || user.role.length === 0) return "Usuario";
      
      const labels = user.role.map((role: UserRole) => 
        role === "admin" ? "Administrador" : "Usuario"
      );
      
      // Si tiene ambos roles, mostrar "Administrador" primero
      if (user.role.includes("admin") && user.role.includes("user")) {
        return "Administrador";
      }
      
      return labels.join(" • ");
    })(),
  };
}