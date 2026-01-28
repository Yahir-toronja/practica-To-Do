"use client";

import Link from "next/link";

export default function PagoCancelado() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-4">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-md w-full p-8 text-center">
                {/* Icono */}
                <div className="flex justify-center mb-6">
                    <div className="w-20 h-20 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center">
                        <svg
                            className="w-10 h-10 text-gray-500"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M6 18L18 6M6 6l12 12"
                            />
                        </svg>
                    </div>
                </div>

                {/* Título */}
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    Pago Cancelado
                </h1>

                {/* Descripción */}
                <p className="text-gray-600 dark:text-gray-300 mb-6">
                    No se realizó ningún cargo. Tu plan sigue siendo <span className="font-semibold">gratuito</span>.
                </p>

                {/* Mensaje adicional */}
                <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 mb-6">
                    <p className="text-sm text-blue-700 dark:text-blue-300">
                        💡 Puedes actualizar tu plan en cualquier momento cuando alcances el límite de tareas.
                    </p>
                </div>

                {/* Botones */}
                <div className="flex flex-col gap-3">
                    <Link
                        href="/dashboard"
                        className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition-all"
                    >
                        Volver al Dashboard
                    </Link>
                </div>
            </div>
        </div>
    );
}
