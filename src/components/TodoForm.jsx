import { useState } from 'react';

function TodoForm({ onAddTodo }) {
  const [title, setTitle] = useState('');

  function handleSubmit(event) {
    event.preventDefault();

    if (onAddTodo(title)) {
      setTitle('');
    }
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <label className="sr-only" htmlFor="new-todo">
        New task
      </label>
      <input
        id="new-todo"
        name="new-todo"
        type="text"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="What needs to be done?"
        autoComplete="off"
      />
      <button className="button button-primary" type="submit">
        Add task
      </button>
    </form>
  );
}

export default TodoForm;
