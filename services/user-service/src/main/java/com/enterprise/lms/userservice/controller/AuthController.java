package com.enterprise.lms.userservice.controller;

import com.enterprise.lms.userservice.dto.LoginRequest;
import com.enterprise.lms.userservice.dto.LoginResponse;
import com.enterprise.lms.userservice.entity.User;
import com.enterprise.lms.userservice.mapper.UserMapper;
import com.enterprise.lms.userservice.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import jakarta.servlet.http.HttpServletResponse;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")
public class AuthController {
    
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final UserMapper userMapper;
    
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
        User user = userRepository.findByUsername(request.getUsername())
                .orElse(null);
        
        if (user == null) {
            return ResponseEntity.status(401)
                    .body(new LoginResponse(false, "User not found", null, null));
        }
        
        // For demo: accept password123 for any user, or check password if hash exists
        boolean passwordValid = false;
        if (user.getPasswordHash() == null || user.getPasswordHash().isEmpty()) {
            // No password set, accept demo password
            passwordValid = "password123".equals(request.getPassword());
        } else {
            passwordValid = passwordEncoder.matches(request.getPassword(), user.getPasswordHash());
        }
        
        if (!passwordValid) {
            return ResponseEntity.status(401)
                    .body(new LoginResponse(false, "Invalid password", null, null));
        }
        
        // Generate simple token (in production, use JWT)
        String token = "demo-token-" + user.getId();
        
        return ResponseEntity.ok(new LoginResponse(
                true,
                "Login successful",
                token,
                userMapper.toDTO(user)
        ));
    }
}

