package com.enterprise.lms.contentservice.mapper;

import com.enterprise.lms.contentservice.dto.LessonDTO;
import com.enterprise.lms.contentservice.entity.Lesson;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface LessonMapper {
    
    @Mapping(target = "courseId", source = "course.id")
    LessonDTO toDTO(Lesson lesson);
}

