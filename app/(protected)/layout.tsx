"use client";

import { useEffect, useState } from "react";
import { useMutation, useConvexAuth } from "convex/react";
import { api } from "@/convex/_generated/api";
import Navbar from "@/components/Navbar";

export default function ProtectedLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { isAuthenticated, isLoading } = useConvexAuth();
    const getOrCreateUser = useMutation(api.functions.users.getOrCreateUser);
    const [userReady, setUserReady] = useState(false);

    // Create user record on first visit
    useEffect(() => {
        if (isAuthenticated && !userReady) {
            getOrCreateUser()
                .then(() => setUserReady(true))
                .catch(console.error);
        }
    }, [isAuthenticated, userReady, getOrCreateUser]);

    // Show loading while auth is loading or user is being created
    if (isLoading || (isAuthenticated && !userReady)) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-gray-900">
                <div className="text-gray-500">Cargando...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            <Navbar />
            <main>{children}</main>
        </div>
    );
}
