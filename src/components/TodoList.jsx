import EmptyState from './EmptyState.jsx';
import TodoItem from './TodoItem.jsx';

function TodoList({ todos, onToggleTodo, onUpdateTodo, onDeleteTodo }) {
  return (
    <section className="todo-list-section" aria-label="Tasks">
      {todos.length === 0 ? (
        <EmptyState />
      ) : (
        <ul className="todo-list">
          {todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggleTodo={onToggleTodo}
              onUpdateTodo={onUpdateTodo}
              onDeleteTodo={onDeleteTodo}
            />
          ))}
        </ul>
      )}
    </section>
  );
}

export default TodoList;
