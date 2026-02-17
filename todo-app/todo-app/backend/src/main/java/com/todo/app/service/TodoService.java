package com.todo.app.service;

import com.todo.app.dto.TodoRequest;
import com.todo.app.dto.TodoResponse;

import java.util.List;

public interface TodoService {
    TodoResponse createTodo(TodoRequest request);
    List<TodoResponse> getAllTodos(Boolean completed);
    TodoResponse getTodoById(Long id);
    TodoResponse updateTodo(Long id, TodoRequest request);
    void deleteTodo(Long id);
}
