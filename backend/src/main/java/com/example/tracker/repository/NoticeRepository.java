package com.example.tracker.repository;

import com.example.tracker.entity.Notice;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface NoticeRepository extends JpaRepository<Notice, Long> {
    List<Notice> findByTeacherId(Long teacherId);

    @Query("SELECT n FROM Notice n WHERE n.targetSections = 'ALL' OR " +
            "n.targetSections = :section OR " +
            "n.targetSections LIKE CONCAT(:section, ',%') OR " +
            "n.targetSections LIKE CONCAT('%,', :section, ',%') OR " +
            "n.targetSections LIKE CONCAT('%,', :section) OR " +
            "n.targetSections = :className OR " +
            "n.targetSections LIKE CONCAT(:className, ',%') OR " +
            "n.targetSections LIKE CONCAT('%,', :className, ',%') OR " +
            "n.targetSections LIKE CONCAT('%,', :className)")
    List<Notice> findBySectionAndClass(@Param("section") String section, @Param("className") String className);
}
