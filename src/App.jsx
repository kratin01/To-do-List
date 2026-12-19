import { useEffect, useState } from "react";

import "./App.css";
import { TodoProvider } from "./context/Todocontext";
import TodoForm from "./Components/TodoForm";
import TodoItem from "./Components/TodoItem";

function App() {
  const [storageError, setStorageError] = useState(false);
  const [todos, settodos] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("todos") || "[]");
      return Array.isArray(saved) ? saved.filter(item => typeof item?.todo === "string") : [];
    } catch { return []; }
  });

  const addtodo = (todo) => {
    settodos((prev) => [{ id: Date.now(), ...todo }, ...prev]);
  };

  const updatetodo = (id, todo) => {
    settodos((prev) =>
      prev.map((prevtodo) => (prevtodo.id === id ? todo : prevtodo))
    );
  };

  const deleteTodo = (id) => {
    settodos((prev) => prev.filter((todo) => todo.id != id));
  };

  const togglecomplete = (id) => {
    settodos((prev) =>
      prev.map((prevtodo) =>
        prevtodo.id == id
          ? { ...prevtodo, completed: !prevtodo.completed }
          : prevtodo
      )
    );
  };

  useEffect(() => {
    try {
      localStorage.setItem("todos", JSON.stringify(todos));
      setStorageError(false);
    } catch { setStorageError(true); }
  }, [todos]);

  return (
    <TodoProvider
      value={{ todos, addtodo, deleteTodo, updatetodo, togglecomplete }}
    >
      <div className="bg-[#A6B1E1] min-h-screen py-8">
        <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-[#424874] bg-[#DCD6F7]">
          <h1 className="text-3xl font-bold text-center mb-6 mt-2">
            My tasks
          </h1>

          <div className="mb-4">
            <TodoForm />
          </div>
          <p role="status" className="mb-4 text-sm">
            {storageError ? "Storage is unavailable. Changes will last for this visit only." :
              todos.length ? `${todos.filter(t => t.completed).length} of ${todos.length} complete` : "Add your first task above."}
          </p>
          <div className="flex flex-wrap gap-y-3">
            {todos.map((todo) => (
              <div key={todo.id} className="w-full">
                <TodoItem todo={todo} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </TodoProvider>
  );
}

export default App;
