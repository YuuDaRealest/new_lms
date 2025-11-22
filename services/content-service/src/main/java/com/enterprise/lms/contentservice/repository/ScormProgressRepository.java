package com.enterprise.lms.contentservice.repository;

import com.enterprise.lms.contentservice.entity.ScormProgress;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface ScormProgressRepository extends JpaRepository<ScormProgress, Long> {
    Optional<ScormProgress> findByUserIdAndScormPackageId(Long userId, Long scormPackageId);
    Optional<ScormProgress> findByUserIdAndCourseId(Long userId, Long courseId);
}

