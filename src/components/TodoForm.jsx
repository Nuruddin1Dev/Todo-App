import { useState, useEffect } from "react";
import useTodoStore from "../store/useTodoStore";

export default function TodoForm() {
  const { addTodo, updateTodo, editingTodo, setEditingTodo } = useTodoStore();
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  useEffect(() => {
    if (editingTodo) {
      setTitle(editingTodo.title );
      setDesc(editingTodo.description);
    } else {
      setTitle("");
      setDesc("");
    }
  }, [editingTodo]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    if (editingTodo) {
      updateTodo(editingTodo._id, title, desc);
      setEditingTodo(null);
    } else {
      addTodo(title, desc);
    }
    setTitle("");
    setDesc("");
  };

  const handleCancel = () => {
    setEditingTodo(null);
    setTitle("");
    setDesc("");
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        {editingTodo ? "Update Task" : "Add New Task"}
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Task title..."
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
        <textarea
          rows={3}
          placeholder="Task description..."
          required
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
        />
        <div className="flex gap-2">
          <button
            type="submit"
            className="flex-1 bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-lg"
          >
            {editingTodo ? "Update Task" : "Add Task"}
          </button>
          {editingTodo && (
            <button
              type="button"
              onClick={handleCancel}
              className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold py-3 rounded-lg"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
