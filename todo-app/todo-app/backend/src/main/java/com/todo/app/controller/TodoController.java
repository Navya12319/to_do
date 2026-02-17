package com.todo.app.controller;

import com.todo.app.dto.ApiResponse;
import com.todo.app.dto.TodoRequest;
import com.todo.app.dto.TodoResponse;
import com.todo.app.service.TodoService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/todos")
@RequiredArgsConstructor
@Slf4j
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:5173"})
public class TodoController {

    private final TodoService todoService;

    /**
     * POST /api/todos
     * Create a new todo.
     */
    @PostMapping
    public ResponseEntity<ApiResponse<TodoResponse>> createTodo(
            @Valid @RequestBody TodoRequest request) {

        log.info("POST /api/todos - Creating todo: {}", request.getTitle());
        TodoResponse created = todoService.createTodo(request);
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success("Todo created successfully", created));
    }

    /**
     * GET /api/todos
     * Get all todos. Optionally filter by ?completed=true|false
     */
    @GetMapping
    public ResponseEntity<ApiResponse<List<TodoResponse>>> getAllTodos(
            @RequestParam(required = false) Boolean completed) {

        log.info("GET /api/todos - completed filter: {}", completed);
        List<TodoResponse> todos = todoService.getAllTodos(completed);
        return ResponseEntity.ok(ApiResponse.success(todos));
    }

    /**
     * GET /api/todos/{id}
     * Get a single todo by id.
     */
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<TodoResponse>> getTodoById(@PathVariable Long id) {
        log.info("GET /api/todos/{}", id);
        TodoResponse todo = todoService.getTodoById(id);
        return ResponseEntity.ok(ApiResponse.success(todo));
    }

    /**
     * PUT /api/todos/{id}
     * Update a todo (title, description, completed).
     */
    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<TodoResponse>> updateTodo(
            @PathVariable Long id,
            @Valid @RequestBody TodoRequest request) {

        log.info("PUT /api/todos/{}", id);
        TodoResponse updated = todoService.updateTodo(id, request);
        return ResponseEntity.ok(ApiResponse.success("Todo updated successfully", updated));
    }

    /**
     * PATCH /api/todos/{id}/toggle
     * Convenience endpoint to toggle completed status.
     */
    @PatchMapping("/{id}/toggle")
    public ResponseEntity<ApiResponse<TodoResponse>> toggleTodo(@PathVariable Long id) {
        log.info("PATCH /api/todos/{}/toggle", id);
        TodoResponse current = todoService.getTodoById(id);

        TodoRequest toggleRequest = TodoRequest.builder()
                .title(current.getTitle())
                .description(current.getDescription())
                .completed(!current.isCompleted())
                .build();

        TodoResponse updated = todoService.updateTodo(id, toggleRequest);
        return ResponseEntity.ok(ApiResponse.success("Todo toggled successfully", updated));
    }

    /**
     * DELETE /api/todos/{id}
     * Delete a todo.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteTodo(@PathVariable Long id) {
        log.info("DELETE /api/todos/{}", id);
        todoService.deleteTodo(id);
        return ResponseEntity.ok(ApiResponse.success("Todo deleted successfully", null));
    }
}
