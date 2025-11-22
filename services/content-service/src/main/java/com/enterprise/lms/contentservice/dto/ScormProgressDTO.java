package com.enterprise.lms.contentservice.dto;

import lombok.Data;

@Data
public class ScormProgressDTO {
    private Long userId;
    private Long courseId;
    private Long scormPackageId;
    private String completionStatus; // completed, incomplete
    private String successStatus; // passed, failed
    private Double scoreScaled;
    private Integer scoreRaw;
    private Integer scoreMax;
    private Integer scoreMin;
    private String location;
    private String sessionTime;
    private String totalTime;
}

