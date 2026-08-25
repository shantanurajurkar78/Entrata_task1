import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, test, vi } from 'vitest';
import App from './App.jsx';
import { TODO_STORAGE_KEY } from './utils/todoStorage.js';

async function addTask(user, title) {
  await user.type(screen.getByLabelText('New task'), title);
  await user.click(screen.getByRole('button', { name: 'Add task' }));
}

afterEach(() => {
  vi.restoreAllMocks();
});

test('adds a valid task', async () => {
  const user = userEvent.setup();
  render(<App />);

  await addTask(user, 'Book dentist appointment');

  expect(screen.getByRole('checkbox', { name: 'Book dentist appointment' })).toBeInTheDocument();
});

test('rejects an empty task input', async () => {
  const user = userEvent.setup();
  render(<App />);

  await user.click(screen.getByRole('button', { name: 'Add task' }));

  expect(screen.queryByRole('checkbox')).not.toBeInTheDocument();
  expect(screen.getByText('Nothing to show')).toBeInTheDocument();
});

test('rejects a whitespace-only task input', async () => {
  const user = userEvent.setup();
  render(<App />);

  await addTask(user, '   ');

  expect(screen.queryByRole('checkbox')).not.toBeInTheDocument();
  expect(screen.getByLabelText('New task')).toHaveValue('   ');
});

test('marks a task as completed', async () => {
  const user = userEvent.setup();
  render(<App />);
  await addTask(user, 'Send report');

  const checkbox = screen.getByRole('checkbox', { name: 'Send report' });
  await user.click(checkbox);

  expect(checkbox).toBeChecked();
  expect(screen.getByText('Send report')).toHaveClass('is-completed');
});

test('marks a completed task as active', async () => {
  const user = userEvent.setup();
  render(<App />);
  await addTask(user, 'Send report');

  const checkbox = screen.getByRole('checkbox', { name: 'Send report' });
  await user.click(checkbox);
  await user.click(checkbox);

  expect(checkbox).not.toBeChecked();
  expect(screen.getByText('Send report')).not.toHaveClass('is-completed');
});

test('edits a task', async () => {
  const user = userEvent.setup();
  render(<App />);
  await addTask(user, 'Draft proposal');

  await user.click(screen.getByRole('button', { name: 'Edit' }));
  const editInput = screen.getByLabelText('Edit task');
  await user.clear(editInput);
  await user.type(editInput, 'Send proposal');
  await user.click(screen.getByRole('button', { name: 'Save' }));

  expect(screen.getByRole('checkbox', { name: 'Send proposal' })).toBeInTheDocument();
  expect(screen.queryByText('Draft proposal')).not.toBeInTheDocument();
});

test('cancels an edit without changing the task', async () => {
  const user = userEvent.setup();
  render(<App />);
  await addTask(user, 'Draft proposal');

  await user.click(screen.getByRole('button', { name: 'Edit' }));
  await user.clear(screen.getByLabelText('Edit task'));
  await user.type(screen.getByLabelText('Edit task'), 'Send proposal');
  await user.click(screen.getByRole('button', { name: 'Cancel' }));

  expect(screen.getByRole('checkbox', { name: 'Draft proposal' })).toBeInTheDocument();
  expect(screen.queryByText('Send proposal')).not.toBeInTheDocument();
});

test('deletes a task', async () => {
  const user = userEvent.setup();
  render(<App />);
  await addTask(user, 'Archive invoices');

  await user.click(screen.getByRole('button', { name: 'Delete Archive invoices' }));

  expect(screen.queryByRole('checkbox', { name: 'Archive invoices' })).not.toBeInTheDocument();
  expect(screen.getByText('Nothing to show')).toBeInTheDocument();
});

test('All displays every task', async () => {
  const user = userEvent.setup();
  render(<App />);
  await addTask(user, 'Active task');
  await addTask(user, 'Completed task');
  await user.click(screen.getByRole('checkbox', { name: 'Completed task' }));
  await user.click(screen.getByRole('button', { name: 'All' }));

  expect(screen.getByRole('checkbox', { name: 'Active task' })).toBeInTheDocument();
  expect(screen.getByRole('checkbox', { name: 'Completed task' })).toBeInTheDocument();
});

test('Active displays only incomplete tasks', async () => {
  const user = userEvent.setup();
  render(<App />);
  await addTask(user, 'Active task');
  await addTask(user, 'Completed task');
  await user.click(screen.getByRole('checkbox', { name: 'Completed task' }));
  await user.click(screen.getByRole('button', { name: 'Active' }));

  expect(screen.getByRole('checkbox', { name: 'Active task' })).toBeInTheDocument();
  expect(screen.queryByRole('checkbox', { name: 'Completed task' })).not.toBeInTheDocument();
});

test('Completed displays only completed tasks', async () => {
  const user = userEvent.setup();
  render(<App />);
  await addTask(user, 'Active task');
  await addTask(user, 'Completed task');
  await user.click(screen.getByRole('checkbox', { name: 'Completed task' }));
  await user.click(screen.getByRole('button', { name: 'Completed' }));

  expect(screen.queryByRole('checkbox', { name: 'Active task' })).not.toBeInTheDocument();
  expect(screen.getByRole('checkbox', { name: 'Completed task' })).toBeInTheDocument();
});

test('loads tasks from localStorage', () => {
  window.localStorage.setItem(
    TODO_STORAGE_KEY,
    JSON.stringify([
      {
        id: 'stored-task',
        title: 'Stored task',
        completed: true,
        createdAt: '2026-01-01T00:00:00.000Z',
      },
    ]),
  );

  render(<App />);

  expect(screen.getByRole('checkbox', { name: 'Stored task' })).toBeChecked();
});

test('saves task changes to localStorage', async () => {
  const user = userEvent.setup();
  const setItem = vi.spyOn(Storage.prototype, 'setItem');
  render(<App />);
  setItem.mockClear();

  await addTask(user, 'Persisted task');

  expect(setItem).toHaveBeenLastCalledWith(
    TODO_STORAGE_KEY,
    expect.stringContaining('Persisted task'),
  );
});

test('falls back to an empty list for malformed localStorage data', () => {
  window.localStorage.setItem(TODO_STORAGE_KEY, '{not valid JSON');

  render(<App />);

  expect(screen.queryByRole('checkbox')).not.toBeInTheDocument();
  expect(screen.getByText('Nothing to show')).toBeInTheDocument();
});
