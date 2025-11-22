package com.enterprise.lms.enrollmentservice.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "enrollments")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Enrollment {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(name = "user_id", nullable = false)
    private Long userId;
    
    @Column(name = "course_id", nullable = false)
    private Long courseId;
    
    @Enumerated(EnumType.STRING)
    private EnrollmentStatus status;
    
    @Column(name = "enrolled_date")
    private LocalDateTime enrolledDate;
    
    @Column(name = "completed_date")
    private LocalDateTime completedDate;
    
    @Column(name = "progress_percentage")
    private Integer progressPercentage;
    
    @Column(name = "last_accessed")
    private LocalDateTime lastAccessed;
    
    @PrePersist
    protected void onCreate() {
        enrolledDate = LocalDateTime.now();
        lastAccessed = LocalDateTime.now();
        progressPercentage = 0;
        if (status == null) {
            status = EnrollmentStatus.IN_PROGRESS;
        }
    }
    
    @PreUpdate
    protected void onUpdate() {
        lastAccessed = LocalDateTime.now();
    }
    
    public enum EnrollmentStatus {
        ENROLLED, IN_PROGRESS, COMPLETED, DROPPED
    }
}

