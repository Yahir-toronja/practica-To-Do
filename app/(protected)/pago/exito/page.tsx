"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { SystemMessages, AppConfig } from "@/sanity/lib/types";

interface DashboardClientProps {
    mensajes: SystemMessages | null;
    config: AppConfig | null;
}


export default function PagoExitoso({ mensajes, config }: DashboardClientProps) {
    const searchParams = useSearchParams();
    const [animacionCompleta, setAnimacionCompleta] = useState(false);
    const sessionId = searchParams.get("session_id");

    // DEBUG: Ver qué llega de Sanity (eliminar después)
    console.log("Sanity mensajes:", mensajes);
    console.log("Sanity config:", config);

    useEffect(() => {
        // Animar después de montar
        const timer = setTimeout(() => {
            setAnimacionCompleta(true);
        }, 100);

        return () => clearTimeout(timer);
    }, []);


    const planPrecio = config?.planProPrecio || "$9.99 USD";

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-emerald-100 dark:from-gray-900 dark:to-gray-800 p-4">
            <div className={`bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-md w-full p-8 text-center transition-all duration-500 ${animacionCompleta ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}>
                {/* Icono de éxito */}
                <div className="flex justify-center mb-6">
                    <div className={`w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center transition-all duration-700 ${animacionCompleta ? 'scale-100' : 'scale-0'}`}>
                        <svg
                            className="w-10 h-10 text-green-600"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={3}
                                d="M5 13l4 4L19 7"
                            />
                        </svg>
                    </div>
                </div>

                {/* Título */}
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    ¡Pago Exitoso!
                </h1>

                {/* Descripción */}
                <p className="text-gray-600 dark:text-gray-300 mb-6">
                    Gracias por actualizar a <span className="font-semibold text-green-600">Plan Pro</span>.
                    Ahora puedes crear tareas ilimitadas.
                </p>

                {/* Detalles */}
                <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 mb-6">
                    <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-500 dark:text-gray-400">Plan</span>
                        <span className="font-semibold text-gray-900 dark:text-white">Pro</span>
                    </div>
                    <div className="flex justify-between items-center text-sm mt-2">
                        <span className="text-gray-500 dark:text-gray-400">Monto</span>
                        <span className="font-semibold text-gray-900 dark:text-white">${planPrecio}</span>
                    </div>
                    {sessionId && (
                        <div className="flex justify-between items-center text-sm mt-2">
                            <span className="text-gray-500 dark:text-gray-400">Referencia</span>
                            <span className="font-mono text-xs text-gray-600 dark:text-gray-300 truncate max-w-[150px]">
                                {sessionId.slice(-8)}
                            </span>
                        </div>
                    )}
                </div>

                {/* Botón */}
                <Link
                    href="/dashboard"
                    className="inline-block w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold py-3 px-6 rounded-lg transition-all"
                >
                    Ir al Dashboard
                </Link>

                {/* Confeti emoji */}
                <div className="mt-4 text-2xl">
                    🎉
                </div>
            </div>
        </div>
    );
}
