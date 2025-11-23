package com.example.tracker.service;

import com.example.tracker.entity.ToDo;
import com.example.tracker.entity.User;
import com.example.tracker.repository.ToDoRepository;
import com.example.tracker.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ToDoService {

    private final ToDoRepository toDoRepository;
    private final UserRepository userRepository;

    public ToDo createToDo(ToDo toDo, Long studentId) {
        User student = userRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found"));
        toDo.setStudent(student);
        return toDoRepository.save(toDo);
    }

    public ToDo updateToDo(Long todoId, ToDo updatedToDo) {
        ToDo toDo = toDoRepository.findById(todoId)
                .orElseThrow(() -> new RuntimeException("ToDo not found"));
        toDo.setTitle(updatedToDo.getTitle());
        toDo.setDescription(updatedToDo.getDescription());
        toDo.setDueDate(updatedToDo.getDueDate());
        toDo.setPriority(updatedToDo.getPriority());
        toDo.setCompleted(updatedToDo.isCompleted());
        return toDoRepository.save(toDo);
    }

    public void deleteToDo(Long todoId) {
        toDoRepository.deleteById(todoId);
    }

    public List<ToDo> getToDosByStudent(Long studentId) {
        return toDoRepository.findByStudentIdOrderByDueDateAsc(studentId);
    }

    public List<ToDo> getToDosByStudentAndStatus(Long studentId, boolean completed) {
        return toDoRepository.findByStudentIdAndCompletedOrderByDueDateAsc(studentId, completed);
    }

    public ToDo toggleComplete(Long todoId) {
        ToDo toDo = toDoRepository.findById(todoId)
                .orElseThrow(() -> new RuntimeException("ToDo not found"));
        toDo.setCompleted(!toDo.isCompleted());
        return toDoRepository.save(toDo);
    }
}
