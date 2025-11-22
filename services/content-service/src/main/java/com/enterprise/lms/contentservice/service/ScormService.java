package com.enterprise.lms.contentservice.service;

import com.enterprise.lms.contentservice.dto.ScormLaunchDTO;
import com.enterprise.lms.contentservice.dto.ScormProgressDTO;

public interface ScormService {
    ScormLaunchDTO getLaunchUrl(Long courseId, Long userId);
    void updateProgress(ScormProgressDTO progressDTO);
    ScormProgressDTO getProgress(Long courseId, Long userId);
}

