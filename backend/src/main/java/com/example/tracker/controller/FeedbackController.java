package com.example.tracker.controller;

import com.example.tracker.entity.Feedback;
import com.example.tracker.service.FeedbackService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/feedback")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class FeedbackController {

    private final FeedbackService feedbackService;

    @PostMapping
    public ResponseEntity<Feedback> addFeedback(@RequestBody Map<String, Object> payload) {
        Long teacherId = Long.valueOf(payload.get("teacherId").toString());
        Long examId = Long.valueOf(payload.get("examId").toString());
        String comment = payload.get("comment").toString();
        
        return ResponseEntity.ok(feedbackService.addFeedback(teacherId, examId, comment));
    }

    @GetMapping("/exam/{examId}")
    public ResponseEntity<List<Feedback>> getFeedbackByExam(@PathVariable Long examId) {
        return ResponseEntity.ok(feedbackService.getFeedbackByExamId(examId));
    }
}
