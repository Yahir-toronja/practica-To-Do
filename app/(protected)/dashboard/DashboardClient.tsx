"use client";

import { useState } from "react";
import TareaForm from "@/components/TareaForm";
import TodoList from "@/components/TodoList";
import { useQuery, useConvexAuth, useAction } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useUser } from "@clerk/nextjs";
import { SystemMessages, AppConfig } from "@/sanity/lib/types";

interface DashboardClientProps {
    mensajes: SystemMessages | null;
    config: AppConfig | null;
}

export default function DashboardClient({ mensajes, config }: DashboardClientProps) {
    const { isAuthenticated } = useConvexAuth();
    const { user: usuario } = useUser();
    const tareas = useQuery(api.functions.tarea.getTareas, isAuthenticated ? {} : "skip");
    const usuarioConvex = useQuery(api.functions.users.getCurrentUser, isAuthenticated ? {} : "skip");
    const createCheckout = useAction(api.functions.stripe.createCheckoutSession);

    const [cargandoUpgrade, setCargandoUpgrade] = useState(false);
    const [errorUpgrade, setErrorUpgrade] = useState<string | null>(null);

    // DEBUG: Ver qué llega de Sanity (eliminar después)
    console.log("Sanity mensajes:", mensajes);
    console.log("Sanity config:", config);

    // Texto de carga desde Sanity
    const textoCargando = mensajes?.cargando || "Cargando tareas...";

    if (tareas === undefined) {
        return (
            <div className="flex min-h-screen items-center justify-center text-gray-500">
                {textoCargando}
            </div>
        );
    }

    const totalTareas = tareas.length;
    const completadas = tareas.filter((t) => t.completed).length;
    const pendientes = totalTareas - completadas;

    // Preparar mensajes para TareaForm
    const mensajesForm = mensajes ? {
        errorTituloVacio: "El título no puede estar vacío.",
        errorBaseDatos: mensajes.errorBaseDatos,
        botonAgregar: "Agregar Tarea",
    } : undefined;

    // Preparar límite actual desde Sanity (número real)
    const limiteNumero = config?.limiteFree || 5;

    // Preparar textos para el modal de límite (usa valores de Sanity con fallbacks)
    const limiteTextos = {
        titulo: mensajes?.limiteAlcanzadoTitulo || "¡Límite de Tareas Alcanzado!",
        descripcion: mensajes?.limiteAlcanzadoDescripcion || "Has alcanzado el límite de tareas del plan gratuito.",
        planNombre: config?.planProNombre || "Plan Pro",
        planPrecio: config?.planProPrecio || "$9.99 USD",
        beneficios: config?.planProBeneficios || ["Tareas ilimitadas", "Prioridad en soporte", "Pago único"],
    };

    // Verificar si el usuario es plan free
    const esPlanFree = usuarioConvex?.plan === "free";

    // Handler para actualizar a Pro
    const handleUpgradePro = async () => {
        if (!usuario) return;

        setCargandoUpgrade(true);
        setErrorUpgrade(null);

        try {
            const result = await createCheckout({
                email: usuario.primaryEmailAddress?.emailAddress || "",
                clerkId: usuario.id,
                precioProCentavos: config?.precioProCentavos, // Precio desde Sanity
            });

            if (result.url) {
                window.location.href = result.url;
            }
        } catch (err) {
            setErrorUpgrade(err instanceof Error ? err.message : "Error al procesar");
            setCargandoUpgrade(false);
        }
    };

    return (
        <div className="container mx-auto px-6 py-8">
            <div className="max-w-4xl mx-auto">
                {/* Encabezado */}
                <div className="mb-6 flex justify-between items-start">
                    <div>
                        <h1 className="text-3xl font-bold mb-2 text-gray-900 dark:text-white">
                            ¡Hola, {usuario?.firstName || "Usuario"}!
                        </h1>
                        <p className="text-gray-600 dark:text-gray-300">
                            Aquí están tus tareas personales
                        </p>
                    </div>

                    {/* Botón Upgrade a Pro */}
                    {esPlanFree && (
                        <div className="flex flex-col items-end">
                            <button
                                onClick={handleUpgradePro}
                                disabled={cargandoUpgrade}
                                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-2 px-4 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                            >
                                {cargandoUpgrade ? (
                                    <>
                                        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                        </svg>
                                        Procesando...
                                    </>
                                ) : (
                                    <>
                                        Actualizar a {config?.planProNombre || "Pro"}
                                    </>
                                )}
                            </button>
                            <span className="text-xs text-gray-500 mt-1">
                                {config?.planProPrecio || "$9.99 USD"}
                            </span>
                            {errorUpgrade && (
                                <span className="text-xs text-red-500 mt-1">{errorUpgrade}</span>
                            )}
                        </div>
                    )}

                    {/* Badge Pro si ya tiene el plan */}
                    {usuarioConvex?.plan === "pro" && (
                        <span className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-semibold py-1 px-3 rounded-full">
                            {config?.planProNombre || "Plan Pro"}
                        </span>
                    )}
                </div>

                {/* Estadísticas */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4">
                        <p className="text-gray-500 dark:text-gray-400 text-sm mb-1">
                            Total
                        </p>
                        <p className="text-3xl font-bold text-gray-900 dark:text-white">
                            {totalTareas}
                        </p>
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4">
                        <p className="text-gray-500 dark:text-gray-400 text-sm mb-1">
                            Completadas
                        </p>
                        <p className="text-3xl font-bold text-green-600">
                            {completadas}
                        </p>
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4">
                        <p className="text-gray-500 dark:text-gray-400 text-sm mb-1">
                            Pendientes
                        </p>
                        <p className="text-3xl font-bold text-amber-600">
                            {pendientes}
                        </p>
                    </div>
                </div>

                {/* Formulario de Nueva Tarea */}
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
                    <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
                        Nueva Tarea
                    </h2>
                    <TareaForm
                        mensajes={mensajesForm}
                        limiteActual={limiteNumero}
                        limiteTextos={limiteTextos}
                    />
                </div>

                {/* Lista de Tareas */}
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                    <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
                        Tus Tareas
                    </h2>
                    <TodoList />
                </div>
            </div>
        </div>
    );
}
