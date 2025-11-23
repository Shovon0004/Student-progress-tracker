package com.example.tracker.controller;

import com.example.tracker.entity.Exam;
import com.example.tracker.service.ExamService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/exams")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class ExamController {

    private final ExamService examService;

    @PostMapping("/student/{studentId}")
    public ResponseEntity<Exam> addExam(@RequestBody Exam exam, @PathVariable Long studentId) {
        return ResponseEntity.ok(examService.addExam(exam, studentId));
    }

    @GetMapping("/student/{studentId}")
    public ResponseEntity<List<Exam>> getExamsByStudent(@PathVariable Long studentId) {
        return ResponseEntity.ok(examService.getExamsByStudentId(studentId));
    }

    @PutMapping("/{examId}/verify")
    public ResponseEntity<Exam> verifyExam(@PathVariable Long examId) {
        return ResponseEntity.ok(examService.verifyExam(examId));
    }

    @PutMapping("/{examId}")
    public ResponseEntity<Exam> updateExam(@PathVariable Long examId, @RequestBody Exam exam) {
        return ResponseEntity.ok(examService.updateExam(examId, exam));
    }

    @GetMapping
    public ResponseEntity<List<Exam>> getAllExams() {
        return ResponseEntity.ok(examService.getAllExams());
    }

    @GetMapping("/teacher/{teacherId}")
    public ResponseEntity<List<Exam>> getExamsByTeacher(@PathVariable Long teacherId) {
        return ResponseEntity.ok(examService.getExamsByTeacherSections(teacherId));
    }
}
