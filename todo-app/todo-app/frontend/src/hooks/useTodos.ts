// hooks/useTodos.ts

import { useState, useEffect, useCallback } from 'react';
import { FilterType, Todo, TodoRequest } from '../types/todo';
import todoService from '../services/todoService';

interface UseTodosReturn {
  todos: Todo[];
  loading: boolean;
  error: string | null;
  filter: FilterType;
  setFilter: (f: FilterType) => void;
  createTodo: (req: TodoRequest) => Promise<void>;
  updateTodo: (id: number, req: TodoRequest) => Promise<void>;
  toggleTodo: (id: number) => Promise<void>;
  deleteTodo: (id: number) => Promise<void>;
  clearError: () => void;
}

export function useTodos(): UseTodosReturn {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<FilterType>('all');

  const fetchTodos = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const completed =
        filter === 'completed' ? true : filter === 'active' ? false : undefined;
      const data = await todoService.getAll(completed);
      setTodos(data);
    } catch (err: any) {
      setError(err.message || 'Failed to load todos');
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  const createTodo = async (req: TodoRequest) => {
    try {
      const created = await todoService.create(req);
      setTodos((prev) => [created, ...prev]);
    } catch (err: any) {
      setError(err.message || 'Failed to create todo');
      throw err;
    }
  };

  const updateTodo = async (id: number, req: TodoRequest) => {
    try {
      const updated = await todoService.update(id, req);
      setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)));
    } catch (err: any) {
      setError(err.message || 'Failed to update todo');
      throw err;
    }
  };

  const toggleTodo = async (id: number) => {
    try {
      const updated = await todoService.toggle(id);
      setTodos((prev) =>
        filter === 'all'
          ? prev.map((t) => (t.id === id ? updated : t))
          : prev.filter((t) => t.id !== id) // remove from filtered list
      );
    } catch (err: any) {
      setError(err.message || 'Failed to toggle todo');
    }
  };

  const deleteTodo = async (id: number) => {
    try {
      await todoService.delete(id);
      setTodos((prev) => prev.filter((t) => t.id !== id));
    } catch (err: any) {
      setError(err.message || 'Failed to delete todo');
    }
  };

  return {
    todos,
    loading,
    error,
    filter,
    setFilter,
    createTodo,
    updateTodo,
    toggleTodo,
    deleteTodo,
    clearError: () => setError(null),
  };
}
