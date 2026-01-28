"use client";

import { UserButton, useUser } from "@clerk/nextjs";
import { useRolesUser } from "@/hooks/useRolesUser";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function BarraNavegacion() {
    const { user: usuario } = useUser();
    const rutaActual = usePathname();

    const { isAdmin } = useRolesUser();

    return (
        <nav className="bg-white dark:bg-gray-800 shadow border-b border-gray-200 dark:border-gray-700">
            <div className="container mx-auto px-6 py-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-6">
                        <Link href="/" className="text-2xl font-bold text-blue-600">
                            TaskMaster
                        </Link>

                        <div className="flex gap-2">
                            <Link
                                href="/dashboard"
                                className={`px-4 py-2 rounded-lg font-medium transition ${rutaActual === "/dashboard"
                                    ? "bg-blue-600 text-white"
                                    : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                                    }`}
                            >
                                Mis Tareas
                            </Link>

                            {isAdmin && (
                                <Link
                                    href="/admin"
                                    className={`px-4 py-2 rounded-lg font-medium transition ${rutaActual === "/admin"
                                        ? "bg-purple-600 text-white"
                                        : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                                        }`}
                                >
                                    Administración
                                </Link>
                            )}
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="text-right hidden sm:block">
                            <p className="text-sm font-medium text-gray-900 dark:text-white">
                                {usuario?.fullName || usuario?.primaryEmailAddress?.emailAddress}
                            </p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                                {isAdmin ? "Administrador" : "Usuario"}
                            </p>
                        </div>
                        <UserButton
                            appearance={{
                                elements: {
                                    avatarBox: "w-10 h-10"
                                }
                            }}
                        />
                    </div>
                </div>
            </div>
        </nav>
    );
}
