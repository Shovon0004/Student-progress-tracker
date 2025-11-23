package com.example.tracker.repository;

import com.example.tracker.entity.ToDo;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ToDoRepository extends JpaRepository<ToDo, Long> {
    List<ToDo> findByStudentIdOrderByDueDateAsc(Long studentId);

    List<ToDo> findByStudentIdAndCompletedOrderByDueDateAsc(Long studentId, boolean completed);
}
