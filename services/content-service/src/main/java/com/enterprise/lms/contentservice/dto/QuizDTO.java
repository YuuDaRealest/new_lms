package com.enterprise.lms.contentservice.dto;

import lombok.Data;
import java.util.List;

@Data
public class QuizDTO {
    private Long id;
    private String title;
    private String description;
    private String type;
    private Long courseId;
    private List<QuestionDTO> questions;
    private Integer orderIndex;
    private Integer passingScore;
    private Integer timeLimit;
    private Integer maxAttempts;
}

