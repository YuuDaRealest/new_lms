package com.enterprise.lms.contentservice.service.impl;

import com.enterprise.lms.contentservice.dto.ScormLaunchDTO;
import com.enterprise.lms.contentservice.dto.ScormProgressDTO;
import com.enterprise.lms.contentservice.entity.ScormPackage;
import com.enterprise.lms.contentservice.entity.ScormProgress;
import com.enterprise.lms.contentservice.repository.ScormPackageRepository;
import com.enterprise.lms.contentservice.repository.ScormProgressRepository;
import com.enterprise.lms.contentservice.service.ScormService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class ScormServiceImpl implements ScormService {
    
    private final ScormPackageRepository scormPackageRepository;
    private final ScormProgressRepository progressRepository;
    
    @Override
    public ScormLaunchDTO getLaunchUrl(Long courseId, Long userId) {
        ScormPackage scormPackage = scormPackageRepository.findByCourseId(courseId)
                .orElseThrow(() -> new RuntimeException("SCORM package not found for course: " + courseId));
        
        ScormLaunchDTO launchDTO = new ScormLaunchDTO();
        launchDTO.setLaunchUrl(scormPackage.getLaunchUrl() + "?userId=" + userId);
        launchDTO.setApiUrl("http://localhost:8082/api/v1/scorm/progress");
        launchDTO.setScormPackageId(scormPackage.getId());
        launchDTO.setCourseId(courseId);
        
        return launchDTO;
    }
    
    @Override
    @Transactional
    public void updateProgress(ScormProgressDTO progressDTO) {
        ScormProgress progress = progressRepository
                .findByUserIdAndCourseId(progressDTO.getUserId(), progressDTO.getCourseId())
                .orElse(ScormProgress.builder()
                        .userId(progressDTO.getUserId())
                        .courseId(progressDTO.getCourseId())
                        .scormPackageId(progressDTO.getScormPackageId())
                        .build());
        
        if (progressDTO.getCompletionStatus() != null) {
            progress.setCompletionStatus(ScormProgress.CompletionStatus.valueOf(
                    progressDTO.getCompletionStatus().toUpperCase()));
        }
        if (progressDTO.getSuccessStatus() != null) {
            progress.setSuccessStatus(ScormProgress.SuccessStatus.valueOf(
                    progressDTO.getSuccessStatus().toUpperCase()));
        }
        progress.setScoreScaled(progressDTO.getScoreScaled());
        progress.setScoreRaw(progressDTO.getScoreRaw());
        progress.setScoreMax(progressDTO.getScoreMax());
        progress.setScoreMin(progressDTO.getScoreMin());
        progress.setLocation(progressDTO.getLocation());
        progress.setSessionTime(progressDTO.getSessionTime());
        progress.setTotalTime(progressDTO.getTotalTime());
        
        progressRepository.save(progress);
    }
    
    @Override
    public ScormProgressDTO getProgress(Long courseId, Long userId) {
        ScormProgress progress = progressRepository
                .findByUserIdAndCourseId(userId, courseId)
                .orElse(null);
        
        if (progress == null) {
            return new ScormProgressDTO();
        }
        
        ScormProgressDTO dto = new ScormProgressDTO();
        dto.setUserId(progress.getUserId());
        dto.setCourseId(progress.getCourseId());
        dto.setScormPackageId(progress.getScormPackageId());
        dto.setCompletionStatus(progress.getCompletionStatus() != null ? 
                progress.getCompletionStatus().name() : null);
        dto.setSuccessStatus(progress.getSuccessStatus() != null ? 
                progress.getSuccessStatus().name() : null);
        dto.setScoreScaled(progress.getScoreScaled());
        dto.setScoreRaw(progress.getScoreRaw());
        dto.setScoreMax(progress.getScoreMax());
        dto.setScoreMin(progress.getScoreMin());
        dto.setLocation(progress.getLocation());
        dto.setSessionTime(progress.getSessionTime());
        dto.setTotalTime(progress.getTotalTime());
        
        return dto;
    }
}

