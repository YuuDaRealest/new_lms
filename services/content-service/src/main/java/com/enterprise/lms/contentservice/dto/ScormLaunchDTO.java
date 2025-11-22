package com.enterprise.lms.contentservice.dto;

import lombok.Data;

@Data
public class ScormLaunchDTO {
    private String launchUrl;
    private String apiUrl; // SCORM API endpoint
    private Long scormPackageId;
    private Long courseId;
}

