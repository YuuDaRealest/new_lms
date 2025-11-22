package com.enterprise.lms.contentservice.config;

import com.enterprise.lms.contentservice.entity.*;
import com.enterprise.lms.contentservice.repository.CourseRepository;
import com.enterprise.lms.contentservice.repository.QuizRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.Arrays;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {
    
    private final CourseRepository courseRepository;
    private final QuizRepository quizRepository;
    
    @Override
    public void run(String... args) {
        if (courseRepository.count() == 0) {
            // Create Introduction to Golf course
            Course course1 = Course.builder()
                    .title("Introduction to Golf")
                    .description("Learn the basics of golf including rules, techniques, and equipment.")
                    .code("GOLF-101")
                    .duration(60)
                    .status(Course.CourseStatus.PUBLISHED)
                    .contentType(Course.ContentType.HTML)
                    .build();
            
            Lesson lesson1 = Lesson.builder()
                    .title("Golf Basics")
                    .content("<h1>Golf Basics</h1><p>Welcome to the golf basics lesson. This lesson covers the fundamental aspects of golf.</p><h2>Introduction</h2><p>Golf is a club-and-ball sport in which players use various clubs to hit balls into a series of holes on a course in as few strokes as possible.</p><h2>Equipment</h2><p>Basic golf equipment includes:</p><ul><li>Golf clubs (driver, irons, putter)</li><li>Golf balls</li><li>Tee</li><li>Golf bag</li></ul><h2>Rules</h2><p>The basic rules of golf include:</p><ol><li>Play the ball as it lies</li><li>Count all strokes</li><li>Follow the course rules</li></ol>")
                    .orderIndex(1)
                    .course(course1)
                    .build();
            
            Lesson lesson2 = Lesson.builder()
                    .title("Advanced Techniques")
                    .content("<h1>Advanced Golf Techniques</h1><p>This lesson covers advanced techniques for experienced golfers.</p>")
                    .orderIndex(3)
                    .course(course1)
                    .build();
            
            course1.setLessons(Arrays.asList(lesson1, lesson2));
            
            Quiz quiz1 = Quiz.builder()
                    .title("Mid-course Quiz")
                    .description("Test your understanding of golf basics")
                    .type(Quiz.QuizType.MID_COURSE)
                    .course(course1)
                    .orderIndex(2)
                    .passingScore(70)
                    .timeLimit(30)
                    .maxAttempts(3)
                    .build();
            
            Question q1 = Question.builder()
                    .questionText("What is the maximum number of clubs allowed in a golf bag?")
                    .type(Question.QuestionType.MULTIPLE_CHOICE)
                    .quiz(quiz1)
                    .correctAnswerIndex(1)
                    .points(10)
                    .orderIndex(1)
                    .build();
            
            AnswerOption opt1 = AnswerOption.builder()
                    .optionText("12")
                    .question(q1)
                    .optionIndex(0)
                    .isCorrect(false)
                    .build();
            AnswerOption opt2 = AnswerOption.builder()
                    .optionText("14")
                    .question(q1)
                    .optionIndex(1)
                    .isCorrect(true)
                    .build();
            AnswerOption opt3 = AnswerOption.builder()
                    .optionText("16")
                    .question(q1)
                    .optionIndex(2)
                    .isCorrect(false)
                    .build();
            AnswerOption opt4 = AnswerOption.builder()
                    .optionText("18")
                    .question(q1)
                    .optionIndex(3)
                    .isCorrect(false)
                    .build();
            
            q1.setOptions(Arrays.asList(opt1, opt2, opt3, opt4));
            
            Question q2 = Question.builder()
                    .questionText("What is a hole-in-one called?")
                    .type(Question.QuestionType.MULTIPLE_CHOICE)
                    .quiz(quiz1)
                    .correctAnswerIndex(1)
                    .points(10)
                    .orderIndex(2)
                    .build();
            
            AnswerOption opt5 = AnswerOption.builder()
                    .optionText("Eagle")
                    .question(q2)
                    .optionIndex(0)
                    .isCorrect(false)
                    .build();
            AnswerOption opt6 = AnswerOption.builder()
                    .optionText("Ace")
                    .question(q2)
                    .optionIndex(1)
                    .isCorrect(true)
                    .build();
            AnswerOption opt7 = AnswerOption.builder()
                    .optionText("Birdie")
                    .question(q2)
                    .optionIndex(2)
                    .isCorrect(false)
                    .build();
            AnswerOption opt8 = AnswerOption.builder()
                    .optionText("Par")
                    .question(q2)
                    .optionIndex(3)
                    .isCorrect(false)
                    .build();
            
            q2.setOptions(Arrays.asList(opt5, opt6, opt7, opt8));
            
            Question q3 = Question.builder()
                    .questionText("How many holes are in a standard golf course?")
                    .type(Question.QuestionType.MULTIPLE_CHOICE)
                    .quiz(quiz1)
                    .correctAnswerIndex(1)
                    .points(10)
                    .orderIndex(3)
                    .build();
            
            AnswerOption opt9 = AnswerOption.builder()
                    .optionText("9")
                    .question(q3)
                    .optionIndex(0)
                    .isCorrect(false)
                    .build();
            AnswerOption opt10 = AnswerOption.builder()
                    .optionText("18")
                    .question(q3)
                    .optionIndex(1)
                    .isCorrect(true)
                    .build();
            AnswerOption opt11 = AnswerOption.builder()
                    .optionText("27")
                    .question(q3)
                    .optionIndex(2)
                    .isCorrect(false)
                    .build();
            AnswerOption opt12 = AnswerOption.builder()
                    .optionText("36")
                    .question(q3)
                    .optionIndex(3)
                    .isCorrect(false)
                    .build();
            
            q3.setOptions(Arrays.asList(opt9, opt10, opt11, opt12));
            
            quiz1.setQuestions(Arrays.asList(q1, q2, q3));
            course1.setQuizzes(Arrays.asList(quiz1));
            
            courseRepository.save(course1);
            
            // Create second course
            Course course2 = Course.builder()
                    .title("Advanced Golf Techniques")
                    .description("Master advanced golf techniques and strategies")
                    .code("GOLF-201")
                    .duration(90)
                    .status(Course.CourseStatus.PUBLISHED)
                    .contentType(Course.ContentType.HTML)
                    .build();
            
            courseRepository.save(course2);
            
            // Create SCORM course for demo
            Course scormCourse = Course.builder()
                    .title("SCORM Golf Course Demo")
                    .description("A demo SCORM course to showcase SCORM functionality")
                    .code("GOLF-SCORM-001")
                    .duration(45)
                    .status(Course.CourseStatus.PUBLISHED)
                    .contentType(Course.ContentType.SCORM)
                    .build();
            
            courseRepository.save(scormCourse);
            
            // Note: SCORM package would be uploaded separately via upload API
            // For demo, we'll create a mock ScormPackage entry
        }
    }
}

