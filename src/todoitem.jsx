import { useState } from "react";

export default function TodoItem({ tarea, toggleComplete, eliminarTarea, editarTarea }) {
  const [modoEdicion, setModoEdicion] = useState(false);
  const [textoEditado, setTextoEditado] = useState(tarea.text);

  const guardarEdicion = () => {
    if (textoEditado.trim()) {
      editarTarea(tarea.id, textoEditado.trim());
      setModoEdicion(false);
    }
  };

  return (
    <div className="flex items-center justify-between gap-3 p-3 bg-white shadow-sm rounded">
      <div className="flex-1">
        {modoEdicion ? (
          <input
            className="border border-gray-300 rounded p-1 w-full"
            value={textoEditado}
            onChange={(e) => setTextoEditado(e.target.value)}
          />
        ) : (
          <span
            className={
              tarea.completed
                ? 'line-through text-pink-400'
                : 'text-black'
            }
          >
            {tarea.text}
          </span>
        )}
      </div>
      <div className="flex items-center gap-2">
        <input
          className="form-checkbox h-5 w-5 text-pink-300"
          type="checkbox"
          checked={tarea.completed}
          onChange={() => toggleComplete(tarea.id)}
        />
        {modoEdicion ? (
          <button
            className="text-green-600 text-sm font-semibold border bg-green-300"
            onClick={guardarEdicion}
          >
            ✔
          </button>
        ) : (
          <button
            className="text-yellow-600 text-sm font-semibold bg-yellow-200 border"
            onClick={() => setModoEdicion(true)}
          >
            ✏
          </button>
        )}
        <button
          className="text-red-600 text-sm font-semibold border bg-red-200"
          onClick={() => eliminarTarea(tarea.id)}
        >
          ❌
        </button>
      </div>
    </div>
  );
}
