package com.enterprise.lms.contentservice.controller;

import com.enterprise.lms.contentservice.dto.ScormLaunchDTO;
import com.enterprise.lms.contentservice.dto.ScormProgressDTO;
import com.enterprise.lms.contentservice.service.ScormService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/scorm")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")
public class ScormController {
    
    private final ScormService scormService;
    
    @GetMapping("/course/{courseId}/launch")
    public ResponseEntity<ScormLaunchDTO> launchScorm(
            @PathVariable Long courseId,
            @RequestParam Long userId) {
        return ResponseEntity.ok(scormService.getLaunchUrl(courseId, userId));
    }
    
    @PostMapping("/progress")
    public ResponseEntity<Void> updateProgress(@RequestBody ScormProgressDTO progressDTO) {
        scormService.updateProgress(progressDTO);
        return ResponseEntity.ok().build();
    }
    
    @GetMapping("/progress/{courseId}/{userId}")
    public ResponseEntity<ScormProgressDTO> getProgress(
            @PathVariable Long courseId,
            @PathVariable Long userId) {
        return ResponseEntity.ok(scormService.getProgress(courseId, userId));
    }
}

