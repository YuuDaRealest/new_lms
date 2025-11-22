package com.enterprise.lms.contentservice.repository;

import com.enterprise.lms.contentservice.entity.ScormPackage;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ScormPackageRepository extends JpaRepository<ScormPackage, Long> {
    Optional<ScormPackage> findByCourseId(Long courseId);
    List<ScormPackage> findByStatus(ScormPackage.PackageStatus status);
}

