"use client";

import Link from "next/link";
import { useUser } from "@clerk/nextjs";
import { LandingPage } from "@/sanity/lib/types";

interface LandingPageClientProps {
    contenido: LandingPage | null;
}

export default function LandingPageClient({ contenido }: LandingPageClientProps) {
    const { isSignedIn: sesionIniciada, isLoaded: cargado } = useUser();

    // Textos por defecto (fallback si Sanity no tiene contenido)
    const titulo = contenido?.titulo || "Organiza tus tareas";
    const descripcion = contenido?.descripcion || "Gestiona tus tareas de manera simple y eficiente";
    const ctaTexto = contenido?.ctaTexto || "Comenzar";

    if (!cargado) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-900 to-purple-900">
                <div className="text-white text-xl">Cargando...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-900 to-purple-900 text-white">
            <div className="container mx-auto px-6 py-16">
                {cargado && sesionIniciada ? (
                    <div className="text-center mb-16">
                        <h1 className="text-5xl md:text-6xl font-bold mb-6">
                            {titulo}
                        </h1>
                        <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
                            {descripcion}
                        </p>
                        <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
                            Ya estás registrado, entra al dashboard
                        </p>
                        <Link
                            href="/dashboard"
                            className="px-8 py-4 bg-white text-blue-900 rounded-lg font-bold hover:bg-gray-100 transition"
                        >
                            Ir al Dashboard
                        </Link>
                    </div>
                ) : (
                    <div>
                        {/* Sección Principal */}
                        <section className="text-center mb-16">
                            <h1 className="text-5xl md:text-6xl font-bold mb-6">
                                {titulo}
                            </h1>
                            <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
                                {descripcion}
                            </p>

                            {/* Botones */}
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link
                                    href="/sign-up"
                                    className="px-8 py-4 bg-white text-blue-900 rounded-lg font-bold hover:bg-gray-100 transition"
                                >
                                    Registrarse
                                </Link>

                                <Link
                                    href="/sign-in"
                                    className="px-8 py-4 bg-transparent border-2 border-white rounded-lg font-bold hover:bg-white/10 transition"
                                >
                                    Iniciar Sesión
                                </Link>
                            </div>
                        </section>

                        {/* Llamado a la acción final */}
                        <section className="text-center mt-16">
                            <h2 className="text-4xl font-bold mb-6">{ctaTexto}</h2>
                            <Link
                                href="/sign-up"
                                className="inline-block px-12 py-4 bg-white text-blue-900 rounded-lg font-bold hover:bg-gray-100 transition"
                            >
                                Crear Cuenta
                            </Link>
                        </section>
                    </div>
                )}
            </div>
        </div>
    );
}
