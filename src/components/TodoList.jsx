import { useEffect } from "react";
import useTodoStore from "../store/useTodoStore";
import TodoItem from "./TodoItem";

export default function TodoList() {
  const { todos, fetchTodos, filter, setFilter, loading } = useTodoStore();

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  const filteredTodos = todos.filter((t) => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  const renderFilterButton = (label, value) => (
    <button
      onClick={() => setFilter(value)}
      className={`flex-1 min-w-[100px] py-2 px-4 rounded-lg font-semibold transition duration-200 ${
        filter === value
          ? "bg-purple-600 text-white"
          : "bg-gray-200 text-gray-700 hover:bg-gray-300"
      }`}
    >
      {label}
    </button>
  );

  return (
    <>
      <div className="bg-white rounded-lg shadow-lg p-4 mb-6">
        <div className="flex gap-2 flex-wrap">
          {renderFilterButton("All", "all")}
          {renderFilterButton("Active", "active")}
          {renderFilterButton("Completed", "completed")}
        </div>
      </div>

      <div className="space-y-4">
        {loading ? (
          <p className="text-center text-gray-500">Loading...</p>
        ) : filteredTodos.length > 0 ? (
          filteredTodos.map((todo) => <TodoItem key={todo._id} todo={todo} />)
        ) : (
          <p className="text-center text-gray-500">No tasks found</p>
        )}
      </div>
    </>
  );
}
