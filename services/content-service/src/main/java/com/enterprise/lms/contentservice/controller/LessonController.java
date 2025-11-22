package com.enterprise.lms.contentservice.controller;

import com.enterprise.lms.contentservice.dto.LessonDTO;
import com.enterprise.lms.contentservice.repository.LessonRepository;
import com.enterprise.lms.contentservice.mapper.LessonMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/lessons")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")
public class LessonController {
    
    private final LessonRepository lessonRepository;
    private final LessonMapper lessonMapper;
    
    @GetMapping("/{id}")
    public ResponseEntity<LessonDTO> getLesson(@PathVariable Long id) {
        return lessonRepository.findById(id)
                .map(lessonMapper::toDTO)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}

