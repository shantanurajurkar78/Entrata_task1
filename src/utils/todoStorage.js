export const TODO_STORAGE_KEY = 'todo-app.tasks';

function isValidTodo(todo) {
  return (
    typeof todo === 'object' &&
    todo !== null &&
    typeof todo.id === 'string' &&
    typeof todo.title === 'string' &&
    typeof todo.completed === 'boolean'
  );
}

export function loadTodos() {
  try {
    const storedTodos = window.localStorage.getItem(TODO_STORAGE_KEY);

    if (storedTodos === null) {
      return [];
    }

    const parsedTodos = JSON.parse(storedTodos);
    return Array.isArray(parsedTodos) && parsedTodos.every(isValidTodo) ? parsedTodos : [];
  } catch {
    return [];
  }
}

export function saveTodos(todos) {
  try {
    window.localStorage.setItem(TODO_STORAGE_KEY, JSON.stringify(todos));
  } catch {
    // Storage can be unavailable or full; state remains usable for this session.
  }
}
