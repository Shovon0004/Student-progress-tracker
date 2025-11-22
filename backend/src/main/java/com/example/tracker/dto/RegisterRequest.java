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
    private String rollNumber; // For Student
    private String subject; // For Teacher
    private Long studentId; // For Parent (Child's User ID)
}
