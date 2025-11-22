package com.enterprise.lms.contentservice.dto;

import lombok.Data;

@Data
public class LessonDTO {
    private Long id;
    private String title;
    private String content;
    private Integer orderIndex;
    private Long courseId;
}

