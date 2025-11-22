package com.enterprise.lms.learningpathservice.config;

import com.enterprise.lms.learningpathservice.entity.LearningPath;
import com.enterprise.lms.learningpathservice.entity.Skill;
import com.enterprise.lms.learningpathservice.repository.LearningPathRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.Arrays;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {
    
    private final LearningPathRepository learningPathRepository;
    
    @Override
    public void run(String... args) {
        if (learningPathRepository.count() == 0) {
            // Developer Learning Path (role id 1 - assuming)
            LearningPath devPath = LearningPath.builder()
                    .name("Developer Learning Path")
                    .description("Core skills for developers")
                    .roleId(1L)
                    .status(LearningPath.PathStatus.ACTIVE)
                    .build();
            
            Skill skill1 = Skill.builder()
                    .name("Golf Basics")
                    .description("Learn the fundamentals of golf")
                    .learningPath(devPath)
                    .courseId(1L) // Link to course 1
                    .orderIndex(1)
                    .build();
            
            devPath.setSkills(Arrays.asList(skill1));
            learningPathRepository.save(devPath);
        }
    }
}

