package com.enterprise.lms.userservice.service.event;

import com.enterprise.lms.userservice.entity.User;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Component;

@Component
public class UserEventPublisher {
    
    private KafkaTemplate<String, Object> kafkaTemplate;
    
    // Constructor injection with optional KafkaTemplate
    public UserEventPublisher(KafkaTemplate<String, Object> kafkaTemplate) {
        this.kafkaTemplate = kafkaTemplate;
    }
    
    // No-arg constructor for when Kafka is not available
    public UserEventPublisher() {
        this.kafkaTemplate = null;
    }
    
    public void publishUserCreated(User user) {
        if (kafkaTemplate != null) {
            try {
                kafkaTemplate.send("user.created", user.getId().toString(), user);
            } catch (Exception e) {
                System.out.println("Kafka not available, skipping event: user.created");
            }
        }
    }
    
    public void publishUserUpdated(User user) {
        if (kafkaTemplate != null) {
            try {
                kafkaTemplate.send("user.updated", user.getId().toString(), user);
            } catch (Exception e) {
                System.out.println("Kafka not available, skipping event: user.updated");
            }
        }
    }
    
    public void publishUserDeleted(User user) {
        if (kafkaTemplate != null) {
            try {
                kafkaTemplate.send("user.deleted", user.getId().toString(), user);
            } catch (Exception e) {
                System.out.println("Kafka not available, skipping event: user.deleted");
            }
        }
    }
    
    public void publishUserRoleChanged(Long userId, String oldRole, String newRole) {
        if (kafkaTemplate != null) {
            try {
                kafkaTemplate.send("user.role.changed", userId.toString(), 
                    new RoleChangeEvent(userId, oldRole, newRole));
            } catch (Exception e) {
                System.out.println("Kafka not available, skipping event: user.role.changed");
            }
        }
    }
    
    public record RoleChangeEvent(Long userId, String oldRole, String newRole) {}
}

