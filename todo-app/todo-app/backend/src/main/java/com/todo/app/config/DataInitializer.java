package com.todo.app.config;

import com.todo.app.model.Todo;
import com.todo.app.repository.TodoRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
@RequiredArgsConstructor
@Slf4j
public class DataInitializer {

    @Bean
    public CommandLineRunner initData(TodoRepository todoRepository) {
        return args -> {
            log.info("Seeding sample todos...");

            todoRepository.save(Todo.builder()
                    .title("Set up Spring Boot project")
                    .description("Initialize backend with H2, JPA, and REST endpoints")
                    .completed(true)
                    .build());

            todoRepository.save(Todo.builder()
                    .title("Build React frontend")
                    .description("Create components for listing, adding, editing, and deleting todos")
                    .completed(false)
                    .build());

            todoRepository.save(Todo.builder()
                    .title("Write unit tests")
                    .description("Cover service layer and controller endpoints")
                    .completed(false)
                    .build());

            todoRepository.save(Todo.builder()
                    .title("Review REST conventions")
                    .description("Ensure proper HTTP status codes and response bodies")
                    .completed(true)
                    .build());

            log.info("Sample todos created.");
        };
    }
}
