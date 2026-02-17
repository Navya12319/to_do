package com.todo.app.service;

import com.todo.app.dto.TodoRequest;
import com.todo.app.dto.TodoResponse;
import com.todo.app.exception.TodoNotFoundException;
import com.todo.app.model.Todo;
import com.todo.app.repository.TodoRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class TodoServiceImpl implements TodoService {

    private final TodoRepository todoRepository;

    @Override
    public TodoResponse createTodo(TodoRequest request) {
        log.debug("Creating new todo with title: {}", request.getTitle());

        Todo todo = Todo.builder()
                .title(request.getTitle().trim())
                .description(request.getDescription() != null ? request.getDescription().trim() : null)
                .completed(request.isCompleted())
                .build();

        Todo saved = todoRepository.save(todo);
        log.info("Created todo with id: {}", saved.getId());

        return mapToResponse(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public List<TodoResponse> getAllTodos(Boolean completed) {
        log.debug("Fetching all todos, filter completed={}", completed);

        List<Todo> todos;
        if (completed != null) {
            todos = todoRepository.findByCompleted(completed);
        } else {
            todos = todoRepository.findAllByOrderByCreatedAtDesc();
        }

        return todos.stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public TodoResponse getTodoById(Long id) {
        log.debug("Fetching todo with id: {}", id);

        Todo todo = todoRepository.findById(id)
                .orElseThrow(() -> new TodoNotFoundException(id));

        return mapToResponse(todo);
    }

    @Override
    public TodoResponse updateTodo(Long id, TodoRequest request) {
        log.debug("Updating todo with id: {}", id);

        Todo todo = todoRepository.findById(id)
                .orElseThrow(() -> new TodoNotFoundException(id));

        todo.setTitle(request.getTitle().trim());
        todo.setDescription(request.getDescription() != null ? request.getDescription().trim() : null);
        todo.setCompleted(request.isCompleted());

        Todo updated = todoRepository.save(todo);
        log.info("Updated todo with id: {}", updated.getId());

        return mapToResponse(updated);
    }

    @Override
    public void deleteTodo(Long id) {
        log.debug("Deleting todo with id: {}", id);

        if (!todoRepository.existsById(id)) {
            throw new TodoNotFoundException(id);
        }

        todoRepository.deleteById(id);
        log.info("Deleted todo with id: {}", id);
    }

    // ──────────────────────────────────────────────
    // Mapper helper
    // ──────────────────────────────────────────────

    private TodoResponse mapToResponse(Todo todo) {
        return TodoResponse.builder()
                .id(todo.getId())
                .title(todo.getTitle())
                .description(todo.getDescription())
                .completed(todo.isCompleted())
                .createdAt(todo.getCreatedAt())
                .build();
    }
}
