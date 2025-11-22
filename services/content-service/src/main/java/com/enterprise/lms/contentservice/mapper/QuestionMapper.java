package com.enterprise.lms.contentservice.mapper;

import com.enterprise.lms.contentservice.dto.QuestionDTO;
import com.enterprise.lms.contentservice.entity.Question;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE, uses = AnswerOptionMapper.class)
public interface QuestionMapper {
    
    @Mapping(target = "type", expression = "java(question.getType() != null ? question.getType().name() : null)")
    @Mapping(target = "quizId", source = "quiz.id")
    @Mapping(target = "options", source = "options")
    QuestionDTO toDTO(Question question);
}
