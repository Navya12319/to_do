// components/TodoList.tsx

import React from 'react';
import { Todo, TodoRequest } from '../types/todo';
import TodoItem from './TodoItem';

interface TodoListProps {
  todos: Todo[];
  loading: boolean;
  onToggle: (id: number) => void;
  onUpdate: (id: number, req: TodoRequest) => Promise<void>;
  onDelete: (id: number) => void;
}

const TodoList: React.FC<TodoListProps> = ({
  todos,
  loading,
  onToggle,
  onUpdate,
  onDelete,
}) => {
  if (loading) {
    return (
      <div className="state-view">
        <div className="spinner" role="status" aria-label="Loading" />
        <p>Loading todos...</p>
      </div>
    );
  }

  if (todos.length === 0) {
    return (
      <div className="state-view state-view--empty">
        <p className="state-view__icon">📋</p>
        <p className="state-view__text">No todos here. Add one above!</p>
      </div>
    );
  }

  return (
    <ul className="todo-list" role="list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onUpdate={onUpdate}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
};

export default TodoList;
