package com.enterprise.lms.contentservice.dto;

import lombok.Data;
import java.util.List;

@Data
public class CourseDTO {
    private Long id;
    private String title;
    private String description;
    private String code;
    private Integer duration;
    private String status;
    private String contentType;
    private List<LessonDTO> lessons;
    private List<QuizDTO> quizzes;
}

