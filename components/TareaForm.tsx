"use client";

import { useState } from "react";
import { TareaFormS } from "../schemas/tareaSchema";
import Input from "./Input";
import { useMutation } from "convex/react";
import { api } from "../convex/_generated/api";
import LimiteAlcanzado from "./LimiteAlcanzado";

interface TareaFormMensajes {
    errorTituloVacio: string;
    errorBaseDatos: string;
    botonAgregar: string;
}

interface LimiteTextos {
    titulo: string;
    descripcion: string;
    planNombre: string;
    planPrecio: string;
    beneficios: string[];
}

interface TareaFormProps {
    mensajes?: TareaFormMensajes;
    limiteActual?: number;
    limiteTextos?: LimiteTextos;
}

// Mensajes por defecto
const mensajesDefault: TareaFormMensajes = {
    errorTituloVacio: "El título no puede estar vacío.",
    errorBaseDatos: "Error al guardar en la base de datos",
    botonAgregar: "Agregar Tarea",
};

export default function TareaForm({
    mensajes = mensajesDefault,
    limiteActual = 5,
    limiteTextos
}: TareaFormProps) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [mostrarLimite, setMostrarLimite] = useState(false);

    const agregarTarea = useMutation(api.functions.tarea.addTarea);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (title.trim() === "") {
            setError(mensajes.errorTituloVacio);
            return;
        }

        const result = TareaFormS.safeParse({
            titulo: title,
            descripcion: description
        });

        if (!result.success) {
            setError(result.error.issues[0].message);
            return;
        }

        agregarTarea({
            titulo: title,
            descripcion: description,
            completed: false,
            limiteFree: limiteActual, // Pasar límite de Sanity a Convex
        })
            .then(() => {
                setTitle("");
                setDescription("");
                setError(null);
            })
            .catch((err) => {
                console.error("Error al guardar", err);

                // Detectar error de límite alcanzado
                if (err.message && err.message.includes("LIMITE_ALCANZADO")) {
                    setMostrarLimite(true);
                    setError(null);
                } else {
                    setError(mensajes.errorBaseDatos);
                }
            });
    };

    return (
        <>
            {/* Modal de límite alcanzado */}
            {mostrarLimite && (
                <LimiteAlcanzado
                    limiteActual={limiteActual}
                    onClose={() => setMostrarLimite(false)}
                    textos={limiteTextos}
                />
            )}

            <div className="flex flex-col mb-4">
                <form className="space-x-2 space-y-3" onSubmit={handleSubmit}>
                    <Input
                        label="Título"
                        name="titulo"
                        type="text"
                        value={title}
                        onChange={(e) => {
                            setTitle(e.target.value);
                            setError(null);
                        }}
                        error={error || undefined}
                    />

                    <Input
                        label="Descripción"
                        name="descripcion"
                        type="text"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />

                    <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                        {mensajes.botonAgregar}
                    </button>
                </form>
            </div>
        </>
    );
}