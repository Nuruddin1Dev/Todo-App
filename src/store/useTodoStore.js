import { create } from "zustand";
import api from "../lib/api";

const useTodoStore = create((set, get) => ({
  todos: [],
  filter: "all",
  loading: false,
  editingTodo: null,

  fetchTodos: async () => {
    set({ loading: true });
    try {
      const res = await api.get("/api/v1/todos");
      console.log(res);
      set({ todos: res.data?.data || [] });
    } catch (err) {
      console.error(err);
    } finally {
      set({ loading: false });
    }
  },

  addTodo: async (title, description) => {
    const newTodo = { title, description, completed: false };
    const tempId = Date.now().toString();
    set({ todos: [{ _id: tempId, ...newTodo }, ...get().todos] });
    try {
      const res = await api.post("/api/v1/todos", newTodo);
      console.log(res);
      const saved = res.data?.data;
      set({
        todos: get().todos.map((t) => (t._id === tempId ? saved : t)),
      });
    } catch (err) {
      console.error(err);
      set({ todos: get().todos.filter((t) => t._id !== tempId) });
    }
  },

  toggleTodo: async (_id, completed) => {
    set({
      todos: get().todos.map((t) =>
        t._id === _id ? { ...t, completed } : t
      ),
    });
    try {
      const res = await api.put(`/api/v1/todos/toggle/status/${_id}`, { completed });
      console.log(res);
    } catch (err) {
      console.error(err);
      get().fetchTodos();
    }
  },

  updateTodo: async (_id, title, description) => {
    const oldTodos = get().todos;
    set({
      todos: oldTodos.map((t) =>
        t._id === _id ? { ...t, title, description } : t
      ),
    });
    try {
      const res = await api.put(`/api/v1/todos/${_id}`, { title, description });
      console.log(res);
      const updated = res.data?.data;
      if (updated) {
        set({
          todos: get().todos.map((t) =>
            t._id === _id ? { ...t, ...updated } : t
          ),
        });
      }
    } catch (err) {
      console.error(err);
      set({ todos: oldTodos });
    }
  },

  deleteTodo: async (_id) => {
    const oldTodos = get().todos;
    set({ todos: oldTodos.filter((t) => t._id !== _id) });
    try {
     const res = await api.delete(`/api/v1/todos/${_id}`);
     console.log(res);
    } catch (err) {
      console.error(err);
      set({ todos: oldTodos });
    }
  },

  setFilter: (filter) => set({ filter }),
  setEditingTodo: (todo) => set({ editingTodo: todo }),
}));

export default useTodoStore;
