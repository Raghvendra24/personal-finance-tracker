package com.financeapp.controller;

import com.financeapp.entity.Notification;
import com.financeapp.entity.User;
import com.financeapp.service.NotificationService;
import com.financeapp.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/notifications")
@RequiredArgsConstructor
public class NotificationController {

    private final NotificationService notificationService;
    private final UserService userService;

    @PostMapping
    public ResponseEntity<Notification> createNotification(
            @RequestParam String type,
            @RequestParam String message,
            Authentication authentication) {
        User user = userService.findByEmail(authentication.getName()).orElseThrow();
        Notification notification = notificationService.createNotification(user, type, message);
        return ResponseEntity.ok(notification);
    }

    @GetMapping
    public ResponseEntity<List<Notification>> getNotifications(Authentication authentication) {
        User user = userService.findByEmail(authentication.getName()).orElseThrow();
        return ResponseEntity.ok(notificationService.getUserNotifications(user));
    }
}
