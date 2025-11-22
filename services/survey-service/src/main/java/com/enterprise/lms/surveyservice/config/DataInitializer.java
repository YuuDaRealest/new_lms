package com.enterprise.lms.surveyservice.config;

import com.enterprise.lms.surveyservice.entity.Survey;
import com.enterprise.lms.surveyservice.entity.SurveyQuestion;
import com.enterprise.lms.surveyservice.repository.SurveyRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.Arrays;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {
    
    private final SurveyRepository surveyRepository;
    
    @Override
    public void run(String... args) {
        if (surveyRepository.count() == 0) {
            // Create course feedback survey
            Survey survey1 = Survey.builder()
                    .title("Course Feedback Survey")
                    .description("Please share your feedback about the course")
                    .courseId(1L)
                    .status(Survey.SurveyStatus.ACTIVE)
                    .build();
            
            SurveyQuestion q1 = SurveyQuestion.builder()
                    .questionText("Bạn đánh giá khóa học này như thế nào?")
                    .type(SurveyQuestion.QuestionType.RATING)
                    .survey(survey1)
                    .orderIndex(1)
                    .build();
            
            SurveyQuestion q2 = SurveyQuestion.builder()
                    .questionText("Nội dung khóa học có hữu ích không?")
                    .type(SurveyQuestion.QuestionType.CHOICE)
                    .options("[\"Rất hữu ích\",\"Hữu ích\",\"Bình thường\",\"Không hữu ích\"]")
                    .survey(survey1)
                    .orderIndex(2)
                    .build();
            
            SurveyQuestion q3 = SurveyQuestion.builder()
                    .questionText("Bạn có đề xuất gì để cải thiện khóa học?")
                    .type(SurveyQuestion.QuestionType.TEXT)
                    .survey(survey1)
                    .orderIndex(3)
                    .build();
            
            survey1.setQuestions(Arrays.asList(q1, q2, q3));
            surveyRepository.save(survey1);
        }
    }
}

