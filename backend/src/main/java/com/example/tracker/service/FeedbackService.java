package com.example.tracker.service;

import com.example.tracker.entity.Exam;
import com.example.tracker.entity.Feedback;
import com.example.tracker.entity.User;
import com.example.tracker.repository.ExamRepository;
import com.example.tracker.repository.FeedbackRepository;
import com.example.tracker.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class FeedbackService {

    private final FeedbackRepository feedbackRepository;
    private final ExamRepository examRepository;
    private final UserRepository userRepository;
    private final NotificationService notificationService;

    public Feedback addFeedback(Long teacherId, Long examId, String comment) {
        User teacher = userRepository.findById(teacherId)
                .orElseThrow(() -> new RuntimeException("Teacher not found"));
        Exam exam = examRepository.findById(examId)
                .orElseThrow(() -> new RuntimeException("Exam not found"));

        Feedback feedback = Feedback.builder()
                .teacher(teacher)
                .exam(exam)
                .comment(comment)
                .build();
        Feedback savedFeedback = feedbackRepository.save(feedback);

        notificationService.createNotification(exam.getStudent().getId(),
                "New Feedback on " + exam.getSubject() + ": " + comment);

        return savedFeedback;
    }

    public List<Feedback> getFeedbackByExamId(Long examId) {
        return feedbackRepository.findByExamId(examId);
    }
}
