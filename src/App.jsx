import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

export default function App() {
  return (
    <div className="bg-gradient-to-br from-purple-100 to-blue-100 min-h-screen py-8 px-4">
      <div className="max-w-3xl mx-auto">
  
        <header className="text-center mb-8">
          <h1 className="text-5xl font-bold text-gray-800 mb-2">
            My Todo List
          </h1>
          <p className="text-gray-600">
            Organize your tasks efficiently
          </p>
        </header>

        <TodoForm />

        <TodoList />
      </div>
    </div>
  );
}
