package com.enterprise.lms.contentservice.service;

import com.enterprise.lms.contentservice.dto.QuizDTO;
import java.util.List;

public interface QuizService {
    QuizDTO findById(Long id);
    List<QuizDTO> findByCourseId(Long courseId);
}

