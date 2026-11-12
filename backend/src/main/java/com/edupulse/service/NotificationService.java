package com.edupulse.service;

import com.edupulse.dto.NotificationDto;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;

@Service
public class NotificationService {

    private static final Logger log = LoggerFactory.getLogger(NotificationService.class);
    private final SimpMessagingTemplate messagingTemplate;
    
    // In-memory ring buffer of recent notifications (keeps up to 100)
    private final List<NotificationDto> recentNotifications = new CopyOnWriteArrayList<>();

    public NotificationService(SimpMessagingTemplate messagingTemplate) {
        this.messagingTemplate = messagingTemplate;
    }

    public void broadcastFacultyAlert(String title, String message, String type, Object payload) {
        NotificationDto notification = new NotificationDto(title, message, type, "TEACHER", payload);
        appendNotification(notification);
        try {
            messagingTemplate.convertAndSend("/topic/faculty-alerts", notification);
            log.info("Broadcasted WebSocket faculty alert: {}", title);
        } catch (Exception e) {
            log.warn("Failed to dispatch WebSocket message: {}", e.getMessage());
        }
    }

    public void sendStudentAlert(Long studentId, String title, String message, String type, Object payload) {
        NotificationDto notification = new NotificationDto(title, message, type, "STUDENT", payload);
        notification.setTargetStudentId(studentId);
        appendNotification(notification);
        try {
            messagingTemplate.convertAndSend("/topic/student-alerts/" + studentId, notification);
            log.info("Dispatched WebSocket alert to student {}: {}", studentId, title);
        } catch (Exception e) {
            log.warn("Failed to dispatch WebSocket message to student {}: {}", studentId, e.getMessage());
        }
    }

    private void appendNotification(NotificationDto notification) {
        recentNotifications.add(0, notification);
        if (recentNotifications.size() > 100) {
            recentNotifications.remove(recentNotifications.size() - 1);
        }
    }

    public List<NotificationDto> getRecentFacultyNotifications() {
        List<NotificationDto> list = new ArrayList<>();
        for (NotificationDto n : recentNotifications) {
            if ("TEACHER".equals(n.getTargetRole()) || "ALL".equals(n.getTargetRole())) {
                list.add(n);
            }
        }
        return list;
    }

    public List<NotificationDto> getRecentStudentNotifications(Long studentId) {
        List<NotificationDto> list = new ArrayList<>();
        for (NotificationDto n : recentNotifications) {
            if (studentId.equals(n.getTargetStudentId()) || "ALL".equals(n.getTargetRole())) {
                list.add(n);
            }
        }
        return list;
    }
}
