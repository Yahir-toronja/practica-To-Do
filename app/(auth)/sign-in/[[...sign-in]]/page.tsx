import { SignIn } from "@clerk/nextjs";

export default function PaginaIniciarSesion() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-900 to-purple-900">
            <div className="w-full max-w-md">
                <SignIn forceRedirectUrl="/dashboard" />
            </div>
        </div>
    );
}
