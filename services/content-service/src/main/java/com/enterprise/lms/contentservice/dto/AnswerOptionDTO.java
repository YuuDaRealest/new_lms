package com.enterprise.lms.contentservice.dto;

import lombok.Data;

@Data
public class AnswerOptionDTO {
    private Long id;
    private String optionText;
    private Long questionId;
    private Integer optionIndex;
    private Boolean isCorrect;
}

