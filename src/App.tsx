import useTodos from "./hooks/useTodos";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";

function App() {
  const { todos, addTodo, deleteTodo, toggleTodo } = useTodos();

  return (
    <div className="min-h-screen bg-base-200 p-5">
      <h1 className="text-3xl font-bold text-center mb-5">
        Todo App
      </h1>

      <TodoInput addTodo={addTodo} />

      <TodoList
        todos={todos}
        deleteTodo={deleteTodo}
        toggleTodo={toggleTodo}
      />
    </div>
  );
}

export default App;