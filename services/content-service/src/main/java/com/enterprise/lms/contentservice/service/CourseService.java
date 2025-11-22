package com.enterprise.lms.contentservice.service;

import com.enterprise.lms.contentservice.dto.CourseDTO;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface CourseService {
    Page<CourseDTO> findAll(Pageable pageable);
    CourseDTO findById(Long id);
    CourseDTO create(CourseDTO courseDTO);
    CourseDTO update(Long id, CourseDTO courseDTO);
    void delete(Long id);
}

