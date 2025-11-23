package com.example.tracker.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "student_profiles")
public class StudentProfile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(name = "user_id", referencedColumnName = "id")
    private User user;

    private String className;
    private String section; // e.g., "A", "B", "C"
    private String rollNumber; // Class roll number

    @Column(unique = true, nullable = false)
    private String uniqueRollNumber; // Unique identifier for parent login (e.g., "2024-STU-001")
}
