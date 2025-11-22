package com.example.tracker.service;

import com.example.tracker.entity.Exam;
import com.example.tracker.entity.User;
import com.example.tracker.repository.ExamRepository;
import com.example.tracker.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ExamService {

    private final ExamRepository examRepository;
    private final UserRepository userRepository;

    public Exam addExam(Exam exam, Long studentId) {
        User student = userRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found"));
        exam.setStudent(student);
        exam.setVerified(false); // Default to not verified
        return examRepository.save(exam);
    }

    public List<Exam> getExamsByStudentId(Long studentId) {
        return examRepository.findByStudentId(studentId);
    }

    public Exam verifyExam(Long examId) {
        Exam exam = examRepository.findById(examId)
                .orElseThrow(() -> new RuntimeException("Exam not found"));
        exam.setVerified(true);
        return examRepository.save(exam);
    }
    
    public Exam updateExam(Long examId, Exam updatedExam) {
        Exam exam = examRepository.findById(examId)
                .orElseThrow(() -> new RuntimeException("Exam not found"));
        exam.setMarksObtained(updatedExam.getMarksObtained());
        exam.setTotalMarks(updatedExam.getTotalMarks());
        exam.setSubject(updatedExam.getSubject());
        exam.setChapterName(updatedExam.getChapterName());
        exam.setExamType(updatedExam.getExamType());
        exam.setDate(updatedExam.getDate());
        return examRepository.save(exam);
    }
    
    public List<Exam> getAllExams() {
        return examRepository.findAll();
    }
}
