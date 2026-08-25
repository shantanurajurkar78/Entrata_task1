import { useState } from 'react';
import TodoForm from './components/TodoForm.jsx';
import TodoFilters from './components/TodoFilters.jsx';
import TodoHeader from './components/TodoHeader.jsx';
import TodoList from './components/TodoList.jsx';
import useTodos from './hooks/useTodos.js';
import { filterTodos, TODO_FILTERS } from './utils/todoUtils.js';
import './styles/app.css';

function App() {
  const { todos, addTodo, toggleTodo, updateTodo, deleteTodo } = useTodos();
  const [selectedFilter, setSelectedFilter] = useState(TODO_FILTERS.ALL);
  const visibleTodos = filterTodos(todos, selectedFilter);

  return (
    <main className="app-shell">
      <section className="todo-app" aria-labelledby="todo-title">
        <TodoHeader />
        <TodoForm onAddTodo={addTodo} />
        <TodoFilters selectedFilter={selectedFilter} onSelectFilter={setSelectedFilter} />
        <TodoList
          todos={visibleTodos}
          onToggleTodo={toggleTodo}
          onUpdateTodo={updateTodo}
          onDeleteTodo={deleteTodo}
        />
      </section>
    </main>
  );
}

export default App;
