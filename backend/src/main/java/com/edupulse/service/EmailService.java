package com.edupulse.service;

import com.edupulse.entity.EmailLog;
import com.edupulse.entity.User;
import com.edupulse.repository.EmailLogRepository;
import jakarta.mail.internet.MimeMessage;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class EmailService {

    private static final Logger log = LoggerFactory.getLogger(EmailService.class);

    private final EmailLogRepository emailLogRepository;
    private final ObjectProvider<JavaMailSender> mailSenderProvider;

    @Value("${mail.dry-run:true}")
    private boolean dryRun;

    @Value("${mail.allow-demo-accounts:false}")
    private boolean allowDemoAccounts;

    @Value("${spring.mail.username:}")
    private String mailUsername;

    @Value("${spring.mail.password:}")
    private String mailPassword;

    @Value("${app.hosted-frontend-url:https://edupulse-adaptive-learning.vercel.app}")
    private String hostedFrontendUrl;

    @Value("${app.frontend-url:http://localhost:5173}")
    private String frontendUrl;

    public String getHostedUrl() {
        String url = (hostedFrontendUrl != null && !hostedFrontendUrl.isBlank())
                ? hostedFrontendUrl.trim()
                : "https://edupulse-adaptive-learning.vercel.app";
        return url.endsWith("/") ? url.substring(0, url.length() - 1) : url;
    }

    public String getLocalUrl() {
        String url = (frontendUrl != null && !frontendUrl.isBlank() && !frontendUrl.contains("vercel.app"))
                ? frontendUrl.trim()
                : "http://localhost:5173";
        return url.endsWith("/") ? url.substring(0, url.length() - 1) : url;
    }

    public String buildPortalLinksBlock(String accentHex) {
        String hosted = getHostedUrl();
        String local = getLocalUrl();
        String color = (accentHex != null && !accentHex.isBlank()) ? accentHex : "#4f46e5";
        return "<div style='text-align: center; margin: 24px 0; padding: 18px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 14px;'>" +
                "<p style='margin: 0 0 12px 0; font-size: 13px; font-weight: 700; color: #334155;'>Open EduPulse Main Webpage:</p>" +
                "<a href='" + hosted + "' style='display: inline-block; background: " + color + "; color: #ffffff !important; text-decoration: none; padding: 12px 22px; border-radius: 10px; font-weight: 700; font-size: 13px; margin: 4px;'>Open Online Website (Mobile / Hosted) &rarr;</a> " +
                "<a href='" + local + "' style='display: inline-block; background: #0f172a; color: #ffffff !important; text-decoration: none; padding: 12px 20px; border-radius: 10px; font-weight: 700; font-size: 13px; margin: 4px;'>Open Local Classroom Website &rarr;</a>" +
                "<p style='margin: 10px 0 0 0; font-size: 11px; color: #64748b;'>Hosted: " + hosted + " &nbsp;|&nbsp; Local: " + local + "</p>" +
                "</div>";
    }

    public EmailService(EmailLogRepository emailLogRepository, ObjectProvider<JavaMailSender> mailSenderProvider) {
        this.emailLogRepository = emailLogRepository;
        this.mailSenderProvider = mailSenderProvider;
    }

    public EmailLog sendEmail(User user, String type, String subject, String content) {
        EmailLog emailLog = new EmailLog();
        emailLog.setUser(user);
        emailLog.setType(type);
        emailLog.setSubject(subject);
        emailLog.setSentAt(LocalDateTime.now());

        if (user == null || user.getEmail() == null) {
            log.warn("Cannot send email: recipient user or email is null");
            emailLog.setStatus(EmailLog.Status.FAILED);
            return emailLogRepository.save(emailLog);
        }

        // 1. Check user notification preference
        if (!user.isEmailNotifications()) {
            log.info("[EMAIL SKIPPED] User {} has disabled email notifications.", user.getEmail());
            emailLog.setStatus(EmailLog.Status.SKIPPED_PREFERENCE);
            return emailLogRepository.save(emailLog);
        }

        // 2. Demo accounts safety guard (do not email @edupulse.local accounts unless explicitly enabled)
        if (isDemoEmail(user.getEmail()) && !allowDemoAccounts) {
            log.info("[EMAIL DEMO GUARD] Simulated to: {} | Type: {} | Subject: {}", user.getEmail(), type, subject);
            emailLog.setStatus(EmailLog.Status.DRY_RUN);
            return emailLogRepository.save(emailLog);
        }

        // 3. Dry-run mode check
        if (dryRun) {
            log.info("[EMAIL DRY-RUN] To: {} | Type: {} | Subject: {}", user.getEmail(), type, subject);
            emailLog.setStatus(EmailLog.Status.DRY_RUN);
            return emailLogRepository.save(emailLog);
        }

        return dispatchToSmtp(emailLog, user.getEmail(), subject, content);
    }

    public boolean isMailSenderConfigured() {
        return mailSenderProvider.getIfAvailable() != null
                && mailUsername != null && !mailUsername.isBlank()
                && mailPassword != null && !mailPassword.isBlank();
    }

    public EmailLog sendDirectEmail(String recipientEmail, String recipientName, String type, String subject, String content) {
        EmailLog emailLog = new EmailLog();
        emailLog.setType(type);
        emailLog.setSubject(subject);
        emailLog.setSentAt(LocalDateTime.now());

        if (recipientEmail == null || recipientEmail.isBlank()) {
            log.warn("Cannot send email: recipient email is blank");
            emailLog.setStatus(EmailLog.Status.FAILED);
            return emailLogRepository.save(emailLog);
        }

        if (isDemoEmail(recipientEmail) && !allowDemoAccounts) {
            log.info("[EMAIL DEMO GUARD] Simulated direct email to: {} | Type: {} | Subject: {}", recipientEmail, type, subject);
            emailLog.setStatus(EmailLog.Status.DRY_RUN);
            return emailLogRepository.save(emailLog);
        }

        return dispatchToSmtp(emailLog, recipientEmail, subject, content);
    }

    private boolean isDemoEmail(String email) {
        return email != null && email.trim().toLowerCase().endsWith("@edupulse.local");
    }

    private EmailLog dispatchToSmtp(EmailLog emailLog, String recipientEmail, String subject, String content) {
        if (!isMailSenderConfigured()) {
            log.warn("SMTP credentials not configured (SPRING_MAIL_USERNAME / SPRING_MAIL_PASSWORD missing). Simulating DRY_RUN for: {}", recipientEmail);
            emailLog.setStatus(EmailLog.Status.DRY_RUN);
            return emailLogRepository.save(emailLog);
        }

        JavaMailSender mailSender = mailSenderProvider.getIfAvailable();
        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");
            helper.setFrom(mailUsername.trim(), "EduPulse Adaptive Learning");
            helper.setTo(recipientEmail.trim());
            helper.setSubject(subject);
            helper.setText(content, true);
            mailSender.send(message);

            emailLog.setStatus(EmailLog.Status.SENT);
            log.info("Email successfully dispatched via SMTP to: {}", recipientEmail);
        } catch (Exception ex) {
            log.error("Failed to send email to {}: {}", recipientEmail, ex.getMessage(), ex);
            emailLog.setStatus(EmailLog.Status.FAILED);
        }

        return emailLogRepository.save(emailLog);
    }
}
