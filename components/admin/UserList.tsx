"use client";

import { useQuery, useMutation, useConvexAuth } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { useState } from "react";



export default function UserList() {
  const { isAuthenticated } = useConvexAuth();
  const users = useQuery(api.functions.users.getAllUsers, isAuthenticated ? {} : "skip");
  const deleteUser = useMutation(api.functions.users.deleteUser);

  const [deletingUserId, setDeletingUserId] = useState<Id<"users"> | null>(
    null,
  );

  if (users === undefined) {
    return <div className="text-gray-500">Cargando usuarios...</div>;
  }

  const handleDeleteUser = async (userId: Id<"users">) => {
    const confirmed = window.confirm(
      "¿Estás seguro de eliminar este usuario? ¿Deseas eliminar también sus tareas?",
    );

    if (!confirmed) return;

    const deleteTodos = window.confirm(
      "¿Eliminar también todas las tareas del usuario?",
    );

    try {
      await deleteUser({ userId, deleteTodos });
      setDeletingUserId(null);
    } catch (error) {
      console.error("Error al eliminar usuario:", error);
      const rawMessage = (error as Error).message;
      const cleanMessage = rawMessage.replace(/.*Error: /, "");

      alert(cleanMessage);
    }
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="bg-gray-50 dark:bg-gray-700">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
              Usuario
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
              Email
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
              Rol
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
              Estado
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
              Acciones
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 dark:divide-gray-600">
          {users.map((user) => ( // ✅ Ya no necesitas tipar aquí
            <tr
              key={user._id}
              className={`${
                user.isBlocked ? "bg-red-50 dark:bg-red-900/20" : ""
              } hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors`}
            >
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="font-medium text-gray-900 dark:text-white">
                  {user.name || "Sin nombre"}
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                {user.email}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                {user.role.map((role) => (
                  <span
                    key={role}
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      role === "admin"
                        ? "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200"
                        : "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                    } mr-2`}
                  >
                    {role === "admin" ? "Administrador" : "Usuario"}
                  </span>
                ))}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    user.isBlocked
                      ? "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                      : "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                  }`}
                >
                  {user.isBlocked ? "Bloqueado" : "Activo"}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm">
                <div className="flex gap-2">
                  <button
                    onClick={() => handleDeleteUser(user._id)}
                    disabled={deletingUserId === user._id}
                    className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors disabled:opacity-50"
                  >
                    {deletingUserId === user._id ? "Eliminando..." : "Eliminar"}
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {users.length === 0 && (
        <div className="text-center py-12 text-gray-500 dark:text-gray-400">
          No hay usuarios registrados
        </div>
      )}
    </div>
  );
}