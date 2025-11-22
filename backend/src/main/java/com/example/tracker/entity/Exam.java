package com.example.tracker.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "exams")
public class Exam {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "student_id", nullable = false)
    private User student;

    private String subject;
    private String chapterName; // Optional: for chapter-wise tracking
    private String examType; // Unit Test, Half-Yearly, Final, Chapter Test
    private Double marksObtained;
    private Double totalMarks;
    private LocalDate date;
    
    // Status to track if verified by teacher
    @Builder.Default
    private boolean verified = false;
}
