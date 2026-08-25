import { useEffect, useState } from 'react';
import { loadTodos, saveTodos } from '../utils/todoStorage.js';

function useTodos() {
  const [todos, setTodos] = useState(loadTodos);

  useEffect(() => {
    saveTodos(todos);
  }, [todos]);

  function addTodo(title) {
    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      return false;
    }

    const todo = {
      id: crypto.randomUUID(),
      title: trimmedTitle,
      completed: false,
      createdAt: new Date().toISOString(),
    };

    setTodos((currentTodos) => [...currentTodos, todo]);
    return true;
  }

  function toggleTodo(id) {
    setTodos((currentTodos) =>
      currentTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  }

  function updateTodo(id, title) {
    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      return false;
    }

    setTodos((currentTodos) =>
      currentTodos.map((todo) =>
        todo.id === id ? { ...todo, title: trimmedTitle } : todo,
      ),
    );
    return true;
  }

  function deleteTodo(id) {
    setTodos((currentTodos) => currentTodos.filter((todo) => todo.id !== id));
  }

  return { todos, addTodo, toggleTodo, updateTodo, deleteTodo };
}

export default useTodos;
