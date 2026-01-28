import { Id } from "../convex/_generated/dataModel";

interface Tarea {
  _id: Id<"tareas">;
  titulo: string;
  descripcion?: string;
  completed: boolean;
  _creationTime: number;
}

interface MostrarListaProps {
  tareas: Tarea[];
  onToggle: (id: Id<"tareas">, estadoActual: boolean) => void;
  onDelete: (id: Id<"tareas">) => void;
}

export default function MostrarLista({
  tareas,
  onToggle,
  onDelete,
}: MostrarListaProps) {
  return (
    <ul className="space-y-2">
      {tareas.map((tarea) => (
        <li
          key={tarea._id}
          className="flex items-start justify-between p-4 border rounded hover:bg-cyan-950 transition-colors"
        >
          <div className="flex gap-4 text-lg mr-4">
            <h3
              className={`font-semibold mb-1 ${tarea.completed ? "line-through text-gray-500" : "text-amber-500"}`}
            >
              {tarea.titulo}
            </h3>
            <p className="text-emerald-600">{tarea.descripcion}</p>
          </div>

          <div className="flex gap-2 flex-shrink-0">
            {/*  <button
                            onClick={() => onToggle(tarea._id, tarea.completed)}
                            className={`px-3 py-1.5 text-sm rounded whitespace-nowrap ${tarea.completed ? "bg-yellow-500" : "bg-green-500"} text-white`}
                        >
                            {tarea.completed ? "Pendiente" : "Completar"}
                        </button> 
            */}
            <input
              type="checkbox"
              checked={tarea.completed}
              onChange={() => onToggle(tarea._id, tarea.completed)}
              className="w-6 h-6 mr-4 m-3 cursor-pointer accent-green-600 hover:accent-green-700"
              title={
                tarea.completed
                  ? "Marcar como pendiente"
                  : "Marcar como completada"
              }
            />
            <button
              onClick={() => onDelete(tarea._id)}
              className="px-3 py-1.5 text-sm bg-red-500 text-white rounded"
            >
              Eliminar
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
