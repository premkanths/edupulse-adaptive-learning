package com.edupulse.dto;

import java.time.LocalDateTime;

public class NotificationDto {
    private String id;
    private String title;
    private String message;
    private String type; // INFO, WARNING, DANGER, SUCCESS
    private String targetRole; // TEACHER, STUDENT, ALL
    private Long targetStudentId;
    private LocalDateTime timestamp;
    private Object payload;

    public NotificationDto() {
        this.timestamp = LocalDateTime.now();
        this.id = java.util.UUID.randomUUID().toString();
    }

    public NotificationDto(String title, String message, String type, String targetRole, Object payload) {
        this();
        this.title = title;
        this.message = message;
        this.type = type;
        this.targetRole = targetRole;
        this.payload = payload;
    }

    // Getters and Setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }
    public String getType() { return type; }
    public void setType(String type) { this.type = type; }
    public String getTargetRole() { return targetRole; }
    public void setTargetRole(String targetRole) { this.targetRole = targetRole; }
    public Long getTargetStudentId() { return targetStudentId; }
    public void setTargetStudentId(Long targetStudentId) { this.targetStudentId = targetStudentId; }
    public LocalDateTime getTimestamp() { return timestamp; }
    public void setTimestamp(LocalDateTime timestamp) { this.timestamp = timestamp; }
    public Object getPayload() { return payload; }
    public void setPayload(Object payload) { this.payload = payload; }
}
