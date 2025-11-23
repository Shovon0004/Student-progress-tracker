package com.example.tracker.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "notes")
public class Note {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;
    private String description;

    private String fileName;
    private String filePath;
    private String contentType;

    @ManyToOne
    @JoinColumn(name = "student_id", nullable = false)
    private User uploadedBy;

    private boolean isPublic; // If true, visible to sharedWithSections

    // Comma-separated sections (e.g., "10-A") or "ALL"
    private String sharedWithSections;

    @CreationTimestamp
    private LocalDateTime createdAt;
}
