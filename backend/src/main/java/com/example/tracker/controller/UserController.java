package com.example.tracker.controller;

import com.example.tracker.entity.ParentProfile;
import com.example.tracker.entity.StudentProfile;
import com.example.tracker.entity.TeacherProfile;
import com.example.tracker.repository.ParentProfileRepository;
import com.example.tracker.repository.StudentProfileRepository;
import com.example.tracker.repository.TeacherProfileRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class UserController {

    private final StudentProfileRepository studentProfileRepository;
    private final TeacherProfileRepository teacherProfileRepository;
    private final ParentProfileRepository parentProfileRepository;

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
}
