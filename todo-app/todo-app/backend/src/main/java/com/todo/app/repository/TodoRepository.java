package com.todo.app.repository;

import com.todo.app.model.Todo;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TodoRepository extends JpaRepository<Todo, Long> {

    /**
     * Find all todos filtered by completed status.
     */
    List<Todo> findByCompleted(boolean completed);

    /**
     * Find all todos ordered by creation date descending.
     */
    List<Todo> findAllByOrderByCreatedAtDesc();
}
