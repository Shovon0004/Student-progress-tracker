package com.example.tracker.service;

import com.example.tracker.entity.Exam;
import com.example.tracker.entity.StudentProfile;
import com.example.tracker.entity.TeacherProfile;
import com.example.tracker.entity.User;
import com.example.tracker.repository.ExamRepository;
import com.example.tracker.repository.StudentProfileRepository;
import com.example.tracker.repository.TeacherProfileRepository;
import com.example.tracker.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ExamService {

    private final ExamRepository examRepository;
    private final UserRepository userRepository;
    private final StudentProfileRepository studentProfileRepository;
    private final TeacherProfileRepository teacherProfileRepository;
    private final NotificationService notificationService;

    public Exam addExam(Exam exam, Long studentId) {
        User student = userRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found"));
        exam.setStudent(student);
        exam.setVerified(false); // Default to not verified
        Exam savedExam = examRepository.save(exam);

        notificationService.createNotification(studentId,
                "New Exam Mark Added: " + exam.getSubject() + " - " + exam.getMarksObtained());

        return savedExam;
    }

    public List<Exam> getExamsByStudentId(Long studentId) {
        return examRepository.findByStudentId(studentId);
    }

    public Exam verifyExam(Long examId) {
        Exam exam = examRepository.findById(examId)
                .orElseThrow(() -> new RuntimeException("Exam not found"));
        exam.setVerified(true);
        Exam savedExam = examRepository.save(exam);

        notificationService.createNotification(exam.getStudent().getId(),
                "Exam Verified: " + exam.getSubject());

        return savedExam;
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

    // Get exams for students in teacher's sections AND teacher's subject
    public List<Exam> getExamsByTeacherSections(Long teacherId) {
        TeacherProfile teacherProfile = teacherProfileRepository.findByUserId(teacherId)
                .orElseThrow(() -> new RuntimeException("Teacher profile not found"));

        if (teacherProfile.getSections() == null || teacherProfile.getSections().isEmpty()) {
            return List.of();
        }

        // Trim whitespace from sections
        List<String> sections = Arrays.stream(teacherProfile.getSections().split(","))
                .map(String::trim)
                .collect(Collectors.toList());

        List<StudentProfile> students = studentProfileRepository.findBySections(sections);

        if (students.isEmpty()) {
            return List.of();
        }

        // Get all exams for these students
        List<Long> studentIds = students.stream()
                .map(sp -> sp.getUser().getId())
                .collect(Collectors.toList());

        // Filter by student IDs AND teacher's subject
        String teacherSubject = teacherProfile.getSubject();
        return examRepository.findAll().stream()
                .filter(exam -> studentIds.contains(exam.getStudent().getId()))
                .filter(exam -> exam.getSubject().equalsIgnoreCase(teacherSubject))
                .collect(Collectors.toList());
    }
}
