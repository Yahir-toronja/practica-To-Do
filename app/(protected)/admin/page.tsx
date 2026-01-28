"use client";

import { useQuery, useConvexAuth } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import UserList from "@/components/admin/UserList";

export default function PaginaAdmin() {
  const { user: usuario, isLoaded: cargado } = useUser();
  const { isAuthenticated } = useConvexAuth();
  const enrutador = useRouter();
  const tareas = useQuery(api.functions.tarea.getTareas, isAuthenticated ? {} : "skip");
  const usuarioActual = useQuery(
    api.functions.users.getCurrentUser,
    isAuthenticated ? {} : "skip",
  );

  // Verificar si el usuario es admin
  useEffect(() => {
    // IMPORTANTE: Agregué "usuarioActual !== undefined"
    // Si no verificamos esto, te redirigirá antes de que Convex termine de cargar tus datos
    if (cargado && usuario && usuarioActual !== undefined) {
      const esAdmin = usuarioActual?.role?.includes("admin");

      if (!esAdmin) {
        enrutador.push("/dashboard");
      }
    }
    // SOLUCIÓN 1: Agregamos 'usuarioActual' a las dependencias
  }, [cargado, usuario, enrutador, usuarioActual]);

  if (!cargado || tareas === undefined || usuarioActual === undefined) {
    return (
      <div className="flex min-h-screen items-center justify-center text-gray-500">
        Cargando...
      </div>
    );
  }

  const esAdmin = usuarioActual?.role?.includes("admin");

  if (!esAdmin) {
    return null; // Se redirigirá
  }

  return (
    <div className="container mx-auto px-6 py-8">
      <div className="max-w-7xl mx-auto">
        {/* Encabezado */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2 text-gray-900 dark:text-white">
            Panel de Administración
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Gestiona usuarios y tus propias tareas
          </p>
        </div>

        {/* Sección de Gestión de Usuarios */}
        <div className="mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
              Gestión de Usuarios
            </h2>
            <UserList />
          </div>
        </div>
      </div>
    </div>
  );
}
