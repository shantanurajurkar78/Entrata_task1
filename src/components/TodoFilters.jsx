import { TODO_FILTERS } from '../utils/todoUtils.js';

const filters = [
  { label: 'All', value: TODO_FILTERS.ALL },
  { label: 'Active', value: TODO_FILTERS.ACTIVE },
  { label: 'Completed', value: TODO_FILTERS.COMPLETED },
];

function TodoFilters({ selectedFilter, onSelectFilter }) {
  return (
    <nav className="todo-filters" aria-label="Task filters">
      {filters.map((filter) => (
        <button
          key={filter.value}
          type="button"
          className={selectedFilter === filter.value ? 'is-selected' : undefined}
          aria-pressed={selectedFilter === filter.value}
          onClick={() => onSelectFilter(filter.value)}
        >
          {filter.label}
        </button>
      ))}
    </nav>
  );
}

export default TodoFilters;
