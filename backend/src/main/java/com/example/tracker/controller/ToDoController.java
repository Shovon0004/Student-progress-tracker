package com.example.tracker.controller;

import com.example.tracker.entity.ToDo;
import com.example.tracker.service.ToDoService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/todos")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class ToDoController {

    private final ToDoService toDoService;

    @PostMapping("/student/{studentId}")
    public ResponseEntity<ToDo> createToDo(@RequestBody ToDo toDo, @PathVariable Long studentId) {
        return ResponseEntity.ok(toDoService.createToDo(toDo, studentId));
    }

    @PutMapping("/{todoId}")
    public ResponseEntity<ToDo> updateToDo(@PathVariable Long todoId, @RequestBody ToDo toDo) {
        return ResponseEntity.ok(toDoService.updateToDo(todoId, toDo));
    }

    @DeleteMapping("/{todoId}")
    public ResponseEntity<Void> deleteToDo(@PathVariable Long todoId) {
        toDoService.deleteToDo(todoId);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/student/{studentId}")
    public ResponseEntity<List<ToDo>> getToDosByStudent(@PathVariable Long studentId) {
        return ResponseEntity.ok(toDoService.getToDosByStudent(studentId));
    }

    @GetMapping("/student/{studentId}/status/{completed}")
    public ResponseEntity<List<ToDo>> getToDosByStudentAndStatus(
            @PathVariable Long studentId,
            @PathVariable boolean completed) {
        return ResponseEntity.ok(toDoService.getToDosByStudentAndStatus(studentId, completed));
    }

    @PutMapping("/{todoId}/toggle")
    public ResponseEntity<ToDo> toggleComplete(@PathVariable Long todoId) {
        return ResponseEntity.ok(toDoService.toggleComplete(todoId));
    }
}
