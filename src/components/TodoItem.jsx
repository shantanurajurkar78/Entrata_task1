import { useState } from 'react';

function TodoItem({ todo, onToggleTodo, onUpdateTodo, onDeleteTodo }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(todo.title);
  const isDraftValid = Boolean(draftTitle.trim());

  function startEditing() {
    setDraftTitle(todo.title);
    setIsEditing(true);
  }

  function cancelEditing() {
    setDraftTitle(todo.title);
    setIsEditing(false);
  }

  function saveEditing(event) {
    event.preventDefault();

    if (onUpdateTodo(todo.id, draftTitle)) {
      setIsEditing(false);
    }
  }

  function handleKeyDown(event) {
    if (event.key === 'Escape') {
      event.preventDefault();
      cancelEditing();
    }
  }

  if (isEditing) {
    return (
      <li className="todo-item">
        <form className="todo-edit-form" onSubmit={saveEditing}>
          <label className="sr-only" htmlFor={`todo-${todo.id}`}>
            Edit task
          </label>
          <input
            id={`todo-${todo.id}`}
            value={draftTitle}
            onChange={(event) => setDraftTitle(event.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
          />
          <button type="submit" disabled={!isDraftValid}>
            Save
          </button>
          <button className="button button-secondary" type="button" onClick={cancelEditing}>
            Cancel
          </button>
        </form>
      </li>
    );
  }

  return (
    <li className="todo-item">
      <label>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggleTodo(todo.id)}
        />
        <span className={todo.completed ? 'todo-title is-completed' : 'todo-title'}>
          {todo.title}
        </span>
      </label>
      <div className="todo-actions">
        <button className="button button-secondary" type="button" onClick={startEditing}>
          Edit
        </button>
        <button
          className="button button-danger"
          type="button"
          onClick={() => onDeleteTodo(todo.id)}
          aria-label={`Delete ${todo.title}`}
        >
          Delete
        </button>
      </div>
    </li>
  );
}

export default TodoItem;
