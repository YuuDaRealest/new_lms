package com.enterprise.lms.userservice.controller;

import com.enterprise.lms.userservice.service.ScimService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * SCIM 2.0 Protocol Implementation
 * RFC 7644: System for Cross-domain Identity Management
 */
@RestController
@RequestMapping("/scim/v2")
@RequiredArgsConstructor
public class ScimController {
    
    private final ScimService scimService;
    
    @GetMapping("/Users")
    public ResponseEntity<?> listUsers(
            @RequestParam(required = false) Integer startIndex,
            @RequestParam(required = false) Integer count,
            @RequestParam(required = false) String filter) {
        return ResponseEntity.ok(scimService.listUsers(startIndex, count, filter));
    }
    
    @PostMapping("/Users")
    public ResponseEntity<?> createUser(@RequestBody Object scimUser) {
        return ResponseEntity.status(201)
                .body(scimService.createUser(scimUser));
    }
    
    @GetMapping("/Users/{id}")
    public ResponseEntity<?> getUser(@PathVariable String id) {
        return ResponseEntity.ok(scimService.getUser(id));
    }
    
    @PutMapping("/Users/{id}")
    public ResponseEntity<?> updateUser(
            @PathVariable String id,
            @RequestBody Object scimUser) {
        return ResponseEntity.ok(scimService.updateUser(id, scimUser));
    }
    
    @PatchMapping("/Users/{id}")
    public ResponseEntity<?> patchUser(
            @PathVariable String id,
            @RequestBody Object patchRequest) {
        return ResponseEntity.ok(scimService.patchUser(id, patchRequest));
    }
    
    @DeleteMapping("/Users/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable String id) {
        scimService.deleteUser(id);
        return ResponseEntity.noContent().build();
    }
}

