package com.enterprise.lms.learningpathservice.repository;

import com.enterprise.lms.learningpathservice.entity.LearningPath;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface LearningPathRepository extends JpaRepository<LearningPath, Long> {
    List<LearningPath> findByRoleId(Long roleId);
    Optional<LearningPath> findByName(String name);
}

