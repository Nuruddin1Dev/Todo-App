import useTodoStore from "../store/useTodoStore";
import { RiDeleteBin6Line } from "react-icons/ri";
import { FaRegEdit } from "react-icons/fa";

export default function TodoItem({ todo }) {
  const { toggleTodo, deleteTodo, setEditingTodo } = useTodoStore();
  const id = todo._id;

  return (
    <div className="bg-white rounded-lg shadow-lg p-5 hover:shadow-xl transition duration-200">
      <div className="flex items-start gap-4">
        <div className="flex items-center h-6 mt-1">
          <input
            type="checkbox"
            checked={!!todo.completed}
            onChange={(e) => toggleTodo(id, e.target.checked)}
            className="w-5 h-5 text-purple-600 border-gray-300 rounded focus:ring-purple-500 cursor-pointer"
          />
        </div>

        <div className="flex-1 min-w-0">
          <h3
            className={`text-lg font-semibold mb-1 ${
              todo.completed ? "text-gray-400 line-through" : "text-gray-800"
            }`}
          >
            {todo.title}
          </h3>
          {todo.description && (
            <p
              className={`text-sm mb-2 ${
                todo.completed ? "text-gray-400 line-through" : "text-gray-600"
              }`}
            >
              {todo.description}
            </p>
          )}
          <span className="text-xs text-gray-400">
            Added: {todo.createdAt ? new Date(todo.createdAt).toLocaleString() : new Date().toLocaleString()}
          </span>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setEditingTodo(todo)}
            className="p-2 text-blue-600 text-[20px] hover:bg-blue-50 rounded-lg transition duration-200"
          >
            <FaRegEdit />
          </button>
          <button
            onClick={() => deleteTodo(id)}
            className="p-2 text-red-600 text-[20px] hover:bg-red-50 rounded-lg transition duration-200"
          >
            <RiDeleteBin6Line />
          </button>
        </div>
      </div>
    </div>
  );
}
