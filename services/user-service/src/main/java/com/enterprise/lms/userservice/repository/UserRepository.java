package com.enterprise.lms.userservice.repository;

import com.enterprise.lms.userservice.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByUsername(String username);
    Optional<User> findByEmail(String email);
    Optional<User> findByAdUsername(String adUsername);
    Optional<User> findByIamUserId(String iamUserId);
}

