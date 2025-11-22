package com.enterprise.lms.contentservice.service.impl;

import com.enterprise.lms.contentservice.dto.CourseDTO;
import com.enterprise.lms.contentservice.entity.Course;
import com.enterprise.lms.contentservice.mapper.CourseMapper;
import com.enterprise.lms.contentservice.repository.CourseRepository;
import com.enterprise.lms.contentservice.service.CourseService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class CourseServiceImpl implements CourseService {
    
    private final CourseRepository courseRepository;
    private final CourseMapper courseMapper;
    
    @Override
    public Page<CourseDTO> findAll(Pageable pageable) {
        return courseRepository.findAll(pageable)
                .map(courseMapper::toDTO);
    }
    
    @Override
    public CourseDTO findById(Long id) {
        Course course = courseRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Course not found: " + id));
        return courseMapper.toDTO(course);
    }
    
    @Override
    @Transactional
    public CourseDTO create(CourseDTO courseDTO) {
        Course course = courseMapper.toEntity(courseDTO);
        course = courseRepository.save(course);
        return courseMapper.toDTO(course);
    }
    
    @Override
    @Transactional
    public CourseDTO update(Long id, CourseDTO courseDTO) {
        Course course = courseRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Course not found: " + id));
        courseMapper.updateEntity(courseDTO, course);
        course = courseRepository.save(course);
        return courseMapper.toDTO(course);
    }
    
    @Override
    @Transactional
    public void delete(Long id) {
        courseRepository.deleteById(id);
    }
}

