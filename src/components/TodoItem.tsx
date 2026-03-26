import { Trash2 } from "lucide-react";
import type { Todo } from "../types/todo";

interface Props {
  todo: Todo;
  deleteTodo: (id: number) => void;
  toggleTodo: (id: number) => void;
}

export default function TodoItem({
  todo,
  deleteTodo,
  toggleTodo,
}: Props) {
  return (
    <div className="flex items-center justify-between bg-base-100 p-3 rounded shadow">
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleTodo(todo.id)}
          className="checkbox"
        />

        <span
          className={todo.completed ? "line-through opacity-50" : ""}
        >
          {todo.text}
        </span>
      </div>

      <button
        onClick={() => deleteTodo(todo.id)}
        className="btn btn-sm btn-error"
      >
        <Trash2 size={16} />
      </button>
    </div>
  );
}