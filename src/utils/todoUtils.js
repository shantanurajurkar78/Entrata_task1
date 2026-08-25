export const TODO_FILTERS = {
  ALL: 'all',
  ACTIVE: 'active',
  COMPLETED: 'completed',
};

export function filterTodos(todos, filter) {
  switch (filter) {
    case TODO_FILTERS.ACTIVE:
      return todos.filter((todo) => !todo.completed);
    case TODO_FILTERS.COMPLETED:
      return todos.filter((todo) => todo.completed);
    default:
      return todos;
  }
}
