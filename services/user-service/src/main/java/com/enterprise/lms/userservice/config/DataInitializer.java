package com.enterprise.lms.userservice.config;

import com.enterprise.lms.userservice.entity.*;
import com.enterprise.lms.userservice.repository.UserRepository;
import com.enterprise.lms.userservice.repository.RoleRepository;
import com.enterprise.lms.userservice.repository.DepartmentRepository;
import com.enterprise.lms.userservice.repository.OrganizationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.Arrays;
import java.util.HashSet;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {
    
    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final DepartmentRepository departmentRepository;
    private final OrganizationRepository organizationRepository;
    private final PasswordEncoder passwordEncoder;
    
    @Override
    public void run(String... args) {
        if (userRepository.count() == 0) {
            // Create Organization
            Organization org = Organization.builder()
                    .name("Enterprise IT")
                    .code("ENT-IT")
                    .level(1)
                    .build();
            organizationRepository.save(org);
            
            // Create Departments
            Department devDept = Department.builder()
                    .name("DEV")
                    .code("DEV")
                    .description("Development Department")
                    .build();
            Department qeDept = Department.builder()
                    .name("QE")
                    .code("QE")
                    .description("Quality Engineering Department")
                    .build();
            Department pmDept = Department.builder()
                    .name("PM")
                    .code("PM")
                    .description("Project Management Department")
                    .build();
            departmentRepository.saveAll(Arrays.asList(devDept, qeDept, pmDept));
            
            // Create Roles
            Role developerRole = Role.builder()
                    .name("Developer")
                    .code("DEV")
                    .description("Software Developer Role")
                    .build();
            Role testerRole = Role.builder()
                    .name("Tester")
                    .code("TESTER")
                    .description("Quality Engineer Role")
                    .build();
            Role pmRole = Role.builder()
                    .name("Project Manager")
                    .code("PM")
                    .description("Project Manager Role")
                    .build();
            roleRepository.saveAll(Arrays.asList(developerRole, testerRole, pmRole));
            
            // Create Users
            User dev1 = User.builder()
                    .username("dev1")
                    .email("dev1@example.com")
                    .firstName("Dev")
                    .lastName("One")
                    .passwordHash(passwordEncoder.encode("password123"))
                    .authMethod(User.AuthMethod.MANUAL)
                    .department(devDept)
                    .organization(org)
                    .roles(new HashSet<>(Arrays.asList(developerRole)))
                    .isActive(true)
                    .build();
            
            User qe1 = User.builder()
                    .username("qe1")
                    .email("qe1@example.com")
                    .firstName("QE")
                    .lastName("One")
                    .passwordHash(passwordEncoder.encode("password123"))
                    .authMethod(User.AuthMethod.MANUAL)
                    .department(qeDept)
                    .organization(org)
                    .roles(new HashSet<>(Arrays.asList(testerRole)))
                    .isActive(true)
                    .build();
            
            User pm1 = User.builder()
                    .username("pm1")
                    .email("pm1@example.com")
                    .firstName("PM")
                    .lastName("One")
                    .passwordHash(passwordEncoder.encode("password123"))
                    .authMethod(User.AuthMethod.MANUAL)
                    .department(pmDept)
                    .organization(org)
                    .roles(new HashSet<>(Arrays.asList(pmRole)))
                    .isActive(true)
                    .build();
            
            userRepository.saveAll(Arrays.asList(dev1, qe1, pm1));
        }
    }
}

