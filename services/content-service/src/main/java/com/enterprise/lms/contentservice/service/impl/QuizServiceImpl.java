package com.enterprise.lms.contentservice.service.impl;

import com.enterprise.lms.contentservice.dto.QuizDTO;
import com.enterprise.lms.contentservice.entity.Quiz;
import com.enterprise.lms.contentservice.mapper.QuizMapper;
import com.enterprise.lms.contentservice.repository.QuizRepository;
import com.enterprise.lms.contentservice.service.QuizService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class QuizServiceImpl implements QuizService {
    
    private final QuizRepository quizRepository;
    private final QuizMapper quizMapper;
    
    @Override
    public QuizDTO findById(Long id) {
        Quiz quiz = quizRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Quiz not found: " + id));
        return quizMapper.toDTO(quiz);
    }
    
    @Override
    public List<QuizDTO> findByCourseId(Long courseId) {
        return quizRepository.findByCourseId(courseId).stream()
                .map(quizMapper::toDTO)
                .toList();
    }
}

