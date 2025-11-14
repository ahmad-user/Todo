import React, { useState, useEffect } from 'react';
import TodoItem from '../components/TodoItem';
import TodoForm from '../components/TodoForm';
import { getTodos, createTodo, updateTodo, deleteTodo } from '../services/api';

const HomePage = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      setLoading(true);
      const response = await getTodos();
      // Assuming the API returns an object with a 'data' key containing the todos array
      setTodos(response.data || []);
      setError(null);
    } catch (err) {
      setError('Failed to fetch todos. Please try again later.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTodo = async (newTodo) => {
    try {
      const createdTodo = await createTodo(newTodo);
      setTodos((prevTodos) => [...prevTodos, createdTodo]);
    } catch (err) {
      setError('Failed to add todo.');
      console.error(err);
    }
  };

  const handleUpdateTodo = async (id, updatedTodo) => {
    try {
      const response = await updateTodo(id, updatedTodo);
      setTodos((prevTodos) =>
        prevTodos.map((todo) => (todo.ID === id ? response : todo))
      );
    } catch (err) {
      setError('Failed to update todo.');
      console.error(err);
    }
  };

  const handleDeleteTodo = async (id) => {
    try {
      await deleteTodo(id);
      setTodos((prevTodos) => prevTodos.filter((todo) => todo.ID !== id));
    } catch (err) {
      setError('Failed to delete todo.');
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-100">
        <p className="text-xl text-gray-700">Loading todos...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-100">
        <p className="text-xl text-red-600">{error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 to-blue-500 flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 p-10 bg-white rounded-xl shadow-2xl z-10">
        <h1 className="text-center text-4xl font-extrabold text-gray-900 tracking-tight">
          Your Daily Todos
        </h1>
        <p className="mt-2 text-center text-sm text-gray-600">
          Stay organized and productive.
        </p>

        <TodoForm onAdd={handleAddTodo} />

        <div className="mt-8 space-y-4">
          {todos.length === 0 ? (
            <p className="text-center text-gray-500 text-lg">
              No tasks for today! Add a new one above.
            </p>
          ) : (
          todos.map((todo) => (
            <TodoItem
              key={todo.ID}
              todo={todo}
              onUpdate={handleUpdateTodo}
              onDelete={handleDeleteTodo}
            />
          ))
          )}
        </div>
      </div>
    </div>
  );
};

export default HomePage;
