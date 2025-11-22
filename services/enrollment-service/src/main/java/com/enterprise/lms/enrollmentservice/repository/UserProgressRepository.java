package com.enterprise.lms.enrollmentservice.repository;

import com.enterprise.lms.enrollmentservice.entity.UserProgress;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserProgressRepository extends JpaRepository<UserProgress, Long> {
    List<UserProgress> findByUserId(Long userId);
    List<UserProgress> findByUserIdAndCourseId(Long userId, Long courseId);
    Optional<UserProgress> findByUserIdAndCourseIdAndLessonId(Long userId, Long courseId, Long lessonId);
    Optional<UserProgress> findByUserIdAndCourseIdAndQuizId(Long userId, Long courseId, Long quizId);
}

