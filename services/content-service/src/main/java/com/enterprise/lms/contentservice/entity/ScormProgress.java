package com.enterprise.lms.contentservice.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "scorm_progress")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ScormProgress {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(name = "user_id", nullable = false)
    private Long userId;
    
    @Column(name = "scorm_package_id", nullable = false)
    private Long scormPackageId;
    
    @Column(name = "course_id", nullable = false)
    private Long courseId;
    
    @Enumerated(EnumType.STRING)
    private CompletionStatus completionStatus;
    
    @Enumerated(EnumType.STRING)
    private SuccessStatus successStatus;
    
    @Column(name = "score_scaled")
    private Double scoreScaled; // 0.0 to 1.0
    
    @Column(name = "score_raw")
    private Integer scoreRaw;
    
    @Column(name = "score_max")
    private Integer scoreMax;
    
    @Column(name = "score_min")
    private Integer scoreMin;
    
    @Column(name = "location", columnDefinition = "TEXT")
    private String location; // Bookmark/position
    
    @Column(name = "session_time")
    private String sessionTime; // SCORM time format (HHH:MM:SS.SS)
    
    @Column(name = "total_time")
    private String totalTime; // Total time spent
    
    @Column(name = "last_accessed")
    private LocalDateTime lastAccessed;
    
    @Column(name = "completed_at")
    private LocalDateTime completedAt;
    
    @PrePersist
    protected void onCreate() {
        lastAccessed = LocalDateTime.now();
        if (completionStatus == null) {
            completionStatus = CompletionStatus.INCOMPLETE;
        }
        if (successStatus == null) {
            successStatus = SuccessStatus.UNKNOWN;
        }
    }
    
    @PreUpdate
    protected void onUpdate() {
        lastAccessed = LocalDateTime.now();
        if (completionStatus == CompletionStatus.COMPLETED && completedAt == null) {
            completedAt = LocalDateTime.now();
        }
    }
    
    public enum CompletionStatus {
        COMPLETED, INCOMPLETE, NOT_ATTEMPTED, UNKNOWN
    }
    
    public enum SuccessStatus {
        PASSED, FAILED, UNKNOWN
    }
}

