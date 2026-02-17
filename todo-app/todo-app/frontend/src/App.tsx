// App.tsx

import React, { useMemo } from 'react';
import { useTodos } from './hooks/useTodos';
import AddTodoForm from './components/AddTodoForm';
import TodoList from './components/TodoList';
import FilterBar from './components/FilterBar';
import ErrorBanner from './components/ErrorBanner';
import './App.css';

const App: React.FC = () => {
  const {
    todos,
    loading,
    error,
    filter,
    setFilter,
    createTodo,
    updateTodo,
    toggleTodo,
    deleteTodo,
    clearError,
  } = useTodos();

  const counts = useMemo(
    () => ({
      all: todos.length,
      active: todos.filter((t) => !t.completed).length,
      completed: todos.filter((t) => t.completed).length,
    }),
    [todos]
  );

  return (
    <div className="app">
      <div className="container">
        {/* Header */}
        <header className="app__header">
          <h1 className="app__title">
            <span className="app__title-icon">✅</span>
            Todo App
          </h1>
          <p className="app__subtitle">Stay organised. Get things done.</p>
        </header>

        {/* Error Banner */}
        {error && <ErrorBanner message={error} onDismiss={clearError} />}

        {/* Add Todo */}
        <section className="card" aria-label="Add new todo">
          <AddTodoForm onAdd={createTodo} />
        </section>

        {/* Filter */}
        <FilterBar current={filter} onChange={setFilter} counts={counts} />

        {/* Todo List */}
        <section className="card" aria-label="Todo list">
          <TodoList
            todos={todos}
            loading={loading}
            onToggle={toggleTodo}
            onUpdate={updateTodo}
            onDelete={deleteTodo}
          />
        </section>

        {/* Footer stats */}
        {!loading && todos.length > 0 && (
          <footer className="app__footer">
            <span>{counts.active} item{counts.active !== 1 ? 's' : ''} left</span>
            {counts.completed > 0 && (
              <span className="app__footer-completed">
                {counts.completed} completed
              </span>
            )}
          </footer>
        )}
      </div>
    </div>
  );
};

export default App;
