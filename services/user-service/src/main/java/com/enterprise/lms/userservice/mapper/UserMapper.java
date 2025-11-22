package com.enterprise.lms.userservice.mapper;

import com.enterprise.lms.userservice.dto.UserDTO;
import com.enterprise.lms.userservice.entity.User;
import org.mapstruct.AfterMapping;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.ReportingPolicy;

import java.util.stream.Collectors;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface UserMapper {
    
    @Mapping(target = "departmentId", source = "department.id")
    @Mapping(target = "departmentName", source = "department.name")
    @Mapping(target = "organizationId", source = "organization.id")
    @Mapping(target = "roles", ignore = true)
    @Mapping(target = "authMethod", ignore = true)
    UserDTO toDTO(User user);
    
    @AfterMapping
    default void mapRolesAndAuthMethod(User user, @MappingTarget UserDTO userDTO) {
        if (user.getRoles() != null) {
            userDTO.setRoles(user.getRoles().stream()
                    .map(role -> role.getName())
                    .collect(Collectors.toSet()));
        }
        if (user.getAuthMethod() != null) {
            userDTO.setAuthMethod(user.getAuthMethod().name());
        }
    }
    
    @Mapping(target = "department", ignore = true)
    @Mapping(target = "organization", ignore = true)
    @Mapping(target = "roles", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    @Mapping(target = "passwordHash", ignore = true)
    @Mapping(target = "authMethod", ignore = true)
    User toEntity(UserDTO userDTO);
    
    @Mapping(target = "id", ignore = true)
    @Mapping(target = "department", ignore = true)
    @Mapping(target = "organization", ignore = true)
    @Mapping(target = "roles", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    @Mapping(target = "passwordHash", ignore = true)
    @Mapping(target = "authMethod", ignore = true)
    void updateEntity(UserDTO userDTO, @MappingTarget User user);
}

