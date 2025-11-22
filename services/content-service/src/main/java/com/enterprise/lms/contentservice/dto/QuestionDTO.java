package com.enterprise.lms.contentservice.dto;

import lombok.Data;
import java.util.List;

@Data
public class QuestionDTO {
    private Long id;
    private String questionText;
    private String type;
    private Long quizId;
    private List<AnswerOptionDTO> options;
    private Integer correctAnswerIndex;
    private Integer points;
    private Integer orderIndex;
}

