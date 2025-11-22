package com.enterprise.lms.enrollmentservice.config;

import com.enterprise.lms.enrollmentservice.entity.Enrollment;
import com.enterprise.lms.enrollmentservice.entity.UserProgress;
import com.enterprise.lms.enrollmentservice.repository.EnrollmentRepository;
import com.enterprise.lms.enrollmentservice.repository.UserProgressRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {
    
    private final EnrollmentRepository enrollmentRepository;
    private final UserProgressRepository progressRepository;
    
    @Override
    public void run(String... args) {
        if (enrollmentRepository.count() == 0) {
            // Enroll dev1 (user id 1) in course 1
            Enrollment enrollment1 = Enrollment.builder()
                    .userId(1L)
                    .courseId(1L)
                    .status(Enrollment.EnrollmentStatus.IN_PROGRESS)
                    .progressPercentage(25)
                    .build();
            enrollmentRepository.save(enrollment1);
            
            // Progress for lesson 1
            UserProgress progress1 = UserProgress.builder()
                    .userId(1L)
                    .courseId(1L)
                    .lessonId(1L)
                    .status(UserProgress.ProgressStatus.COMPLETED)
                    .timeSpent(15)
                    .build();
            progressRepository.save(progress1);
            
            // Enroll qe1 (user id 2) in course 1
            Enrollment enrollment2 = Enrollment.builder()
                    .userId(2L)
                    .courseId(1L)
                    .status(Enrollment.EnrollmentStatus.IN_PROGRESS)
                    .progressPercentage(50)
                    .build();
            enrollmentRepository.save(enrollment2);
            
            // Progress for lesson 1
            UserProgress progress2 = UserProgress.builder()
                    .userId(2L)
                    .courseId(1L)
                    .lessonId(1L)
                    .status(UserProgress.ProgressStatus.COMPLETED)
                    .timeSpent(20)
                    .build();
            progressRepository.save(progress2);
            
            // Progress for quiz 1
            UserProgress progress3 = UserProgress.builder()
                    .userId(2L)
                    .courseId(1L)
                    .quizId(1L)
                    .status(UserProgress.ProgressStatus.COMPLETED)
                    .score(85)
                    .timeSpent(10)
                    .build();
            progressRepository.save(progress3);
        }
    }
}

