package com.example.tracker.controller;

import com.example.tracker.entity.ParentProfile;
import com.example.tracker.entity.StudentProfile;
import com.example.tracker.entity.TeacherProfile;
import com.example.tracker.entity.User;
import com.example.tracker.repository.ParentProfileRepository;
import com.example.tracker.repository.StudentProfileRepository;
import com.example.tracker.repository.TeacherProfileRepository;
import com.example.tracker.repository.UserRepository;
import com.example.tracker.service.FileStorageService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class UserController {

    private final StudentProfileRepository studentProfileRepository;
    private final TeacherProfileRepository teacherProfileRepository;
    private final ParentProfileRepository parentProfileRepository;
    private final UserRepository userRepository;
    private final FileStorageService fileStorageService;

    @GetMapping("/{userId}/student-profile")
    public ResponseEntity<StudentProfile> getStudentProfile(@PathVariable Long userId) {
        return ResponseEntity.of(studentProfileRepository.findByUserId(userId));
    }

    @GetMapping("/{userId}/teacher-profile")
    public ResponseEntity<TeacherProfile> getTeacherProfile(@PathVariable Long userId) {
        return ResponseEntity.of(teacherProfileRepository.findByUserId(userId));
    }

    @GetMapping("/{userId}/parent-profile")
    public ResponseEntity<ParentProfile> getParentProfile(@PathVariable Long userId) {
        return ResponseEntity.of(parentProfileRepository.findByUserId(userId));
    }

    @PutMapping("/{userId}/student-profile")
    public ResponseEntity<StudentProfile> updateStudentProfile(
            @PathVariable Long userId,
            @RequestBody StudentProfile updatedProfile) {
        StudentProfile profile = studentProfileRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Student profile not found"));

        profile.setClassName(updatedProfile.getClassName());
        profile.setSection(updatedProfile.getSection());
        profile.setRollNumber(updatedProfile.getRollNumber());

        return ResponseEntity.ok(studentProfileRepository.save(profile));
    }

    @PutMapping("/{userId}/teacher-profile")
    public ResponseEntity<TeacherProfile> updateTeacherProfile(
            @PathVariable Long userId,
            @RequestBody TeacherProfile updatedProfile) {
        TeacherProfile profile = teacherProfileRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Teacher profile not found"));

        profile.setSubject(updatedProfile.getSubject());
        profile.setSections(updatedProfile.getSections());

        return ResponseEntity.ok(teacherProfileRepository.save(profile));
    }

    @PutMapping("/{userId}")
    public ResponseEntity<User> updateUser(@PathVariable Long userId, @RequestBody User updatedUser) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        user.setName(updatedUser.getName());
        user.setEmail(updatedUser.getEmail());

        return ResponseEntity.ok(userRepository.save(user));
    }

    // Get students by teacher's sections
    @GetMapping("/teacher/{teacherId}/students")
    public ResponseEntity<List<StudentProfile>> getStudentsByTeacher(@PathVariable Long teacherId) {
        TeacherProfile teacherProfile = teacherProfileRepository.findByUserId(teacherId)
                .orElseThrow(() -> new RuntimeException("Teacher profile not found"));

        if (teacherProfile.getSections() == null || teacherProfile.getSections().isEmpty()) {
            return ResponseEntity.ok(List.of());
        }

        List<String> sections = Arrays.stream(teacherProfile.getSections().split(","))
                .map(String::trim)
                .collect(Collectors.toList());
        List<StudentProfile> students = studentProfileRepository.findBySections(sections);

        return ResponseEntity.ok(students);
    }

    // Get student by unique roll number (for parent registration)
    @GetMapping("/student/roll/{uniqueRollNumber}")
    public ResponseEntity<StudentProfile> getStudentByRollNumber(@PathVariable String uniqueRollNumber) {
        return ResponseEntity.of(studentProfileRepository.findByUniqueRollNumber(uniqueRollNumber));
    }

    // Get all students (for admin purposes)
    @GetMapping("/students")
    public ResponseEntity<List<StudentProfile>> getAllStudents() {
        return ResponseEntity.ok(studentProfileRepository.findAll());
    }

    @PostMapping("/{userId}/image")
    public ResponseEntity<User> uploadProfileImage(@PathVariable Long userId,
            @RequestParam("file") org.springframework.web.multipart.MultipartFile file) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        String fileName = fileStorageService.storeFile(file);
        user.setProfileImage(fileName);

        return ResponseEntity.ok(userRepository.save(user));
    }
}
