import PropTypes from "prop-types";
import { useState } from "react";
import { useTodo } from "../context/Todocontext";

function TodoItem({ todo }) {
  const [isTodoEditable, setIsTodoEditable] = useState(false);
  const [todoMsg, setTodoMsg] = useState(todo.todo);
  const { togglecomplete, deleteTodo, updatetodo } = useTodo();

  const editTodo = () => {
    const name = todoMsg.trim();
    if (!name) return;
    updatetodo(todo.id, { ...todo, todo: name });
    setTodoMsg(name);
    setIsTodoEditable(false);
  };
  const toggleCompleted = () => {
    togglecomplete(todo.id);
  };

  return (
    <div
      className={`flex border border-black/10 rounded-lg px-3 py-1.5 gap-x-3 shadow-sm shadow-white/50 duration-300  text-black ${
        todo.completed ? "bg-[#c6e9a7]" : "bg-[#ccbed7]"
      }`}
    >
      <input
        type="checkbox"
        className="cursor-pointer"
        aria-label="Complete task"
        disabled={isTodoEditable}
        checked={todo.completed}
        onChange={toggleCompleted}
      />
      <input
        type="text"
        className={`border outline-none min-w-0 w-full bg-transparent rounded-lg ${
          isTodoEditable ? "border-black/10 px-2" : "border-transparent"
        } ${todo.completed ? "line-through" : ""}`}
        aria-label="Task name"
        aria-invalid={isTodoEditable && !todoMsg.trim()}
        onKeyDown={e => {
          if (!isTodoEditable || e.nativeEvent.isComposing) return;
          if (e.key === "Enter") editTodo();
          if (e.key === "Escape") { setTodoMsg(todo.todo); setIsTodoEditable(false); }
        }}
        value={todoMsg}
        onChange={(e) => setTodoMsg(e.target.value)}
        readOnly={!isTodoEditable}
      />

      <button
        className="inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-gray-50 hover:bg-gray-100 shrink-0 disabled:opacity-50"
        onClick={() => {
          if (todo.completed) return;

          if (isTodoEditable) {
            editTodo();
          } else setIsTodoEditable((prev) => !prev);
        }}
        aria-label={isTodoEditable ? "Save changes" : "Edit task"}
        disabled={todo.completed || (isTodoEditable && !todoMsg.trim())}
      >
        {isTodoEditable ? "✓" : "✏️"}
      </button>

      <button
        className="inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-gray-50 hover:bg-gray-100 shrink-0"
        aria-label="Delete task"
        onClick={() => deleteTodo(todo.id)}
      >
        ❌
      </button>
    </div>
  );
}

export default TodoItem;

TodoItem.propTypes = {
  todo: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.number, PropTypes.string]).isRequired,
    todo: PropTypes.string.isRequired,
    completed: PropTypes.bool.isRequired,
  }).isRequired,
};
