package com.enterprise.lms.userservice.service;

public interface ScimService {
    Object listUsers(Integer startIndex, Integer count, String filter);
    Object createUser(Object scimUser);
    Object getUser(String id);
    Object updateUser(String id, Object scimUser);
    Object patchUser(String id, Object patchRequest);
    void deleteUser(String id);
}

