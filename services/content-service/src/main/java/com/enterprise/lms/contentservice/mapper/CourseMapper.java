package com.enterprise.lms.contentservice.mapper;

import com.enterprise.lms.contentservice.dto.CourseDTO;
import com.enterprise.lms.contentservice.entity.Course;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE, 
        uses = {LessonMapper.class, QuizMapper.class})
public interface CourseMapper {
    
    @Mapping(target = "status", expression = "java(course.getStatus() != null ? course.getStatus().name() : null)")
    @Mapping(target = "contentType", expression = "java(course.getContentType() != null ? course.getContentType().name() : null)")
    CourseDTO toDTO(Course course);
    
    @Mapping(target = "status", ignore = true)
    @Mapping(target = "contentType", ignore = true)
    @Mapping(target = "lessons", ignore = true)
    @Mapping(target = "quizzes", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    Course toEntity(CourseDTO courseDTO);
    
    @Mapping(target = "id", ignore = true)
    @Mapping(target = "lessons", ignore = true)
    @Mapping(target = "quizzes", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    void updateEntity(CourseDTO courseDTO, @MappingTarget Course course);
}

