package com.example.tracker.dto;

import com.example.tracker.entity.Role;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class RegisterRequest {
    private String name;
    private String email;
    private String password;
    private Role role;

    // Optional fields for specific roles
    private String className; // For Student
    private String section; // For Student (e.g., "A", "B", "C")
    private String rollNumber; // For Student (class roll number)
    private String uniqueRollNumber; // For Student (unique identifier for parent login)
    private String subject; // For Teacher
    private String sections; // For Teacher (comma-separated, e.g., "10-A,10-B")
    private Long studentId; // For Parent (Child's User ID)
    private String studentRollNumber; // For Parent (Child's unique roll number)
}
