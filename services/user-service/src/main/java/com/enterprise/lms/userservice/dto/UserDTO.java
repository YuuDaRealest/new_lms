package com.enterprise.lms.userservice.dto;

import lombok.Data;

import java.util.Set;

@Data
public class UserDTO {
    private Long id;
    private String username;
    private String email;
    private String firstName;
    private String lastName;
    private String authMethod;
    private Long departmentId;
    private String departmentName;
    private Long organizationId;
    private Set<String> roles;
    private Boolean isActive;
}

