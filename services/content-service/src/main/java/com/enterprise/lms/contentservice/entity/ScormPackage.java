package com.enterprise.lms.contentservice.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "scorm_packages")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ScormPackage {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private String title;
    
    @Column(columnDefinition = "TEXT")
    private String description;
    
    @Column(name = "package_file_path")
    private String packageFilePath; // Path to uploaded ZIP file
    
    @Column(name = "extracted_path")
    private String extractedPath; // Path to extracted content
    
    @Column(name = "launch_url")
    private String launchUrl; // URL to launch SCORM content
    
    @Column(name = "scorm_version")
    private String scormVersion; // SCORM 1.2 or SCORM 2004
    
    @Column(name = "course_id")
    private Long courseId; // Link to course
    
    @Enumerated(EnumType.STRING)
    private PackageStatus status;
    
    @Column(name = "file_size")
    private Long fileSize; // in bytes
    
    @Column(name = "created_at")
    private LocalDateTime createdAt;
    
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
    
    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
        if (status == null) {
            status = PackageStatus.UPLOADED;
        }
    }
    
    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
    
    public enum PackageStatus {
        UPLOADED, EXTRACTED, READY, ERROR
    }
}

