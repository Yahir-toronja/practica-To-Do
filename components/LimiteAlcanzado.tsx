"use client";

import { useState } from "react";
import { useUser } from "@clerk/nextjs";
import { useAction } from "convex/react";
import { api } from "../convex/_generated/api";

interface LimiteTextos {
    titulo: string;
    descripcion: string;
    planNombre: string;
    planPrecio: string;
    beneficios: string[];
}

interface LimiteAlcanzadoProps {
    limiteActual: number;
    onClose?: () => void;
    textos?: LimiteTextos;
}

// Textos por defecto en caso de que Sanity no tenga contenido
const textosDefault: LimiteTextos = {
    titulo: "¡Límite de Tareas Alcanzado!",
    descripcion: "Has alcanzado el límite de tareas del plan gratuito.",
    planNombre: "Plan Pro",
    planPrecio: "$9.99 USD",
    beneficios: [
        "Tareas ilimitadas",
        "Prioridad en soporte",
        "Pago único, sin suscripción",
    ],
};

export default function LimiteAlcanzado({
    limiteActual,
    onClose,
    textos = textosDefault
}: LimiteAlcanzadoProps) {
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const { user } = useUser();

    const createCheckout = useAction(api.functions.stripe.createCheckoutSession);

    const handleActualizarPlan = async () => {
        if (!user) return;

        setCargando(true);
        setError(null);

        try {
            const result = await createCheckout({
                email: user.primaryEmailAddress?.emailAddress || "",
                clerkId: user.id,
            });

            if (result.url) {
                window.location.href = result.url;
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : "Error desconocido");
            setCargando(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl max-w-md w-full p-6">
                {/* Icono */}
                <div className="flex justify-center mb-4">
                    <div className="w-16 h-16 bg-amber-100 dark:bg-amber-900/30 rounded-full flex items-center justify-center">
                        <svg
                            className="w-8 h-8 text-amber-600"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                            />
                        </svg>
                    </div>
                </div>

                {/* Título */}
                <h2 className="text-xl font-bold text-center text-gray-900 dark:text-white mb-2">
                    {textos.titulo}
                </h2>

                {/* Descripción */}
                <p className="text-center text-gray-600 dark:text-gray-300 mb-4">
                    {textos.descripcion} <span className="font-semibold text-amber-600">{limiteActual} tareas</span>.
                </p>

                {/* Beneficios del Plan Pro */}
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-lg p-4 mb-6">
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                        ✨ {textos.planNombre} - {textos.planPrecio}
                    </h3>
                    <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-300">
                        {textos.beneficios.map((beneficio, index) => (
                            <li key={index}>✓ {beneficio}</li>
                        ))}
                    </ul>
                </div>

                {/* Error */}
                {error && (
                    <div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 p-3 rounded-lg mb-4 text-sm">
                        {error}
                    </div>
                )}

                {/* Botones */}
                <div className="flex flex-col gap-3">
                    <button
                        onClick={handleActualizarPlan}
                        disabled={cargando}
                        className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-3 px-4 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {cargando ? (
                            <span className="flex items-center justify-center gap-2">
                                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                </svg>
                                Procesando...
                            </span>
                        ) : (
                            `Actualizar a ${textos.planNombre}`
                        )}
                    </button>

                    {onClose && (
                        <button
                            onClick={onClose}
                            className="w-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 font-medium py-2 px-4 rounded-lg transition-all"
                        >
                            Cancelar
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
