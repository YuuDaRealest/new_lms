package com.enterprise.lms.contentservice.mapper;

import com.enterprise.lms.contentservice.dto.QuizDTO;
import com.enterprise.lms.contentservice.entity.Quiz;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE, 
        uses = QuestionMapper.class)
public interface QuizMapper {
    
    @Mapping(target = "type", expression = "java(quiz.getType() != null ? quiz.getType().name() : null)")
    @Mapping(target = "courseId", source = "course.id")
    QuizDTO toDTO(Quiz quiz);
}

