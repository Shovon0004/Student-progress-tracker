package com.example.tracker.repository;

import com.example.tracker.entity.ParentProfile;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface ParentProfileRepository extends JpaRepository<ParentProfile, Long> {
    Optional<ParentProfile> findByUserId(Long userId);
}
