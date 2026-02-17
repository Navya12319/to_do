// services/todoService.ts

import axios from 'axios';
import { ApiResponse, Todo, TodoRequest } from '../types/todo';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:8080/api';

const api = axios.create({
  baseURL: `${API_BASE}/todos`,
  headers: { 'Content-Type': 'application/json' },
});

// Interceptor: log errors globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.message || error.message || 'Unknown error';
    console.error('[TodoAPI Error]', message);
    return Promise.reject(new Error(message));
  }
);

const todoService = {
  /** GET /api/todos */
  getAll: async (completed?: boolean): Promise<Todo[]> => {
    const params = completed !== undefined ? { completed } : {};
    const { data } = await api.get<ApiResponse<Todo[]>>('', { params });
    return data.data;
  },

  /** GET /api/todos/:id */
  getById: async (id: number): Promise<Todo> => {
    const { data } = await api.get<ApiResponse<Todo>>(`/${id}`);
    return data.data;
  },

  /** POST /api/todos */
  create: async (request: TodoRequest): Promise<Todo> => {
    const { data } = await api.post<ApiResponse<Todo>>('', request);
    return data.data;
  },

  /** PUT /api/todos/:id */
  update: async (id: number, request: TodoRequest): Promise<Todo> => {
    const { data } = await api.put<ApiResponse<Todo>>(`/${id}`, request);
    return data.data;
  },

  /** PATCH /api/todos/:id/toggle */
  toggle: async (id: number): Promise<Todo> => {
    const { data } = await api.patch<ApiResponse<Todo>>(`/${id}/toggle`);
    return data.data;
  },

  /** DELETE /api/todos/:id */
  delete: async (id: number): Promise<void> => {
    await api.delete(`/${id}`);
  },
};

export default todoService;
