import React from "react";

// 1️⃣ Interfaz de props tipada
interface InputProps {
    label: string;
    name: string;
    type: "text" | "email" | "number";
    value: string | number;
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
    error?: string;
}

// 2️⃣ Componente con props tipados (sin `any`)
export default function Input({
    label,
    name,
    type,
    value,
    onChange,
    error,
}: InputProps) {
    return (
        <div className="mb-4">
            <label
                htmlFor={name}
                className="block text-gray-700 dark:text-gray-300 font-semibold mb-2"
            >
                {label}:
            </label>
            <input
                type={type}
                id={name}
                name={name}
                value={value}
                onChange={onChange}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white ${error
                    ? "border-red-500 dark:border-red-500"
                    : "border-gray-300 dark:border-gray-600"
                    }`}
            />
            {error && <p className="text-red-500 text-lg mt-2">{error}</p>}
        </div>
    );
}
