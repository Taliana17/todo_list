import { useState } from "react";
import TodoItem from "./todoitem";

export default function App() {
  const [tareas, setTareas] = useState([]);
  const [input, setInput] = useState("");

  const agregarTarea = () => {
    if (input.trim()) {
      setTareas([
        ...tareas,
        { id: Date.now(), text: input.trim(), completed: false },
      ]);
      setInput('');
    }
  };

  const toggleComplete = (id) => {
    setTareas(
      tareas.map((tarea) =>
        tarea.id === id
          ? { ...tarea, completed: !tarea.completed }
          : tarea
      )
    );
  };

  const eliminarTarea = (id) => {
    setTareas(tareas.filter((tarea) => tarea.id !== id));
  };

  const editarTarea = (id, nuevoTexto) => {
    setTareas(
      tareas.map((tarea) =>
        tarea.id === id ? { ...tarea, text: nuevoTexto } : tarea
      )
    );
  };

  return (
    <div className="max-w-md mx-auto mt-10 border p-10 rounded">
      <h1 className="text-2xl font-bold text-center mb-4">Todo List App</h1>
      <div className="flex items-center gap-2 mb-4">
        <input
          value={input}
          className="border border-gray-300 p-2 rounded h-10 w-full font-custom medium"
          type="text"
          placeholder="Agregar nueva tarea"
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          className="bg-pink-300 text-white px-4 py-2 rounded text-lg"
          onClick={agregarTarea}
        >
          Agregar
        </button>
      </div>
      <div className="space-y-3">
        {tareas.map((tarea) => (
          <TodoItem
            key={tarea.id}
            tarea={tarea}
            toggleComplete={toggleComplete}
            eliminarTarea={eliminarTarea}
            editarTarea={editarTarea}
          />
        ))}
      </div>
    </div>
  );
}
