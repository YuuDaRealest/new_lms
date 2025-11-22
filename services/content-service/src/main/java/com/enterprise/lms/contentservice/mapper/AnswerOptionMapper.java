package com.enterprise.lms.contentservice.mapper;

import com.enterprise.lms.contentservice.dto.AnswerOptionDTO;
import com.enterprise.lms.contentservice.entity.AnswerOption;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface AnswerOptionMapper {
    
    @Mapping(target = "questionId", source = "question.id")
    AnswerOptionDTO toDTO(AnswerOption answerOption);
}

