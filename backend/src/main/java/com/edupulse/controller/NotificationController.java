package com.edupulse.controller;

import com.edupulse.dto.NotificationDto;
import com.edupulse.security.UserPrincipal;
import com.edupulse.service.NotificationService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/notifications")
public class NotificationController {

    private final NotificationService notificationService;

    public NotificationController(NotificationService notificationService) {
        this.notificationService = notificationService;
    }

    @GetMapping("/faculty")
    public ResponseEntity<List<NotificationDto>> getFacultyNotifications() {
        return ResponseEntity.ok(notificationService.getRecentFacultyNotifications());
    }

    @GetMapping("/student")
    public ResponseEntity<List<NotificationDto>> getStudentNotifications(@AuthenticationPrincipal UserPrincipal userPrincipal) {
        Long studentId = userPrincipal != null ? userPrincipal.getId() : 0L;
        return ResponseEntity.ok(notificationService.getRecentStudentNotifications(studentId));
    }
}
