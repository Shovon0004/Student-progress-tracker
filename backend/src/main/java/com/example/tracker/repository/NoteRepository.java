package com.example.tracker.repository;

import com.example.tracker.entity.Note;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface NoteRepository extends JpaRepository<Note, Long> {
    List<Note> findByUploadedById(Long studentId);

    @Query("SELECT n FROM Note n WHERE n.isPublic = true AND (" +
            "n.sharedWithSections = 'ALL' OR " +
            "n.sharedWithSections = :section OR " +
            "n.sharedWithSections LIKE CONCAT(:section, ',%') OR " +
            "n.sharedWithSections LIKE CONCAT('%,', :section, ',%') OR " +
            "n.sharedWithSections LIKE CONCAT('%,', :section) OR " +
            "n.sharedWithSections = :className OR " +
            "n.sharedWithSections LIKE CONCAT(:className, ',%') OR " +
            "n.sharedWithSections LIKE CONCAT('%,', :className, ',%') OR " +
            "n.sharedWithSections LIKE CONCAT('%,', :className))")
    List<Note> findSharedNotes(@Param("section") String section, @Param("className") String className);
}
