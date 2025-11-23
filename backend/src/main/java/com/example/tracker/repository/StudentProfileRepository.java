package com.example.tracker.repository;

import com.example.tracker.entity.StudentProfile;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface StudentProfileRepository extends JpaRepository<StudentProfile, Long> {
    Optional<StudentProfile> findByUserId(Long userId);

    Optional<StudentProfile> findByUniqueRollNumber(String uniqueRollNumber);

    @Query("SELECT s FROM StudentProfile s WHERE s.className = :className AND s.section = :section")
    List<StudentProfile> findByClassNameAndSection(@Param("className") String className,
            @Param("section") String section);

    @Query("SELECT s FROM StudentProfile s WHERE CONCAT(s.className, '-', s.section) IN :sections")
    List<StudentProfile> findBySections(@Param("sections") List<String> sections);

    List<StudentProfile> findByClassName(String className);
}
