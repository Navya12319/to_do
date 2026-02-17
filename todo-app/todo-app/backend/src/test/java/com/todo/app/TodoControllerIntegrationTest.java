package com.todo.app;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.todo.app.dto.TodoRequest;
import com.todo.app.model.Todo;
import com.todo.app.repository.TodoRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.hamcrest.Matchers.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class TodoControllerIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private TodoRepository todoRepository;

    @Autowired
    private ObjectMapper objectMapper;

    @BeforeEach
    void setUp() {
        todoRepository.deleteAll();
    }

    @Test
    @DisplayName("POST /api/todos - should create a todo")
    void createTodo_success() throws Exception {
        TodoRequest request = TodoRequest.builder()
                .title("Test Todo")
                .description("Test Description")
                .build();

        mockMvc.perform(post("/api/todos")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.title").value("Test Todo"))
                .andExpect(jsonPath("$.data.completed").value(false));
    }

    @Test
    @DisplayName("POST /api/todos - should fail with blank title")
    void createTodo_missingTitle() throws Exception {
        TodoRequest request = TodoRequest.builder().title("").build();

        mockMvc.perform(post("/api/todos")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.success").value(false));
    }

    @Test
    @DisplayName("GET /api/todos - should return all todos")
    void getAllTodos_success() throws Exception {
        todoRepository.save(Todo.builder().title("Todo 1").build());
        todoRepository.save(Todo.builder().title("Todo 2").completed(true).build());

        mockMvc.perform(get("/api/todos"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data", hasSize(2)));
    }

    @Test
    @DisplayName("GET /api/todos?completed=true - filter by completed")
    void getAllTodos_filterByCompleted() throws Exception {
        todoRepository.save(Todo.builder().title("Active Todo").build());
        todoRepository.save(Todo.builder().title("Done Todo").completed(true).build());

        mockMvc.perform(get("/api/todos").param("completed", "true"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data", hasSize(1)))
                .andExpect(jsonPath("$.data[0].title").value("Done Todo"));
    }

    @Test
    @DisplayName("PUT /api/todos/{id} - should update a todo")
    void updateTodo_success() throws Exception {
        Todo saved = todoRepository.save(Todo.builder().title("Old Title").build());

        TodoRequest update = TodoRequest.builder()
                .title("New Title")
                .description("Updated description")
                .completed(true)
                .build();

        mockMvc.perform(put("/api/todos/" + saved.getId())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(update)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.title").value("New Title"))
                .andExpect(jsonPath("$.data.completed").value(true));
    }

    @Test
    @DisplayName("DELETE /api/todos/{id} - should delete a todo")
    void deleteTodo_success() throws Exception {
        Todo saved = todoRepository.save(Todo.builder().title("To Delete").build());

        mockMvc.perform(delete("/api/todos/" + saved.getId()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true));
    }

    @Test
    @DisplayName("GET /api/todos/{id} - should return 404 for missing todo")
    void getTodoById_notFound() throws Exception {
        mockMvc.perform(get("/api/todos/9999"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.success").value(false));
    }
}
