package com.enterprise.lms.contentservice.controller;

import com.enterprise.lms.contentservice.dto.QuizDTO;
import com.enterprise.lms.contentservice.service.QuizService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/quizzes")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")
public class QuizController {
    
    private final QuizService quizService;
    
    @GetMapping("/{id}")
    public ResponseEntity<QuizDTO> getQuizById(@PathVariable Long id) {
        return ResponseEntity.ok(quizService.findById(id));
    }
    
    @GetMapping("/course/{courseId}")
    public ResponseEntity<java.util.List<QuizDTO>> getQuizzesByCourse(@PathVariable Long courseId) {
        return ResponseEntity.ok(quizService.findByCourseId(courseId));
    }
}

