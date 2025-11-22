package com.enterprise.lms.surveyservice.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "survey_responses")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class SurveyResponse {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(name = "survey_id", nullable = false)
    private Long surveyId;
    
    @Column(name = "question_id", nullable = false)
    private Long questionId;
    
    @Column(name = "user_id", nullable = false)
    private Long userId;
    
    @Column(name = "response_value", columnDefinition = "TEXT")
    private String responseValue; // Can be text, rating number, or choice
    
    @Column(name = "submitted_at")
    private LocalDateTime submittedAt;
    
    @PrePersist
    protected void onCreate() {
        submittedAt = LocalDateTime.now();
    }
}

