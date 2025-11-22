package com.example.tracker.repository;

import com.example.tracker.entity.TeacherProfile;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface TeacherProfileRepository extends JpaRepository<TeacherProfile, Long> {
    Optional<TeacherProfile> findByUserId(Long userId);
}
