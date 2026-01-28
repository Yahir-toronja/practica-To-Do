import MostrarLista from './mostrarLista';
import { useQuery, useMutation, useConvexAuth } from 'convex/react';
import { api } from '../convex/_generated/api';
import { Id,Doc } from '../convex/_generated/dataModel';

type Tarea = Doc<"tareas">;

export default function TodoList() {
    const { isAuthenticated } = useConvexAuth();
    const tareas = useQuery(api.functions.tarea.getTareas, isAuthenticated ? {} : "skip") || [];
    const eliminarTarea = useMutation(api.functions.tarea.eliminarTarea);
    const actualizarTarea = useMutation(api.functions.tarea.ActualizarTarea);

    const onToggle = (id: Id<"tareas">, estadoActual: boolean) => {
        actualizarTarea({ id, completed: !estadoActual });
    };

    const onDelete = (id: Id<"tareas">) => {
        eliminarTarea({ id });
    }
    if (tareas.length === 0) {
        return (
            <div className="border p-4 mt-4 text-center text-cyan-400 bg-black rounded">
                <p>No hay tareas. ¡Agrega una nueva!</p>
            </div>
        );
    }

    return (
        <ul className="mt-4 space-y-2">
            {tareas.map((tarea: Tarea) => (
                <MostrarLista
                    key={tarea._id}
                    tareas={[tarea]}
                    onToggle={onToggle}
                    onDelete={onDelete}
                />
            ))}
        </ul>
    );
}
