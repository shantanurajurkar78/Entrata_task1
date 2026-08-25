# Todo App

A responsive Todo application built . It supports task creation, inline editing, completion tracking, filtering, and browser-based persistence.

## Features

- Add tasks with empty and whitespace-only input prevention
- Edit tasks inline with Save, Cancel, Enter-to-save, and Escape-to-cancel support
- Mark tasks as active or completed
- Delete tasks
- Filter tasks by All, Active, and Completed
- Persist tasks with browser `localStorage`
- Responsive layout with keyboard focus styles and accessible form labels

## Technology Stack

- React 18
- JavaScript (ES modules, no TypeScript)
- Vite
- Vitest
- React Testing Library and user-event

## Project Structure

```text
src/
  components/       Presentational Todo UI components
  hooks/            Application state hook (`useTodos`)
  styles/           Global and application styles
  test/             Vitest setup
  utils/            Storage and filtering utilities
  App.jsx           Screen composition and filter state
  App.test.jsx      User-focused component tests
  main.jsx          React entry point
```

## Architecture and Design Choices

- `useTodos` owns Todo state and exposes task actions: add, toggle, update, and delete.
- Components receive data and callbacks through props, keeping task behavior separate from presentation where practical.
- `filterTodos` is a pure utility. Filtering changes the rendered list only and never mutates the Todo state.
- Inline edit state is local to each `TodoItem`, because it is temporary UI state rather than shared application data.

## LocalStorage Persistence

Tasks are stored under the `todo-app.tasks` key. The Todo hook loads tasks lazily during initialization and saves the complete task list whenever it changes.

Storage reads, JSON parsing, and writes are wrapped in `try/catch`. Missing, malformed, or inaccessible storage falls back to an empty in-memory list so the application remains usable.

## Validation and Error Handling

- Adding and editing trim task text before saving.
- Empty and whitespace-only titles are rejected.
- Edit Save is disabled for blank drafts; the Todo hook validates again before state changes.
- Malformed localStorage JSON does not crash the application.

## Testing

The test suite uses Vitest, React Testing Library, and user-event. It covers observable behavior for:

- Add, complete, uncomplete, edit, cancel edit, and delete
- Empty and whitespace-only input rejection
- All, Active, and Completed filters
- localStorage loading, saving, and malformed data fallback

## Setup

Use a current Node.js LTS release, then install dependencies:

```bash
npm install
```

## Run the Application

```bash
npm run dev
```

Vite will print the local URL, typically `http://localhost:5173`.

## Run Tests

```bash
npm test
```

## Build for Production

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## Assessment Trade-offs

- The implementation uses React hooks and local utilities instead of external state-management libraries.
- Task persistence is limited to `localStorage`; there is no backend, authentication, or synchronization.
- The interface prioritizes core workflows and responsive usability over secondary features such as sorting, due dates, and bulk actions.
- Tests concentrate on critical user behavior and storage flows rather than exhaustive visual regression coverage.

## Future Improvements

- Provide visible feedback when task validation or localStorage writes fail.
- Improve focus management when a task disappears because of an active filter.
- Make duplicate task actions more distinguishable for assistive technology.
- Add targeted edge-case and responsive visual tests.
- Add optional task metadata such as due dates, priorities, or ordering.
